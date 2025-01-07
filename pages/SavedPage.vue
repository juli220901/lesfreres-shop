<template>
  <div>
    <title>Les Freres - Gespeicherte Ketten | Individuelle Ketten selbst gestalten</title>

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

      <div v-for="(chainInfo, index) in allChainsFromUserId" :key="index" class="itemContainer vertikalSmall"
        style="display: flex;">


        <div class="cartItem" style="width: auto;">
          <div class="chainNameStyle">
            {{ chainInfo.name }}
          </div>
          <div class="midSmall" style=" display: flex;">
            <button style="margin-left: 5px;" @click="deleteCustomKetteById(chainInfo.id)">Löschen</button>
            <div style="width: 5px;"></div>
            <button @click="addAllDotsToCart(chainInfo)">Warenkorb</button>
          </div>
        </div>

        <div class="image-container space"
          @click="openEditor(chainInfo.dots, chainInfo.length, chainInfo.name, chainInfo.closure)">
          <img v-for="(dot, dotIndex) in chainInfo.dots" :key="dotIndex" :src="`/images/perlen/${dot.image}`"
            alt="Perle" class="showBig"
            :style="{ width: `${0.58 * (dot.sizeX * 100)}px`, height: `${0.58 * (dot.sizeY * 100)}px` }" />

          <img v-for="(dot, dotIndex) in chainInfo.dots" :key="dotIndex" :src="`/images/perlen/${dot.image}`"
            alt="Perle" class="showSmall"
            :style="{ width: `${0.23 * (dot.sizeX * 100)}px`, height: `${0.23 * (dot.sizeY * 100)}px` }" />
        </div>


      </div>

    </div>
    <!--
    <button @click="exportChainsToFile">Export Chains to File</button>
-->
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


//nur zum downloaden von ketten
const exportChainsToFile = () => {
  // Convert data to JSON
  const data = JSON.stringify(allChainsFromUserId.value, null, 2);

  // Create a Blob with the JSON data
  const blob = new Blob([data], { type: 'application/json' });

  // Create a link element
  const link = document.createElement('a');

  // Create a URL for the Blob and set it as href of the link
  link.href = URL.createObjectURL(blob);

  // Set the download attribute to specify the file name
  link.download = 'chains.json';

  // Append the link to the document, click it to download the file, then remove it
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};


const opendLogin = () => {
  router.push({ path: `/LogInPage` });
};

const openEditor = (dots, length, saveName, closure) => {
  dotsStore.setDots(dots, length, closure);
  dotsStore.setSaveName(saveName);
  router.push({ path: `/editor` });
};

const addAllDotsToCart = async (input) => {
  const resultMessage = await $addAllDotsToCart(input.dots, input.cost, input.dots.reduce((total, dot) => total + dot.length, 0), input.closure);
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


<style scoped lang="scss">
.space {
  width: 95%;

  @media (max-width: 768px) {
    padding-top: 10px;
    padding-bottom: 10px;

  }
}

.chainNameStyle {
  margin-bottom: 5px;
  margin-top: -5px;

  @media (max-width: 768px) {
    margin-left: 5px;
  }
}

.cartItem {
  @media (max-width: 768px) {
    margin-top: 8px;
    display: flex;
    justify-content: space-between;
    /* Buttons rechts, Name links */
    align-items: center;
    /* Gleiche vertikale Höhe für Name und Buttons */
  }
}



.midSmall {
  @media (max-width: 768px) {
    justify-content: flex-end;
    /* Buttons nach rechts verschieben */
    margin-right: 5px;
  }
}
</style>
