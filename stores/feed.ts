import { defineStore } from 'pinia';
import { useNuxtApp } from '#app';
import { collection, query, orderBy, getDocs, doc, setDoc, deleteDoc, updateDoc, increment, Firestore, addDoc, where } from 'firebase/firestore';
import { ref as storageRef, uploadBytesResumable, getDownloadURL, deleteObject, type FirebaseStorage } from 'firebase/storage';

export interface SavedChainDot {
    image: string;
    length: number;
    cost: number;
    sizeX: number;
    sizeY: number;
}

export interface FeedPost {
    id: string;
    imageURL: string;
    authorId: string;
    authorUsername: string;
    likeCount: number;
    commentCount: number;
    timestamp: Date;
    caption?: string;
    chainDots?: SavedChainDot[];
    closureType?: string;
    likedByCurrentUser?: boolean; // computed locally
}

export interface Comment {
    id: string;
    postId: string;
    authorId: string;
    authorUsername: string;
    text: string;
    timestamp: Date;
}

export const useFeedStore = defineStore('feed', {
    state: () => ({
        posts: [] as FeedPost[],
        loadingPosts: false,
        loadingComments: false,
        commentsMap: {} as Record<string, Comment[]>, // Key: postId, Value: comments
    }),

    actions: {
        async fetchPosts() {
            this.loadingPosts = true;
            try {
                const { $firebaseFirestore } = useNuxtApp();
                const db = $firebaseFirestore as Firestore;
                const postsRef = collection(db, 'posts');
                const q = query(postsRef, orderBy('timestamp', 'desc'));
                const snapshot = await getDocs(q);

                const fetchedPosts: FeedPost[] = snapshot.docs.map(docSnap => {
                    const data = docSnap.data();
                    let parsedTimestamp = new Date();
                    if (data.timestamp && data.timestamp.toDate) {
                        parsedTimestamp = data.timestamp.toDate();
                    }

                    return {
                        id: docSnap.id,
                        imageURL: data.imageURL,
                        authorId: data.authorId,
                        authorUsername: data.authorUsername,
                        likeCount: data.likeCount || 0,
                        commentCount: data.commentCount || 0,
                        timestamp: parsedTimestamp,
                        caption: data.caption,
                        chainDots: data.chainDots,
                        closureType: data.closureType,
                        likedByCurrentUser: false,
                    } as FeedPost;
                });

                this.posts = fetchedPosts;
            } catch (error) {
                console.error('Error fetching posts:', error);
            } finally {
                this.loadingPosts = false;
            }
        },

        async checkUserLikes(userId: string) {
            if (!userId) {
                this.posts.forEach(p => p.likedByCurrentUser = false);
                return;
            }
            try {
                const { $firebaseFirestore } = useNuxtApp();
                const db = $firebaseFirestore as Firestore;

                // Note: For large sets, typically you'd query likes per post.
                // Or query `likes` where `userId == userId` and map them locally.
                const likesRef = collection(db, 'likes');
                const q = query(likesRef, where('userId', '==', userId));
                const snapshot = await getDocs(q);
                const likedPostIds = new Set(snapshot.docs.map(d => d.data().postId));

                this.posts.forEach(post => {
                    post.likedByCurrentUser = likedPostIds.has(post.id);
                });
            } catch (error) {
                console.error('Error checking user likes:', error);
            }
        },

        async toggleLike(postId: string, userId: string): Promise<boolean> {
            if (!userId) return false;

            const postIndex = this.posts.findIndex(p => p.id === postId);
            if (postIndex === -1) return false;

            const post = this.posts[postIndex];
            const isCurrentlyLiked = post.likedByCurrentUser;

            try {
                const { $firebaseFirestore } = useNuxtApp();
                const db = $firebaseFirestore as Firestore;

                // Predictably update UI first (optimistic UI)
                post.likedByCurrentUser = !isCurrentlyLiked;
                post.likeCount += isCurrentlyLiked ? -1 : 1;

                if (isCurrentlyLiked) {
                    // Unlike
                    // Since we query by postId and userId to delete, we find the doc
                    const likesRef = collection(db, 'likes');
                    const q = query(likesRef, where('postId', '==', postId), where('userId', '==', userId));
                    const snapshot = await getDocs(q);

                    for (const d of snapshot.docs) {
                        await deleteDoc(doc(db, 'likes', d.id));
                    }

                    const postRef = doc(db, 'posts', postId);
                    await updateDoc(postRef, {
                        likeCount: increment(-1)
                    });
                } else {
                    // Like
                    const likesRef = collection(db, 'likes');
                    await addDoc(likesRef, {
                        postId,
                        userId,
                        timestamp: new Date()
                    });

                    const postRef = doc(db, 'posts', postId);
                    await updateDoc(postRef, {
                        likeCount: increment(1)
                    });
                }
                return true;
            } catch (error) {
                console.error('Error toggling like:', error);
                // Revert optimistic UI
                post.likedByCurrentUser = isCurrentlyLiked;
                post.likeCount += isCurrentlyLiked ? 1 : -1;
                return false;
            }
        },

        async fetchComments(postId: string) {
            try {
                const { $firebaseFirestore } = useNuxtApp();
                const db = $firebaseFirestore as Firestore;
                const commentsRef = collection(db, 'comments');
                const q = query(commentsRef, where('postId', '==', postId), orderBy('timestamp', 'asc'));
                const snapshot = await getDocs(q);

                const comments: Comment[] = snapshot.docs.map(docSnap => {
                    const data = docSnap.data();
                    let parsedTimestamp = new Date();
                    if (data.timestamp && data.timestamp.toDate) {
                        parsedTimestamp = data.timestamp.toDate();
                    }
                    return {
                        id: docSnap.id,
                        postId: data.postId,
                        authorId: data.authorId,
                        authorUsername: data.authorUsername,
                        text: data.text,
                        timestamp: parsedTimestamp
                    } as Comment;
                });

                this.commentsMap = {
                    ...this.commentsMap,
                    [postId]: comments
                };
            } catch (error) {
                console.error('Error fetching comments:', error);
            }
        },

        async addComment(postId: string, userId: string, username: string, text: string): Promise<boolean> {
            try {
                const { $firebaseFirestore } = useNuxtApp();
                const db = $firebaseFirestore as Firestore;
                const commentsRef = collection(db, 'comments');

                const timestamp = new Date();
                const commentData = {
                    postId,
                    authorId: userId,
                    authorUsername: username,
                    text,
                    timestamp,
                };

                const docRef = await addDoc(commentsRef, commentData);

                const postRef = doc(db, 'posts', postId);
                await updateDoc(postRef, {
                    commentCount: increment(1)
                });

                // Update local state
                const commentObj: Comment = {
                    id: docRef.id,
                    ...commentData
                };

                if (this.commentsMap[postId]) {
                    this.commentsMap[postId].push(commentObj);
                } else {
                    this.commentsMap[postId] = [commentObj];
                }

                const post = this.posts.find(p => p.id === postId);
                if (post) {
                    post.commentCount++;
                }

                return true;
            } catch (error) {
                console.error('Error adding comment:', error);
                return false;
            }
        },

        async uploadPost(imageFile: File, caption: string | undefined, authorId: string, authorUsername: string, chainDots: SavedChainDot[], closureType: string): Promise<boolean> {
            try {
                const { $firebaseFirestore, $firebaseStorage } = useNuxtApp();
                const db = $firebaseFirestore as Firestore;
                const storage = $firebaseStorage as FirebaseStorage;

                // 1. Upload image to Firebase Storage
                const fileName = `posts/${Date.now()}_${imageFile.name}`;
                const fileRef = storageRef(storage, fileName);
                const uploadTaskSnapshot = await uploadBytesResumable(fileRef, imageFile);
                const imageURL = await getDownloadURL(uploadTaskSnapshot.ref);

                // 2. Create the post document in Firestore
                const postsRef = collection(db, 'posts');
                const timestamp = new Date();

                const postData: any = {
                    imageURL,
                    authorId,
                    authorUsername,
                    likeCount: 0,
                    commentCount: 0,
                    timestamp,
                    chainDots,
                    closureType
                };

                if (caption && caption.trim().length > 0) {
                    postData.caption = caption.trim();
                }

                const docRef = await addDoc(postsRef, postData);

                // 3. Unshift the new post to the local state so it appears immediately
                this.posts.unshift({
                    id: docRef.id,
                    ...postData,
                    likedByCurrentUser: false
                } as FeedPost);

                return true;
            } catch (error) {
                console.error('Error uploading post:', error);
                return false;
            }
        },

        async deleteComment(commentId: string, postId: string): Promise<boolean> {
            try {
                const { $firebaseFirestore } = useNuxtApp();
                const db = $firebaseFirestore as Firestore;

                // 1. Delete the comment document
                await deleteDoc(doc(db, 'comments', commentId));

                // 2. Decrement the comment count on the post
                const postRef = doc(db, 'posts', postId);
                await updateDoc(postRef, {
                    commentCount: increment(-1)
                });

                // 3. Update local state
                if (this.commentsMap[postId]) {
                    this.commentsMap[postId] = this.commentsMap[postId].filter(c => c.id !== commentId);
                }

                const post = this.posts.find(p => p.id === postId);
                if (post && post.commentCount > 0) {
                    post.commentCount--;
                }

                return true;
            } catch (error) {
                console.error('Error deleting comment:', error);
                return false;
            }
        },

        async deletePost(postId: string): Promise<boolean> {
            try {
                const { $firebaseFirestore, $firebaseStorage } = useNuxtApp();
                const db = $firebaseFirestore as Firestore;
                const storage = $firebaseStorage as FirebaseStorage;

                const postIndex = this.posts.findIndex(p => p.id === postId);
                if (postIndex === -1) return false;
                const post = this.posts[postIndex];

                // 1. Delete the image from Storage if it exists and is a Firebase Storage URL
                if (post.imageURL && post.imageURL.includes('firebasestorage.googleapis.com')) {
                    try {
                        // Extract the path from the URL.
                        // Format: https://firebasestorage.googleapis.com/v0/b/.../o/posts%2F169..._image.jpg?alt=...
                        const urlObj = new URL(post.imageURL);
                        const pathParts = urlObj.pathname.split('/o/');
                        if (pathParts.length > 1) {
                            const filePath = decodeURIComponent(pathParts[1]);
                            const fileRef = storageRef(storage, filePath);
                            await deleteObject(fileRef);
                        }
                    } catch (storageError) {
                        console.error('Failed to delete image from storage (proceeding with post deletion):', storageError);
                    }
                }

                // 2. Delete all comments associated with the post
                const commentsRef = collection(db, 'comments');
                const commentsQuery = query(commentsRef, where('postId', '==', postId));
                const commentsSnapshot = await getDocs(commentsQuery);
                const commentDeletePromises = commentsSnapshot.docs.map(d => deleteDoc(d.ref));
                await Promise.all(commentDeletePromises);

                // 3. Delete all likes associated with the post
                const likesRef = collection(db, 'likes');
                const likesQuery = query(likesRef, where('postId', '==', postId));
                const likesSnapshot = await getDocs(likesQuery);
                const likeDeletePromises = likesSnapshot.docs.map(d => deleteDoc(d.ref));
                await Promise.all(likeDeletePromises);

                // 4. Delete the post document itself
                await deleteDoc(doc(db, 'posts', postId));

                // 5. Update local state
                this.posts.splice(postIndex, 1);
                delete this.commentsMap[postId];

                return true;
            } catch (error) {
                console.error('Error deleting post:', error);
                return false;
            }
        }
    }
});
