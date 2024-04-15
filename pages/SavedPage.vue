<template>
  <div>
    <title>Gespeicherte Ketten</title>

    <h1 style="text-align: center;">Gespeicherte Ketten</h1>

    <div v-if="!activeUser" style="text-align: center;">
      <p>Bitte anmelden</p>

      <button @click="opendLogin()">Hier gehts zum Anmelden!</button>
    </div>

    <div v-if="activeUser">



      <div v-if="completMsg">
        <p class="complet-msg">{{ completMsg }}</p>
      </div>

      <div v-if="errorMsg">
        <p class="error-msg">{{ errorMsg }}</p>
      </div>

      <div v-for="(chainInfo, index) in allChainsFromUserId" :key="index" class="itemContainer" style="display: flex;">


        <div class="cartItem" style="width: auto;">
          <div style="margin-bottom: 5px; margin-top: -5px;">
            Name: {{ chainInfo.name }}
          </div>
          <div style=" display: flex;">
            <button style="margin-left: 5px;" @click="deleteCustomKetteById(chainInfo.id)">Löschen</button>
            <div style="width: 5px;"></div>
            <button @click="addAllDotsToCart(chainInfo)">Warenkorb</button>
          </div>
        </div>


        <div class="image-container"
          @click="openEditor(chainInfo.dots, chainInfo.length, chainInfo.name, chainInfo.closure)">
          <img v-for="(dot, dotIndex) in chainInfo.dots" :key="dotIndex" :src="`/images/perlen/${dot.image}`"
            alt="Mein Bild"
            :style="{ width: `${20 + (dot.length * 100)}px`, height: `${20 + (dot.length * 100)}px` }" />
        </div>


      </div>

    </div>
  </div>
</template>



<script setup>
import { ref, onMounted } from 'vue';
import { collection, query, where, getDocs, doc, deleteDoc } from 'firebase/firestore';
import { useDotsStore } from '~/stores/dots';
import { useRouter } from 'vue-router';
import { onAuthStateChanged } from 'firebase/auth';
import { useNuxtApp } from '#imports';

const dotsStore = useDotsStore();
const router = useRouter();
const { $addAllDotsToCart, $auth, $firebaseFirestore } = useNuxtApp();

const completMsg = ref("");
const errorMsg = ref("");
const allChainsFromUserId = ref([]);
const activeUser = ref(false);

const opendLogin = () => {
  router.push({ path: `/LogInPage` });
};

const openEditor = (dots, length, saveName, closure) => {
  dotsStore.setDots(dots, length, closure);
  dotsStore.setSaveName(saveName);
  router.push({ path: `/EditorPage` });
};

const addAllDotsToCart = async (input) => {
  const resultMessage = await $addAllDotsToCart(input.dots, input.cost, input.length, input.dots.reduce((total, dot) => total + dot.length, 0), input.closure);
  if (resultMessage === "Kette zum Warenkorb hinzugefügt!") {
    completMsg.value = resultMessage;
  } else {
    errorMsg.value = resultMessage;
  }
};

const deleteCustomKetteById = async (chainId) => {
  try {
    await deleteDoc(doc($firebaseFirestore, 'customKette', chainId));
    completMsg.value = `Dokument mit der ID ${chainId} erfolgreich gelöscht.`;
    fetchDataFromFirestore(activeUser.value.uid);
  } catch (error) {
    errorMsg.value = `Fehler beim Löschen des Dokuments: ${error.message}`;
  }
};

const fetchDataFromFirestore = async (userId) => {
  const q = query(collection($firebaseFirestore, 'customKette'), where('userId', '==', userId));
  try {
    const querySnapshot = await getDocs(q);
    allChainsFromUserId.value = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    errorMsg.value = `Fehler beim Abrufen der Daten: ${error.message}`;
  }
};

onMounted(() => {
  onAuthStateChanged($auth, (user) => {
    activeUser.value = user;
    if (user) {
      fetchDataFromFirestore(user.uid);
    } else {
      allChainsFromUserId.value = [];
    }
  });
});
</script>


<style scoped lang="scss"></style>
