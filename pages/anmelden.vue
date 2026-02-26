<template>
  <AuthFormLayout>
    <div v-if="isLoggedIn">
      <h1>Sie sind eingeloggt!</h1>
      <p style="margin-bottom: 30px;">Willkommen zurück!</p>
      <button @click="handleSignOut">Log out</button>
    </div>

    <div v-else-if="showRegistrationSuccess" class="success-view">
      <div class="success-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" fill="currentColor"
          class="bi bi-envelope-check-fill" viewBox="0 0 16 16">
          <path
            d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414.05 3.555ZM0 4.697v7.104l5.803-3.558L0 4.697ZM6.761 8.83l-6.57 4.026A2 2 0 0 0 2 14h6.256A4.493 4.493 0 0 1 8 12.5a4.49 4.49 0 0 1 .806-2.634L8.844 8.83l-.683.42a.5.5 0 0 1-.522 0l-.878-.542ZM16 4.697v4.974A4.491 4.491 0 0 0 12.5 8a4.49 4.49 0 0 0-1.965.45l-.333-.204L16 4.697Z" />
          <path
            d="M16 12.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Zm-1.993-1.679a.5.5 0 0 0-.686.172l-1.17 1.95-.547-.547a.5.5 0 0 0-.708.708l.774.773a.75.75 0 0 0 1.174-.144l1.335-2.226a.5.5 0 0 0-.172-.686Z" />
        </svg>
      </div>
      <h2>Registrierung erfolgreich!</h2>
      <div class="success-text">
        <p>Wir haben Ihnen einen Bestätigungslink per E-Mail gesendet.</p>
        <p class="secondary-text">Bitte überprüfen Sie Ihr Postfach und klicken Sie auf den Link, um Ihr Konto zu
          aktivieren.</p>
        <p class="spam-hint">Hinweis: Bitte sehen Sie auch in Ihrem Spam-Ordner nach.</p>
      </div>
      <button @click="showRegistrationSuccess = false" class="login-button">Zurück zum Login</button>
    </div>

    <div v-else>
      <h1>Einloggen</h1>
      <input class="inputAuth" type="text" placeholder="Email" v-model="email" />
      <input class="inputAuth" type="password" placeholder="Passwort" v-model="password" />
      <p v-if="errMsg" class="error-message">{{ errMsg }}</p>
      <button @click="login">Einloggen</button>
      <button @click="signInWithGoogle" class="secondary">Anmeldung via Google</button>
      <div class="auth-links">
        <router-link to="/registrieren" class="register-link">Neu Registrieren</router-link>
        <button class="link-button" @click="handleForgotPassword">Passwort vergessen?</button>
      </div>
      <p v-if="successMsg" class="success-message">{{ successMsg }}</p>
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
import { ref, onMounted, watch } from 'vue';
import AuthFormLayout from '~/components/AuthFormLayout.vue';
import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { useRouter, useRoute } from 'vue-router';

useHead({
  title: 'Log In | Les Freres - Individuelle Ketten selbst gestalten',
  meta: [
    { name: 'description', content: 'Loggen Sie sich ein bei Les Freres, um Ihre personalisierten Ketten zu speichern und wieder aufrufen zu können. Einfache Anmeldung mit E-Mail oder Google.' },
    { name: 'keywords', content: 'Les Freres, Login, Einloggen, Individuelle Ketten, Google Login' },
  ],
});

const router = useRouter();
const route = useRoute();
const email = ref('');
const password = ref('');
const errMsg = ref<string | null>(null);
const successMsg = ref<string | null>(null);
const isLoggedIn = ref(false);
const showRegistrationSuccess = ref(route.query.registered === 'true');

watch(() => route.query.registered, (newVal) => {
  if (newVal === 'true') {
    showRegistrationSuccess.value = true;
  }
});

// getAuth() with no args = default Firebase app (initialized by firebase.client.ts plugin).
// Safe inside functions – just never call it at module level (SSR crash).

const login = async () => {
  errMsg.value = null;
  successMsg.value = null;
  try {
    const userCredential = await signInWithEmailAndPassword(getAuth(), email.value, password.value);
    const user = userCredential.user;

    if (!user.emailVerified) {
      errMsg.value = 'Bitte bestätigen Sie zuerst Ihre E-Mail-Adresse.';
      await signOut(getAuth());
      return;
    }

    router.push('/account');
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
    router.push('/account');
  } catch (error: any) {
    console.error('Google login error:', error);
    errMsg.value = error.message || 'Google-Login fehlgeschlagen';
  }
};

const handleForgotPassword = async () => {
  if (!email.value) {
    errMsg.value = 'Bitte geben Sie Ihre E-Mail-Adresse ein.';
    return;
  }
  errMsg.value = null;
  successMsg.value = null;
  try {
    await sendPasswordResetEmail(getAuth(), email.value);
    successMsg.value = 'E-Mail zum Zurücksetzen des Passworts wurde gesendet.';
  } catch (error: any) {
    console.error('Password reset error:', error);
    errMsg.value = 'Fehler beim Senden der E-Mail. Bitte überprüfen Sie Ihre E-Mail-Adresse.';
  }
};

onMounted(() => {
  console.log('Anmelden Page Mounted, Query:', route.query);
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

.auth-links {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  margin: 10px 0;
}

.link-button {
  background: none;
  border: none;
  color: #007bff;
  text-decoration: none;
  cursor: pointer;
  padding: 0;
  font-size: inherit;
  font-family: inherit;

  &:hover {
    text-decoration: underline;
  }
}

.success-message {
  color: green;
  margin-top: 10px;
}

.success-view {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 20px 0;

  h2 {
    margin: 20px 0;
    font-size: 1.5rem;
    font-weight: bold;
  }
}

.success-icon {
  color: #28a745;
  margin-bottom: 10px;
}

.success-text {
  margin-bottom: 30px;

  p {
    margin: 10px 0;
  }

  .secondary-text {
    color: #6c757d;
    font-size: 0.95rem;
  }

  .spam-hint {
    color: #fd7e14;
    font-weight: bold;
    font-size: 0.85rem;
    margin-top: 15px;
  }
}

.login-button {
  width: 100%;
  padding: 12px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.2s;

  &:hover {
    background-color: #0056b3;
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
