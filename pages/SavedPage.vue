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


        <div class="image-container" @click="openEditor(chainInfo.dots, chainInfo.length, chainInfo.name)">
          <img v-for="(dot, dotIndex) in chainInfo.dots" :key="dotIndex" :src="`/images/perlen/${dot.image}`"
            alt="Mein Bild" :style="{ width: `${20 + (dot.length * 100)}px`, height: `${20 + (dot.length * 100)}px` }" />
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
      errorMsg: "",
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
    },

    errorMsg: {
      deep: true,
      handler() {
        setTimeout(() => {
          this.errorMsg = "";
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
    const errorMsg = ref("")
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
    const openEditor = async (dots, length, saveName) => {
      dotsStore.setDots(dots, length);
      dotsStore.setSaveName(saveName)
      router.push({ path: `/EditorPage` });

    };

    const opendLogin = async () => {
      router.push({ path: `/LogInPage` });

    }

    const addAllDotsToCart = async (input) => {
      console.log(input.length)
      console.log()
      if ((input.length - 1) <= (input.dots.reduce((total, dot) => total + dot.length, 0))) {
        shoppingcartStore.addItemWithValidation({
          length: input.length,
          costItem: input.cost,
          allDots: input.dots,
          description: 'Personalisierte Kette',
        });
        completMsg.value = "Kette zum Warenkorb hinzugefügt!";
        console.log(completMsg.value)
      }
      else {
        errorMsg.value = "Zu wenig Perlen ausgewählt"

      }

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
      errorMsg,
      activeUser,
      opendLogin
    };
  },
};
</script>

<style scoped lang="scss"></style>

