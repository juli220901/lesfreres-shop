<template>
  <div>
    <h1>Saved</h1>

      <div v-if="completMsg">
        <p class="complet-msg">{{ completMsg }}</p>
      </div>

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
                    <img :src="`/images/${dot.image}`" alt="Mein Bild" :style="{ width: `${20 + (dot.length * 100)}px`, height: `${20 + (dot.length * 100)}px` }" />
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
import { useDotsStore } from '~/stores/dots';
import { useRouter } from 'vue-router'; // Importiere useRouter
import { useShoppingcartStore } from '~/stores/shoppingcart';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, firebaseFirestore } from '~/plugins/firebase';



export default {
  data() {
        return {
            completMsg: "",
        }
    },

  watch: {
    // Watcher für das dots-Array
  
    completMsg: {
      deep: true,
      handler() {
       setTimeout(() => {
        this.completMsg = "";
      }, 5000); 
    }
    }
    
  },

  setup() {
    //array aller Ketten eines Users
    const allChainsFromUserId = ref([]);
    const dotsStore = useDotsStore();
    const shoppingcartStore = useShoppingcartStore();
    const completMsg = ref("")
    const activeUser = ref(false);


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
        fetchDataFromFirestore(activeUser.value.uid);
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
      completMsg.value = "Kette zum Warenkorb hinzugefügt!";
      console.log(completMsg.value)
    };



    //hollt benötigte Daten von firestore
    const fetchDataFromFirestore = async (userId) => {
      allChainsFromUserId.value = await getAllChainsFromUserId(userId);
    };

    onMounted(() => {
      onAuthStateChanged(auth, (user) => {
        
        activeUser.value = user;

        if (!!activeUser.value){
          fetchDataFromFirestore(activeUser.value.uid)
        }
        else{
          allChainsFromUserId.value = ""
          console.log("Bitte einloggen")
        }

      });
    });

    return {
      allChainsFromUserId,
      deleteCustomKetteById,
      openEditor,
      addAllDotsToCart,
      completMsg,
      activeUser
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
  width: 65%;
  overflow-x: auto; /* Ermöglicht horizontalen Scroll, wenn der Inhalt breiter als der Container ist */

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

.complet-msg {
  color: green; /* Ändern Sie die Farbe auf grün oder eine andere passende Farbe */
  font-size: 16px; /* Ändern Sie die Schriftgröße nach Bedarf */
  font-weight: bold; /* Fett gedruckte Schrift für Betonung */
  padding: 10px; /* Fügen Sie etwas Polsterung hinzu, um den Text abzuheben */
  border: 1px solid green; /* Fügen Sie einen dünnen Rahmen hinzu */
  border-radius: 5px; /* Runde die Ecken des Rahmens ab */
  background-color: #f0f8ff; /* Fügen Sie einen Hintergrund hinzu, um die Nachricht hervorzuheben */
  margin-top: 10px; /* Fügen Sie etwas Abstand nach oben hinzu */
  text-align: center; /* Zentrieren Sie den Text */
}

.frame {
  width: 65%;
  padding: 10px 0;
  box-sizing: border-box;
  white-space: nowrap;
  display: flex;

}
</style>

