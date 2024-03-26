<template>
  <div>
    <title>Les Freres</title>
    <h1 style="text-align: center;">Les Freres</h1>
    <div v-for="(produkt, index) in produkte" :key="index">
      <div class="mainContainer" v-if="index % 2 === 0">
        <div class="chainContainer">
          <img :src="`/images/produkte/${produkt.image}`" :alt="produkt.image" />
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
          <h2 style="margin-bottom: 25px; margin-top: 35px;">{{ produkt.name }}</h2>
          <p>{{ produkt.preis }}€</p>
          <button @click="goToWarenkorb(produkt)">Warenkorb</button>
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
          <h2 style="margin-bottom: 25px; margin-top: 35px;">{{ produkt.name }}</h2>
          <p>{{ produkt.preis }}€</p>
          <button @click="goToWarenkorb(produkt)">Warenkorb</button>
        </div>
        <div class="blocker"></div>
        <div class="chainContainer"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { onAuthStateChanged } from 'firebase/auth';
import { useDotsStore } from '~/stores/dots';
import { useRouter } from 'vue-router';
import { useShoppingcartStore } from '~/stores/shoppingcart';
import { useNuxtApp } from '#app';

const produkte = ref([
  {
    name: 'Produkt 1',
    length: 12,
    preis: 10.50,
    image: "produkt1.png",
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
    image: "produkt1.png",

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
      { image: "letterH.png", length: 0.1, cost: 0.1, sizeX: 0.1, sizeY: 0.1 },
      { image: "letterG.png", cost: 0.1, length: 0.1, sizeX: 0.1, sizeY: 0.1 },
      { length: 0.1, image: "letterG.png", cost: 0.1, sizeX: 0.1, sizeY: 0.1 },
      { length: 0.1, cost: 0.1, image: "letterG.png", sizeX: 0.1, sizeY: 0.1 },
      { cost: 0.1, image: "letterG.png", length: 0.1, sizeX: 0.1, sizeY: 0.1 }
    ]

  },
  // Weitere Produkte
]);

const activeUser = ref(false);
const shoppingcartStore = useShoppingcartStore();
const dotsStore = useDotsStore();
const router = useRouter();
const { $auth } = useNuxtApp();

onMounted(() => {
  onAuthStateChanged($auth, (user) => {
    activeUser.value = user !== null;
  });
});

const goToWarenkorb = async (produkt) => {
  shoppingcartStore.addItemWithValidation({
    length: produkt.length,
    costItem: parseFloat(produkt.preis.toFixed(2)),
    allDots: produkt.dots,
    description: 'Kette ' + produkt.name,
    customized: false,
  });
};

const goToEditor = async (dots, length) => {
  console.log("out");
  dotsStore.setDots(dots, length);
  router.push({ path: `/EditorPage` });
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

.chainContainer img {
  width: 100%;
  /* stellt sicher, dass das Bild die volle Breite des Containers einnimmt */
  max-height: 100%;
  /* stellt sicher, dass die maximale Höhe des Bildes nicht größer als der Container ist */
  object-fit: cover;
  /* sorgt dafür, dass das Bild den Container bedeckt, ohne seine Seitenverhältnisse zu verzerren */
}
</style>
