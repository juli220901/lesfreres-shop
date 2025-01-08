<template>
    <div>
        <title>Produktauswahl - Les Freres | Individuelle Perlenarmbänder & Schmuck</title>

        <div class="container">
            <h1 class="center">Produkte</h1>

            <div class="category-container">
                <!-- Kategorie: Ketten -->
                <div class="category-item hover" @click="goToMainCat('Armband')">
                    <img class="imgCategory" src="/images/produkte/2.jpeg" alt="Kettenkategorie - Les Freres" />
                    <h2>Ketten</h2>
                </div>

                <!-- Kategorie: T-Shirts -->
                <div class="category-item hover" @click="goToMainCat('TShirt')">
                    <img class="imgCategory" src="/images/produkte/1.jpeg" alt="T-Shirt-Kategorie - Les Freres" />
                    <h2>T-Shirts</h2>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useHead } from 'nuxt/app';
import { useRouter } from 'vue-router';

const router = useRouter();

// SEO-Optimierung
useHead({
    title: 'Produktauswahl - Les Freres | Individuelle Perlenarmbänder & Schmuck',
    meta: [
        {
            name: 'description',
            content:
                'Entdecken Sie die Produktkategorien bei Les Freres. Wählen Sie aus individuellen Perlenarmbändern oder stylischen T-Shirts. Gestalten Sie Ihre Favoriten.',
        },
        {
            name: 'keywords',
            content: 'Les Freres, Produktkategorien, Ketten, T-Shirts, individueller Schmuck, personalisierte Produkte',
        },
    ],
});

// Navigationsfunktion
const goToMainCat = (mainCat) => {
    router.push({ path: `/product/` + mainCat });
};
</script>

<style scoped lang="scss">
.container {
    width: 80%;
    margin: auto;
    padding: 20px;
    min-height: 75vh;

    @media (max-width: 768px) {
        width: 90%;
    }
}

h1 {
    text-align: center;
    margin-bottom: 40px;
    font-size: 2rem;
}

.category-container {
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
    gap: 10px;
}

.category-item {
    width: 40%;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s ease;

}

.category-item:hover {
    transform: scale(1.05);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.imgCategory {
    width: 100%;
    border-radius: 5px;
    transition: transform 0.3s ease;
}



h2 {
    margin-top: 10px;
    font-size: 1.5rem;
    color: black;
}

/* Mobile Ansicht: Beide Kategorien nebeneinander */
@media (max-width: 768px) {
    .category-container {
        flex-direction: row;
        gap: 10px;
    }

    .category-item {
        width: 48%;
    }

    .imgCategory {
        width: 100%;
    }
}
</style>
