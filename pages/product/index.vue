<template>
    <div class="page-wrapper">
        <div class="container">
            <h1 class="page-title">Kollektionen</h1>
            <p class="page-subtitle">Entdecke hochwertigen Schmuck und stilvolle Bekleidung</p>

            <div class="category-container">
                <!-- Kategorie: Ketten -->
                <router-link :to="`/product/Armband`" class="category-card">
                    <div class="image-wrapper">
                        <NuxtImg class="imgCategory" src="/images/produkte/3.jpg" alt="Kettenkategorie - Les Freres"
                            sizes="sm:100vw md:50vw lg:600px" quality="90" preload fetchpriority="high" format="webp" />
                        <div class="overlay"></div>
                    </div>
                    <div class="card-content">
                        <h2>Ketten & Armbänder</h2>
                        <span class="explore-btn">Entdecken <span class="arrow">→</span></span>
                    </div>
                </router-link>

                <!-- Kategorie: T-Shirts -->
                <router-link :to="`/product/TShirt`" class="category-card">
                    <div class="image-wrapper">
                        <NuxtImg class="imgCategory" src="/images/produkte/1.jpeg" alt="T-Shirt-Kategorie - Les Freres"
                            sizes="sm:100vw md:50vw lg:600px" quality="90" fetchpriority="high" format="webp" />
                        <div class="overlay"></div>
                    </div>
                    <div class="card-content">
                        <h2>Bekleidung</h2>
                        <span class="explore-btn">Entdecken <span class="arrow">→</span></span>
                    </div>
                </router-link>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useHead } from 'nuxt/app';

// SEO-Optimierung
useHead({
    title: 'Produkte - Les Freres | Individuelle Perlenarmbänder & Schmuck',
    meta: [
        {
            name: 'description',
            content: 'Entdecken Sie die Produktkategorien bei Les Freres. Wählen Sie aus individuellen Perlenarmbändern oder stylischen T-Shirts. Gestalten Sie Ihre Favoriten.',
        },
        {
            name: 'keywords',
            content: 'Les Freres, Produktkategorien, Ketten, T-Shirts, individueller Schmuck, personalisierte Produkte',
        },
    ],
});
</script>

<style scoped lang="scss">
.page-wrapper {
    min-height: 80vh;
    padding: 20px 0 60px 0;
}

.container {
    width: 90%;
    max-width: 1200px;
    margin: 0 auto;
}

.page-title {
    text-align: center;
    font-size: 2.5rem;
    color: #111;
    margin-bottom: 15px;
}

.page-subtitle {
    text-align: center;
    color: #666;
    font-size: 1.1rem;
    margin-bottom: 50px;
}

.category-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 30px;
    justify-content: center;
}

.category-card {
    position: relative;
    display: block;
    border-radius: 12px;
    overflow: hidden;
    text-decoration: none;
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.08);
    transition: transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.5s cubic-bezier(0.25, 1, 0.5, 1);
    background: #fff;
    cursor: pointer;

    @media (min-width: 769px) {
        &:hover {
            transform: translateY(-10px);
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);

            .imgCategory {
                transform: scale(1.08);
            }

            .arrow {
                transform: translateX(8px);
            }
        }
    }
}

.image-wrapper {
    position: relative;
    width: 100%;
    height: 450px;
    overflow: hidden;
}

.imgCategory {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.8s cubic-bezier(0.25, 1, 0.5, 1);
}

/* Dunkler Verlauf von unten, damit der Text immer gut lesbar bleibt */
.overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0.2) 40%, rgba(0, 0, 0, 0) 100%);
    pointer-events: none;
    z-index: 1;
}

.card-content {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    padding: 35px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    z-index: 2;
}

.card-content h2 {
    color: #ffffff;
    font-size: 2rem;
    margin: 0 0 10px 0;
    text-shadow: 0 2px 5px rgba(0, 0, 0, 0.5);
}

.explore-btn {
    color: #ffffff;
    font-size: 1.05rem;
    display: flex;
    align-items: center;
    border-bottom: 1px solid rgba(255, 255, 255, 0.4);
    padding-bottom: 2px;
    transition: border-bottom 0.3s ease;

    &:hover {
        border-bottom: 1px solid #ffffff;
    }
}

.arrow {
    display: inline-block;
    margin-left: 10px;
    transition: transform 0.3s ease;
}

/* Mobile Anpassungen */
@media (max-width: 768px) {
    .category-container {
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
    }

    .image-wrapper {
        height: 260px;
    }

    .page-title {
        font-size: 2rem;
    }

    .page-subtitle {
        font-size: 1rem;
        margin-bottom: 30px;
    }

    .card-content {
        padding: 15px;
    }

    .card-content h2 {
        font-size: 1.3rem;
        /* Etwas kleiner für die zweispaltige Ansicht */
    }

    .explore-btn {
        font-size: 0.9rem;
    }
}
</style>
