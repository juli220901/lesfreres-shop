<template>
    <div @click="handleClickOutside">
        <title>Produkt</title>
        <div class="container">
            <div class="containerTop">
                <h1 class="showSmall" style="margin-top: 50px; text-align: center;">
                    {{ productStore.products[id].name }}
                </h1>

                <div class="left horizontal generellContainer">
                    <div class="arrow-container leftArrow" v-if="productStore.products[id].image.length > 1">
                        <button @click="nextImage('left')" class="arrow">◄</button>
                    </div>
                    <div class="center">
                        <img @touchstart="handleTouchStart" @touchmove="handleTouchMove" @touchend="handleTouchEnd()"
                            :src="`/images/produkte/${productStore.products[id].image[imageCount]}`"
                            :placeholder="[500, 500]" :sizes="'(max-width: 500px) 100vw, 500px'" width="500"
                            height="500" :alt="`Produktbild ${productStore.products[id].name}`"
                            class="image-container" />
                    </div>
                    <div class="arrow-container rightArrow" v-if="productStore.products[id].image.length > 1">
                        <button @click="nextImage('right')" class="arrow">►</button>
                    </div>
                </div>
                <div class="right generellContainer">
                    <h1 class="showBig" style="margin-top: 50px;">
                        {{ productStore.products[id].name }}
                    </h1>
                    <h2 v-show="productStore.products[id].sale"> Spezial Preis: {{
                        productStore.products[id].saleCost }} €</h2>
                    <h2>Preis: <a :class="{ strikethrough: productStore.products[id].sale }">
                            {{
                                productStore.products[id].cost }} €
                        </a></h2>

                    <button @click="goToWarenkorb()" style="margin-top: 20px; font-size: 30px;">
                        Warenkorb
                    </button>
                    <div style="margin-top: 20px;">
                        <button v-if="isValidLength" style="margin-right: 10px;"
                            @click="productStore.products[id].customize && goToEditor()"
                            :disabled="!productStore.products[id].customize"
                            :style="productStore.products[id].customize ? '' : 'opacity: 0.5; cursor: not-allowed;'">
                            Bearbeiten
                        </button>
                        <button v-else style="margin-right: 10px;" @click="goToGenerator()"
                            :style="productStore.products[id].customize ? '' : 'opacity: 0.5; cursor: not-allowed;'">
                            Bearbeiten
                        </button>
                        <div class="dropdown" v-if="isValidLength" ref="dropdown1">
                            <button class="dropdown-button" @click="toggleDropdown1">
                                Länge: {{ selectedMaxLength }}cm
                            </button>
                            <div class="dropdown-content" v-if="dropdownOpen1">
                                <div v-for="size in productStore.products[id].size" :key="size.value">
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
                                <div v-for="size in productStore.products[id].size" :key="size.value">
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
            <div class="containerBotton" v-show="false"></div>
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
const shoppingcartStore = useShoppingcartStore();
const { id } = useRoute().params;
const dotsStore = useDotsStore();
const selectedMaxLength = ref(parseInt(productStore.products[id].size[0].value, 10));
const selectedMaxSize = ref(productStore.products[id].size[0].value);

const dropdownOpen1 = ref(false);

const description1 = productStore.products[id]?.description1 || '';
const description2 = productStore.products[id]?.description2 || '';
const descriptionheader = productStore.products[id]?.descriptionheader || '';
const descriptionul1 = productStore.products[id]?.descriptionul1 || '';
const descriptionul2 = productStore.products[id]?.descriptionul2 || '';
const descriptionul3 = productStore.products[id]?.descriptionul3 || '';
const descriptionul4 = productStore.products[id]?.descriptionul4 || '';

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
            : productStore.products[id].image.length - 1;
    } else {
        imageCount.value = (imageCount.value + 1) % productStore.products[id].image.length;
    }

};


const goToWarenkorb = () => {
    let cost = 0
    if (productStore.products[id].sale) {
        cost = productStore.products[id].saleCost
    } else {
        cost = productStore.products[id].cost
    }
    if (isValidLength.value) {
        shoppingcartStore.addItemWithValidation({
            length: selectedMaxLength.value,
            costItem: parseFloat(cost),
            allDots: productStore.products[id].dots,
            description: productStore.products[id].name,
            closureType: productStore.products[id].closure,
            customized: false,
            id: id,
            itemCount: 1,
            image: productStore.products[id].image,
        });
    } else {
        shoppingcartStore.addItemWithValidation({
            length: selectedMaxSize.value,
            costItem: parseFloat(cost),
            allDots: productStore.products[id].dots,
            description: productStore.products[id].name,
            closureType: productStore.products[id].closure,
            customized: false,
            id: id,
            itemCount: 1,
            image: productStore.products[id].image,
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
    dotsStore.setDots(productStore.products[id].dots, selectedMaxLength.value, productStore.products[id].closure);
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
    if (productStore.products[id].image.length > 1) {
        preloadImage(`/images/produkte/${productStore.products[id].image[1]}`);
    }

    if (productStore.products[id].image.length > 2) {
        preloadImage(`/images/produkte/${productStore.products[id].image[2]}`);
    }

    if (productStore.products[id].image.length > 3) {
        preloadImage(`/images/produkte/${productStore.products[id].image[3]}`);
    }

});

onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside);
});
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
