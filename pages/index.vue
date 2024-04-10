<template>
  <div class="container">
    <title>Les Freres</title>
    <h1 class="yeseva-one-regular">Les Freres</h1>
    <div class="image-container-first">
      <div class="img-wrapper">
        <NuxtImg class="img" src="/images/startPage/startPage2.webp" :placeholder="[450, 600]" width="450" height="600"
          alt="BeispielBild1" sizes="(max-width: 1000px) 100vw, 600px" />

        <a class="img-button top-left centerText" @click="popUp()" target="_blank">
          <h2 class="white"> Don't click me</h2>
        </a>


      </div>
      <div class="img-wrapper">
        <NuxtImg class="img" src="/images/startPage/startPage3.webp" :placeholder="[450, 600]" width="450" height="600"
          alt="BeispielBild2" />
        <a href="https://www.instagram.com/naturbilder079/" class="img-button center box">
          <h2>Tag us on Instagramm</h2>
          <h2>@lesfreres_official</h2>
          <h2>Tag us on Instagramm</h2>
          <h2>@lesfreres_official</h2>
        </a>
      </div>
      <div class="img-wrapper">
        <NuxtImg class="img" src="/images/startPage/startPage1.webp" :placeholder="[450, 600]" width="450" height="600"
          alt="BeispielBild3" />

        <a class="centerText img-button bottom-right box" @click="goToEditor()" target="_blank">
          <h2>Create your own!</h2>
          <h2 class="red white">! Hit me !</h2>
        </a>

      </div>
    </div>
    <div class="image-container-first">
      <div class="img-wrapper">
        <NuxtImg class="img" src="/images/startPage/buntePerlen1.webp" :placeholder="[450, 600]" width="450"
          height="600" alt="BuntePerlen1" />
      </div>
      <div class="img-wrapper">
        <<NuxtImg class="img" src="/images/startPage/buntePerlen3.webp" :placeholder="[450, 600]" width="450"
          height="600" alt="BuntePerlen2" />
        <div class="img-button button box center big">
          <h2>"Als Kind ist jeder ein Künstler. Die Schwierigkeit liegt darin, als Erwachsener einer zu bleiben." <br> -
            Pablo Picasso </h2>
        </div>>
      </div>
      <div class="img-wrapper">
        <NuxtImg class="img" src="/images/startPage/buntePerlen2.webp" :placeholder="[450, 600]" width="450"
          height="600" alt="BuntePerlen3" />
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

.red {
  background-color: red;
}

.white {
  color: white;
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
  font-size: 40px;
  margin: 10px;
  font-family: Times New Roman, serif;
  text-align: center;
}

h2 {
  font-size: 18px;
  margin: 10px;
  font-family: Times New Roman, serif;
  text-align: center;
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
