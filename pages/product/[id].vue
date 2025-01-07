<template>
    <title>Les Freres - Individuelle Perlenarmbänder & Schmuck</title>

    <div @click="handleClickOutside">
        <div v-if="selectedProduct">
            <div class="container">
                <div class="containerTop">
                    <h1 class="showSmall" style="margin-top: 80px; text-align: center;">
                        {{ selectedProduct.name }}
                    </h1>

                    <div class="left horizontal generellContainer">
                        <div class="arrow-container leftArrow" v-if="selectedProduct.image.length > 1">
                            <button @click="nextImage('left')" class="arrow">◄</button>
                        </div>
                        <div class="center">
                            <img @touchstart="handleTouchStart" @touchmove="handleTouchMove"
                                @touchend="handleTouchEnd()"
                                :src="`/images/produkte/${selectedProduct.image[imageCount]}`" :placeholder="[500, 500]"
                                :sizes="'(max-width: 500px) 100vw, 500px'" width="500" height="500"
                                :alt="`Produktbild ${selectedProduct.name}`" class="image-container" />
                        </div>
                        <div class="arrow-container rightArrow" v-if="selectedProduct.image.length > 1">
                            <button @click="nextImage('right')" class="arrow">►</button>
                        </div>
                    </div>
                    <div class="right generellContainer">
                        <h1 class="showBig" style="margin-top: 50px;">
                            {{ selectedProduct.name }}
                        </h1>
                        <h2 v-show="selectedProduct.sale"> Spezial Preis: {{
                            selectedProduct.saleCost }} €</h2>
                        <h2>Preis: <a :class="{ strikethrough: selectedProduct.sale }">
                                {{
                                    selectedProduct.cost }} €
                            </a></h2>

                        <button @click="goToWarenkorb()" style="margin-top: 20px; font-size: 30px;">
                            Warenkorb
                        </button>
                        <div style="margin-top: 20px;">
                            <button v-if="isValidLength" style="margin-right: 10px;"
                                @click="selectedProduct.customize && goToEditor()"
                                :disabled="!selectedProduct.customize"
                                :style="selectedProduct.customize ? '' : 'opacity: 0.5; cursor: not-allowed;'">
                                Bearbeiten
                            </button>
                            <button v-else style="margin-right: 10px;" @click="goToGenerator()"
                                :style="selectedProduct.customize ? '' : 'opacity: 0.5; cursor: not-allowed;'">
                                Bearbeiten
                            </button>
                            <div class="dropdown" v-if="isValidLength" ref="dropdown1">
                                <button class="dropdown-button" @click="toggleDropdown1">
                                    Länge: {{ selectedMaxLength }}cm
                                </button>
                                <div class="dropdown-content" v-if="dropdownOpen1">
                                    <div v-for="size in selectedProduct.size" :key="size.value">
                                        <p v-if="size.active" @click="updateLength(size.value)">
                                            {{ size.value }}cm
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div class="dropdown" v-else ref="dropdown2">
                                <button class="dropdown-button" @click="toggleDropdown1">
                                    Größe: {{ selectedMaxSize }}
                                </button>
                                <div class="dropdown-content" v-if="dropdownOpen1">
                                    <div v-for="size in selectedProduct.size" :key="size.value">
                                        <p v-if="size.active" @click="updateSize(size.value)">
                                            {{ size.value }}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div style="margin-top: 40px;">
                            <p v-if="description1">{{ description1 }}</p>
                            <p v-if="description2">{{ description2 }}</p>
                            <h3 v-if="descriptionheader"> {{ descriptionheader }}</h3>
                            <ul v-if="descriptionul1">
                                <li>{{ descriptionul1 }}</li>
                            </ul>
                            <ul v-if="descriptionul2">
                                <li>{{ descriptionul2 }}</li>
                            </ul>
                            <ul v-if="descriptionul3">
                                <li>{{ descriptionul3 }}</li>
                            </ul>
                            <ul v-if="descriptionul4">
                                <li>{{ descriptionul4 }}</li>
                            </ul>

                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div v-else>
            <div class="container" style="align-items: center; text-align: center;">
                <h1>Artikel nicht gefunden</h1>
                <p>Der von Ihnen gesuchte Artikel konnte nicht geladen werden. Bitte versuchen Sie es erneut oder
                    suchen Sie nach einem anderen Artikel.</p>
                <button> <router-link :to="{ path: '/' }">
                        <p>Startseite</p>
                    </router-link></button>

            </div>
        </div>
    </div>
</template>

<script setup>
import { useRoute } from 'vue-router';
import { useProductStore } from '~/stores/product';
import { useDotsStore } from '~/stores/dots';
import { useShoppingcartStore } from '~/stores/shoppingcart';
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';

const router = useRouter();
const productStore = useProductStore();

const selectedProduct = ref(productStore.products[1]);



const shoppingcartStore = useShoppingcartStore();
const { id } = useRoute().params;
const dotsStore = useDotsStore();
const selectedMaxLength = ref(parseInt(selectedProduct.value.size[0].value, 10));
const selectedMaxSize = ref(selectedProduct.value.size[0].value);

const dropdownOpen1 = ref(false);

// Beschreibung als reaktive Werte initialisieren
const description1 = ref('');
const description2 = ref('');
const descriptionheader = ref('');
const descriptionul1 = ref('');
const descriptionul2 = ref('');
const descriptionul3 = ref('');
const descriptionul4 = ref('');

// Funktion zum Aktualisieren der Beschreibungen
const updateDescriptions = () => {
    description1.value = selectedProduct.value?.description1 || '';
    description2.value = selectedProduct.value?.description2 || '';
    descriptionheader.value = selectedProduct.value?.descriptionheader || '';
    descriptionul1.value = selectedProduct.value?.descriptionul1 || '';
    descriptionul2.value = selectedProduct.value?.descriptionul2 || '';
    descriptionul3.value = selectedProduct.value?.descriptionul3 || '';
    descriptionul4.value = selectedProduct.value?.descriptionul4 || '';
};

const imageCount = ref(0);
const touchStartX = ref(0); // Startpunkt des Touches
const touchEndX = ref(0);   // Endpunkt des Touches

const handleTouchStart = (event) => {
    touchStartX.value = event.changedTouches[0].clientX;
};

const handleTouchMove = (event) => {
    touchEndX.value = event.changedTouches[0].clientX;
};

const handleTouchEnd = () => {
    const swipeDistance = touchEndX.value - touchStartX.value;
    const swipeThreshold = 50; // Mindestdistanz für einen Swipe

    if (swipeDistance > swipeThreshold) {
        // Swipe nach rechts
        nextImage('left');
    } else if (swipeDistance < -swipeThreshold) {
        // Swipe nach links
        nextImage('right');
    }
};

const isValidLength = computed(() => !isNaN(selectedMaxLength.value));

const preloadImage = (src) => {
    const img = new Image();
    img.src = src;
};

const nextImage = (direction) => {
    if (direction === "left") {
        imageCount.value = imageCount.value > 0
            ? imageCount.value - 1
            : selectedProduct.value.image.length - 1;
    } else {
        imageCount.value = (imageCount.value + 1) % selectedProduct.value.image.length;
    }

};


const goToWarenkorb = () => {
    let cost = 0
    if (selectedProduct.value.sale) {
        cost = selectedProduct.value.saleCost
    } else {
        cost = selectedProduct.value.cost
    }
    if (isValidLength.value) {
        shoppingcartStore.addItemWithValidation({
            length: selectedMaxLength.value,
            costItem: parseFloat(cost),
            allDots: selectedProduct.value.dots,
            description: selectedProduct.value.name,
            closureType: selectedProduct.value.closure,
            customized: false,
            id: id,
            itemCount: 1,
            image: selectedProduct.value.image,
        });
    } else {
        shoppingcartStore.addItemWithValidation({
            length: selectedMaxSize.value,
            costItem: parseFloat(cost),
            allDots: selectedProduct.value.dots,
            description: selectedProduct.value.name,
            closureType: selectedProduct.value.closure,
            customized: false,
            id: id,
            itemCount: 1,
            image: selectedProduct.value.image,
        });
    }
};

const toggleDropdown1 = () => {
    dropdownOpen1.value = !dropdownOpen1.value;
};

const updateLength = (length_) => {
    dropdownOpen1.value = false;
    selectedMaxLength.value = length_;
};

const updateSize = (size_) => {
    dropdownOpen1.value = false;
    selectedMaxSize.value = size_;
};

const goToEditor = () => {
    dotsStore.setDots(selectedProduct.value.dots, selectedMaxLength.value, selectedProduct.value.closure);
    router.push({ path: `/editor` });
};

const goToGenerator = () => {
    router.push({ path: `/GeneratorPage` });
};

const handleClickOutside = (event) => {
    if (!event.target.closest('.dropdown-button') && !event.target.closest('.dropdown-content')) {
        dropdownOpen1.value = false;
    }
};

onMounted(() => {
    document.addEventListener('click', handleClickOutside);
    if (selectedProduct.value.image.length > 1) {
        preloadImage(`/images/produkte/${selectedProduct.value.image[1]}`);
    }

    if (selectedProduct.value.image.length > 2) {
        preloadImage(`/images/produkte/${selectedProduct.value.image[2]}`);
    }

    if (selectedProduct.value.image.length > 3) {
        preloadImage(`/images/produkte/${selectedProduct.value.image[3]}`);
    }


    watch(
        () => productStore.products,
        (products) => {
            if (products.length > 0) {
                const numericId = Number(id);
                selectedProduct.value = productStore.products.find(product => product.id === numericId);
                updateDescriptions();
            }
        },
        { immediate: true } // Beobachter direkt auslösen
    );
});

onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside);
});

import { useHead } from 'unhead';

const productTitle = computed(() => {
    return selectedProduct.value
        ? `Les Freres - ${selectedProduct.value.name}`
        : 'Les Freres - Produkt wird geladen...';
});

useHead(() => ({
    title: productTitle.value,
    meta: [
        {
            hid: 'description',
            name: 'description',
            content: selectedProduct.value
                ? `Das ${selectedProduct.value.name} von Les Freres. Handgemachte Designs, perfekt für dich.`
                : 'Produktbeschreibung wird geladen...'
        }
    ]
}));

</script>

<style scoped lang="scss">
@use '~/style.scss' as style;

.container {
    padding: 20px;
}

ul {
    list-style-type: disc;
    /* Punkt als Aufzählungszeichen */
    margin-left: 0;
    /* Kein zusätzlicher Abstand */
    padding-left: 20px;
    /* Einrückung, um Platz für die Punkte zu schaffen */
    text-align: left;
    /* Links ausrichten */
}


.containerTop {
    margin-bottom: 20px;
    display: flex;
    flex-direction: row;
    max-height: 700px;
    justify-content: center;

    @media (max-width: 768px) {
        flex-direction: column;
    }
}

.containerBotton {
    background-color: style.$primary-color;
    border-radius: 5px;
    border: 2px solid black;
    padding: 7px;
}

.center {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
}

.right {
    padding: 7px;
    text-align: center;
}

.generellContainer {
    margin: 3%;
}

.button {
    font-size: medium;
    border: 2px solid black;
    background-color: white;
    border-radius: 5px;
    color: black;
}

.left {
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: relative;

    img {
        max-width: 100%;
        max-height: 100%;
        width: auto;
        height: auto;
        object-fit: contain;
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
            border-radius: 5px;
            border: 2px solid black;
        }
    }

    .image-container {
        width: 500px;

        @media (max-width: 1024px) {
            width: 400px;
            /* Größe für iPads */
        }

        @media (max-width: 768px) {
            width: 320px;
        }
    }



    .leftArrow {
        left: 0;
    }

    .rightArrow {
        right: 0;
    }
}
</style>
