<template>
  <div class="container">
    <div class="content">      <h1>Account erstellen</h1>
      <p><input class="input" type="text" placeholder="Email" v-model="email" /></p>
      <p><input class="input" type="password" placeholder="Passwort" v-model="password" /></p>
      <p><button class="button" @click="register">Abschicken</button></p>
      <p><button class="button" @click="signInWithGoogle">Registrieren mit Google</button></p>
    </div>
  </div>
</template>
  
  <script setup>
  import { ref } from 'vue'; 
  import { getAuth, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
  import { getFirestore } from 'firebase/firestore';
  import firebaseFirestore from '~/firebase/init.js'; // Importiere deine Firestore-Instanz
  import { useRouter } from 'vue-router'; // Importiere useRouter


  const router = useRouter(); // Erhalte die router-Instanz

  
  const email = ref('');
  const password = ref('');
  
  const register = () => {
    createUserWithEmailAndPassword(getAuth(), email.value, password.value)
      .then(() => {
        console.log('Erfolgreich registriert');
        router.push('/SavedPage');
      })
      .catch((error) => {
        console.error('Fehler bei der Registrierung:', error.code);
        alert(error.message);
      });
  };
  
  const signInWithGoogle = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(getAuth(), provider)
      .then(() => {
        console.log('Erfolgreich registriert');
        router.push('/SavedPage');
      })
      .catch((error) => {
        console.error('Fehler bei der Google-Anmeldung:', error.code);
        alert(error.message);
      });
  };
  </script>
  
  <style scoped>
  .button {
    font-size: small;
    border: 2px solid black;
    background-color: white;
    border-radius: 5px; /* Abgerundete Ecken */
  }
  
  .input {
    border: 2px solid black;
    background-color: white;
    border-radius: 5px; /* Abgerundete Ecken */
  }

  .container {
    display: grid;
    place-items: center;
  }

  .content {
    text-align: center; /* Optional: Text horizontal zentrieren */
  }
  </style>
  