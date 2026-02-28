<template>
  <div class="comments-section">
    <div class="comments-list">
      <div v-if="loadingComments" class="loading-state">Lade Kommentare...</div>

      <div v-else-if="!comments || comments.length === 0" class="empty-state">
        Noch keine Kommentare. Sei der Erste!
      </div>

      <div v-else class="comment-item" v-for="comment in comments" :key="comment.id">
        <div class="comment-body">
          <span class="comment-username">{{ comment.authorUsername }}</span>
          <span class="comment-text">{{ comment.text }}</span>
        </div>
        <button v-if="currentUserId === comment.authorId" class="comment-delete-btn"
          @click="confirmDeleteComment(comment.id)" title="Kommentar löschen">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" class="bi bi-x"
            viewBox="0 0 16 16">
            <path
              d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z" />
          </svg>
        </button>
      </div>
    </div>

    <div class="comment-input-area">
      <input v-model="newComment" type="text" class="comment-input" placeholder="Kommentar hinzufügen..."
        @keyup.enter="submitComment" :disabled="isSubmitting" />
      <button class="comment-submit-btn" @click="submitComment" :disabled="!newComment.trim() || isSubmitting">
        Senden
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useFeedStore } from '~/stores/feed';
import { getAuth } from 'firebase/auth';
import { useNuxtApp } from '#app';
import { doc, getDoc, Firestore } from 'firebase/firestore';

const props = defineProps<{
  postId: string;
}>();

const emit = defineEmits(['require-login']);

const feedStore = useFeedStore();
const { $firebaseFirestore } = useNuxtApp();

const loadingComments = ref(true);
const newComment = ref('');
const isSubmitting = ref(false);

const comments = computed(() => {
  return feedStore.commentsMap[props.postId] || [];
});

const currentUserId = ref<string | null>(null);

onMounted(async () => {
  const auth = getAuth();
  // Set current user id for delete button visibility
  auth.onAuthStateChanged((user) => {
    currentUserId.value = user ? user.uid : null;
  });

  loadingComments.value = true;
  await feedStore.fetchComments(props.postId);
  loadingComments.value = false;
});

const confirmDeleteComment = async (commentId: string) => {
  if (confirm('Möchtest du diesen Kommentar löschen?')) {
    await feedStore.deleteComment(commentId, props.postId);
  }
};

const submitComment = async () => {
  if (!newComment.value.trim() || isSubmitting.value) return;

  const auth = getAuth();
  const user = auth.currentUser;

  if (!user) {
    emit('require-login');
    return;
  }

  isSubmitting.value = true;

  // We need the username. Let's fetch it from the users collection if we don't have it cached.
  // First, check profile in firestore.
  try {
    const db = $firebaseFirestore as Firestore;
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    let username = user.displayName || 'User';

    if (userDoc.exists() && userDoc.data().displayUsername) {
      username = userDoc.data().displayUsername;
    } else if (userDoc.exists() && userDoc.data().username) {
      username = userDoc.data().username;
    }

    const success = await feedStore.addComment(props.postId, user.uid, username, newComment.value.trim());
    if (success) {
      newComment.value = '';
    }
  } catch (err) {
    console.error("Error submitting comment", err);
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
.comments-section {
  padding: 12px 16px;
  background-color: #fafafa;
}

.comments-list {
  max-height: 250px;
  overflow-y: auto;
  margin-bottom: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.comment-item {
  font-size: 14px;
  line-height: 1.4;
  word-break: break-word;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}

.comment-body {
  flex: 1;
}

.comment-username {
  font-weight: 600;
  margin-right: 6px;
  color: #333;
}

.comment-text {
  color: #444;
}

.comment-delete-btn {
  background: none;
  border: none;
  color: #adb5bd;
  cursor: pointer;
  padding: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  margin-top: 2px;
  flex-shrink: 0;
  transition: all 0.2s;
}

.comment-delete-btn:hover {
  background: #f8d7da;
  color: #dc3545;
}

.loading-state,
.empty-state {
  font-size: 13px;
  color: #888;
  padding: 8px 0;
  text-align: center;
}

.comment-input-area {
  display: flex;
  gap: 8px;
  border-top: 1px solid #eee;
  padding-top: 12px;
}

.comment-input {
  flex: 1;
  border: 1px solid #ddd;
  border-radius: 20px;
  padding: 8px 16px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}

.comment-input:focus {
  border-color: #999;
}

.comment-submit-btn {
  background: none;
  border: none;
  color: #007bff;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  padding: 0 8px;
}

.comment-submit-btn:disabled {
  color: #ccc;
  cursor: default;
}
</style>
