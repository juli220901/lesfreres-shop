<template>
  <div>
    <title>Custome Ketten</title>
    <h1 style="text-align: center;">Custome Ketten</h1>
    <div v-for="(produkt, index) in produkte">
      <div class="mainContainer" div v-if="index % 2 === 0">
        <div class="chainContainer">

        </div>
        <div class="blocker"></div>
        <div class="infoContainer">
          <table style="text-align: center; width: 100%; max-height: 220px;">
            <tr>
              <td></td>
              <td></td>
              <td>
                <button @click="goToEditor(produkt.dots, produkt.length)" style="margin: 10px;">Bearbeiten</button>
              </td>
            </tr>
          </table>
          <h2 style="margin-bottom: 25px; margin-top: 35px;">
            {{ produkt.name }}
          </h2>
          <p>
            {{ produkt.preis }}€
          </p>
          <button @click="goToWarenkorb(produkt)">
            Warenkorb
          </button>
        </div>
      </div>

      <div class="mainContainer" v-else>
        <div class="infoContainer">
          <table style="text-align: center; width: 100%; max-height: 220px;">
            <tr>
              <td></td>
              <td></td>
              <td>
                <button @click="goToEditor(produkt.dots, produkt.length)" style="margin: 10px;">Bearbeiten</button>
              </td>
            </tr>
          </table>
          <h2 style="margin-bottom: 25px; margin-top: 35px;">
            {{ produkt.name }}
          </h2>
          <p>
            {{ produkt.preis }}€
          </p>
          <button @click="goToWarenkorb(produkt)">
            Warenkorb
          </button>
        </div>

        <div class="blocker"></div>

        <div class="chainContainer">

        </div>
      </div>
    </div>



  </div>
</template>

<script>
import { onMounted, ref } from 'vue';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '~/plugins/firebase';
import { useDotsStore } from '~/stores/dots';
import { useRouter } from 'vue-router'; // Importiere useRouter

import { useShoppingcartStore } from '~/stores/shoppingcart';

export default {
  data() {
    return {
      produkte: [
        {
          name: 'Produkt 1',
          length: 12,
          preis: 10.50,
          dots: [
            { image: "letterG.png", length: 0.1, cost: 0.1 },
            { image: "letterG.png", cost: 0.1, length: 0.1 },
            { length: 0.1, image: "letterG.png", cost: 0.1 },
            { length: 0.1, cost: 0.1, image: "letterG.png" },
            { cost: 0.1, image: "letterG.png", length: 0.1 }
          ]

        },
        {
          name: 'Produkt 2',
          length: 12,
          preis: 10.50,
          dots: [
            { image: "letterG.png", length: 0.1, cost: 0.1 },
            { image: "letterG.png", cost: 0.1, length: 0.1 },
            { length: 0.1, image: "letterG.png", cost: 0.1 },
            { length: 0.1, cost: 0.1, image: "letterG.png" },
            { cost: 0.1, image: "letterG.png", length: 0.1 }
          ]

        },
        {
          name: 'Produkt 1',
          preis: 10.50,
          length: 12,
          dots: [
            { image: "letterH.png", length: 0.1, cost: 0.1 },
            { image: "letterG.png", cost: 0.1, length: 0.1 },
            { length: 0.1, image: "letterG.png", cost: 0.1 },
            { length: 0.1, cost: 0.1, image: "letterG.png" },
            { cost: 0.1, image: "letterG.png", length: 0.1 }
          ]

        },
        {
          name: 'Produkt 1',
          preis: 10.50,
          length: 12,
          dots: [
            { image: "letterH.png", length: 0.1, cost: 0.1 },
            { image: "letterG.png", cost: 0.1, length: 0.1 },
            { length: 0.1, image: "letterG.png", cost: 0.1 },
            { length: 0.1, cost: 0.1, image: "letterG.png" },
            { cost: 0.1, image: "letterG.png", length: 0.1 }
          ]

        },
        // Weitere Produkte
      ]
    };
  },

  setup() {
    const activeUser = ref(false);
    const shoppingcartStore = useShoppingcartStore();
    const dotsStore = useDotsStore();
    const router = useRouter(); // Erhalte die router-Instanz


    onMounted(() => {
      onAuthStateChanged(auth, (user) => {
        activeUser.value = user;
      });
    });

    const goToWarenkorb = async (produkt) => {
      console.log("in")
      shoppingcartStore.addItemWithValidation({
        length: produkt.length,
        costItem: parseFloat(produkt.preis.toFixed(2)),
        allDots: produkt.dots,
        description: 'customized',
      });
    };

    const goToEditor = async (dots, length) => {
      console.log("out")
      dotsStore.setDots(dots, length);
      router.push({ path: `/EditorPage` });

    };

    return {
      activeUser,
      goToWarenkorb,
      goToEditor
    };
  },
};
</script>

<style scoped lang="scss">
@import '~/style.scss';

td {
  width: 100%;
}

.mainContainer {
  display: flex;
  margin-left: auto;
  margin-right: auto;
  align-items: center;
  width: 96%;
  margin-top: 20px;
}

.chainContainer {
  background-color: $primary-color;
  width: 69%;
  height: 220px;
  border-radius: 5px;
  border: 2px solid black;
}

.blocker {
  width: 2%;
}

.infoContainer {
  background-color: $primary-color;
  width: 29%;
  height: 220px;
  text-align: center;
  border-radius: 5px;
  border: 2px solid black;
}
</style>