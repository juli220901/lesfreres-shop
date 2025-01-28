<template>
    <title>Les Freres - Individuelle Perlenarmbänder & Schmuck</title>

    <div @click="handleClickOutside">
        <div v-if="loading" class="loading-container">
            <div class="spinner"></div>
            <p>Lade Produktdaten...</p>
        </div>
        <div v-else-if="selectedProduct">
            <div class="container">
                <div class="containerTop">
                    <h1 class="showSmall" style="margin-top: 120px; text-align: center;">
                        {{ selectedProduct.name }}
                    </h1>

                    <div class="left horizontal generellContainer">
                        <div>
                            <div class="arrow-container leftArrow" v-if="selectedProduct.image.length > 1">
                                <button @click="nextImage('left')" class="arrow">◄</button>
                            </div>
                            <div class="center">
                                <img @touchstart="handleTouchStart" @touchmove="handleTouchMove"
                                    @touchend="handleTouchEnd"
                                    :src="`/images/produkte/${selectedProduct.image[imageCount]}`" width="500"
                                    height="500" :alt="`Produktbild ${selectedProduct.name}`" class="image-container" />
                            </div>
                            <div class="arrow-container rightArrow" v-if="selectedProduct.image.length > 1">
                                <button @click="nextImage('right')" class="arrow">►</button>
                            </div>


                            <!--kleine bilder-->
                            <div style="display: flex;align-items: center; justify-content: center;"
                                v-if="selectedProduct.image.length > 1">
                                <div v-for="(image, index) in selectedProduct.image.slice(0, 5)" :key="index"
                                    style="margin: 5px;" class="category-item hover" @click="showImage(index)">
                                    <img :src="`/images/produkte/${image}`"
                                        :alt="`Miniatur Produktvorschau ${selectedProduct.name}`"
                                        class="image-container-small" />
                                </div>
                            </div>
                        </div>
                    </div>



                    <div class="right generellContainer">

                        <h1 class="showBig" style="margin-top: 50px;">
                            {{ selectedProduct.name }}
                        </h1>
                        <h2 v-show="selectedProduct.sale"> Spezial Preis: {{ selectedProduct.saleCost }} €</h2>

                        <button @click="goToWarenkorb()" style="font-size: 30px;">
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
                                <button class="dropdown-button" @click="toggleDropdown">
                                    Länge: {{ selectedMaxLength }}cm
                                </button>
                                <div class="dropdown-content" v-if="dropdownOpen1">
                                    <div v-for="size in selectedProduct.size" :key="size.value">
                                        <p v-if="size.active" @click="updateSelection(size.value, 'length')">
                                            {{ size.value }}cm
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div class="dropdown" v-else ref="dropdown2">
                                <button class="dropdown-button" @click="toggleDropdown">
                                    Größe: {{ selectedMaxSize }}
                                </button>
                                <div class="dropdown-content" v-if="dropdownOpen1">
                                    <div v-for="size in selectedProduct.size" :key="size.value">
                                        <p v-if="size.active" @click="updateSelection(size.value, 'size')">
                                            {{ size.value }}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <h2>Preis: <a :class="{ strikethrough: selectedProduct.sale }">
                                    {{ selectedProduct.cost }} €
                                </a></h2>
                        </div>
                        <div class="marginTop">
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
            <div class="textBox" v-if="selectedProduct.name && selectedProduct.name.includes('Armband')">
                <h4>{{ selectedProduct.name }} – Dein einzigartiges Schmuckstück in {{ descriptionul1 }}</h4>

                Das {{ selectedProduct.name }} ist mehr als nur ein Accessoire – es ist ein Ausdruck deiner
                Individualität. Die
                Perlen in {{ descriptionul1 }} und in Kombination mit einzigartigen Details verleihen diesem
                handgefertigten
                Schmuckstück eine besondere Ausstrahlung. Egal, ob du es für dich selbst designst oder als besonderes
                Geschenk verschenken möchtest, das {{ selectedProduct.name }} erzählt deine Geschichte.
                <br><br>
                Mit nur einem Klick auf den Bearbeiten-Button kannst du dieses Armband ganz nach deinen Vorstellungen
                personalisieren. Wähle weitere Perlen, füge individuelle Akzente hinzu oder spiele mit deinem Design, um
                ein echtes Unikat zu kreieren, das perfekt zu dir passt.
                <br><br>
                Das {{ selectedProduct.name }} in Schwarz ist nicht nur ein modisches Highlight, sondern auch ein Symbol
                für deine
                Kreativität und deinen Stil. Kreiere ein Stück, das niemand sonst hat, und trage deine Persönlichkeit am
                Handgelenk.
                <br><br>
                Fange jetzt an, das {{ selectedProduct.name }} nach deinen Wünschen zu gestalten – entdecke die
                Möglichkeiten und
                werde Teil von Les Freres.
            </div>

        </div>
        <div v-else>
            <div class="container" style="align-items: center; text-align: center;">
                <h1>Artikel nicht gefunden</h1>
                <p>Der von Ihnen gesuchte Artikel konnte nicht geladen werden. Bitte versuchen Sie es erneut oder
                    suchen Sie nach einem anderen Artikel.</p>
                <router-link :to="{ path: '/' }" class="button">
                    <p>Zur Startseite</p>
                </router-link>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router';
import { useProductStore } from '~/stores/product';
import { useDotsStore } from '~/stores/dots';
import { useShoppingcartStore } from '~/stores/shoppingcart';
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { watch } from 'vue';
import { useGtag } from '#imports';


const router = useRouter();
const productStore = useProductStore();
const shoppingcartStore = useShoppingcartStore();
const dotsStore = useDotsStore();

const { id } = useRoute().params;
const selectedProduct = ref(null);
const selectedMaxLength = ref(null);
const selectedMaxSize = ref(null);
const dropdownOpen1 = ref(false);
const description1 = ref('');
const description2 = ref('');
const descriptionheader = ref('');
const descriptionul1 = ref('');
const descriptionul2 = ref('');
const descriptionul3 = ref('');
const descriptionul4 = ref('');
const imageCount = ref(0);
const touchStartX = ref(0);
const touchEndX = ref(0);
const loading = ref(true);

watch(() => selectedProduct.value, (product) => {
    if (product) {
        useHead({
            title: `${product.name} - Les Freres | Individuelle Ketten selbst gestalten`,
            meta: [
                { hid: 'description', name: 'description', content: product.description1 || product.description2 || '' },
                { hid: 'keywords', name: 'keywords', content: `${product.name}, Les Freres, Ketten, Schmuck` },
                { property: 'og:image', content: `https://www.lesfreres.com/images/produkte/${product.image[0]}` },
                { property: 'og:type', content: 'product' },
                { property: 'og:title', content: product.name },
                { property: 'og:description', content: product.description1 || product.description2 },
                { property: 'og:url', content: `https://www.lesfreres.com/product/${product.id}` }

            ],
            script: [
                {
                    type: 'application/ld+json',
                    children: JSON.stringify({
                        "@context": "https://schema.org/",
                        "name": product.name,
                        "image": product.image.map(img => `https://www.lesfreres.com/images/produkte/${img}`),
                        "description": product.description1 || product.description2 || '',
                        "sku": product.id,
                        "offers": {
                            "@type": "Offer",
                            "priceCurrency": "EUR",
                            "price": product.sale ? product.saleCost : product.cost,
                            "availability": product.active
                                ? "https://schema.org/InStock"
                                : "https://schema.org/OutOfStock"
                        },
                        "brand": {
                            "@type": "Brand",
                            "name": "Les Freres"
                        }
                    })
                }
            ]
        });
    }
}, { immediate: true });

onMounted(() => {
    const numericId = Number(id);
    const product = productStore.products.find(product => product.id === numericId);
    if (product) {
        selectedProduct.value = product;
        selectedMaxLength.value = parseInt(product.size[0].value, 10);
        selectedMaxSize.value = product.size[0].value;
        updateDescriptions();
        preloadImages();


    } else {
        console.error(`Produkt mit ID ${id} nicht gefunden`);
    }
    loading.value = false; // Ladezustand abschließen
    document.addEventListener('click', handleClickOutside);
});

onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside);
});

const showImage = (index) => {
    imageCount.value = index;
}

const isValidLength = computed(() => !isNaN(selectedMaxLength.value));

const updateDescriptions = () => {
    ['description1', 'description2', 'descriptionheader', 'descriptionul1', 'descriptionul2', 'descriptionul3', 'descriptionul4']
        .forEach(key => {
            eval(`${key}.value = selectedProduct.value[key] || ''`);
        });
};

const preloadImages = () => {
    selectedProduct.value.image.forEach(img => {
        const image = new Image();
        image.src = `/images/produkte/${img}`;
    });
};

const handleTouchStart = (event) => {
    touchStartX.value = event.changedTouches[0].clientX;
};

const handleTouchMove = (event) => {
    touchEndX.value = event.changedTouches[0].clientX;
};

const handleTouchEnd = () => {
    const swipeDistance = touchEndX.value - touchStartX.value;
    const swipeThreshold = 50;
    if (Math.abs(swipeDistance) > swipeThreshold) {
        nextImage(swipeDistance > 0 ? 'left' : 'right');
    }
};

const nextImage = (direction) => {
    const imageCountLength = selectedProduct.value.image.length;
    imageCount.value = direction === "left"
        ? (imageCount.value - 1 + imageCountLength) % imageCountLength
        : (imageCount.value + 1) % imageCountLength;
};

const goToWarenkorb = () => {
    const cost = selectedProduct.value.sale ? selectedProduct.value.saleCost : selectedProduct.value.cost;
    const item = {
        length: isValidLength.value ? selectedMaxLength.value : selectedMaxSize.value,
        costItem: parseFloat(cost),
        allDots: selectedProduct.value.dots,
        description: selectedProduct.value.name,
        closureType: selectedProduct.value.closure,
        customized: false,
        id: id,
        itemCount: 1,
        image: selectedProduct.value.image,
    };
    shoppingcartStore.addItemWithValidation(item);

    // Google Ads Conversion Tracking auslösen
    const gtag = useGtag();

    if (gtag?.gtag) {
        gtag.gtag('event', 'conversion', {
            'send_to': 'AW-16634316051/9q0SCLDtsJYaEJOK7vs9',
            'value': parseFloat(cost),
            'currency': 'EUR',
            'event_callback': () => {
                console.log('succed gtag');
            }
        });
    } else {
        console.error("error");
    }
};

const goToEditor = () => {
    dotsStore.setDots(selectedProduct.value.dots, selectedMaxLength.value, selectedProduct.value.closure);
    router.push({ path: `/editor` });
};

const goToGenerator = () => {
    router.push({ path: `/GeneratorPage` });
};

const toggleDropdown = () => {
    dropdownOpen1.value = !dropdownOpen1.value;
};

const updateSelection = (value, type) => {
    dropdownOpen1.value = false;
    if (type === 'length') {
        selectedMaxLength.value = value;
    } else if (type === 'size') {
        selectedMaxSize.value = value;
    }
};

const handleClickOutside = (event) => {
    if (!event.target.closest('.dropdown') && dropdownOpen1.value) {
        dropdownOpen1.value = false;
    }
};


</script>

<style scoped lang="scss">
.marginTop {
    margin-top: 40px;

    @media (max-width: 768px) {
        margin-top: 5px;

    }
}

.textBox {
    padding-left: 20%;
    padding-right: 20%;

    @media (max-width: 768px) {
        padding-left: 5%;
        padding-right: 5%;
        padding-top: 80px;
    }
}

.container {
    padding: 20px;
    margin-top: 15px;
}

.loading-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100vh;
}

.spinner {
    border: 5px solid #f3f3f3;
    border-top: 5px solid #3498db;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% {
        transform: rotate(0deg);
    }

    100% {
        transform: rotate(360deg);
    }
}

ul {
    list-style-type: disc;
    margin-left: 0;
    padding-left: 20px;
    text-align: left;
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

.category-item:hover {
    transform: scale(1.05);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.category-item {
    width: 100px;
    height: 100px;

    cursor: pointer;
    transition: all 0.3s ease;

    @media (max-width: 768px) {
        width: 70px;
        height: 70px;
    }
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
        border-radius: 10px;
        /* Hier werden die Ecken des Bildes abgerundet */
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
            border: 1px solid #ccc;
            border-radius: 5px;
            background-color: white;

            @media (max-width: 768px) {
                border: none;
            }
        }
    }

    .image-container {
        width: 500px;
        border-radius: 10px;
        /* Abgerundete Ecken für die Bilder */

        @media (max-width: 1024px) {
            width: 400px;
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
