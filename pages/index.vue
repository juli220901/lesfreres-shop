<template>
  <div class="container">
    <title>Les Freres</title>

    <!-- <div style="width: 100%">
      <NuxtImg class="img" src="/images/startPage/logoBanner.jpg" alt="BeispielBild1"
        style="width: 100%; height: auto; object-fit: contain;" />
    </div>-->
    <div class="center">
      <NuxtImg class="img" src="/images/startPage/Logo.png" alt="Les Freres Logo"
        style="object-fit: contain; max-width: 500px;" />
    </div>

    <!--<h1 class="yeseva-one-regular center">Les Freres</h1>-->



    <h1 class="center">Bestseller</h1>
    <div class="carouselContainer">
      <div class="arrow-container leftArrow">
        <button @click="nextImage('left')" class="arrow">◄</button>
      </div>
      <div class="vertikalSmall horizontal midBased" @touchstart="handleTouchStart" @touchmove="handleTouchMove"
        @touchend="handleTouchEnd()">
        <a :href="`/product/${carouselProductIds[currentIndex[0]]}`" class="productContainerStart center"
          style="padding-top: 20px;">
          <NuxtImg style="object-fit: contain;" class="img imgProductSmall" :src="`/images/produkte/${productStore.products[carouselProductIds[currentIndex[0]]].image[1] ||
            productStore.products[carouselProductIds[currentIndex[0]]].image[0]}`" :placeholder="[350, 350]"
            :alt="`Produktbild ${productStore.products[currentIndex[0]].name}`" width="350" height="350"
            sizes="(max-width: 1000px) 100vw, 600px" />

          <h1 style="margin-bottom: 0px;">{{ productStore.products[carouselProductIds[currentIndex[0]]
          ].name }}</h1>
          <div
            style="display: flex; align-items: center; justify-content: center; text-decoration: none; margin-top: 0px;">

            <h3 :class="{ strikethrough: productStore.products[carouselProductIds[currentIndex[0]]].sale }">{{
              productStore.products[carouselProductIds[currentIndex[0]]
              ].cost }} €</h3>
            <h3 v-show="productStore.products[carouselProductIds[currentIndex[0]]].sale" style="margin-left: 12px;">{{
              productStore.products[carouselProductIds[currentIndex[0]]
              ].saleCost }} €</h3>
          </div>
        </a>

        <a :href="`/product/${carouselProductIds[currentIndex[1]]
          }`" class="productContainerStart center showBig" style="padding-top: 20px;">
          <NuxtImg style="object-fit: contain;" class="img imgProductSmall" :src="`/images/produkte/${productStore.products[carouselProductIds[currentIndex[1]]].image[1] ||
            productStore.products[carouselProductIds[currentIndex[1]]].image[0]}`" :placeholder="[350, 350]"
            width="350" height="350" :alt="`Produktbild ${productStore.products[currentIndex[1]].name}`"
            sizes="(max-width: 1000px) 100vw, 600px" />
          <h1 style="margin-bottom: 0px;">{{ productStore.products[carouselProductIds[currentIndex[1]]].name }}</h1>
          <div style="display: flex; align-items: center; justify-content: center; text-decoration: none;">

            <h3 :class="{ strikethrough: productStore.products[carouselProductIds[currentIndex[1]]].sale }">{{
              productStore.products[carouselProductIds[currentIndex[1]]
              ].cost }} €</h3>
            <h3 v-show="productStore.products[carouselProductIds[currentIndex[1]]].sale" style="margin-left: 12px;">{{
              productStore.products[carouselProductIds[currentIndex[1]]
              ].saleCost }} €</h3>
          </div>
        </a>

        <a :href="`/product/${carouselProductIds[currentIndex[2]]}`" class="productContainerStart center showBig"
          style="padding-top: 20px;">
          <NuxtImg class="img imgProductSmall" :src="`/images/produkte/${productStore.products[carouselProductIds[currentIndex[2]]].image[1] ||
            productStore.products[carouselProductIds[currentIndex[2]]].image[0]}`" :placeholder="[350, 350]"
            width="350" height="350"
            :alt="`Produktbild ${productStore.products[carouselProductIds[currentIndex[2]]].name}`"
            sizes="(max-width: 1000px) 100vw, 600px" />
          <h1 style="margin-bottom: 0px;">{{ productStore.products[carouselProductIds[currentIndex[2]]].name }}</h1>
          <div style="display: flex; align-items: center; justify-content: center; text-decoration: none;">
            <h3 :class="{ strikethrough: productStore.products[carouselProductIds[currentIndex[2]]].sale }">{{
              productStore.products[carouselProductIds[currentIndex[2]]
              ].cost }} €</h3>
            <h3 v-show="productStore.products[carouselProductIds[currentIndex[2]]].sale" style="margin-left: 12px;">{{
              productStore.products[carouselProductIds[currentIndex[2]]
              ].saleCost }} €</h3>
          </div>

        </a>
      </div>
      <div class="arrow-container rightArrow">
        <button @click="nextImage('right')" class="arrow">►</button>
      </div>
    </div>



    <a class="vertikalSmall horizontal block1" href="/editor">
      <div style="display: flex; align-items: center; justify-content: center; margin: 30px; max-height: 1000px">
        <div style="display: flex; flex-direction: column; align-items: center;">

          <h1 class="yeseva-one-regular center">Kombiniere mehrere Ketten zur Halsketten!</h1>
          <h2 class="yeseva-one-regular center">Verbinde zwei Handketten, mit einer Verbindung, zu deiner individuellen
            Halskette</h2>
          <h1 class="yeseva-one-regular center">Wechsel kreativ einzelne Stücke aus</h1>
          <h3 class="yeseva-one-regular center">für noch mehr Freiheit und neue Kombinationen</h3>

        </div>
      </div>
      <div style="padding: 50px;">
        <NuxtImg class="img border imgSmall" :src="`/images/startPage/carousel/${cycleCounter}.webp`"
          :placeholder="[600, 500]" width="500" height="600" alt="Ketten Kombinationen"
          sizes="(max-width: 1000px) 100vw, 600px" />
      </div>
    </a>



    <div class="vertikalSmall horizontal block2">
      <div style="display: flex; align-items: center; justify-content: center; margin: 30px; max-height: 1000px">
        <div style="display: flex; flex-direction: column; align-items: center;">

          <h1 class="yeseva-one-regular center">Kombiniere mehrere Ketten zur Halsketten!</h1>
          <div style="padding: 50px;">
            <NuxtImg class="img border imgSmall" :src="`/images/startPage/carousel/${cycleCounter}.webp`"
              :placeholder="[600, 500]" width="500" height="600" alt="Ketten Kombinationen"
              sizes="(max-width: 1000px) 100vw, 600px" />
          </div>
          <h2 class="yeseva-one-regular center">Verbinde zwei Handketten mit einer Verbindung zu deiner individuellen
            Halskette</h2>
          <h1 class="yeseva-one-regular center">Wechsel kreativ einzelne Stücke aus</h1>
          <h3 class="yeseva-one-regular center">für noch mehr Freiheit und neue Kombinationen</h3>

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
        <p class="yeseva-one-regular center">
          <a href="/editor" style="font-size: 30px">Du designst, wir Spenden</a> für jede personalisierte Kette
          welche eine Blumenperle beinhaltet wird je 1€ an eine Naturschutz-Organisation gespendet. Genauere Infos und
          Nachweise werden auf Instagram bekannt gegeben.
        </p>
      </div>
    </div>




    <div class="vertikalSmall horizontal">
      <div style="display: flex; align-items: center; justify-content: center; margin: 30px; max-height: 1000px">
        <div style="display: flex; flex-direction: column; align-items: center;">

          <h1 class="yeseva-one-regular center">Kreativität beginnt damit etwas zu machen.</h1>
          <h2 class="yeseva-one-regular center">wir nehmen dir die Arbeit ab, sodass du dich ganz auf den Design-Prozess
            konzentrieren kannst!</h2>
          <h1 class="yeseva-one-regular center">Erstelle jetzt deine eigenen Schmuckvariationen</h1>
          <h3 class="yeseva-one-regular center">um deinem Style die passenden Akzente zu verpassen.</h3>

        </div>
      </div>
      <a href="/product/20">
        <div style="padding: 50px;">
          <NuxtImg class="img border imgSmall" src="/images/startPage/FinalBlitz.webp" :placeholder="[600, 900]"
            width="600" max-height="900px" alt="Thunder Motive" sizes="(max-width: 1000px) 100vw, 600px" />
        </div>
      </a>
    </div>

    <div class="horizontal block1">
      <div style="padding: 50px;">

        <NuxtImg class="img" src="/images/startPage/BlockLogo.webp" :placeholder="[432, 460]" width="460" height="432"
          alt="Block-Logo" sizes="(max-width: 1000px) 100vw, 600px" />
      </div>
      <div style="display: flex; align-items: center; justify-content: center; margin: 30px; height: 432px">
        <p class="yeseva-one-regular center">
          <a href="/editor" style="font-size: 30px">Erstelle deine eigenen Ketten</a> und lasse deiner Fantasie
          freien Raum. Les
          Freres steht für den Drang nach
          Individualismus in einer schnelllebigen Zeit, welche meist durch Fast Fashion dominiert wird. Wir bieten
          unseren Kunden eine einfache Art und Weiße um sich individuel auszudrücken. In einer gradlinigen Welt steht
          Les Freres steht für den Drang nach einer einfachen Art und Weise um sich individuell auszudrücken.
        </p>
      </div>
    </div>

  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useProductStore } from '~/stores/product';
import { onMounted, onUnmounted, ref } from 'vue';

const cycleCounter = ref(0); // Initialisiert die Zählvariable mit 0

const productStore = useProductStore();

const router = useRouter();

const carouselProductIds = ref([20, 9, 2, 4, 3]);

const currentIndex = ref([0, 1, 2]); // Aktueller Index im Array

const touchStartX = ref(0); // Startpunkt des Touches
const touchEndX = ref(0);   // Endpunkt des Touches

const handleTouchStart = (event) => {
  touchStartX.value = event.changedTouches[0].clientX;
};

const handleTouchMove = (event) => {
  touchEndX.value = event.changedTouches[0].clientX;
};

const preloadImage = (src) => {
  const img = new Image();
  img.src = src;
};

const preloadCarouselImages = () => {
  carouselProductIds.value.forEach((id) => {
    const product = productStore.products[id];

    // Lade beide Bilder vor (image[1] und image[0], falls vorhanden)
    if (product.image[0]) {
      preloadImage(`/images/produkte/${product.image[0]}`);
    }
    if (product.image[1]) {
      preloadImage(`/images/produkte/${product.image[1]}`);
    }
  });
};


const handleTouchEnd = () => {
  const swipeDistance = touchEndX.value - touchStartX.value;
  const swipeThreshold = 50; // Mindestdistanz für einen Swipe

  if (swipeDistance > swipeThreshold) {
    // Swipe nach rechts
    nextImage('left');
  } else if (swipeDistance < -swipeThreshold) {
    // Swipe nach links
    nextImage('right');
  }
};

const nextImage = (direction) => {
  if (direction === 'right') {
    // Für jedes Element im Index-Array berechnen wir den nächsten Index
    currentIndex.value = currentIndex.value.map((index, i) =>
      (index + 1) % carouselProductIds.value.length
    );
  } else if (direction === 'left') {
    // Für jedes Element im Index-Array berechnen wir den vorherigen Index
    currentIndex.value = currentIndex.value.map((index, i) =>
      (index - 1 + carouselProductIds.value.length) % carouselProductIds.value.length
    );
  }
};

// Funktion, um den Counter zu aktualisieren
const updateCounter = () => {
  cycleCounter.value = (cycleCounter.value + 1) % 5;

  // nextImage('right');
};

let intervalId; // Variable zur Speicherung der Interval-ID

onMounted(() => {
  preloadCarouselImages();
  intervalId = setInterval(updateCounter, 2000); // Setzt das Interval, um den Counter alle 3 Sekunden zu aktualisieren
});

onUnmounted(() => {
  clearInterval(intervalId); // Bereinigt das Interval, wenn die Komponente demontiert wird
});



</script>

<style scoped lang="scss">
@import '~/style.scss';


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
</style>
