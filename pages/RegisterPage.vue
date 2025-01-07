<template>
  <title>Les Freres - Register | Individuelle Ketten selbst gestalten</title>

  <div class="containerReg" style="margin-bottom: 24%;">
    <div class="content">
      <h1>Account erstellen</h1>
      <p><input class="inputOnly" type="text" placeholder="Email" v-model="email" /></p>
      <p><input class="inputOnly" type="password" placeholder="Passwort" v-model="password" /></p>
      <p><input class="inputOnly" type="password" placeholder="Passwort bestätigen" v-model="confirmPassword" /></p>
      <p><button @click="register">Registrieren via Email</button></p>
      <p><button @click="signInWithGoogle">Registrieren mit Google</button></p>
      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue';
import { getAuth, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useRouter } from 'vue-router'; // Importiere useRouter

const router = useRouter(); // Erhalte die router-Instanz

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
      router.push('/SavedPage');
    })
    .catch((error) => {
      console.error('Fehler bei der Registrierung:', error.code);
      errorMessage.value = error.message;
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
      errorMessage.value = error.message;
    });
};
</script>


<style scoped lang="scss">
.inputOnly {
  width: 250px;
}

.button {
  font-size: medium;
  border: 2px solid black;
  background-color: white;
  border-radius: 5px;
  font-family: "Courier New", Courier, monospace;
  color: black;
}

.containerReg {
  display: grid;
  place-items: center;
}

.content {
  text-align: center;
}

.error {
  color: red;
  font-size: medium;
  margin-top: 10px;
}
</style>
