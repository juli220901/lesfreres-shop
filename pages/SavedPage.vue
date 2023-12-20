<template>
  <div>
    <h1>Saved</h1>

    <table class="invisible-table">
      <thead>
        <tr>
          <th :style="{ width: '15%' }">Name</th>
          <th :style="{ width: '10%' }"></th>
          <th :style="{ width: '10%' }"></th>
          <th :style="{ width: '65%' }">Vorschau</th>
        </tr>
      </thead>
    </table>
    <div :style="{ height: '15px' }"></div>

    <table v-for="(chainInfo, index) in allChainsFromUserId" :key="index" class="invisible-table">
      <tbody class="savedItem">
        <tr>
          <td :style="{ width: '15%'}">{{ chainInfo.name }}</td>
          <td :style="{ width: '8%' }"><button class="button" @click="deleteCustomKetteById(chainInfo.id)">Löschen</button></td>
          <td :style="{ width: '12%' }"><button class="button" @click="addAllDotsToCart(chainInfo.dots)">In Warenkorb</button></td>
          <td :style="{ width: '65%' }">
            <div class="dot-container" @click="openEditor(chainInfo.dots)">
              <div v-for="(dot, dotIndex) in chainInfo.dots" :key="dotIndex">
                <div>
                  <img :src="`/images/${dot.image}`" alt="Mein Bild" />
                </div>
              </div>
            </div>
          </td>
        </tr>
      </tbody>
      <div :style="{ height: '10px' }"></div>
    </table>
  </div>
</template>

  
  
  <script>
import { ref, onMounted } from 'vue';
import { collection, query, where, getDocs, doc, deleteDoc } from 'firebase/firestore';
import firebaseFirestore from '~/firebase/init.js';
import { getAuth } from 'firebase/auth';
import { useDotsStore } from '~/stores/dots';
import { useRouter } from 'vue-router'; // Importiere useRouter
import { useShoppingcartStore } from '~/stores/shoppingcart';




export default {
  setup() {
    //array aller Ketten eines Users
    const allChainsFromUserId = ref([]);
    const dotsStore = useDotsStore();
    const shoppingcartStore = useShoppingcartStore();

    const router = useRouter(); // Erhalte die router-Instanz



    //funktion zum hollen aller gespeicherten Ketten eines Users
    const getAllChainsFromUserId = async (userId) => {
      const collectionRef = collection(firebaseFirestore, 'customKette');
      const q = query(collectionRef, where('userId', '==', userId));

      try {
        const querySnapshot = await getDocs(q);
        const dataArray = [];

        querySnapshot.forEach((doc) => {
          dataArray.push(doc.data());
        });

        return dataArray;
      } catch (error) {
        console.error('Fehler beim Abrufen der Daten:', error);
        return [];
      }
    };


    //funktion zum löschen einer Kette eines Users an Hand der chainId
    const deleteCustomKetteById = async (chainId) => {

      const collectionRef = doc(firebaseFirestore, 'customKette', chainId);

      try {
        await deleteDoc(collectionRef);
        console.log(`Dokument mit der ID ${chainId} erfolgreich gelöscht.`);
        fetchDataFromFirestore(getAuth().currentUser.uid);
      } catch (error) {
        console.error('Fehler beim Löschen des Dokuments:', error);
      }
    };

    //öffnet Editor und übergibt Kette
    const openEditor = async (dots) => {
      dotsStore.setDots(dots);
      router.push({ path: `/EditorPage` });

    };

    const addAllDotsToCart = async (input) => {
      let cost = await input.reduce((total, dot) => total + dot.cost, 0);
      cost = parseFloat(cost.toFixed(2)); // Rundet auf zwei Nachkommastellen und konvertiert zurück in eine Zahl
      shoppingcartStore.addItemWithValidation({
      costItem: cost,
      allDots: input,
      description: 'customized',
      });
    };



    //hollt benötigte Daten von firestore
    const fetchDataFromFirestore = async (userId) => {
      allChainsFromUserId.value = await getAllChainsFromUserId(userId);
    };

    onMounted(() => {
      if (getAuth().currentUser){
        fetchDataFromFirestore(getAuth().currentUser.uid)
      }
      else{
        console.log("Bitte einloggen")
      }
    });

    return {
      allChainsFromUserId,
      deleteCustomKetteById,
      openEditor,
      addAllDotsToCart
    };
  },
};
</script>

<style scoped>
.dot-container {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  width: 100%;
}

.savedItem {
  border: 2px solid black;
  border-radius: 5px; /* Abgerundete Ecken */
}

.invisible-table {
  border-collapse: collapse;
  width: 100%;
}

.invisible-table th {
  width: auto;
}

.invisible-table tr {
  width: auto;
}

.button {
  font-size: small;
  border: 2px solid black;
  background-color: white;
  border-radius: 5px; /* Abgerundete Ecken */
}

.invisible-table td {
  padding: 10px;
  text-align: center;
  font-size: 20px; /* Erhöhte Schriftgröße */
  color: black;
  font-family: 'Nunito', sans-serif;
}
</style>

