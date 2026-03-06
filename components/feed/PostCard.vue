<template>
  <div class="post-card">
    <!-- Header -->
    <div class="post-header">
      <div class="author-info">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" class="bi bi-person-circle"
          viewBox="0 0 16 16">
          <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
          <path fill-rule="evenodd"
            d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z" />
        </svg>
        <span class="author-username">{{ post.authorUsername }}</span>
      </div>
      <!-- Author Right Side (Time and Delete) -->
      <div class="header-right">
        <span class="post-time">{{ formattedTime }}</span>
        <button v-if="currentUserId === post.authorId" class="delete-btn" @click="confirmDeletePost"
          title="Post löschen">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3"
            viewBox="0 0 16 16">
            <path
              d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5ZM11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H2.506a.58.58 0 0 0-.01 0H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1h-.995a.59.59 0 0 0-.01 0H11Zm1.814 1-0.84 10.513c-.012.152-.14.275-.293.275H4.885a.294.294 0 0 1-.293-.275L3.186 3.5h9.628ZM8 5.5a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0v-6a.5.5 0 0 1 .5-.5Zm-2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0v-6a.5.5 0 0 1 .5-.5Zm5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0v-6a.5.5 0 0 1 .5-.5Z" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Image area -->
    <div class="post-image-container" @click="handleImageClick">
      <img :src="post.imageURL" class="post-image" alt="Postbild" />

      <!-- Double tap heart animation overlay -->
      <transition name="heart-bounce">
        <div v-if="showHeartAnim" class="heart-overlay">
          <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" fill="white" class="bi bi-heart-fill"
            viewBox="0 0 16 16">
            <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z" />
          </svg>
        </div>
      </transition>
    </div>

    <!-- Actions -->
    <div class="post-actions">
      <!-- Like Button -->
      <button class="action-btn" @click="toggleLike" :disabled="isLiking">
        <svg v-if="post.likedByCurrentUser" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="red"
          class="bi bi-heart-fill" viewBox="0 0 16 16">
          <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" class="bi bi-heart"
          viewBox="0 0 16 16">
          <path
            d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01L8 2.748zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143c.06.055.119.112.176.171a3.12 3.12 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15z" />
        </svg>
        <span class="action-count">{{ post.likeCount }}</span>
      </button>

      <!-- Comment Button -->
      <button class="action-btn" @click="toggleComments">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" class="bi bi-chat"
          viewBox="0 0 16 16">
          <path
            d="M2.678 11.894a1 1 0 0 1 .287.801 10.97 10.97 0 0 1-.398 2c1.395-.323 2.247-.697 2.634-.893a1 1 0 0 1 .71-.074A8.06 8.06 0 0 0 8 14c3.996 0 7-2.807 7-6 0-3.192-3.004-6-7-6S1 4.808 1 8c0 1.468.617 2.83 1.678 3.894zM1 8C1 4.25 4.135 1 8 1s7 3.25 7 7-3.135 7-7 7a9.06 9.06 0 0 1-2.347-.306c-.52.263-1.639.742-3.468 1.105a.5.5 0 0 1-.632-.683 5.96 5.96 0 0 0 .39-1.907c-.1-.2-.19-.408-.27-.616C1.4 11.235 1 9.68 1 8z" />
        </svg>
        <span class="action-count">{{ post.commentCount }}</span>
      </button>
    </div>

    <!-- Caption -->
    <div v-if="post.caption" class="post-caption">
      <span class="caption-username">{{ post.authorUsername }}</span>
      <span>{{ post.caption }}</span>
    </div>

    <!-- Comments Section -->
    <div v-if="showingComments" class="comments-section-wrapper">
      <CommentSection :postId="post.id" @require-login="emit('require-login')" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useFeedStore, type FeedPost } from '~/stores/feed';
import { useDotsStore } from '~/stores/dots';
import CommentSection from './CommentSection.vue';

const props = defineProps<{
  post: FeedPost;
  currentUserId: string | null;
}>();

const emit = defineEmits(['require-login']);

const feedStore = useFeedStore();
const dotsStore = useDotsStore();
const router = useRouter();

const showHeartAnim = ref(false);
const isLiking = ref(false);
const showingComments = ref(false);

const formattedTime = computed(() => {
  if (!props.post.timestamp) return '';
  const date = new Date(props.post.timestamp);
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    const hours = Math.floor(diffInMs / (1000 * 60 * 60));
    if (hours === 0) {
      const minutes = Math.floor(diffInMs / (1000 * 60));
      return `Vor ${minutes} Min.`;
    }
    return `Vor ${hours} Std.`;
  } else if (diffDays < 7) {
    return `Vor ${diffDays} Tg.`;
  }
  return date.toLocaleDateString('de-DE');
});

const toggleLike = async () => {
  if (!props.currentUserId) {
    emit('require-login');
    return;
  }
  isLiking.value = true;
  await feedStore.toggleLike(props.post.id, props.currentUserId);
  isLiking.value = false;
};

const handleDoubleTap = () => {
  if (!props.currentUserId) {
    emit('require-login');
    return;
  }
  showHeartAnim.value = true;
  setTimeout(() => {
    showHeartAnim.value = false;
  }, 1000);

  if (!props.post.likedByCurrentUser) {
    toggleLike();
  }
};

let clickTimeout: any = null;

const handleImageClick = () => {
  if (clickTimeout) {
    // Es ist ein Doppelklick
    clearTimeout(clickTimeout);
    clickTimeout = null;
    handleDoubleTap();
  } else {
    // Es ist der erste Klick. Warten, ob ein zweiter folgt.
    clickTimeout = setTimeout(() => {
      clickTimeout = null;
      openEditor();
    }, 250); // 250ms Zeitfenster für Doppelklick
  }
};

const openEditor = () => {
  if (props.post.chainDots && props.post.chainDots.length > 0) {
    const totalLength = props.post.chainDots.reduce((acc, dot) => acc + (dot.length || 0), 0);
    // Track the original author so they get store credit, but don't track it if the current user views their own chain
    const inspirationAuthorId = (props.currentUserId && props.currentUserId !== props.post.authorId) ? props.post.authorId : null;
    dotsStore.setDots(props.post.chainDots as any, totalLength, props.post.closureType || 'silver', inspirationAuthorId);
    if (props.post.caption) {
      dotsStore.setSaveName(props.post.caption);
    }
    router.push({ path: '/editor' });
  }
};

const toggleComments = () => {
  showingComments.value = !showingComments.value;
};

const confirmDeletePost = async () => {
  if (confirm('Möchtest du diesen Post wirklich endgültig löschen?')) {
    await feedStore.deletePost(props.post.id);
  }
};
</script>

<style scoped>
.post-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  margin-bottom: 24px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.post-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
}

.author-info {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #333;
}

.author-username {
  font-weight: 600;
  font-size: 15px;
}

.post-time {
  font-size: 13px;
  color: #888;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.delete-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: #adb5bd;
  padding: 4px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;

  &:hover {
    color: #dc3545;
    background-color: #f8d7da;
  }
}

.post-image-container {
  position: relative;
  width: 100%;
  background-color: #f8f8f8;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.post-image {
  width: 100%;
  max-height: 600px;
  object-fit: contain;
}

.heart-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
  filter: drop-shadow(0 0 10px rgba(0, 0, 0, 0.3));
}

.heart-bounce-enter-active {
  animation: bounce-in 0.5s;
}

.heart-bounce-leave-active {
  animation: bounce-in 0.5s reverse;
}

@keyframes bounce-in {
  0% {
    transform: translate(-50%, -50%) scale(0);
    opacity: 0;
  }

  50% {
    transform: translate(-50%, -50%) scale(1.2);
    opacity: 1;
  }

  100% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
}

.post-actions {
  display: flex;
  gap: 16px;
  padding: 12px 16px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  cursor: pointer;
  color: #333;
  padding: 0;
  transition: opacity 0.2s;
}

.action-btn:hover {
  opacity: 0.7;
}

.action-btn:disabled {
  opacity: 0.5;
  cursor: default;
}

.action-count {
  font-size: 15px;
  font-weight: 500;
}

.post-caption {
  padding: 0 16px 12px;
  font-size: 14px;
  color: #333;
}

.caption-username {
  font-weight: 600;
  margin-right: 6px;
}

.comments-section-wrapper {
  border-top: 1px solid #f0f0f0;
}
</style>
