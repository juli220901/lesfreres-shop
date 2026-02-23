<template>
  <AuthFormLayout>
    <div>
      <h1>Account erstellen</h1>
      <input class="inputAuth" type="text" placeholder="Email" v-model="email" />
      <input class="inputAuth" type="password" placeholder="Passwort" v-model="password" />
      <input class="inputAuth" type="password" placeholder="Passwort bestätigen" v-model="confirmPassword" />
      <button @click="register">Registrieren via Email</button>
      <button @click="signInWithGoogle">Registrieren mit Google</button>
      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    </div>
  </AuthFormLayout>
</template>

<script setup>
// Verwenden von useHead für SEO-Optimierung in Nuxt3
import { useHead } from 'nuxt/app';
import { ref } from 'vue';
import AuthFormLayout from '~/components/AuthFormLayout.vue';
import {
  getAuth,
  createUserWithEmailAndPassword,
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

const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const errorMessage = ref('');

const register = () => {
  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'Die Passwörter stimmen nicht überein.';
    return;
  }

  createUserWithEmailAndPassword(getAuth(), email.value, password.value)
    .then(() => {
      console.log('Erfolgreich registriert');
      router.push('/gespeicherte-ketten');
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
  signInWithPopup(getAuth(), provider)
    .then(() => {
      console.log('Erfolgreich registriert');
      router.push('/gespeicherte-ketten');
    })
    .catch((error) => {
      console.error('Fehler bei der Google-Anmeldung:', error.code);
      errorMessage.value = 'Fehler bei der Anmeldung. Bitte versuchen Sie es erneut.';
    });
};
</script>


