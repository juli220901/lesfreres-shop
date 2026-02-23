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

<script setup>
// Verwenden von useHead für SEO-Optimierung in Nuxt3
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
    {
      name: 'description',
      content:
        'Loggen Sie sich ein bei Les Freres, um Ihre personalisierten Ketten zu speichern und wieder aufrufen zu können. Einfache Anmeldung mit E-Mail oder Google.',
    },
    {
      name: 'keywords',
      content: 'Les Freres, Login, Einloggen, Individuelle Ketten, Google Login',
    },
  ],
});

const router = useRouter();
const email = ref('');
const password = ref('');
const errMsg = ref(null);
const isLoggedIn = ref(false);

const auth = getAuth();

const login = () => {
  signInWithEmailAndPassword(auth, email.value, password.value)
    .then(() => {
      console.log('Erfolgreich eingeloggt');
      router.push('/gespeicherte-ketten');
    })
    .catch((error) => {
      console.log('error ' + error.code);
      switch (error.code) {
        case 'auth/invalid-email':
          errMsg.value = 'Ungültige E-Mail';
          break;
        case 'auth/user-not-found':
          errMsg.value = 'Es wurde kein Konto mit dieser E-Mail gefunden';
          break;
        case 'auth/wrong-password':
          errMsg.value = 'Falsches Passwort';
          break;
        default:
          errMsg.value = 'E-Mail oder Passwort waren inkorrekt';
          break;
      }
    });
};

const signInWithGoogle = () => {
  const provider = new GoogleAuthProvider();
  signInWithPopup(auth, provider)
    .then(() => {
      console.log('Erfolgreich eingeloggt mit Google');
      router.push('/gespeicherte-ketten');
    })
    .catch((error) => {
      console.log('error ' + error.code);
      errMsg.value = error.message;
    });
};

onMounted(() => {
  onAuthStateChanged(auth, (user) => {
    isLoggedIn.value = !!user;
  });
});

const handleSignOut = () => {
  signOut(auth).then(() => {
    isLoggedIn.value = false;
  });
};
</script>

<style scoped lang="scss">
.register-link {
  display: inline-block;
  margin: 10px 0;
  text-decoration: none;
  color: #007bff;
}

.register-link:hover {
  text-decoration: underline;
}

.privacy-text {
  margin-top: 20px;
  font-size: 0.9rem;
  color: #666;
}

.privacy-text a {
  color: #007bff;
  text-decoration: none;
}

.privacy-text a:hover {
  text-decoration: underline;
}
</style>
