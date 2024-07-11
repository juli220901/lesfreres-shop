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

    <div>
      <p style="text-align: center; margin: 30px;">Leider sind wir momentan in Sommerpause und Bestellungen werden erst
        wieder im Herbst entgegen genommen.
        Erstelle
        dennoch bereits jetzt deine eigene Perlenkette und speicher diese in deinem Account um sie so schnell es geht
        dann
        zu bestellen!</p>
    </div>


    <h1 class="center">Bestseller</h1>
    <div class="vertikalSmall horizontal midBased">
      <a :href="`/product/${product1}`" class="productContainerStart center" style="padding-top: 20px;">
        <NuxtImg style="object-fit: contain;" class="img imgProductSmall"
          :src="`/images/produkte/${productStore.products[product1].image[0]}`" :placeholder="[350, 350]"
          :alt="`Produktbild ${productStore.products[product1].name}`" width="350" height="350"
          sizes="(max-width: 1000px) 100vw, 600px" />

        <h1>{{ productStore.products[product1].name }}</h1>
        <h3>{{ productStore.products[product1].cost }} €</h3>
      </a>

      <a :href="`/product/${product2}`" class="productContainerStart center" style="padding-top: 20px;">
        <NuxtImg class="img imgProductSmall" :src="`/images/produkte/${productStore.products[product2].image[1]}`"
          :placeholder="[350, 350]" width="350" height="350"
          :alt="`Produktbild ${productStore.products[product2].name}`" sizes="(max-width: 1000px) 100vw, 600px" />
        <h1>{{ productStore.products[product2].name }}</h1>
        <h3>{{ productStore.products[product2].cost }} €</h3>
      </a>

      <a :href="`/product/${product3}`" class="productContainerStart center" style="padding-top: 20px;">
        <NuxtImg class="img imgProductSmall" :src="`/images/produkte/${productStore.products[product3].image[1]}`"
          :placeholder="[350, 350]" width="350" height="350"
          :alt="`Produktbild ${productStore.products[product3].name}`" sizes="(max-width: 1000px) 100vw, 600px" />
        <h1>{{ productStore.products[product3].name }}</h1>
        <h3>{{ productStore.products[product3].cost }} €</h3>
      </a>

    </div>



    <div class="vertikalSmall horizontal block1">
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
    </div>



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
          <a href="/editor/10" style="font-size: 30px">Du designst, wir Spenden</a> für jede personalisierte Kette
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
          <a href="/editor/12" style="font-size: 30px">Erstelle deine eigenen Ketten</a> und lasse deiner Fantasie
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
const product1 = ref(20);
const product2 = ref(9);
const product3 = ref(2);


// Funktion, um den Counter zu aktualisieren
const updateCounter = () => {
  cycleCounter.value = (cycleCounter.value + 1) % 5;
};

let intervalId; // Variable zur Speicherung der Interval-ID

onMounted(() => {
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
