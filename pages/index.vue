<template>
  <div class="container">
    <title>Les Freres</title>

    <h1 class="center">Bestseller</h1>


    <div class="showSmall">
      <div class="containerProduct showSmall">
        <div class="item-container" style="width: 44%"
          @click="goToProduct(productStore.products[carouselProductIds[0]].id - 1)">
          <div>
            <div>

              <div>


                <img class="imgSmall" :src="`/images/produkte/${productStore.products[carouselProductIds[0]].image[1]}`"
                  :alt="`Produktbild ${productStore.products[carouselProductIds[0]].name}`" :placeholder="[390, 390]"
                  width="390" height="390" />


              </div>

            </div>

            <h3 style="text-align: center; margin-bottom: 0px;">{{
              productStore.products[carouselProductIds[0]].name
              }}</h3>

            <div class="center2">

              <div class="costContainer">
                <h4 v-show="productStore.products[carouselProductIds[0]].sale"
                  style="align-items: center; margin: 15px 5px 15px 0;">
                  {{ productStore.products[carouselProductIds[0]].saleCost }}€
                </h4>

                <h4 style="text-align: center; "
                  :class="{ strikethrough: productStore.products[carouselProductIds[0]].sale }">
                  {{ productStore.products[carouselProductIds[0]].cost }}€
                </h4>
              </div>

            </div>
          </div>


        </div>
        <div class="item-container" style="width: 44%"
          @click="goToProduct(productStore.products[carouselProductIds[1]].id - 1)">
          <div>
            <div>

              <div>

                <img class="imgSmall" :src="`/images/produkte/${productStore.products[carouselProductIds[1]].image[1]}`"
                  :alt="`Produktbild ${productStore.products[carouselProductIds[1]].name}`" :placeholder="[390, 390]"
                  width="390" height="390" />

              </div>

            </div>

            <h3 style="text-align: center; margin-bottom: 0px;">{{
              productStore.products[carouselProductIds[1]].name
              }}</h3>

            <div class="center2">

              <div class="costContainer">
                <h4 v-show="productStore.products[carouselProductIds[1]].sale"
                  style="align-items: center; margin: 15px 5px 15px 0;">
                  {{ productStore.products[carouselProductIds[1]].saleCost }}€
                </h4>

                <h4 style="text-align: center; "
                  :class="{ strikethrough: productStore.products[carouselProductIds[1]].sale }">
                  {{ productStore.products[carouselProductIds[1]].cost }}€
                </h4>
              </div>

            </div>
          </div>


        </div>
      </div>
    </div>

    <div class="showBig">
      <div class="vertikalSmall horizontal midBased">
        <a :href="`/product/${carouselProductIds[0]}`" class="productContainerStart center" style="padding-top: 20px;">
          <NuxtImg style="object-fit: contain;" class="img imgProductSmall" :src="`/images/produkte/${productStore.products[carouselProductIds[0]].image[1] ||
            productStore.products[carouselProductIds[0]].image[0]}`"
            :alt="`Produktbild ${productStore.products[0].name}`" sizes="(max-width: 1000px) 100vw, 550px" />

          <h1 style="margin-bottom: 0px;">{{ productStore.products[carouselProductIds[0]
          ].name }}</h1>
          <div
            style="display: flex; align-items: center; justify-content: center; text-decoration: none; margin-top: 0px;">

            <h3 :class="{ strikethrough: productStore.products[carouselProductIds[0]].sale }">{{
              productStore.products[carouselProductIds[0]
              ].cost }} €</h3>
            <h3 v-show="productStore.products[carouselProductIds[0]].sale" style="margin-left: 12px;">{{
              productStore.products[carouselProductIds[0]
              ].saleCost }} €</h3>
          </div>
        </a>

        <a :href="`/product/${carouselProductIds[1]
          }`" class="productContainerStart center" style="padding-top: 20px;">
          <NuxtImg style="object-fit: contain;" class="img imgProductSmall" :src="`/images/produkte/${productStore.products[carouselProductIds[1]].image[1] ||
            productStore.products[carouselProductIds[1]].image[0]}`" sizes="(max-width: 1000px) 100vw, 550px"
            :alt="`Produktbild ${productStore.products[1].name}`" />
          <h1 style="margin-bottom: 0px;">{{ productStore.products[carouselProductIds[1]].name }}</h1>
          <div style="display: flex; align-items: center; justify-content: center; text-decoration: none;">

            <h3 :class="{ strikethrough: productStore.products[carouselProductIds[1]].sale }">{{
              productStore.products[carouselProductIds[1]
              ].cost }} €</h3>
            <h3 v-show="productStore.products[carouselProductIds[1]].sale" style="margin-left: 12px;">{{
              productStore.products[carouselProductIds[1]
              ].saleCost }} €</h3>
          </div>
        </a>

        <a :href="`/product/${carouselProductIds[2]}`" class="productContainerStart center" style="padding-top: 20px;">
          <NuxtImg class="img imgProductSmall" :src="`/images/produkte/${productStore.products[carouselProductIds[2]].image[1] ||
            productStore.products[carouselProductIds[2]].image[0]}`" sizes="(max-width: 1000px) 100vw, 550px"
            :alt="`Produktbild ${productStore.products[carouselProductIds[2]].name}`" />
          <h1 style="margin-bottom: 0px;">{{ productStore.products[carouselProductIds[2]].name }}</h1>
          <div style="display: flex; align-items: center; justify-content: center; text-decoration: none;">
            <h3 :class="{ strikethrough: productStore.products[carouselProductIds[2]].sale }">{{
              productStore.products[carouselProductIds[2]
              ].cost }} €</h3>
            <h3 v-show="productStore.products[carouselProductIds[2]].sale" style="margin-left: 12px;">{{
              productStore.products[carouselProductIds[2]
              ].saleCost }} €</h3>
          </div>

        </a>
      </div>

    </div>



    <a class="vertikalSmall horizontal block1">
      <div style="display: flex; align-items: center; justify-content: center; margin: 30px; max-height: 1000px">
        <div style="display: flex; flex-direction: column; align-items: center;">

          <button style="margin-bottom: 30px;" @click="goToProducts()">
            <h2>Alle Produkte</h2>
          </button>

          <h1 class="center">Kombiniere mehrere Ketten zur Halskette!</h1>
          <h2 class="center">Verbinde zwei Handketten, mit einer Verbindung, zu deiner individuellen
            Halskette</h2>
          <h1 class="center">Wechsel kreativ einzelne Stücke aus</h1>
          <h3 class="center">für noch mehr Freiheit und neue Kombinationen</h3>

        </div>
      </div>
      <a style="padding: 50px;" href="/editor">
        <NuxtImg class="img border imgSmall" :src="`/images/startPage/carousel/${cycleCounter}.webp`"
          :placeholder="[600, 600]" width="600" height="600" alt="Ketten Kombinationen"
          sizes="(max-width: 1000px) 100vw, 600px" />
      </a>
    </a>



    <div class="vertikalSmall horizontal block2">
      <div style="display: flex; align-items: center; justify-content: center; margin: 30px; max-height: 1000px">
        <div style="display: flex; flex-direction: column; align-items: center;">

          <button style="margin-bottom: 30px;" @click="goToProducts()">
            <h3>Alle Produkte</h3>
          </button>

          <h1 class="center">Kombiniere mehrere Ketten zur Halsketten!</h1>
          <div style="padding: 50px;">
            <NuxtImg class="img border imgSmall" :src="`/images/startPage/carousel/${cycleCounter}.webp`"
              :placeholder="[600, 600]" width="600" height="600" alt="Ketten Kombinationen"
              sizes="(max-width: 1000px) 100vw, 600px" />
          </div>
          <h2 class="center">Verbinde zwei Handketten mit einer Verbindung zu deiner individuellen
            Halskette</h2>
          <h1 class="center">Wechsel kreativ einzelne Stücke aus</h1>
          <h3 class="center">für noch mehr Freiheit und neue Kombinationen</h3>

        </div>
      </div>

    </div>



    <div class="vertikalSmall horizontal">
      <div style="display: flex; padding: 50px; justify-content: center; align-items: center;">
        <div>
          <NuxtImg class="img imgSmall border" src="/images/startPage/SpendeLogo.webp" :placeholder="[400, 400]"
            width="400" height="400" alt="Blumen Perle" sizes="(max-width: 1000px) 100vw, 600px" />
        </div>

      </div>
      <div style="display: flex; align-items: center; justify-content: center; margin: 30px; max-height: 432px">
        <p class="center">
          <a href="/editor" style="font-size: 30px">Du designst, wir spenden</a> für jede personalisierte Kette
          welche eine Blumenperle beinhaltet wird je 1€ an eine Naturschutz-Organisation gespendet. Genauere Infos und
          Nachweise werden auf Instagram bekannt gegeben.
        </p>
      </div>
    </div>




    <div class="vertikalSmall horizontal" v-show="false">
      <div style="display: flex; align-items: center; justify-content: center; margin: 30px; max-height: 1000px">
        <div style="display: flex; flex-direction: column; align-items: center;">

          <h1 class="center">Kreativität beginnt damit etwas zu machen.</h1>
          <h2 class="center">Wir nehmen dir die Arbeit ab, sodass du dich ganz auf den Design-Prozess
            konzentrieren kannst!</h2>
          <h1 class="center">Erstelle jetzt deine eigenen Schmuckvariationen</h1>
          <h3 class="center">um deinem Style die passenden Akzente zu verpassen.</h3>

        </div>
      </div>
      <a href="/product/20">
        <div style="padding: 50px;">
          <NuxtImg class="img border imgSmall" src="/images/startPage/FinalBlitz.webp" :placeholder="[600, 900]"
            width="600" max-height="900px" alt="Thunder Motive" sizes="(max-width: 1000px) 100vw, 600px" />
        </div>
      </a>
    </div>

    <div v-show="false" class="horizontal block1">
      <div style="padding: 50px;">

        <NuxtImg class="img" src="/images/startPage/BlockLogo.webp" :placeholder="[432, 460]" width="460" height="432"
          alt="Block-Logo" sizes="(max-width: 1000px) 100vw, 600px" />
      </div>
      <div style="display: flex; align-items: center; justify-content: center; margin: 30px; height: 432px">
        <p class="center">
          <a href="/editor" style="font-size: 30px">Erstelle deine eigenen Ketten</a> und lasse deiner Fantasie
          freien Raum. Les
          Freres steht für den Drang nach
          Individualismus in einer schnelllebigen Zeit, welche meist durch Fast Fashion dominiert wird. Wir bieten
          unseren Kunden eine einfache Art und Weiße um sich individuel auszudrücken. In einer gradlinigen Welt steht
          Les Freres steht für den Drang nach einer einfachen Art und Weise um sich individuell auszudrücken.
        </p>
      </div>
    </div>

    <h1>Galerie</h1>

    <div class="blockbox">
      <div class="block">
        <NuxtImg :src="`/images/produkte/${productStore.products[imageFeed[0]].image[1]}`"
          :alt="`Produktbild ${productStore.products[imageFeed[0]].name[1]}`" quality="80" class="image" />
      </div>
      <div class="block">
        <NuxtImg :src="`/images/produkte/${productStore.products[imageFeed[1]].image[1]}`"
          :alt="`Produktbild ${productStore.products[imageFeed[1]].name[1]}`" quality="80" class="image" />
      </div>
      <div class="block">
        <NuxtImg :src="`/images/produkte/${productStore.products[imageFeed[2]].image[1]}`"
          :alt="`Produktbild ${productStore.products[imageFeed[2]].name[1]}`" quality="80" class="image" />
      </div>
      <div class="block">
        <NuxtImg :src="`/images/produkte/${productStore.products[imageFeed[3]].image[1]}`"
          :alt="`Produktbild ${productStore.products[imageFeed[3]].name[1]}`" quality="80" class="image" />
      </div>
      <div class="block">
        <NuxtImg :src="`/images/produkte/${productStore.products[imageFeed[4]].image[1]}`"
          :alt="`Produktbild ${productStore.products[imageFeed[4]].name[1]}`" quality="80" class="image" />
      </div>
    </div>
    <div class="blockbox">
      <div class="block">
        <NuxtImg :src="`/images/produkte/${productStore.products[imageFeed[5]].image[1]}`"
          :alt="`Produktbild ${productStore.products[imageFeed[5]].name[1]}`" quality="80" class="image" />
      </div>
      <div class="block">
        <NuxtImg :src="`/images/produkte/${productStore.products[imageFeed[6]].image[1]}`"
          :alt="`Produktbild ${productStore.products[imageFeed[6]].name[1]}`" quality="80" class="image" />
      </div>
      <div class="block">
        <NuxtImg :src="`/images/produkte/${productStore.products[imageFeed[7]].image[1]}`"
          :alt="`Produktbild ${productStore.products[imageFeed[7]].name[1]}`" quality="80" class="image" />
      </div>
      <div class="block">
        <NuxtImg :src="`/images/produkte/${productStore.products[imageFeed[8]].image[1]}`"
          :alt="`Produktbild ${productStore.products[imageFeed[8]].name[1]}`" quality="80" class="image" />
      </div>
      <div class="block">
        <NuxtImg :src="`/images/produkte/${productStore.products[imageFeed[9]].image[1]}`"
          :alt="`Produktbild ${productStore.products[imageFeed[9]].name[1]}`" quality="80" class="image" />
      </div>
    </div>
    <div class="blockbox">
      <div class="block">
        <NuxtImg :src="`/images/produkte/${productStore.products[imageFeed[10]].image[2]}`"
          :alt="`Produktbild ${productStore.products[imageFeed[10]].name[1]}`" quality="80" class="image" />
      </div>
      <div class="block">
        <NuxtImg :src="`/images/produkte/${productStore.products[imageFeed[11]].image[2]}`"
          :alt="`Produktbild ${productStore.products[imageFeed[11]].name[1]}`" quality="80" class="image" />
      </div>
      <div class="block">
        <NuxtImg :src="`/images/produkte/${productStore.products[imageFeed[12]].image[1]}`"
          :alt="`Produktbild ${productStore.products[imageFeed[12]].name[1]}`" quality="80" class="image" />
      </div>
      <div class="block">
        <NuxtImg :src="`/images/produkte/${productStore.products[imageFeed[13]].image[1]}`"
          :alt="`Produktbild ${productStore.products[imageFeed[13]].name[1]}`" quality="80" class="image" />
      </div>
      <div class="block">
        <NuxtImg :src="`/images/produkte/${productStore.products[imageFeed[14]].image[0]}`"
          :alt="`Produktbild ${productStore.products[imageFeed[14]].name[1]}`" quality="80" class="image" />
      </div>
    </div>


  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useProductStore } from '~/stores/product';
import { onMounted, onUnmounted, ref } from 'vue';

const carouselProductIds = ref([20, 2, 9]);
const imageFeed = ref([0, 2, 4, 9, 7, 9, 6, 9, 20, 9, 20, 4, 9, 9, 20]);

const cycleCounter = ref(0); // Initialisiert die Zählvariable mit 0

const productStore = useProductStore();

const router = useRouter();

const goToProduct = async (index) => {
  router.push({ path: `/product/` + index });
};

const goToProducts = async (index) => {
  router.push({ path: `/product` });
};

onMounted(() => {

});

onUnmounted(() => {
});

</script>

<style scoped lang="scss">
@import '~/style.scss';

.showBig {
  display: none;
  /* Versteckt das Element standardmäßig auf allen Bildschirmen */

  @media (min-width: 769px) {
    display: block;
    /* Zeigt das Element auf größeren Bildschirmen an */
  }
}

.image {
  width: 100%;
  /* Bild nimmt die gesamte Breite des Containers ein */
  height: auto;
  /* Beibehaltung des Seitenverhältnisses */
  display: block;
  /* Entfernt mögliche Lücken bei Inline-Elementen */
}

.blockbox {
  display: flex;
  justify-content: center;
}

.block {
  height: 300px;
  width: 20%;
  height: auto;
}

.block1 {
  display: none; // Standardmäßig auf 'block' gesetzt für kleinere Bildschirme

  @media (min-width: 768px) {
    // Passt für Tablets und größere Geräte
    display: flex; // Standardmäßig auf 'block' gesetzt für kleinere Bildschirme

  }
}

.block2 {
  display: none; // Standardmäßig auf 'block' gesetzt für kleinere Bildschirme

  @media (max-width: 767px) {
    // Passt für Tablets und größere Geräte
    display: flex; // Standardmäßig auf 'block' gesetzt für kleinere Bildschirme

  }
}


.leftArrow {
  left: 0;
}

.rightArrow {
  right: 0;
}


.arrow-container {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background-color: transparent;

  .arrow {
    background-color: transparent;
    border: none;
    opacity: 0.5;
    color: black;
    cursor: pointer;
    font-size: 24px;
  }

  .arrow:hover {
    opacity: 1;
    border-radius: 5px;
    border: 2px solid black;
  }
}

.imgProductSmall {
  // Standard-Styling für größere Geräte
  width: 100%;
  height: auto;
}

@media (max-width: 1024px) {

  // Styling für iPads und ähnliche Geräte
  .imgProductSmall {
    width: 80%;
    height: auto;
  }
}

@media (max-width: 768px) {

  // Styling für Tablets und kleinere Geräte
  .imgProductSmall {
    width: 70%;
    height: auto;
  }
}

.carouselContainer {
  position: relative;
  /* Erforderlich für absolute Positionierung der Pfeile */
  display: flex;
  overflow: hidden;
  /* Prevent overflow */
  width: 100%;
  /* Flexbox aktivieren */
  align-items: center;
  /* Vertikale Zentrierung des Inhalts */
  justify-content: space-between;
  /* Platz zwischen den Pfeilen */
}


.imgSmall {
  @media (max-width: 768px) {
    // Passt für Tablets und größere Geräte
    width: 100%;
    height: auto;
  }
}

.productContainerStart {
  // background-color: $main-background-color;
  margin-left: 5%;
  margin-right: 5%;

  @media (max-width: 768px) {
    border: 2px solid black;
    border-radius: 5px;
    margin-top: 5px;

  }

}




.midBased {
  justify-content: center;
  width: 100%;
}

.border {
  border: 2px solid black;
  border-radius: 5px;
}

p {
  font-size: 20px;
}



.center {
  text-align: center;
}

//mobile bestseller

.costContainer {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: auto;
}

.containerProduct {
  width: 100%;
  margin: 0px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

.item-container {
  @media (max-width: 768px) {
    width: 49%;
    /* Feste Breite von 49% */
    height: auto;
  }

  position: relative; // Hinzufügen
  overflow: hidden;

  //background-color: $primary-color;
  border-radius: 5px;
  // border: 2px solid black;
  height: auto;

  img {
    width: 100%;
    height: 80%;
    object-fit: cover;
    object-position: center;
  }
}
</style>
