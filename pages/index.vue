<template>
  <div class="container">
    <!-- Versteckte H1 für SEO, um das Design nicht zu stören -->
    <h1 class="visually-hidden">Les Freres - Individuelle Perlenarmbänder & Schmuck</h1>

    <!-- Kategorien -->
    <div class="categories-container">
      <router-link :to="`/product/Armband`" class="category">
        <NuxtImg class="category-image" src="/images/produkte/2.jpg" alt="Personalisiere Armbänder und Ketten"
          sizes="sm:100vw md:400px" fetchpriority="high" preload format="webp" />
        <h2 class="category-title">Ketten</h2>
      </router-link>

      <router-link :to="`/editor`" class="category">
        <NuxtImg class="category-image" src="/images/produkte/3.jpeg" alt="Gestalte deine personalisierte Kette"
          sizes="sm:100vw md:400px" loading="lazy" format="webp" />
        <h2 class="category-title">Personalisiere deine Kette</h2>
      </router-link>

      <router-link :to="`/product/TShirt`" class="category">
        <NuxtImg class="category-image" src="/images/produkte/1.jpeg" alt="Les Freres T-Shirts in verschiedenen Farben"
          sizes="sm:100vw md:400px" loading="lazy" format="webp" />
        <h2 class="category-title">T-Shirts</h2>
      </router-link>
    </div>

    <h2 class="center h1-style">by Les Freres</h2>

    <!-- Galerie -->
    <ImageGallery title="Galerie" :images="galleryImages" />
  </div>
</template>

<script setup>
// Verwenden von useHead für SEO-Optimierung in Nuxt3
import { useHead } from 'nuxt/app';
import { useRouter } from 'vue-router';
import ImageGallery from '~/components/ImageGallery.vue';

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
  { src: '/images/Galerie/1.webp', alt: 'Perlenkette hellblau mit verschiedenen Charms' },
  { src: '/images/Galerie/2.webp', alt: 'Personalisierte Namenskette mit bunten Perlen' },
  { src: '/images/Galerie/3.webp', alt: 'Schwarze Kette mit Totenkopf Charm' },
  { src: '/images/Galerie/7.webp', alt: 'Elegante weiße Perlenkette mit Silberanhänger' },
  { src: '/images/Galerie/5.webp', alt: 'Handgelenk mit mehreren bunten Armbändern gestapelt' },
  { src: '/images/Galerie/6.webp', alt: 'Sommerliche Kette mit Muschelanhängern und blauen Perlen' },
  { src: '/images/Galerie/4.webp', alt: 'Detailaufnahme einer personalisierten Namensperle' },
  { src: '/images/Galerie/8.webp', alt: 'Rote und grüne Perlen kombiniert für ein auffälliges Armband' },
  { src: '/images/Galerie/9.webp', alt: 'Zarte Pastellfarbene Kette auf Holzuntergrund' },
  { src: '/images/Galerie/10.webp', alt: 'Silberner Anker Charm an einer schwarzen Kette' },
  { src: '/images/Galerie/11.webp', alt: 'Gruppenbild mehrerer Les Freres Ketten an Freunden' },
  { src: '/images/Galerie/12.webp', alt: 'Perlen Details in Nahaufnahme' },
  { src: '/images/Galerie/13.webp', alt: 'Stilvolles Herrenarmband mit dunklen Perlen' },
  { src: '/images/Galerie/14.webp', alt: 'Ketten Set bestehend aus Halskette und passendem Armband' },
  { src: '/images/Galerie/15.webp', alt: 'Les Freres Schmuckstück in Geschenkverpackung' },
];

</script>

<style scoped lang="scss">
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
  display: block;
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
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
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
  pointer-events: none;
  user-select: none;
}
</style>
