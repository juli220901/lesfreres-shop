<template>
  <div class="editor">
    <title>Gestalte deine persönliche Kette</title>
    <h1 style="text-align: center;">Gestalte deine persönliche Kette</h1>
    <div class="button-row-top" style="margin-bottom: 15px;">
      <div class="button-row-top">
        <div class="button-left">
          <div class="dropdown" style="margin-right: 10px;">
            <button class="dropdown-button" @click="toggleDropdown2">
              Perlen pro Klick: {{ dotAmount }}
            </button>
            <div class="dropdown-content" v-if="dropdownOpen2">
              <p @click="updateDotAmount(1)">1</p>
              <p @click="updateDotAmount(2)">2</p>
              <p @click="updateDotAmount(3)">3</p>
              <p @click="updateDotAmount(4)">4</p>
              <p @click="updateDotAmount(5)">5</p>
              <p @click="updateDotAmount(6)">6</p>
              <p @click="updateDotAmount(7)">7</p>
              <p @click="updateDotAmount(8)">8</p>
              <p @click="updateDotAmount(9)">9</p>
              <p @click="updateDotAmount(10)">10</p>
            </div>
          </div>

          <button @click="toggleButton">{{ buttonText }}</button>
        </div>

        <div class="button-rigth">

          <div class="dropdown">
            <button class="dropdown-button" @click="toggleDropdown1">
              Länge: {{ selectedMaxLength }}cm
            </button>
            <div class="dropdown-content" v-if="dropdownOpen1">
              <p @click="updateLength(10)">10cm</p>
              <p @click="updateLength(12)">12cm</p>
              <p @click="updateLength(14)">14cm</p>
            </div>
          </div>

          <button @click="deleteAll()" style="margin-left: 10px; margin-right: opx;">Alles
            löschen</button>
        </div>

      </div>

    </div>

    <div style="min-height: 80px; width: 100%; margin-bottom: 15px;" class="frame">
      <div class="dot-container">
        <div class="dot-container">
          <div v-for="(dot, index) in dots" :key="index" @dblclick="handleDoubleClick(index, dot)"
            @click="handleClick(index)">
            <div style="display: flex; justify-content: space-around;">
              <div v-if="index === this.saveSpaceIndex" style="width: 10px;"></div>
              <img :alt="`perlen${dot.image}`" :src="`/images/perlen/${dot.image}`" alt="Mein Bild"
                :style="{ width: `${20 + (dot.length * 100)}px`, height: `${20 + (dot.length * 100)}px` }" />
              <!-- pixel * faktor-->
            </div>
          </div>
        </div>
      </div>
    </div>
    <div>

    </div>
    <div class="categories-container">

      <div class="categories-buttons-container">
        <div v-for="(cat, index) in AllCats" :key="index" style="justify-content: center;">
          <div :class="{ 'cat-container-bold': cat === activeCategorie, 'cat-container': true }">
            <div @click="toggleBoom(cat)">
              <button :class="{ 'bold': cat === activeCategorie, 'cat': true }">{{ cat }}</button>
            </div>
          </div>
        </div>

      </div>


      <div class="perlen-button-container" v-if="category">
        <div class="perlen-button-row">
          <div v-for="(dot, index) in AllPerlObjects" :key="dot.id" @click="addDot(dot)">
            <div v-if="dot.spezial === activeCategorie" class="perlen-button">
              <img :alt="`perlenCat${dot.image}`" :src="`/images/perlen/${dot.image}`" alt="Mein Bild"
                style="width: 35px; height: 35px;" />
            </div>
          </div>
        </div>
      </div>

      <div :style="{ border: 'none' }" class="perlen-button-container-info" v-if="!category">

        <h2>Anleitung</h2>
        <p>1.hier kommt eine Anleitung hin</p>
        <p>2. Wie das erstellen einer Kette geht</p>
        <p>3. Speicher, usw.</p>

      </div>

    </div>

    <div style="width: 100%; display: flex; justify-content: center;">
      <table style="width: 40%; border-collapse: collapse; text-align: center;">
        <tr>
          <td style="padding: 10px;">
            <h3 v-if="dataLoaded">Preis: {{ this.cost.toFixed(2) }}€</h3>
            <h3 v-else>Preis: 0.00€</h3>
          </td>
          <td style="padding: 10px;">
            <h3 v-if="dataLoaded">Länge: {{ this.length.toFixed(2) }}cm</h3>
            <h3 v-else>Länge: 0cm</h3>
          </td>
        </tr>
      </table>
    </div>

    <div style="text-align: center;">
      <button @click="saveKetteFirestore" :disabled="!isValidSaveName"> Speichern
        <input style="text-align: center;" class="select" v-model="saveName" :maxlength="15" placeholder="Name der Kette"
          @keyup.space.prevent @keyup.enter="saveKetteFirestore" />
      </button>
    </div>

    <div style="text-align: center; margin-top: 15px;">
      <button @click="addAllDotsToCart(dots)">In den Warenkorb</button>
    </div>

    <div style="height: 48px; width:100%;">
      <div v-if="errorMsg">
        <p class="error-msg">{{ errorMsg }}</p>
      </div>

      <div v-if="completMsg">
        <p class="complet-msg">{{ completMsg }}</p>
      </div>

    </div>

  </div>
</template>
  
    
    
<script>
import { ref, onMounted } from 'vue';
import { collection, getDocs, addDoc, updateDoc, query, where } from 'firebase/firestore';
import { useDotsStore } from '~/stores/dots';
import { useShoppingcartStore } from '~/stores/shoppingcart';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, firebaseFirestore } from '~/plugins/firebase';

export default {

  data() {
    return {
      saveName: "",
      activeCategorie: null,
      clickTimeout: null,
      clickCount: 0,
      saveSpace: false,
      saveSpaceIndex: null,
      category: false,
      frameWidthCm: 20,
      test: [],
      errorMsg: "",
      completMsg: "",
      cost: 10.0,
      length: 0.0,
      dotAmount: 1,
      dropdownOpen1: false,
      dropdownOpen2: false,
      isToggled: false, // Zusätzlicher Zustand für den Toggle-Button
    }
  },


  computed: {

    buttonText() {
      return this.isToggled ? 'Einsetzen per klick' : 'Löschen per klick';
    },

    // Berechnete Eigenschaft für die Gesamtkosten
    totalCost() {
      return 10 + this.dots.reduce((total, dot) => total + dot.cost, 0);
    }
  },

  watch: {
    // Watcher für das dots-Array
    dots: {
      deep: true,
      handler() {
        this.updateChainLength(); // Aktualisiert die Länge oder andere Eigenschaften
        this.cost = this.totalCost; // Aktualisiert die Gesamtkosten
      }
    },
    errorMsg: {
      deep: true,
      handler() {
        setTimeout(() => {
          this.errorMsg = "";
        }, 5000);
      }
    },
    completMsg: {
      deep: true,
      handler() {
        setTimeout(() => {
          this.completMsg = "";
        }, 5000);
      }
    }

  },

  methods: {

    updateDotAmount(amount) {
      this.dotAmount = amount;
      this.dropdownOpen2 = false;
    },

    toggleDropdown1() {
      this.dropdownOpen1 = !this.dropdownOpen1;
    },

    toggleDropdown2() {
      this.dropdownOpen2 = !this.dropdownOpen2;
    },

    toggleButton() {
      this.isToggled = !this.isToggled;
      this.saveSpaceIndex = null;
      this.saveSpace = null;
    },

    //speichert einer Kette
    async saveKetteFirestore() {
      const loggedIn = !!this.activeUser
      //Überprüfen Sie, ob der Benutzer angemeldet ist
      if (!loggedIn && this.saveName) {
        console.log('Benutzer nicht angemeldet.');
        this.errorMsg = "Benutzer nicht angemeldet";
        return; // Beende die Funktion vorzeitig
      }
      //prüft ob die kette mindest eine perle hat
      if (this.dots.length === 0) {
        console.log('Kein Inhalt in der Kette.');
        this.errorMsg = "Kein Inhalt in der Kette";
        return; // Beende die Funktion vorzeitig
      }
      //prüft ob ein Speichername da ist
      if (!this.saveName) {
        console.log('Kein Namen vergeben');
        this.errorMsg = "Kein Namen vergeben";
        return; // Beende die Funktion vorzeitig
      }
      if (this.length > this.selectedMaxLength) {
        console.log('Kette zu lang. Perlen entfernen/Kette verlängern');
        this.errorMsg = "Kette zu Lang";
        return; // Beende die Funktion vorzeitig
      }
      else {
        this.errorMsg = "";
      }

      // Überprüfen, ob ein Dokument mit demselben Namen und userId bereits vorhanden ist
      const collectionRef = collection(firebaseFirestore, 'customKette');
      const queryRef = query(collectionRef, where('name', '==', this.saveName), where('userId', '==', this.activeUser.uid));
      const querySnapshot = await getDocs(queryRef);

      if (!querySnapshot.empty) {
        // Ein passendes Dokument gefunden, das vorhandene Dokument aktualisieren
        const doc = querySnapshot.docs[0];
        await updateDoc(doc.ref, {
          length: this.selectedMaxLength,
          dots: this.dots,
          cost: parseFloat(this.cost.toFixed(2))
        });
        console.log('Dokument erfolgreich aktualisiert.');
      } else {
        // Kein passendes Dokument gefunden, ein neues Dokument hinzufügen
        const myObject = {
          length: this.selectedMaxLength,
          name: this.saveName,
          userId: this.activeUser.uid,
          dots: this.dots,
          cost: parseFloat(this.cost.toFixed(2))
        };

        try {
          // Fügen Sie das Objekt zur Sammlung hinzu
          const docRef = await addDoc(collectionRef, myObject);
          // Greifen Sie auf die automatisch erstellte ID zu und fügen Sie sie als Feld im Dokument hinzu
          const autoGeneratedId = docRef.id;
          await updateDoc(docRef, { id: autoGeneratedId });

          console.log('Dokument mit der ID:', docRef.id, 'erfolgreich hinzugefügt.');
        } catch (error) {
          console.error('Fehler beim Hinzufügen des Dokuments:', error);
        }
      }

      this.saveName = "";

      useDotsStore().setSaveName("")

      this.completMsg = "Kette erfolgreich gespeichert";

    },

    //fügt dot (perle) der Kette hinzu
    addDot(dot) {

      for (let i = 0; i < this.dotAmount; i++) {
        if ((this.length + dot.length) <= this.selectedMaxLength) {
          const noneIndex = this.dots.findIndex(dot => dot.image === 'none');
          if (this.saveSpace) {
            this.dots.splice(this.saveSpaceIndex, 0, { image: dot.image, length: dot.length, cost: dot.cost });
          } else if (noneIndex !== -1) {
            this.dots.splice(noneIndex, 1, { image: dot.image, length: dot.length, cost: dot.cost });
          } else {
            this.dots.push({ image: dot.image, length: dot.length, cost: dot.cost });
          }

          this.updateChainLength();
        }

        //errorMsg bei fehlendem Inhalt entfernen
        if (this.errorMsg = "Kein Inhalt in der Kette.") {
          this.errorMsg = "";
        }
      }
      this.saveSpace = false;
      this.saveSpaceIndex = null;
    },

    //basic functions

    //fügt dots (perlen) als aktive dots hinzu -> laden einer Kette
    addDots() {
      if (this.$store.state.activeDots.dots) {
        this.dots = this.$store.state.activeDots.dots
        this.selectedMaxLength = this.$store.state.activeDots.length
      }
    },

    // einfacher klick auf eine gesetzte Perle -> position wird gemerkt
    handleSingleClick(index) {
      if (true) {
        this.saveSpace = true;
        if (this.saveSpaceIndex === index) {
          this.saveSpaceIndex = null;
          this.saveSpace = null;
        }
        else {
          this.saveSpaceIndex = index;
        }
      }
    },




    //löscht alle dots der aktiven Kette und resetet den Preis & Länge
    deleteAll() {
      this.dots.splice(0, this.dots.length);
      this.updateChainLength();

    },

    //öffnet beim Klicken einer Kategorie die dazugehörigen Perlenanzeige
    toggleBoom(cat) {
      if (this.activeCategorie == cat) {
        this.category = false;
        this.activeCategorie = "";
      }
      else {
        this.activeCategorie = cat;
        this.category = true;
      }
    },

    //löschen eines angeklicken dots & ändern der Länge & Preis
    removeDot(index) {
      this.dots.splice(index, 1);
      this.updateChainLength();
    },

    //abwickelung eines Klicks auf ein gesetzten dot (perle)
    handleClick(index) {

      if (this.isToggled) {
        this.removeDot(index);
      } else {
        this.clickCount++;
        if (!this.clickTimeout) {
          this.clickTimeout = setTimeout(() => {
            if (this.clickCount === 1) {
              this.handleSingleClick(index)
            }
            this.resetClick();
          }, 300);
        }
      }

    },

    //abwickelung eines Doppelklicks auf ein gesetzten dot (perle) -> löscht dot
    handleDoubleClick(index, dot) {
      this.saveSpace = false;
      this.saveSpaceIndex = null;


      clearTimeout(this.clickTimeout);
      this.clickTimeout = null;
      this.removeDot(index);
      this.resetClick();
    },

    //setzt die Variablen beim klicken es dots zurück (wichtig für unterscheidung zwischen doppel/einfach klick)
    resetClick() {
      this.clickCount = 0;
      this.clickTimeout = null;
    },


    //prüft den eingegebenen Speichername und aktiviert den button nur bei korrekter Eingabe
    isValidSaveName() {
      return this.saveName.trim().length > 0;
    },

  },

  setup() {
    const dotsStore = useDotsStore();
    const shoppingcartStore = useShoppingcartStore();
    const AllCats = ref([]);
    const AllPerlObjects = ref([]);
    const dataLoaded = ref(false);
    const dots = ref([]);
    const saveName = ref("")
    const length = ref(0);
    const completMsg = ref("")
    const errorMsg = ref("");
    const activeUser = ref(false);
    const selectedMaxLength = ref(10)
    const dropdownOpen1 = ref(false)
    const dropdownOpen2 = ref(false)


    const updateLength = async (length_) => {
      selectedMaxLength.value = length_;
      if (length.value < selectedMaxLength.value) {
        dotsStore.updateLength(Number(length_));
      }
      else {
        selectedMaxLength.value = dotsStore.length;
        errorMsg.value = "Kette zu lang. Bitte entferne zuerst ein paar Perlen";
      }
      dropdownOpen1.value = false; // Schließt das Dropdown nach der Auswahl


    };

    // Funktion, die uniqueNamesArray zurückgibt
    const getUniqueNamesArray = async () => {
      const collectionRef = collection(firebaseFirestore, 'perlen');
      const uniqueNames = new Set();

      try {
        const querySnapshot = await getDocs(collectionRef);
        querySnapshot.forEach((doc) => {
          uniqueNames.add(doc.data().spezial);
        });

        return Array.from(uniqueNames);
      } catch (error) {
        console.error('Error getting unique names: ', error);
        return []; // Rückgabewert im Fehlerfall anpassen
      }
    };

    const totalCost = async (dots) => {
      // Berechnet die Gesamtkosten und stellt sicher, dass das Ergebnis eine Zahl ist
      const cost = 10 + dots.reduce((total, dot) => total + dot.cost, 0);
      return Number(cost.toFixed(2)); // Verwendet Number, um sicherzustellen, dass es sich um eine Zahl handelt
    }

    //speichert dots im warenkorb
    const addAllDotsToCart = async (input) => {
      if (input.length != 0 && length.value >= (selectedMaxLength.value - 1)) {
        const cost = await totalCost(input); // Wartet auf das Ergebnis von totalCost
        shoppingcartStore.addItemWithValidation({
          length: selectedMaxLength.value,
          costItem: cost,
          allDots: input,
          description: 'Personalisierte Kette',
        });

        completMsg.value = "Kette zum Warenkorb hinzugefügt!";
      }
      else {
        errorMsg.value = "Zu wenig Perlen ausgewählt"
      }

    };

    //updatet die counter Variable -> zum berechnen der aktuellen Kettenlänge
    const updateChainLength = async () => {
      length.value = dots.value.reduce((total, dot) => total + dot.length, 0);
    };

    // Funktion, die imagesArray zurückgibt
    const getImagesArray = async () => {
      const collectionRef = collection(firebaseFirestore, 'perlen');
      const images = new Set();

      try {
        const querySnapshot = await getDocs(collectionRef);
        querySnapshot.forEach((doc) => {
          images.add(doc.data());
        });

        return Array.from(images);
      } catch (error) {
        console.error('Error getting images: ', error);
        return []; // Rückgabewert im Fehlerfall anpassen
      }
    };


    //hollt benötigte Daten von firestore
    const fetchDataFromFirestore = async () => {
      AllCats.value = await getUniqueNamesArray();
      AllPerlObjects.value = await getImagesArray();
      dataLoaded.value = true;
      dots.value = dotsStore.dots;
      saveName.value = dotsStore.saveName;
      selectedMaxLength.value = dotsStore.length;
      updateChainLength()

    };




    onMounted(() => {
      onAuthStateChanged(auth, (user) => {
        activeUser.value = user;
      });

      fetchDataFromFirestore();

    });

    return {
      AllCats,
      AllPerlObjects,
      dataLoaded,
      dots,
      updateChainLength,
      length,
      addAllDotsToCart,
      completMsg,
      activeUser,
      selectedMaxLength,
      updateLength,
      errorMsg,
      saveName,
      dropdownOpen1,
      dropdownOpen2

    };
  },

};

</script>
  
<style scoped lang="scss">
@import '~/style.scss';

button {
  height: 30px;
}

.button-left {
  width: 50%;
  height: 20px;
}

.button-rigth {
  width: 50%;
  height: 20px;
  text-align: right;
}

.button-row-top {
  width: 100%;
  height: auto;
  min-height: 30px;
  display: flex;
}

.frame {
  width: auto;
  padding-top: 15px;
  box-sizing: border-box;
  overflow: auto;
  white-space: nowrap;
  display: flex;
  border: 1px solid black;
  border-radius: 5px;
  background-color: $primary-color;
}

.categories-container {
  display: flex;
  margin-top: 10px;
  min-height: 200px;
  border-radius: 4px;
  border: 1px solid #000;
  background-color: $primary-color;

}

.categories-buttons-container {
  display: flex;
  flex-direction: column;
  width: 20%;
  margin: 8px;
  min-height: 215px;
  justify-content: center;

}

.perlen-button-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  border: 1px solid black;
  border-radius: 4px;
  margin: 8px;
  min-height: 215px;
  background-color: $primary-color-2;
}

.perlen-button-container-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  border: 1px solid black;
  border-radius: 4px;
  margin: 8px;
  min-height: 215px;
}

.bold {
  font-weight: bold;
}

.perlen-button-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
}

.perlen-button {
  margin: 5px;
  width: 50px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;

}

.cat {
  background-color: $primary-color-2;
  border: none;
  margin: 5px;
  height: 40px;
  align-items: center;
  justify-content: center;
  font-size: large;
  color: black;

}

.button-row {
  display: flex;
  justify-content: space-between;
  /* Adjust this to 'start' to align items to the start of the container */
  margin-top: 20px;
}



.input {
  font-size: medium;
  border: none;
  text-align: center;
  min-height: 25px;
}

.editor {
  padding: 15px;
}

.cat-container {
  margin: 8px;
  border-radius: 4px;
  text-align: center;
  border: 1px solid black;
  background-color: $primary-color-2;
}

input:focus {
  outline: none;
  box-shadow: none;
}



.cat-container-bold {
  margin: 8px;
  border-radius: 4px;
  text-align: center;
  border: 2px solid black;
}

#max-length-select {
  font-size: medium;
  /* Schriftgröße */
  margin: 5px;
  /* Außenabstand */
  background-color: white;
  /* Hintergrundfarbe */
  box-sizing: border-box;
  /* Box-Modell */
  text-align: center;
  /* Textausrichtung */
  outline: none;
  box-shadow: none;
  border: none;

}

#max-length-select {
  -webkit-appearance: none;
  /* Entfernt die Standard-Darstellung in WebKit-Browsern */
  -moz-appearance: none;
  /* Entfernt die Standard-Darstellung in Mozilla-Browsern */
  appearance: none;
  /* Entfernt die Standard-Darstellung */
}

/* Stil für das Pfeilsymbol, falls gewünscht */
#max-length-select::-ms-expand {
  display: none;
}

span {
  font-family: Arial, sans-serif;
  /* Beispiel für eine globale Schriftart */
  font-size: large;
  margin-left: 6px;
}

.leftbutton {
  display: flex;
  /* This will make the buttons inside these divs to be in-line */

}

.select:focus {
  outline: none;
}


.button-left {
  width: 50%;
  height: 20px;
}

.button-rigth {
  width: 50%;
  height: 20px;
  text-align: right;
}

.button-row-top {
  width: 100%;
  height: auto;
  min-height: 30px;
  display: flex;
  margin-top: 10px;
}

.select {
  /* Weißer Hintergrund */
  color: black;
  /* Schwarzer Text */
  border: none;
  /* Kein Rand */
  appearance: none;
  /* Standard-Browser-Styling entfernen */
  -webkit-appearance: none;
  /* Speziell für WebKit-Browser */
  -moz-appearance: none;
  /* Speziell für Mozilla-Browser */
  font-family: Times New Roman, serif;
  font-size: medium;
}



select {
  font-family: inherit;
  /* Erbt die Schriftart des Elternelements */
  font-size: inherit;
  /* Erbt die Schriftgröße des Elternelements */
}

.select::placeholder {
  /* Beispiel-Stile für den Placeholder */
  color: gray;

  font-family: inherit;
  font-size: inherit;
  text-align: center;

}

.dotContainerMain {
  border: 1px solid #000;
  border-radius: 4px;
  height: 70px;
  display: flex;
  margin-left: auto;
  margin-right: auto;
  align-items: center;
  width: 100%;
  margin-top: 25px;
}
</style>
