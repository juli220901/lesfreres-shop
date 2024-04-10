<template>
  <div class="container">
    <title>Les Freres</title>
    <div style="width: 100%">
      <NuxtImg class="img" src="/images/startPage/logoBanner.jpg" alt="BeispielBild1"
        style="width: 100%; height: auto; object-fit: contain;" />
    </div>

    <!--<h1 class="yeseva-one-regular center">Les Freres</h1>-->
    <img src="/images/startPage/maze.webp">
    <NuxtImg class="img" src="/images/startPage/maze.webp" :placeholder="[500, 500]" width="500" height="500"
      alt="BeispielBild1" sizes="(max-width: 1000px) 100vw, 600px" />
    <div class="horizontal">
      <div style="padding: 25px;">
        <NuxtImg class="img" src="/images/startPage/maze.webp" :placeholder="[500, 500]" width="500" height="500"
          alt="BeispielBild1" sizes="(max-width: 1000px) 100vw, 600px" />
      </div>
      <div style="display: flex; align-items: center; justify-content: center; margin: 30px; height: 550px">
        <p class="yeseva-one-regular center">
          <a href="/EditorPage" style="font-size: 30px">Erstelle deine eigenen Ketten</a> und lasse deiner Fantasie
          freien Raum. Les
          Freres steht für den drang nach
          individualismus in einer schnelllebigen Zeit, welche meißt durch Fast Fashion dominiert wird. Wir bieten
          unseren Kunden eine einfache Art und Weiße um sich individuel auszudrücken. In einer gradlinigen Welt steht
          Les Freres für Kreativität, künstlerisches Ausleben und Persönlichkeit.
        </p>
      </div>
    </div>

    <div class="horizontal">
      <div style="display: flex; align-items: center; justify-content: center; margin: 30px; max-height: 1000px">
        <div style="display: flex; flex-direction: column; align-items: center;">

          <h1 class="yeseva-one-regular center">Kreativität beginnt damit etwas zu machen</h1>
          <h2 class="yeseva-one-regular center">wir nehmen dir die arbeit ab, sodass du dich ganz auf den Design-Prozess
            konzentrieren kannst</h2>
          <h1 class="yeseva-one-regular center">Erstelle jetzt deine eingene Schmuckvariation</h1>
          <h3 class="yeseva-one-regular center">um deinem Style die passenden Akzente zu geben</h3>

        </div>
      </div>
      <div style="padding: 50px;">
        <NuxtImg class="img" src="/images/startPage/thunder.jpg" :placeholder="[600, 900]" width="600"
          max-height="900px" alt="BeispielBild1" sizes="(max-width: 1000px) 100vw, 600px" />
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




p {
  font-size: 20px;
}

.center {
  text-align: center;
}
</style>
