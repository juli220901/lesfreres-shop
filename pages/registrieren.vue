<template>
  <AuthFormLayout>
    <div>
      <h1>Account erstellen</h1>
      <input class="inputAuth" type="text" placeholder="Email" v-model="email" />
      <input class="inputAuth" type="text" placeholder="Benutzername" v-model="username"
        @input="checkUsernameAvailability" />
      <span v-if="usernameMessage" :class="{ 'error': !isUsernameAvailable, 'success': isUsernameAvailable }"
        style="font-size: 0.8rem; display: block; margin-bottom: 10px;">{{ usernameMessage }}</span>
      <input class="inputAuth" type="password" placeholder="Passwort" v-model="password" />
      <input class="inputAuth" type="password" placeholder="Passwort bestätigen" v-model="confirmPassword" />
      <button @click="register">Registrieren via Email</button>
      <button @click="signInWithGoogle" class="secondary">Registrieren mit Google</button>
      <div class="auth-links">
        <router-link to="/anmelden" class="register-link">Bereits ein Konto? Einloggen</router-link>
      </div>
      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    </div>
  </AuthFormLayout>
</template>

<script setup lang="ts">
// Verwenden von useHead für SEO-Optimierung in Nuxt3
import { useHead, useNuxtApp } from 'nuxt/app';
import { ref, onMounted } from 'vue';
import AuthFormLayout from '~/components/AuthFormLayout.vue';
import { collection, query, where, getDocs, doc, setDoc, Firestore } from 'firebase/firestore';
import {
  getAuth,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';
import { useRouter } from 'vue-router';

useHead({
  title: 'Registrieren | Les Freres - Individuelle Ketten selbst gestalten',
  meta: [
    {
      name: 'description',
      content:
        'Erstellen Sie ein Konto bei Les Freres, um Ihre personalisierten Ketten und Armbänder zu speichern. Schnelle Registrierung per E-Mail oder Google.',
    },
    {
      name: 'keywords',
      content: 'Les Freres, Registrierung, Account erstellen, Individuelle Ketten, Google Anmeldung',
    },
  ],
});

const router = useRouter();
let auth: any;

onMounted(() => {
  auth = getAuth();
});

const email = ref('');
const username = ref('');
const isUsernameAvailable = ref(false);
const usernameMessage = ref('');
let usernameCheckTimeout: any = null;

const password = ref('');
const confirmPassword = ref('');
const errorMessage = ref('');
const { $firebaseFirestore } = useNuxtApp();

const checkUsernameAvailability = () => {
  if (usernameCheckTimeout) clearTimeout(usernameCheckTimeout);

  const val = username.value.trim();
  if (val.length < 3) {
    isUsernameAvailable.value = false;
    usernameMessage.value = 'Der Benutzername muss mindestens 3 Zeichen haben.';
    return;
  }

  usernameMessage.value = 'Prüfe...';
  isUsernameAvailable.value = false;

  usernameCheckTimeout = setTimeout(async () => {
    try {
      const db = $firebaseFirestore as Firestore;
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('username', '==', val.toLowerCase()));
      const snap = await getDocs(q);

      if (snap.empty) {
        isUsernameAvailable.value = true;
        usernameMessage.value = 'Benutzername ist verfügbar.';
      } else {
        isUsernameAvailable.value = false;
        usernameMessage.value = 'Benutzername ist bereits vergeben.';
      }
    } catch (err) {
      console.error('Error checking username', err);
      usernameMessage.value = 'Fehler bei der Prüfung.';
    }
  }, 500);
};

const register = () => {
  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'Die Passwörter stimmen nicht überein.';
    return;
  }
  if (!username.value || username.value.length < 3) {
    errorMessage.value = 'Bitte geben Sie einen gültigen Benutzernamen ein.';
    return;
  }
  if (!isUsernameAvailable.value) {
    errorMessage.value = 'Der Benutzername ist nicht verfügbar.';
    return;
  }

  createUserWithEmailAndPassword(auth, email.value, password.value)
    .then(async (userCredential) => {
      console.log('Erfolgreich registriert');
      const user = userCredential.user;

      try {
        const db = $firebaseFirestore as Firestore;
        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          username: username.value.toLowerCase(),
          displayUsername: username.value,
          createdAt: new Date()
        });
      } catch (err) {
        console.error('Failed to save username to Firestore:', err);
      }

      sendEmailVerification(user).then(() => {
        signOut(auth).then(() => {
          router.push({ path: '/anmelden', query: { registered: 'true' } });
        }).catch(err => console.error('Sign out error:', err));
      }).catch((err) => {
        console.error('Email verification error:', err);
        errorMessage.value = 'Fehler beim Senden der Bestätigungs-E-Mail.';
      });
    })
    .catch((error) => {
      console.error('Fehler bei der Registrierung:', error.code);
      switch (error.code) {
        case 'auth/email-already-in-use':
          errorMessage.value = 'Diese E-Mail wird bereits verwendet.';
          break;
        case 'auth/invalid-email':
          errorMessage.value = 'Bitte geben Sie eine gültige E-Mail-Adresse ein.';
          break;
        case 'auth/weak-password':
          errorMessage.value = 'Das Passwort ist zu schwach. Bitte wählen Sie ein stärkeres Passwort.';
          break;
        default:
          errorMessage.value = 'Fehler bei der Registrierung. Bitte versuchen Sie es erneut.';
          break;
      }
    });
};

const signInWithGoogle = () => {
  const provider = new GoogleAuthProvider();
  signInWithPopup(auth, provider)
    .then(() => {
      console.log('Erfolgreich registriert via Google');
      router.push('/account');
    })
    .catch((error) => {
      console.error('Fehler bei der Google-Anmeldung:', error.code);
      errorMessage.value = 'Fehler bei der Anmeldung. Bitte versuchen Sie es erneut.';
    });
};
</script>

<style scoped lang="scss">
.error {
  color: red;
  margin-top: 10px;
}

.success {
  color: green;
}
</style>
