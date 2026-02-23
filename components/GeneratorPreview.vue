<template>
  <div class="image-stack">
      <NuxtImg :src="`/images/Generator/${topImage}`" :placeholder="[400, 575]" width="400" max-height="575px" alt="Wolke" class="img border" sizes="(max-width: 1000px) 100vw, 600px" />
      <NuxtImg :src="`/images/Generator/${midImage}`" :placeholder="[400, 575]" width="400" max-height="575px" alt="Thunder" class="img border" sizes="(max-width: 1000px) 100vw, 600px" />
      <NuxtImg :src="`/images/Generator/${botImage}`" :placeholder="[400, 575]" width="400" max-height="575px" alt="Baum" class="img border" sizes="(max-width: 1000px) 100vw, 600px" />
  </div>
</template>

<script setup>
defineProps({
    topImage: { type: String, required: true },
    midImage: { type: String, required: true },
    botImage: { type: String, required: true }
});
</script>

<style scoped lang="scss">
@use '~/style.scss' as style;

.image-stack {
    border: 2px solid black;
    background-color: style.$primary-color;
    border-radius: 5px;
    position: relative;
    width: 400px;
    height: 575px;
    margin: 20px auto;

    @media (max-width: 768px) {
        width: 350px;
        height: 505px;
    }
}

.image-stack .img {
    position: absolute;
    top: 0;
    left: 0;
    
    @media (max-width: 768px) {
        width: 100%;
    }
}
</style>
