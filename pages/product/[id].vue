<template>

    <div>
        <LoadingSpinner v-if="loading" text="Lade Produktdaten..." />
        <div v-else-if="selectedProduct">
            <div class="container">
                <div class="containerTop">
                    <h1 class="showSmall" style="margin-top: 120px; text-align: center;">
                        {{ selectedProduct.name }}
                    </h1>

                    <ProductImageSlider :images="selectedProduct.image"
                        :alt-text="`Produktbild ${selectedProduct.name}`" />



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
                            <BaseDropdown v-if="isValidLength" :label="`Länge: ${selectedMaxLength}cm`"
                                :options="selectedProduct.size.filter(s => s.active).map(s => ({ label: `${s.value}cm`, selection: s.value }))"
                                @select="updateSelection($event.selection, 'length')" />
                            <BaseDropdown v-else :label="`Größe: ${selectedMaxSize}`"
                                :options="selectedProduct.size.filter(s => s.active).map(s => ({ label: s.value, selection: s.value }))"
                                @select="updateSelection($event.selection, 'size')" />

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

        <!-- Hidden preloads for gallery images -->
        <div style="display: none;" v-if="selectedProduct && selectedProduct.image">
            <NuxtImg v-for="(img, idx) in selectedProduct.image" :key="'preload-' + idx"
                :src="`/images/produkte/${img}`" preload format="webp" />
        </div>
    </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router';
import { useProductStore } from '~/stores/product';
import { useDotsStore } from '~/stores/dots';
import { useShoppingcartStore } from '~/stores/shoppingcart';
import { ref, watch, computed, onMounted } from 'vue';
import ProductImageSlider from '~/components/ProductImageSlider.vue';
import BaseDropdown from '~/components/BaseDropdown.vue';
import LoadingSpinner from '~/components/LoadingSpinner.vue';


const router = useRouter();
const productStore = useProductStore();
const shoppingcartStore = useShoppingcartStore();
const dotsStore = useDotsStore();

const { id } = useRoute().params;
const numericId = Number(id);
const selectedProduct = ref(productStore.getProductById(numericId));
const { trackEvent } = useTracking();

// Initiale Datenzuweisung (unterstützt SSR)
const selectedMaxLength = ref(selectedProduct.value ? parseInt(selectedProduct.value.size[0].value, 10) : null);
const selectedMaxSize = ref(selectedProduct.value ? selectedProduct.value.size[0].value : null);

const description1 = ref(selectedProduct.value?.description1 || '');
const description2 = ref(selectedProduct.value?.description2 || '');
const descriptionheader = ref(selectedProduct.value?.descriptionheader || '');
const descriptionul1 = ref(selectedProduct.value?.descriptionul1 || '');
const descriptionul2 = ref(selectedProduct.value?.descriptionul2 || '');
const descriptionul3 = ref(selectedProduct.value?.descriptionul3 || '');
const descriptionul4 = ref(selectedProduct.value?.descriptionul4 || '');

const loading = ref(selectedProduct.value ? false : true);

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
    if (!selectedProduct.value) {
        console.error(`Produkt mit ID ${id} nicht gefunden`);
    }
    loading.value = false;

    // 📊 Tracking: view_item event
    if (selectedProduct.value) {
        const price = selectedProduct.value.sale
            ? selectedProduct.value.saleCost
            : selectedProduct.value.cost
        trackEvent('view_item', {
            ecommerce: {
                currency: 'EUR',
                value: price,
                items: [{
                    item_id: String(numericId),
                    item_name: selectedProduct.value.name,
                    price,
                }]
            }
        })
    }
});

const isValidLength = computed(() => !isNaN(selectedMaxLength.value));

const updateDescriptions = () => {
    if (!selectedProduct.value) return;
    description1.value = selectedProduct.value.description1 || '';
    description2.value = selectedProduct.value.description2 || '';
    descriptionheader.value = selectedProduct.value.descriptionheader || '';
    descriptionul1.value = selectedProduct.value.descriptionul1 || '';
    descriptionul2.value = selectedProduct.value.descriptionul2 || '';
    descriptionul3.value = selectedProduct.value.descriptionul3 || '';
    descriptionul4.value = selectedProduct.value.descriptionul4 || '';
};

const updateSelection = (selection, type) => {
    if (type === 'length') {
        selectedMaxLength.value = parseInt(selection, 10);
    } else if (type === 'size') {
        selectedMaxSize.value = selection;
    }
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

    // 📊 Tracking: add_to_cart event
    const price = parseFloat(cost)
    trackEvent('add_to_cart', {
        ecommerce: {
            currency: 'EUR',
            value: price,
            items: [{
                item_id: String(id),
                item_name: selectedProduct.value.name,
                price,
                quantity: 1,
            }]
        }
    })
};

const goToEditor = () => {
    dotsStore.setDots(selectedProduct.value.dots, selectedMaxLength.value, selectedProduct.value.closure);
    router.push({ path: `/editor` });
};

const goToGenerator = () => {
    router.push({ path: `/GeneratorPage` });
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

.button {
    font-size: medium;
    border: 2px solid black;
    background-color: white;
    border-radius: 5px;
    color: black;
}
</style>
