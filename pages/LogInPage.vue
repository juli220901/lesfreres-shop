<template>
  <div class="containerLogIn">
    <div class="content" v-if="isLoggedIn">
      <div class="logged-in-message">
        <h1>Sie sind eingeloggt!</h1>
        <p style="margin-bottom: 30px;">Willkommen zurück!</p>
        <button class="button" @click="handleSignOut">log out</button>
      </div>
    </div>


    <div v-else>
      <div class="content">
        <h1>Einloggen</h1>
        <p><input class="input" type="text" placeholder="Email" v-model="email" /></p>
        <p><input class="input" type="password" placeholder="Passwort" v-model="password" /></p>
        <p v-if="errMsg">{{ errMsg }}</p>
        <button class="button" @click="login">Einloggen</button>
        <p><button class="button" @click="signInWithGoogle">Anmeldung via Google</button></p>
        <p><button class="button"> <router-link to="/RegisterPage" class="link">Neu Registrieren</router-link></button>
        </p>
        <button class="button" @click="handleSignOut" v-if="isLoggedIn">log out</button>
      </div>
    </div>
  </div>
</template>
  
<script setup>
import { ref, onMounted } from 'vue';
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

// Importiere die `getFirestore()` Funktion für den Firestore-Datenbankzugriff
import { getFirestore } from 'firebase/firestore';
import { firebaseFirestore } from '~/plugins/firebase';
import { useRouter } from 'vue-router'; // Importiere useRouter


const router = useRouter(); // Erhalte die router-Instanz

const email = ref('');
const password = ref('');
const errMsg = ref(null);
const isLoggedIn = ref(false);

const auth = getAuth(); // Verwende die `getAuth()` Funktion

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
  
<style scoped>
.button {
  font-family: Times New Roman, serif;
  color: black;

  font-size: medium;
  border: 2px solid black;
  background-color: white;
  border-radius: 5px;
  /* Abgerundete Ecken */
}

.input {
  font-family: Times New Roman, serif;

  font-size: medium;

  border: 2px solid black;
  background-color: white;
  border-radius: 5px;
  /* Abgerundete Ecken */
}

.containerLogIn {
  display: grid;
  place-items: center;
}

.content {
  text-align: center;
  /* Optional: Text horizontal zentrieren */
}

.link {
  text-decoration: none;
  /* Entfernt das Unterstreichen */
  color: black;
}

.login-status {
  text-align: center;
  margin-top: 50px;
}

.logged-in-message h1,
.logged-out-message h1 {
  color: #333;
  font-size: 24px;
}


.logged-out-message {
  /* Rote Farbe für Fehlermeldung */
  color: red;
}
</style>