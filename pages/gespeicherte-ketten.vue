<template>
  <div class="container">
    <h1>Gespeicherte Ketten</h1>

    <div v-if="!activeUser" class="login-prompt">
      <p>Bitte anmelden</p>
      <button @click="opendLogin()">Hier gehts zum Anmelden!</button>
    </div>

    <div v-else>
      <div v-if="completMsg" class="message success">{{ completMsg }}</div>
      <div v-if="errorMsg" class="message error">{{ errorMsg }}</div>

      <div v-for="(chainInfo, index) in allChainsFromUserId" :key="index" class="item-container">
        <div class="chain-details">
          <p class="chain-name">{{ chainInfo.name }}</p>
          <div class="actions">
            <button @click="deleteCustomKetteById(chainInfo.id)">Löschen</button>
            <button @click="addAllDotsToCart(chainInfo)">Warenkorb</button>
          </div>
        </div>
        <div class="image-container"
          @click="openEditor(chainInfo.dots, chainInfo.length, chainInfo.name, chainInfo.closure)">
          <div class="dots-scroll">
            <div v-for="(dot, dotIndex) in chainInfo.dots" :key="dotIndex" class="dot-wrapper">
              <img :src="`/images/perlen/${dot.image}`" alt="Perle" class="dot-image" :style="{
                width: `${sizeMultiplier * (dot.sizeX * 100)}px`,
                height: `${sizeMultiplier * (dot.sizeY * 100)}px`,
              }" />
            </div>

          </div>
        </div>

        <button v-if="false" @click="exportChainsToFile">Export Chains to File</button>

      </div>
    </div>
  </div>
</template>

<script setup>
import { useHead } from 'nuxt/app';
import { ref, onMounted, onUnmounted } from 'vue';
import { collection, query, where, getDocs, doc, deleteDoc } from 'firebase/firestore';
import { useDotsStore } from '~/stores/dots';
import { useRouter } from 'vue-router';
import { onAuthStateChanged } from 'firebase/auth';
import { useNuxtApp } from '#imports';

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

useHead({
  title: 'Gespeicherte Ketten | Les Freres - Individuelle Ketten selbst gestalten',
  meta: [
    {
      name: 'description',
      content:
        'Verwalten Sie Ihre gespeicherten individuellen Ketten bei Les Freres. Bearbeiten, löschen oder fügen Sie Ihre Ketten direkt dem Warenkorb hinzu.',
    },
    {
      name: 'keywords',
      content: 'Les Freres, Gespeicherte Ketten, Ketten verwalten, individuelle Ketten, Warenkorb',
    },
  ],
});

const dotsStore = useDotsStore();
const router = useRouter();
const { $addAllDotsToCart, $auth, $firebaseFirestore } = useNuxtApp();

const completMsg = ref('');
const errorMsg = ref('');
const allChainsFromUserId = ref([]);
const activeUser = ref(false);

const sizeMultiplier = ref(0.58); // Standardwert für Desktop

// Funktion zum dynamischen Anpassen der Größe je nach Bildschirmbreite
const updateSizeMultiplier = () => {
  if (window.innerWidth <= 768) {
    sizeMultiplier.value = 0.31; // *50 für mobile Geräte
  } else {
    sizeMultiplier.value = 0.76; // *100 für Desktop
  }
};

// Eventlistener für Fenstergröße und Initialisierung
onMounted(() => {
  updateSizeMultiplier(); // Initialgröße basierend auf der Bildschirmbreite
  window.addEventListener('resize', updateSizeMultiplier);

  if ($auth) {
    onAuthStateChanged($auth, (user) => {
      activeUser.value = user;
      if (user) {
        fetchDataFromFirestore(user.uid);
      } else {
        allChainsFromUserId.value = [];
      }
    });
  }
});

// Eventlistener entfernen bei Komponentenausblendung
onUnmounted(() => {
  window.removeEventListener('resize', updateSizeMultiplier);
});

const opendLogin = () => {
  router.push({ path: '/anmelden' });
};

const openEditor = (dots, length, saveName, closure) => {
  dotsStore.setDots(dots, length, closure);
  dotsStore.setSaveName(saveName);
  router.push({ path: '/editor' });
};

const addAllDotsToCart = async (input) => {
  const resultMessage = await $addAllDotsToCart(
    input.dots,
    input.cost,
    input.dots.reduce((total, dot) => total + dot.length, 0),
    input.closure
  );
  if (resultMessage === 'Kette zum Warenkorb hinzugefügt!') {
    completMsg.value = resultMessage;
  } else {
    errorMsg.value = resultMessage;
  }
};

const deleteCustomKetteById = async (chainId) => {
  try {
    await deleteDoc(doc($firebaseFirestore, 'customKette', chainId));
    completMsg.value = `Kette erfolgreich gelöscht.`;
    fetchDataFromFirestore(activeUser.value.uid);
  } catch (error) {
    errorMsg.value = `Fehler beim Löschen der Kette: ${error.message}`;
  }
};

const fetchDataFromFirestore = async (userId) => {
  const q = query(collection($firebaseFirestore, 'customKette'), where('userId', '==', userId));
  try {
    const querySnapshot = await getDocs(q);
    allChainsFromUserId.value = querySnapshot.docs
      .map((doc) => ({ id: doc.id, ...doc.data() }))
      .sort((a, b) => {
        if (!a.timestamp && !b.timestamp) return 0; // Falls beide keinen Timestamp haben, Reihenfolge beibehalten
        if (!a.timestamp) return 1; // Falls a keinen Timestamp hat, nach unten sortieren
        if (!b.timestamp) return -1; // Falls b keinen Timestamp hat, nach unten sortieren
        return new Date(b.timestamp) - new Date(a.timestamp); // Neueste zuerst
      });
  } catch (error) {
    errorMsg.value = `Fehler beim Abrufen der Ketten: ${error.message}`;
  }
};

</script>


<style scoped lang="scss">
.container {
  width: 95%;
  margin: auto;
  padding: 10px;
  min-height: 75vh;
}

h1 {
  text-align: center;
  margin-bottom: 20px;
}

.login-prompt {
  text-align: center;
  margin-top: 50px;
}

.message {
  text-align: center;
  margin-bottom: 10px;
  padding: 10px;
  border-radius: 5px;
}

.message.success {
  color: green;
  background-color: #e8f5e9;
}

.message.error {
  color: red;
  background-color: #fbe9e7;
}

.item-container {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
  padding: 15px;
  border: 1px solid #ccc;
  border-radius: 5px;

  @media (min-width: 769px) {
    flex-direction: row;
    align-items: center;
  }
}

.chain-details {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 10px;

  @media (min-width: 769px) {
    flex-direction: column;
    align-items: flex-start;
  }
}

.chain-name {
  font-weight: bold;
  margin-bottom: 10px;
}

.actions {
  display: flex;
  gap: 10px;
}

.image-container {
  overflow-x: auto;
  max-width: 100%;
  padding: 10px 0;
}

.dots-scroll {
  display: flex;
  align-items: center;
}

.dot-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: auto;
}
</style>
