<template>
  <div class="container">
    <!-- <h1>Les Freres - Individuelle Perlenarmbänder & Schmuck</h1> -->

    <!-- Kategorien -->
    <div class="categories-container">
      <div class="category" @click="goToProductKette('Armband')">
        <img class="category-image" src="/images/produkte/2.jpg" alt="Personalisiere Armbänder und Ketten" />
        <h2 class="category-title">Ketten</h2>
      </div>

      <div class="category" @click="goToEditor()">
        <img class="category-image" src="/images/produkte/3.jpeg" alt="Gestalte deine personalisierte Kette" />
        <h2 class="category-title">Personalisiere deine Kette</h2>
      </div>

      <div class="category" @click="goToProductKette('TShirt')">
        <img class="category-image" src="/images/produkte/1.jpeg" alt="Les Freres T-Shirts in verschiedenen Farben" />
        <h2 class="category-title">T-Shirts</h2>
      </div>
    </div>

    <h1 class="center">by Les Freres</h1>

    <!-- Galerie -->
    <ClientOnly>
      <h2>Galerie</h2>
      <div class="gallery">
        <div v-for="img in galleryImages" :key="img.src" class="gallery-item">
          <NuxtImg :src="img.src" :alt="img.alt" class="gallery-image" width="300" height="300" />
        </div>
      </div>
    </ClientOnly>
  </div>
</template>

<script setup>
// Verwenden von useHead für SEO-Optimierung in Nuxt3
import { useHead } from 'nuxt/app';
import { useRouter } from 'vue-router';

useHead({
  title: 'Les Freres | Individuelle Perlenarmbänder & Schmuck gestalten',
  meta: [
    {
      name: 'description',
      content:
        'Gestalten Sie individuelle Perlenarmbänder und Schmuckstücke bei Les Freres. Entdecken Sie personalisierte Ketten und T-Shirts, die Ihre Persönlichkeit unterstreichen.',
    },
    {
      name: 'keywords',
      content: 'Perlenarmbänder, individueller Schmuck, Ketten gestalten, T-Shirts, Les Freres',
    },
  ],
});

const router = useRouter();
const galleryImages = [
  { src: '/images/Galerie/1.webp', alt: 'Perlenketten Bild 1' },
  { src: '/images/Galerie/2.webp', alt: 'Perlenketten Bild 2' },
  { src: '/images/Galerie/3.webp', alt: 'Perlenketten Bild 3' },
  { src: '/images/Galerie/7.webp', alt: 'Perlenketten Bild 4' },
  { src: '/images/Galerie/5.webp', alt: 'Perlenketten Bild 5' },
  { src: '/images/Galerie/6.webp', alt: 'Perlenketten Bild 6' },
  { src: '/images/Galerie/4.webp', alt: 'Perlenketten Bild 1' },
  { src: '/images/Galerie/8.webp', alt: 'Perlenketten Bild 2' },
  { src: '/images/Galerie/9.webp', alt: 'Perlenketten Bild 3' },
  { src: '/images/Galerie/10.webp', alt: 'Perlenketten Bild 4' },
  { src: '/images/Galerie/11.webp', alt: 'Perlenketten Bild 5' },
  { src: '/images/Galerie/12.webp', alt: 'Perlenketten Bild 6' },
  { src: '/images/Galerie/13.webp', alt: 'Perlenketten Bild 6' },
  { src: '/images/Galerie/14.webp', alt: 'Perlenketten Bild 6' },
  { src: '/images/Galerie/15.webp', alt: 'Perlenketten Bild 6' },

];

const goToProductKette = async (category) => {
  await router.push(`/product/${category}`);
};

const goToEditor = async () => {
  router.push('/editor');
};
</script>

<style scoped lang="scss">
.container {
  width: 90%;
  margin: auto;
  padding: 10px;
}

.center {
  text-align: center;
}

/* Kategorien Styling */
.categories-container {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
  margin: 40px 0;
}

.category {
  position: relative;
  width: 400px;
  height: 400px;
  overflow: hidden;
  border-radius: 15px;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  @media (max-width: 768px) {
    width: 300px;
    height: 300px;
  }
}

.category:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

.category-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.category-title {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  background-color: rgba(0, 0, 0, 0.5);
  padding: 10px 15px;
  border-radius: 10px;
  font-size: 1.5rem;
  text-align: center;
}

/* Galerie Styling */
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
