<template>
    <div @click="handleOutsideClick">

        <div class="container">

            <h1 class="page-title">T-Shirts</h1>
            <p class="page-subtitle">Entdecke unsere einzigartigen T-Shirts</p>


            <div class="filterContainer" style="flex-direction: column;">

                <div>
                    <button @click="goToMainCat()" style="margin-bottom: 5px;">Kategorien</button>
                    <button @click="goToTshirt()" style="margin-bottom: 5px; margin-left: 10px;">Armbänder</button>

                </div>

                <div>
                    <div v-show="activeCategorie.length == 0" class="dropdown onlyMobile"
                        style="margin-right: 10px; margin-left: 10px;">
                        <button class="toggle-button" @click="toggleFeature" :class="{ active: isFeatureActive }"
                            style="min-width: 80px;">
                            Raster {{ isFeatureActive ? '1' : '2' }}
                        </button>
                    </div>
                </div>


                <div>
                    <div class="containerProduct">
                        <div v-for="(item, index) in filteredProducts" :key="index" class="item-container"
                            :style="{ width: itemWidthPercentage + '%' }">
                            <div>
                                <div>

                                    <div class="image-wrapper">
                                        <div v-if="item.image.length > 1" class="arrow-container leftArrow">
                                            <button @click="nextImage('left', item)" class="arrow">◄</button>
                                        </div>

                                        <NuxtImg @touchstart="handleTouchStart" @touchmove="handleTouchMove"
                                            @touchend="handleTouchEnd(item)" @click="goToProduct(item.id)"
                                            class="imgSmall"
                                            :src="`/images/produkte/${item.image[productStatus[item.id]]}`"
                                            :alt="`Produktbild ${item.name}`" sizes="sm:100vw md:50vw lg:400px"
                                            :loading="index < 8 ? 'eager' : 'lazy'"
                                            :fetchpriority="index < 8 ? 'high' : 'auto'" :preload="index < 4"
                                            @load="handleImageLoad(index)" format="webp" />

                                        <!-- Preload hidden images -->
                                        <div v-if="allInitialImagesLoaded" style="display: none;">
                                            <template v-for="(img, imgIndex) in item.image" :key="imgIndex">
                                                <NuxtImg v-if="imgIndex !== productStatus[item.id]"
                                                    :src="`/images/produkte/${img}`" sizes="sm:100vw md:50vw lg:400px"
                                                    format="webp" />
                                            </template>
                                        </div>


                                        <div v-if="item.image.length > 1" class="arrow-container rightArrow">
                                            <button @click="nextImage('right', item)" class="arrow">►</button>
                                        </div>
                                    </div>

                                </div>

                                <h3 @click="goToProduct(item.id)"
                                    style="text-align: center; margin-top: 15px; margin-bottom: 5px; font-weight: 400; font-size: 1.2rem; cursor: pointer; color: #111;">
                                    {{
                                        item.name
                                    }}</h3>


                                <div class="center2">

                                    <div class="costContainer">
                                        <h4 v-show="item.sale"
                                            style="align-items: center; margin: 5px 5px 15px 0; color: #d9534f; font-weight: 500;">
                                            {{ item.saleCost }}€
                                        </h4>

                                        <h4 style="text-align: center; margin: 5px 0 15px 0; font-weight: 500; color: #333;"
                                            :class="{ strikethrough: item.sale }">
                                            {{ item.cost }}€
                                        </h4>
                                    </div>


                                </div>
                            </div>


                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useShoppingcartStore } from '~/stores/shoppingcart';
import { useProductStore } from '~/stores/product';
import { useRouter } from 'vue-router';
import { onMounted, onUnmounted, ref, computed } from 'vue';

const shoppingcartStore = useShoppingcartStore();
const dropdownOpen1 = ref(false);
const dropdownOpen2 = ref(false);
const activeCategorie = ref([]);
const router = useRouter();
const productStore = useProductStore();
const itemWidthPercentage = ref(32); // Standardbreite in Prozent
const productStatus = ref({});
const isFeatureActive = ref(false);
const touchStartX = ref(0); // Startpunkt des Touches
const touchEndX = ref(0);   // Endpunkt des Touches
const imagesLoadedCount = ref(0);
const allInitialImagesLoaded = ref(false);
const loadedIndices = new Set();

useHead({
    title: 'T-Shirts | Les Freres - Individuelle T-Shirts und Ketten gestalten',
    meta: [
        {
            name: 'description',
            content:
                'Entdecken Sie unsere exklusiven T-Shirts von Les Freres. Gestalten Sie individuelle Designs oder wählen Sie aus unserer hochwertigen Kollektion.',
        },
        {
            name: 'keywords',
            content:
                'Les Freres, T-Shirts, individuelle T-Shirts, hochwertige Kleidung, Mode, Design, T-Shirts kaufen',
        },
    ],
});

// Zugriff auf den Query-Parameter

const handleTouchStart = (event) => {
    touchStartX.value = event.changedTouches[0].clientX;
    touchStartY.value = event.changedTouches[0].clientY; // Speichert den Y-Wert
};

const handleTouchMove = (event) => {
    touchEndX.value = event.changedTouches[0].clientX;
    touchEndY.value = event.changedTouches[0].clientY; // Speichert den aktuellen Y-Wert
};

const handleTouchEnd = (product) => {
    const deltaX = touchEndX.value - touchStartX.value; // Horizontaler Abstand
    const deltaY = touchEndY.value - touchStartY.value; // Vertikaler Abstand

    // Prüfe, ob die horizontale Bewegung signifikant größer als die vertikale ist
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
        const swipeThreshold = 50; // Mindestdistanz für einen Swipe

        if (deltaX > swipeThreshold) {
            // Swipe nach rechts
            nextImage('left', product);
        } else if (deltaX < -swipeThreshold) {
            // Swipe nach links
            nextImage('right', product);
        }
    }
};



const toggleFeature = () => {
    isFeatureActive.value = !isFeatureActive.value;
    updateWidthForSmallScreens()
};

const nextImage = (direction, product) => {

    if (direction === "left") {
        productStatus.value[product.id] = productStatus.value[product.id] > 0
            ? productStatus.value[product.id] - 1
            : product.image.length - 1;
    } else {
        productStatus.value[product.id] = (productStatus.value[product.id] + 1) % product.image.length;
    }

};

const handleImageLoad = (index) => {
    if (allInitialImagesLoaded.value) return;

    loadedIndices.add(index);
    // Wenn die ersten 8 Bilder geladen sind (oder alle, falls weniger als 8)
    const threshold = Math.min(filteredProducts.value.length, 8);
    if (loadedIndices.size >= threshold) {
        allInitialImagesLoaded.value = true;
    }
};

const updateWidthForSmallScreens = () => {
    if (window.innerWidth <= 768) {
        itemWidthPercentage.value = isFeatureActive.value ? 95 : 48; // Wechsel zwischen 1 Spalte und 2 Spalten

    }
};

import { useRoute } from 'vue-router';

const route = useRoute();

onMounted(async () => {
    updateWidthForSmallScreens();
    window.addEventListener('resize', updateWidthForSmallScreens);

    productStore.products.forEach(product => {
        productStatus.value[product.id] = 0; // Setze Standardwert auf 0
    });

    await shoppingcartStore.initializeCart();
    document.addEventListener('click', handleOutsideClick);


});

onMounted(() => {
    if (filteredProducts.value.length > 0) {
        const jsonLdData = filteredProducts.value
            .filter(product => product.active)
            .map(product => ({
                "@context": "https://schema.org/",
                "@type": "Product",
                "name": product.name,
                "image": product.image.map(img => `https://www.lesfreres.com/images/produkte/${img}`),
                "description": `${product.description1 || ""} ${product.descriptionheader || ""}`,
                "sku": product.id,
                "offers": {
                    "@type": "Offer",
                    "priceCurrency": "EUR",
                    "price": product.sale ? product.saleCost : product.cost,
                    "availability": product.active ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
                },
                "brand": {
                    "@type": "Brand",
                    "name": "Les Freres"
                }
            }));

        // JSON-LD in den <head>-Bereich einfügen
        useHead({
            script: [
                {
                    type: 'application/ld+json',
                    children: JSON.stringify(jsonLdData)
                }
            ]
        });
    }
});

onUnmounted(() => {
    document.removeEventListener('click', handleOutsideClick);
    window.removeEventListener('resize', updateWidthForSmallScreens);
});

const goToMainCat = () => {
    router.push({ path: `/product` });

};

const goToTshirt = () => {
    router.push({ path: `/product/Armband` });

};

const filteredProducts = computed(() => {

    if (true) {
        return productStore.products.filter(item =>
            item.active !== false && item.productCategories[0] === "T-Shirt"
        );
    }
    return [];
});


const isActiveProduct = (categoriesProduct) => {
    if (activeCategorie.value.length > 0) {
        for (const category of categoriesProduct) {
            if (activeCategorie.value.includes(category)) {
                return true;
            }
        }
        return false;
    }
    return true;
};


const setBack = async () => {
    activeCategorie.value = [];
};

const toggleDropdown1 = async () => {
    dropdownOpen1.value = !dropdownOpen1.value;
    if (dropdownOpen1.value) {
        document.addEventListener('click', handleOutsideClick);
    } else {
        document.removeEventListener('click', handleOutsideClick);
    }
    dropdownOpen2.value = false;
};

const toggleDropdown2 = async () => {
    dropdownOpen2.value = !dropdownOpen2.value;
    if (dropdownOpen2.value) {
        document.addEventListener('click', handleOutsideClick);
    } else {
        document.removeEventListener('click', handleOutsideClick);
    }
    dropdownOpen1.value = false;
};

const updateCategorie = async (productCategorie, close) => {
    if (activeCategorie.value.includes(productCategorie)) {
        const index = activeCategorie.value.indexOf(productCategorie);
        if (index > -1) {
            activeCategorie.value.splice(index, 1);
        }
    } else {
        activeCategorie.value.push(productCategorie);
    }
    if (close === 'close1') {
        dropdownOpen1.value = false;
        document.removeEventListener('click', handleOutsideClick);
    }
    if (close === 'close2') {
        dropdownOpen2.value = false;
        document.removeEventListener('click', handleOutsideClick);
    }
};

const goToProduct = async (index) => {
    router.push({ path: `/product/` + index });
};

const handleOutsideClick = (event) => {
    const dropdown1 = document.querySelector('.dropdown-content');
    const dropdown2 = document.querySelector('.dropdown-content');
    if (dropdown1 && !dropdown1.contains(event.target) && dropdownOpen1.value) {
        dropdownOpen1.value = false;
    }
    if (dropdown2 && !dropdown2.contains(event.target) && dropdownOpen2.value) {
        dropdownOpen2.value = false;
    }
    if (!dropdownOpen1.value && !dropdownOpen2.value) {
        document.removeEventListener('click', handleOutsideClick);
    }
};
</script>

<style scoped lang="scss">
@use '~/style.scss' as style;

.imgCategory {
    width: 60%;

    @media (max-width: 768px) {
        width: 92%;

    }
}

.hover {
    transition: all 0.3s ease;
    /* Sanfter Übergang */
}

.hover:hover {
    /* Leicht hellere Farbe */
    transform: scale(1.05);
    /* Leichtes Vergrößern */
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    /* Subtiler Schatten */
}

.imgSmall {
    @media (max-width: 768px) {
        width: 100%;
        height: auto;
    }
}


.smallMarginTop {
    @media (max-width: 768px) {
        margin-top: 20px;
    }
}

.onlyMobile {
    display: none;

    @media (max-width: 768px) {
        display: flex;
    }
}

.center {
    width: 100%;
    display: flex;
    justify-content: center;
}

.center2 {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: auto;

    /* ensures it is pushed to the bottom */
    @media (max-width: 768px) {
        display: block;
    }
}

.costContainer {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: auto;
}

.filterContainer {
    display: flex;
    justify-content: space-between;
    /* Teilt Platz zwischen Buttons und Slider */
    align-items: center;
    margin-bottom: 10px;
    width: 100%;

    @media (max-width: 768px) {
        flex-direction: column;
        align-items: center;
        /* Mobile: linksbündig */
        margin-left: 0px;
    }
}

.leftArrow {
    left: 0;
}

.rightArrow {
    right: 0;
}

.shoppingCartBtnContainer {
    display: flex;
    justify-content: center;
    align-items: center;
    // margin-top: auto;

    @media (max-width: 768px) {
        margin-bottom: 5px;
    }
}



.horizontal p {
    margin: 0px;
}

.input {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 6px;
    margin-bottom: 6px;
    padding-left: 4px;
}

.input label {
    margin-right: 10px;
}

.container {
    padding: 20px;

    @media (max-width: 768px) {
        padding: 0px;
    }
}

.arrow-container {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    background-color: transparent;


    .arrow {
        background-color: transparent;
        border: none;
        opacity: 0.5;
        color: black;
        cursor: pointer;
        font-size: 24px;
    }

    .arrow:hover {
        opacity: 1;
        background-color: transparent;

        @media (max-width: 768px) {
            border: none;
        }
    }
}

.containerProduct {
    width: 100%;
    margin: 0px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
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
    margin-bottom: 40px;
}

.item-container {
    position: relative; // Hinzufügen
    overflow: hidden;

    background-color: #ffffff;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
    height: auto;
    transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.4s cubic-bezier(0.25, 1, 0.5, 1);

    @media (min-width: 769px) {
        &:hover {
            transform: translateY(-8px);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
        }
    }

    .image-wrapper {
        position: relative;
        width: 100%;
        height: auto;
    }

    img {
        width: 100%;
        height: auto;
        display: block;
        object-position: center;
    }

    @media (max-width: 768px) {
        width: 49%;
        /* Feste Breite von 49% */
        height: auto;
    }
}

.block {
    border-radius: 5px;
    border: 2px solid black;
    height: 20px;
    width: 20px;
    margin-left: 5px;
}

.sizeContainer {
    flex-direction: row;
    width: 100%;
    justify-content: center;
    display: none;

    @media (min-width: 769px) {
        display: flex;
    }
}

.dropdown {
    margin-right: 10px;

    @media (max-width: 768px) {
        margin-bottom: 10px;
    }
}
</style>
