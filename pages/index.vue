<template>
  <div>
    <title>Les Freres</title>
    <h1 style="text-align: center;   font-size: 40px;">Les Freres</h1>

    <div div class="image-container">
      <NuxtImg src="/images/startPage/buntePerlen1.png" />
      <NuxtImg src="/images/startPage/buntePerlen3.png" />
      <NuxtImg src="/images/startPage/buntePerlen2.png" />
    </div>
    <div div class="image-container">
      <NuxtImg src="/images/startPage/startPage2.jpeg" />
      <NuxtImg src="/images/startPage/startPage3.1.png" />
      <NuxtImg src="/images/startPage/startPage1.png" />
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

.banner {
  background-color: $primary-color;
  border-radius: 5px;
  border: 2px solid black;
}

.banner2 {
  border-radius: 5px;
  border: 2px solid white;
}

.img3 {
  width: 32.2%;
  border-radius: 5px;
  border: 2px solid black;
  margin: 5px;
}

.image-container {
  position: relative;
  margin: 0%
}

.overlay2 {
  margin-top: 350px;
  //margin-right: 100px;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: right;
  height: auto;
  /* Hintergrundfarbe für die Überlagerung */
  z-index: 1;
  /* Stellen Sie sicher, dass es über den Bildern liegt */
}

.overlay3 {
  margin-top: 450px;
  margin-left: 0px;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: left;
  height: auto;
  /* Hintergrundfarbe für die Überlagerung */
  z-index: 1;
  /* Stellen Sie sicher, dass es über den Bildern liegt */
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  /* Hintergrundfarbe für die Überlagerung */
  z-index: 1;
  /* Stellen Sie sicher, dass es über den Bildern liegt */
}

.overlay h1 {
  font-size: 20px;
  margin: 10px;
}

.overlay2 h1 {
  font-size: 20px;
  margin: 10px;
}

.overlay3 h1 {
  font-size: 20px;
  margin: 10px;
}

.row {
  text-align: center;
}
</style>
