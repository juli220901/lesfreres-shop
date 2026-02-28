<template>
  <div class="inspiration-page">
    <div class="page-header">
      <h1>Inspiration</h1>
      <p>Entdecke Ketten-Designs aus der Community</p>
    </div>

    <div v-if="feedStore.loadingPosts" class="loading-state">
      <p>Posts werden geladen...</p>
    </div>

    <div v-else-if="feedStore.posts.length === 0" class="empty-state">
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" class="bi bi-images" viewBox="0 0 16 16">
        <path d="M4.502 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/>
        <path d="M14.002 13a2 2 0 0 1-2 2h-10a2 2 0 0 1-2-2V5A2 2 0 0 1 2 3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-1.998 2zM14 2H4a1 1 0 0 0-1 1h9.002a2 2 0 0 1 2 2v7A1 1 0 0 0 15 11V3a1 1 0 0 0-1-1zM2.002 4a1 1 0 0 0-1 1v8l2.646-2.354a.5.5 0 0 1 .63-.062l2.66 1.773 3.71-3.71a.5.5 0 0 1 .577-.094l1.777 1.947V5a1 1 0 0 0-1-1h-10z"/>
      </svg>
      <p>Noch keine Posts hier. Schau später wieder vorbei!</p>
    </div>

    <div v-else class="feed-container">
      <PostCard 
        v-for="post in feedStore.posts" 
        :key="post.id" 
        :post="post" 
        :currentUserId="currentUserId"
        @require-login="promptLogin"
      />
    </div>

    <!-- Login Modal/Alert overlay -->
    <div v-if="showingLoginPrompt" class="modal-overlay" @click.self="showingLoginPrompt = false">
      <div class="modal-content">
        <h3>Anmelden erforderlich</h3>
        <p>Bitte melden Sie sich an, um Ketten zu liken oder zu kommentieren.</p>
        <div class="modal-actions">
          <button class="btn btn-secondary" @click="showingLoginPrompt = false">Abbrechen</button>
          <button class="btn btn-primary" @click="goToLogin">Zum Login</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useHead } from 'nuxt/app';
import { useRouter } from 'vue-router';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { useFeedStore } from '~/stores/feed';
import PostCard from '~/components/feed/PostCard.vue';

useHead({
  title: 'Inspiration | Les Freres - Community Ketten',
  meta: [
    { name: 'description', content: 'Entdecke individuelle Ketten-Designs aus unserer Community. Lass dich inspirieren, like deine Favoriten und diskutiere mit.' }
  ]
});

const feedStore = useFeedStore();
const router = useRouter();
const auth = getAuth();

const currentUserId = ref<string | null>(null);
const showingLoginPrompt = ref(false);

let authUnsubscribe: (() => void) | null = null;

onMounted(async () => {
  await feedStore.fetchPosts();
  
  authUnsubscribe = onAuthStateChanged(auth, (user) => {
    if (user && user.emailVerified) {
      currentUserId.value = user.uid;
      feedStore.checkUserLikes(user.uid);
    } else {
      currentUserId.value = null;
      feedStore.checkUserLikes(''); // clear likes mapping
    }
  });
});

onUnmounted(() => {
  if (authUnsubscribe) {
    authUnsubscribe();
  }
});

const promptLogin = () => {
  showingLoginPrompt.value = true;
};

const goToLogin = () => {
  showingLoginPrompt.value = false;
  router.push('/anmelden');
};
</script>

<style scoped lang="scss">
@use '~/style.scss' as style;

.inspiration-page {
  max-width: 600px;
  margin: 0 auto;
  padding: 24px 16px;
  min-height: 80vh;
}

.page-header {
  text-align: center;
  margin-bottom: 32px;
  
  h1 {
    font-size: 2.5rem;
    margin-bottom: 8px;
    font-weight: 700;
  }
  
  p {
    color: #666;
    font-size: 1.1rem;
  }
}

.loading-state, .empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 64px 0;
  color: #888;
  text-align: center;
  
  svg {
    margin-bottom: 16px;
    opacity: 0.5;
  }
  
  p {
    font-size: 1.2rem;
  }
}

.feed-container {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
}

.modal-content {
  background: white;
  padding: 24px;
  border-radius: 12px;
  max-width: 90%;
  width: 400px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  
  h3 {
    margin-top: 0;
    margin-bottom: 12px;
  }
  
  p {
    color: #666;
    margin-bottom: 24px;
    line-height: 1.5;
  }
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.btn {
  padding: 8px 16px;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  font-size: 14px;
}

.btn-secondary {
  background: #f0f0f0;
  color: #333;
}

.btn-primary {
  background: #000;
  color: white;
}
</style>
