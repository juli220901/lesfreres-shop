<template>
  <div>
    <title>Les Freres</title>
    <h1 style="text-align: center;   font-size: 40px;">Les Freres</h1>
    <div div class="image-container">
      <NuxtImg class="img" src="/images/startPage/startPage2.jpeg" />
      <NuxtImg class="img" src="/images/startPage/startPage3.1.png" />
      <NuxtImg class="img" src="/images/startPage/startPage1.png" />
    </div>
    <div div class="image-container">
      <NuxtImg class="img" src="/images/startPage/buntePerlen1.png" />
      <NuxtImg class="img" src="/images/startPage/buntePerlen3.png" />
      <NuxtImg class="img" src="/images/startPage/buntePerlen2.png" />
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


.img {
  width: 32.2%;
  border-radius: 5px;
  border: 2px solid black;
  margin: 5px;
}


.image-container {
  position: relative;
  margin: 0%;
  width: 100%
}
</style>
