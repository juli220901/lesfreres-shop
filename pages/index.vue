<template>
  <div class="container">
    <title>Les Freres</title>

    <!-- <div style="width: 100%">
      <NuxtImg class="img" src="/images/startPage/logoBanner.jpg" alt="BeispielBild1"
        style="width: 100%; height: auto; object-fit: contain;" />
    </div>-->

    <div class="center">
      <NuxtImg class="img" src="/images/startPage/Logo.png" alt="BeispielBild1" style="object-fit: contain;" />
    </div>

    <!--<h1 class="yeseva-one-regular center">Les Freres</h1>-->
    <div class="horizontal">
      <div style="padding: 50px;">

        <NuxtImg class="img" src="/images/startPage/maze.jpg" :placeholder="[432, 460]" width="460" height="432"
          alt="BeispielBild1" sizes="(max-width: 1000px) 100vw, 600px" />
      </div>
      <div style="display: flex; align-items: center; justify-content: center; margin: 30px; height: 432px">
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
    <h1 class="center">Bestseller</h1>
    <div class="horizontal midBased">
      <a :href="`/product/${product1}`" class="productContainerStart center" style="padding-top: 20px;">
        <div style="justify-content: center;height: 380px; margin: 0px;">
          <NuxtImg style="object-fit: contain; min-height: 380px;" class="img"
            :src="`/images/produkte/${productStore.products[product1].image[0]}`" :placeholder="[350, 380]"
            alt="BeispielBild1" width="350" height="380" sizes="(max-width: 1000px) 100vw, 600px" />
        </div>

        <h1>{{ productStore.products[product1].name }}</h1>
        <h3>{{ productStore.products[product1].cost }} €</h3>
      </a>

      <a :href="`/product/${product2}`" class="productContainerStart center" style="padding-top: 20px;">
        <NuxtImg class="img" :src="`/images/produkte/${productStore.products[product2].image[0]}`"
          :placeholder="[350, 380]" width="350" height="380" alt="BeispielBild1"
          sizes="(max-width: 1000px) 100vw, 600px" />
        <h1>{{ productStore.products[product2].name }}</h1>
        <h3>{{ productStore.products[product2].cost }} €</h3>
      </a>

      <a :href="`/product/${product3}`" class="productContainerStart center" style="padding-top: 20px;">
        <NuxtImg class="img" :src="`/images/produkte/${productStore.products[product3].image[0]}`"
          :placeholder="[350, 380]" width="350" height="380" alt="BeispielBild1"
          sizes="(max-width: 1000px) 100vw, 600px" />
        <h1>{{ productStore.products[product3].name }}</h1>
        <h3>{{ productStore.products[product3].cost }} €</h3>
      </a>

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
import { useProductStore } from '~/stores/product';

const productStore = useProductStore();

const router = useRouter();
const product1 = ref(0);
const product2 = ref(1);
const product3 = ref(2);

const goToEditor = async () => {
  router.push({ path: `/EditorPage` });

}

const popUp = async () => {
  alert("Rabattcode: 420")
}


</script>

<style scoped lang="scss">
@import '~/style.scss';


.productContainerStart {
  background-color: $main-background-color;
  width: 400px;
  // background-color: black;
  height: 500px;
  margin-left: 5%;
  margin-right: 5%;

}

.midBased {
  justify-content: center;
}

p {
  font-size: 20px;
}

.center {
  text-align: center;
}
</style>
