<template>
  <div class="container">
    <title>Les Freres</title>
    <h1 style="text-align: center;   font-size: 40px;">Les Freres</h1>
    <div class="image-container-first">
      <div class="img-wrapper">
        <NuxtImg class="img" src="/images/startPage/startPage2.jpeg" placeholder />

        <a class="img-button top-left" @click="popUp()" target="_blank" style="text-align: center;">
          <h1 style="color: white;"> Don't click me</h1>
        </a>


      </div>
      <div class="img-wrapper">
        <NuxtImg class="img" src="/images/startPage/startPage3.1.png" placeholder />
        <a href="https://www.instagram.com/naturbilder079/" class="img-button center box">
          <h1>Tag us on Instagramm</h1>
          <h1>@lesfreres_official</h1>
          <h1>Tag us on Instagramm</h1>
          <h1>@lesfreres_official</h1>
        </a>
      </div>
      <div class="img-wrapper">
        <NuxtImg class="img" src="/images/startPage/startPage1.png" placeholder />

        <a class="img-button bottom-right box" @click="goToEditor()" target="_blank" style="text-align: center;">
          <h1>Create your own!</h1>
          <h1 style="background-color: red; color: white;">! Hit me !</h1>
        </a>

      </div>
    </div>
    <div class="image-container-first">
      <div class="img-wrapper">
        <NuxtImg class="img" src="/images/startPage/buntePerlen1.png" placeholder />
      </div>
      <div class="img-wrapper">
        <NuxtImg class="img" src="/images/startPage/buntePerlen3.png" placeholder />
        <div class="img-button button box center big">
          <h1>"Als Kind ist jeder ein Künstler. Die Schwierigkeit liegt darin, als Erwachsener einer zu bleiben." <br> -
            Pablo Picasso </h1>
        </div>
      </div>
      <div class="img-wrapper">
        <NuxtImg class="img" src="/images/startPage/buntePerlen2.png" placeholder />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();

const goToEditor = async () => {
  router.push({ path: `/EditorPage` });

}

const popUp = async () => {
  alert("Rabattcode: 420")
}


</script>

<style scoped lang="scss">
@import '~/style.scss';

.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  /* Nutzt die volle Breite */
  margin: auto;
  /* Zentriert den Container */
}


.image-container-first {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  /* Erlaubt den Elementen, in die nächste Zeile zu fließen */
  width: 100%;
}


.img-wrapper {
  position: relative;
  flex: 1;
  /* Ermöglicht den Elementen, den verfügbaren Platz zu füllen */
  margin: 5px;
  max-width: 32%;
  /* Maximale Breite jedes Bild-Containers */
}

.img {
  width: 100%;
  /* Stellt sicher, dass das Bild responsiv ist */
  height: auto;
  /* Behält das Seitenverhältnis bei */
  border-radius: 5px;
  border: 2px solid black;
}

h1 {
  font-size: 18px;
  margin: 10px;
  font-family: Times New Roman, serif;

}

.box {
  background-color: $button-select-input-color;
  border: 2px solid black;
  border-radius: 5px;

  &.big {
    width: 90%
  }
}



.img-button {
  position: absolute;
  transform: translate(-50%, -50%);
  text-align: center;
  border: 2px solid black;
  border-radius: 5px;

  &.center {
    top: 50%;
    left: 50%;

  }

  &.bottom-right {
    bottom: 60px;
    right: 100px;
    transform: translate(0, 0);
  }

  &.top-left {
    top: 70px;
    left: 30px;
    transform: translate(0, 0);
  }
}
</style>
