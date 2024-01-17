<template>
  <div>

    <h1 style="text-align: center;">Gespeicherte Ketten</h1>

    <div v-if="!activeUser" style="text-align: center;">
      <p>Bitte anmelden</p>

      <button @click="opendLogin()" class="button">Hier gehts zum Anmelden!</button>
    </div>

    <div v-if="activeUser">



      <div v-if="completMsg">
        <p class="complet-msg">{{ completMsg }}</p>
      </div>

      <div v-for="(chainInfo, index) in allChainsFromUserId" :key="index" class="itemContainer" style="display: flex;">


        <div class="cartItem" style="width: auto;">
          <div style="margin-bottom: 5px; margin-top: -5px;">
            Name: {{ chainInfo.name }}
          </div>
          <div style=" display: flex;">
            <button style="margin-left: 5px;" class="button" @click="deleteCustomKetteById(chainInfo.id)">Löschen</button>
            <div style="width: 5px;"></div>
            <button class="button" @click="addAllDotsToCart(chainInfo)">Warenkorb</button>
          </div>
        </div>


        <div class="image-container" @click="openEditor(chainInfo.dots, chainInfo.length)">
          <img v-for="(dot, dotIndex) in chainInfo.dots" :key="dotIndex" :src="`/images/${dot.image}`" alt="Mein Bild"
            :style="{ width: `${20 + (dot.length * 100)}px`, height: `${20 + (dot.length * 100)}px` }" />
        </div>


      </div>

    </div>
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
    const openEditor = async (dots, length) => {
      dotsStore.setDots(dots, length);
      router.push({ path: `/EditorPage` });

    };

    const opendLogin = async () => {
      router.push({ path: `/LogInPage` });

    }

    const addAllDotsToCart = async (input) => {
      console.log(input.cost.toFixed(2))
      shoppingcartStore.addItemWithValidation({
        length: input.length,
        costItem: input.cost,
        allDots: input.dots,
        description: 'Personalisierte Kette',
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

        if (!!activeUser.value) {
          fetchDataFromFirestore(activeUser.value.uid)
        }
        else {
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
      activeUser,
      opendLogin
    };
  },
};
</script>

<style scoped>
.savedItem {
  border: 2px solid black;
  border-radius: 5px;
  /* Abgerundete Ecken */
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
  font-family: Times New Roman, serif;
  color: black;

  font-size: small;
  border: 2px solid black;
  background-color: white;
  border-radius: 5px;
  /* Abgerundete Ecken */
}

.cartItem {
  justify-content: center;
  text-align: center;
  align-items: center;
  margin-top: 30px;
}

.cartItemContent {
  display: flex;
  justify-content: space-between;
}

.dot-container {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: nowrap;
  /* verhindert, dass die Elemente umgebrochen werden */


}

.invisible-table td {
  padding: 10px;
  text-align: center;
  font-size: 20px;
  /* Erhöhte Schriftgröße */
  color: black;
  font-family: 'Nunito', sans-serif;
}

.complet-msg {
  color: green;
  /* Ändern Sie die Farbe auf grün oder eine andere passende Farbe */
  font-size: 16px;
  /* Ändern Sie die Schriftgröße nach Bedarf */
  font-weight: bold;
  /* Fett gedruckte Schrift für Betonung */
  padding: 10px;
  /* Fügen Sie etwas Polsterung hinzu, um den Text abzuheben */
  border: 1px solid green;
  /* Fügen Sie einen dünnen Rahmen hinzu */
  border-radius: 5px;
  /* Runde die Ecken des Rahmens ab */
  background-color: #f0f8ff;
  /* Fügen Sie einen Hintergrund hinzu, um die Nachricht hervorzuheben */
  margin-top: 10px;
  /* Fügen Sie etwas Abstand nach oben hinzu */
  text-align: center;
  /* Zentrieren Sie den Text */
}

.frame {
  width: auto;
  padding: 10px 0;
  box-sizing: border-box;
  overflow: auto;
  white-space: nowrap;
  display: flex;
  margin-left: 10px;
  margin-right: 15px;
  min-height: 100px;
  justify-content: center;
  text-align: center;
}

.itemContainer {
  margin-top: 38px;
  border: 2px solid black;
  border-radius: 4px;
  /* Abgerundete Ecken */
  min-height: 90px;
  margin-left: 10px;
  margin-right: 10px;
}

.image-container {
  display: flex;
  /* Verwendet Flexbox */
  flex-wrap: nowrap;
  /* Verhindert das Umbrechen der Elemente */
  overflow-x: auto;
  /* Fügt eine horizontale Scrollbar hinzu, wenn nötig */
  width: 90%;
  /* Setzt die Breite des Containers */
  /* Optional: Abstand und Padding */
  margin: auto;
  /* Zentriert den Container */
  /* Innerer Abstand */
  margin-left: 10px;
  height: auto;
  align-items: center;
}

.image-container img {
  flex: 0 0 auto;
  /* Verhindert, dass die Bilder gestreckt oder gestaucht werden */
  /* Optional: Weitere Stile für die Bilder */
  margin-right: 0px;
  /* Abstand zwischen den Bildern */
  margin-bottom: 5px;
}
</style>

