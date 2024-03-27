<template>
  <div>
    <title>Les Freres</title>
    <h1 style="text-align: center;   font-size: 40px;">Les Freres</h1>

    <div class="image-container" style="width: 100%">
      <div class="overlay" v-show="true">
        <a class="banner" href="https://www.instagram.com/naturbilder079/" target="_blank" style="text-align: center;">
          <h1>Tag us on Instagramm</h1>
          <h1>@lesfreres_official</h1>
          <h1>Tag us on Instagramm</h1>
          <h1>@lesfreres_official</h1>
        </a>
      </div>
      <NuxtImg class="img3" src="/images/startPage/startPage2.png" />
      <img class="img3" src="/images/startPage/startPage3.png" />
      <img class="img3" src="/images/startPage/startPage1.png" />
    </div>

    <div class="image-container" style="width: 100%">
      <div class="overlay">
        <div class="banner" style="text-align: center;">
          <h1>"Als Kind ist jeder ein Künstler. Die schwierigkeit liegt darin, als Erwachsener einer zu bleiben." <br> -
            Pablo Picasso </h1>
        </div>
      </div>
      <img class="img3" src="/images/startPage/buntePerlen1.png" />
      <img class="img3" src="/images/startPage/buntePerlen3.png" />
      <img class="img3" src="/images/startPage/buntePerlen2.png" />
    </div>
  </div>
</template>

<script setup>

</script>

<style scoped lang="scss">
@import '~/style.scss';

.banner {
  background-color: $primary-color;
  border-radius: 5px;
  border: 2px solid black;
}

.img3 {
  width: 32%;
  border-radius: 5px;
  border: 2px solid black;
  margin: 5px;
}

.image-container {
  position: relative;
  margin: 0%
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
  font-size: 24px;
  margin: 10px;
}

.row {
  text-align: center;
}
</style>
