<template>
  <ClientOnly>
    <h2>{{ title }}</h2>
    <div class="gallery">
      <div v-for="img in images" :key="img.src" class="gallery-item">
        <NuxtImg :src="img.src" :alt="img.alt" class="gallery-image" sizes="sm:33vw md:200px xl:300px" loading="lazy"
          format="webp" />
      </div>
    </div>
  </ClientOnly>
</template>

<script setup>
defineProps({
  title: { type: String, default: 'Galerie' },
  images: { type: Array, required: true }
});
</script>

<style scoped lang="scss">
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  justify-content: center;
  margin: 40px 0;
}

.gallery-item {
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.gallery-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 10px;
}

@media (max-width: 768px) {
  .gallery {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
