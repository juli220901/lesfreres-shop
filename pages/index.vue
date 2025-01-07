<template>
  <div class="container">
    <title>Les Freres - Individuelle Perlenarmbänder & Schmuck gestalten</title>

    <div class="showSmall">


      <div class="categories" @click="goToProductKette('Armband')"
        style="justify-content: center; align-items: center; width: 100%; display: flex; flex-direction: column; position: relative;">
        <img class="imgCategory" src="/images/produkte/2.jpg"
          alt="Wähle zwischen vielen verschiedenen personalisierbaren Ketten und Armbändern" />
        <h2 class="buttonOnPicMobile"
          style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); color: white; font-size: 1.5rem; text-align: center;">
          Ketten</h2>
      </div>


      <div class="categories" @click="goToEditor()"
        style="justify-content: center; align-items: center; width: 100%; display: flex; flex-direction: column; position: relative;">
        <img class="imgCategory" src="/images/produkte/3.jpeg"
          alt="Erstelle deine eigene personalisierte Kette/Armband" />
        <h2 class="buttonOnPicMobile"
          style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); color: white; font-size: 1.5rem; text-align: center;">
          Personalisiere deine Kette</h2>
      </div>
      <div class="categories" @click="goToProductKette('TShirt')"
        style="justify-content: center; align-items: center; width: 100%; display: flex; flex-direction: column; position: relative;">
        <img class="imgCategory" src="/images/produkte/1.jpeg"
          alt="Holle dir ein Les Freres T-Shirt in verschiedenen Farben" />
        <h2 class="buttonOnPicMobile"
          style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); color: white; font-size: 1.5rem; text-align: center;">
          T-Shirts</h2>
      </div>
    </div>

    <div class="showBigCategories" style="width: 100%; margin-top: 12px;">
      <div class="categories" @click="goToProductKette('Armband')"
        style="justify-content: center; align-items: center; flex: 1; display: flex; flex-direction: column; position: relative;">
        <img class="imgCategoryDesktop" src="/images/produkte/2.jpg" style="width: 100%; height: auto;"
          alt="Wähle zwischen vielen verschiedenen personalisierbaren Ketten und Armbändern" />
        <h2 class="buttonOnPic"
          style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); color: white; font-size: 1.5rem; text-align: center;">
          Ketten</h2>
      </div>

      <div class="categories" @click="goToEditor()"
        style="justify-content: center; align-items: center; flex: 1; display: flex; flex-direction: column; position: relative;">
        <img class="imgCategoryDesktop" src="/images/produkte/3.jpeg" style="width: 100%; height: auto;"
          alt="Erstelle deine eigene personalisierte Kette/Armband" />
        <h2 class="buttonOnPic"
          style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); color: white; font-size: 1.5rem; text-align: center;">
          Personalisiere deine Kette</h2>
      </div>
      <div class="categories" @click="goToProductKette('TShirt')"
        style="justify-content: center; align-items: center; flex: 1; display: flex; flex-direction: column; position: relative;">
        <img class="imgCategoryDesktop" src="/images/produkte/1.jpeg" style="width: 100%; height: auto;"
          alt="Holle dir ein Les Freres T-Shirt in verschiedenen Farben" />
        <h2 class="buttonOnPic"
          style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); color: white; font-size: 1.5rem; text-align: center;">
          T-Shirts</h2>
      </div>
    </div>

    <h1 style="text-align: center;"> by Les Freres</h1>





    <div class="vertikalSmall showBig">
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




    <ClientOnly>
      <h2>Galerie</h2>

      <div class="blockbox1">
        <div class="block">
          <NuxtImg src="/images/Galerie/1.webp" alt="Perlenketten Bild" quality="80" class="image" loading="lazy" />
        </div>
        <div class="block">
          <NuxtImg src="/images/Galerie/2.webp" alt="Perlenketten Bild" quality="80" class="image" loading="lazy" />
        </div>
        <div class="block">
          <NuxtImg src="/images/Galerie/3.webp" alt="Perlenketten Bild" quality="80" class="image" loading="lazy" />
        </div>
        <div class="block">
          <NuxtImg src="/images/Galerie/4.webp" alt="Perlenketten Bild" quality="80" class="image" loading="lazy" />
        </div>
        <div class="block">
          <NuxtImg src="/images/Galerie/5.webp" alt="Perlenketten Bild" quality="80" class="image" loading="lazy" />
        </div>
        <div class="block">
          <NuxtImg src="/images/Galerie/11.webp" alt="Perlenketten Bild" quality="80" class="image" loading="lazy" />
        </div>
        <div class="block">
          <NuxtImg src="/images/Galerie/12.webp" alt="Perlenketten Bild" quality="80" class="image" />
        </div>
        <div class="block">
          <NuxtImg src="/images/Galerie/13.webp" alt="Perlenketten Bild" quality="80" class="image" />
        </div>
        <div class="block">
          <NuxtImg src="/images/Galerie/7.webp" alt="Perlenketten Bild" quality="80" class="image" />
        </div>
        <div class="block">
          <NuxtImg src="/images/Galerie/15.webp" alt="Perlenketten Bild" quality="80" class="image" />
        </div>
        <div class="block">
          <NuxtImg src="/images/Galerie/6.webp" alt="Perlenketten Bild" quality="80" class="image" />
        </div>
        <div class="block">
          <NuxtImg src="/images/Galerie/14.webp" alt="Perlenketten Bild" quality="80" class="image" />
        </div>
        <div class="block">
          <NuxtImg src="/images/Galerie/8.webp" alt="Perlenketten Bild" quality="80" class="image" />
        </div>
        <div class="block">
          <NuxtImg src="/images/Galerie/9.webp" alt="Perlenketten Bild" quality="80" class="image" />
        </div>
        <div class="block">
          <NuxtImg src="/images/Galerie/10.webp" alt="Perlenketten Bild" quality="80" class="image" />
        </div>
      </div>
    </ClientOnly>

  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { onMounted, onUnmounted, ref } from 'vue';


const router = useRouter();

const goToProductKette = async (category) => {
  await router.push({ path: `/product/` + category });
};

const goToProduct = async (index) => {
  router.push({ path: `/product/` + index });
};

const goToProducts = async (index) => {
  router.push({ path: `/product` });
};

const goToEditor = async (index) => {
  router.push({ path: `/editor` });
};

onMounted(() => {

});

onUnmounted(() => {
});

</script>

<style scoped lang="scss">
@use '~/style.scss' as style;

.buttonOnPicMobile {
  background-color: blue;
  padding: 17px;
  border-radius: 50%;
  /* Kreisform */

}

.showBigCategories {
  display: none;
  /* Versteckt das Element standardmäßig auf allen Bildschirmen */

  @media (min-width: 769px) {
    display: flex;
    /* Zeigt das Element auf größeren Bildschirmen an */
  }
}



.buttonOnPic {
  background-color: blue;
  padding: 15px;
  border-radius: 80%;
  /* Sicherstellen, dass das Element skaliert werden kann */
}

/* Hover-Effekt */
.buttonOnPic:hover {
  background-color: darkblue;

  cursor: pointer;
  /* Zeigt den Mauszeiger als Pointer an */
}


/* Optional: Verändert die Opazität des Buttons, wenn die Kategorie als Ganzes überfahren wird */
.categories:hover .buttonOnPic {
  opacity: 0.9;
  /* Reduziert die Opazität des Buttons */
}



.showBig {
  display: none;
  /* Versteckt das Element standardmäßig auf allen Bildschirmen */

  @media (min-width: 769px) {
    display: flex;
    /* Zeigt das Element auf größeren Bildschirmen an */
  }
}


.blockbox1 {
  display: flex;
  flex-wrap: wrap;
  /* Bilder gleichmäßig verteilen */
  padding: 0 10px;
  /* Gleicher Abstand links und rechts */
  box-sizing: border-box;
  /* Padding wird berücksichtigt */
  /* Padding wird berücksichtigt */
}

.block {
  flex: 1 1 20%;
  /* Standard: 5 Bilder pro Reihe */
  max-width: 20%;
  /* Maximale Breite für 5 Bilder */
}

.image {
  width: 100%;
  height: auto;
  display: block;
}

@media (max-width: 768px) {

  /* Für mobile Bildschirme */
  .block {
    flex: 1 1 33%;
    /* 3 Bilder pro Reihe */
    max-width: 33%;
    /* Maximale Breite für 3 Bilder */
  }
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

.hover {
  transition: all 0.3s ease;
  /* Sanfter Übergang */
}

.imgCategory {
  width: 100%;
  height: auto;
  display: block;
}

.imgCategoryDesktop {
  width: 100%;
  height: auto;
  display: block;
}

.categories {
  width: 100%;

  margin-bottom: 0px;
}

.hover:hover {
  /* Leicht hellere Farbe */
  transform: scale(1.05);
  /* Leichtes Vergrößern */
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  /* Subtiler Schatten */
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

  @media (max-width: 768px) {
    width: 49%;
    /* Feste Breite von 49% */
    height: auto;
  }
}
</style>