<template>
  <div class="containerLogIn">
    <title>Log In</title>
    <div class="content" v-if="isLoggedIn">
      <div class="logged-in-message">
        <h1>Sie sind eingeloggt!</h1>
        <p style="margin-bottom: 30px;">Willkommen zurück!</p>
        <button @click="handleSignOut">log out</button>
        <button @click="resetIt">test</button>

      </div>
    </div>


    <div v-else>
      <div class="content">
        <h1>Einloggen</h1>
        <p><input class="inputOnly" type="text" placeholder="Email" v-model="email" /></p>
        <p><input class="inputOnly" type="password" placeholder="Passwort" v-model="password" /></p>
        <p v-if="errMsg">{{ errMsg }}</p>
        <button @click="login">Einloggen</button>
        <p><button @click="signInWithGoogle">Anmeldung via Google</button></p>
        <p><button> <router-link to="/RegisterPage">Neu Registrieren</router-link></button>
        </p>
        <button @click="handleSignOut" v-if="isLoggedIn">log out</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

// Importiere die `getFirestore()` Funktion für den Firestore-Datenbankzugriff

import { useRouter } from 'vue-router'; // Importiere useRouter

const router = useRouter(); // Erhalte die router-Instanz
const newPassword = ref('');
const repeatPassword = ref('');
const email = ref('');
const password = ref('');
const errMsg = ref(null);
const isLoggedIn = ref(false);

const auth = getAuth(); // Verwende die `getAuth()` Funktion

const resetIt = async () => {
  let user = auth.currentUser.uid;
  let getNewPassword = "test420"

  // console.log(user, getNewPassword)
  await auth.currentUser.updatePassword(getNewPassword).then(() => {
    console.log('It works!')
  }).catch(() => {
    console.log(error)
  });
}

const login = () => {
  signInWithEmailAndPassword(auth, email.value, password.value)
    .then(() => {
      console.log('Erfolgreich eingelogt');
      console.log(auth.currentUser.uid);

      router.push('/SavedPage');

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
      console.log('Erfolgreich eingelogt mit Google');
      // router.push({ name: 'savedKetten' });
    })
    .catch((error) => {
      console.log('error ' + error.code);
      alert(error.message);
    });
};

onMounted(() => {
  onAuthStateChanged(auth, (user) => {
    isLoggedIn.value = user;
  });
});

const handleSignOut = () => {
  signOut(auth)
    .then(() => {
      // router.push({ name: 'main' });
    });
};

</script>

<style scoped lang="scss">
.containerLogIn {
  display: grid;
  place-items: center;
}

.content {
  text-align: center;
  /* Optional: Text horizontal zentrieren */
}

.login-status {
  text-align: center;
  margin-top: 50px;
}
</style>