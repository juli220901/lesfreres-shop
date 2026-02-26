<template>
  <AuthFormLayout>
    <div v-if="isLoggedIn">
      <h1>Sie sind eingeloggt!</h1>
      <p style="margin-bottom: 30px;">Willkommen zurück!</p>
      <button @click="handleSignOut">Log out</button>
    </div>

    <div v-else>
      <h1>Einloggen</h1>
      <input class="inputAuth" type="text" placeholder="Email" v-model="email" />
      <input class="inputAuth" type="password" placeholder="Passwort" v-model="password" />
      <p v-if="errMsg" class="error-message">{{ errMsg }}</p>
      <button @click="login">Einloggen</button>
      <button @click="signInWithGoogle">Anmeldung via Google</button>
      <router-link to="/registrieren" class="register-link">Neu Registrieren</router-link>
      <p class="privacy-text">
        Durch die Registrierung stimmen Sie unserer
        <router-link to="/datenschutz">Datenschutzerklärung</router-link> zu und bestätigen,
        dass Ihre Daten gemäß dieser Richtlinie verarbeitet werden.
      </p>
    </div>
  </AuthFormLayout>
</template>

<script setup lang="ts">
import { useHead } from 'nuxt/app';
import { ref, onMounted } from 'vue';
import AuthFormLayout from '~/components/AuthFormLayout.vue';
import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';
import { useRouter } from 'vue-router';

useHead({
  title: 'Log In | Les Freres - Individuelle Ketten selbst gestalten',
  meta: [
    { name: 'description', content: 'Loggen Sie sich ein bei Les Freres, um Ihre personalisierten Ketten zu speichern und wieder aufrufen zu können. Einfache Anmeldung mit E-Mail oder Google.' },
    { name: 'keywords', content: 'Les Freres, Login, Einloggen, Individuelle Ketten, Google Login' },
  ],
});

const router = useRouter();
const email = ref('');
const password = ref('');
const errMsg = ref<string | null>(null);
const isLoggedIn = ref(false);

// getAuth() with no args = default Firebase app (initialized by firebase.client.ts plugin).
// Safe inside functions – just never call it at module level (SSR crash).

const login = async () => {
  errMsg.value = null;
  try {
    await signInWithEmailAndPassword(getAuth(), email.value, password.value);
    router.push('/gespeicherte-ketten');
  } catch (error: any) {
    console.error('Login error:', error);
    switch (error.code) {
      case 'auth/invalid-email':
        errMsg.value = 'Ungültige E-Mail'; break;
      case 'auth/user-not-found':
      case 'auth/invalid-credential':
        errMsg.value = 'E-Mail oder Passwort falsch'; break;
      case 'auth/wrong-password':
        errMsg.value = 'Falsches Passwort'; break;
      default:
        errMsg.value = `Fehler: ${error.message || error.code || 'Unbekannt'}`;
    }
  }
};

const signInWithGoogle = async () => {
  errMsg.value = null;
  try {
    await signInWithPopup(getAuth(), new GoogleAuthProvider());
    router.push('/gespeicherte-ketten');
  } catch (error: any) {
    console.error('Google login error:', error);
    errMsg.value = error.message || 'Google-Login fehlgeschlagen';
  }
};

onMounted(() => {
  onAuthStateChanged(getAuth(), (user) => {
    isLoggedIn.value = !!user;
  });
});

const handleSignOut = () => {
  signOut(getAuth()).then(() => { isLoggedIn.value = false; });
};
</script>

<style scoped lang="scss">
.register-link {
  display: inline-block;
  margin: 10px 0;
  text-decoration: none;
  color: #007bff;

  &:hover {
    text-decoration: underline;
  }
}

.privacy-text {
  margin-top: 20px;
  font-size: 0.9rem;
  color: #666;

  a {
    color: #007bff;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }
}
</style>
