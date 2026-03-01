<template>

    <div>
        <LoadingSpinner v-if="loading" text="Lade Produktdaten..." />
        <div v-else-if="selectedProduct">
            <div class="container">
                <div class="containerTop">
                    <h1 class="showSmall page-title mobile-title">
                        {{ selectedProduct.name }}
                    </h1>

                    <ProductImageSlider :images="selectedProduct.image"
                        :alt-text="`Produktbild ${selectedProduct.name}`" />



                    <div class="right generellContainer product-details">

                        <h1 class="showBig page-title desktop-title">
                            {{ selectedProduct.name }}
                        </h1>

                        <div class="price-section">
                            <h2 v-show="selectedProduct.sale" class="sale-price">Spezial Preis: {{
                                selectedProduct.saleCost }} €</h2>
                            <h2 class="regular-price">Preis: <span :class="{ strikethrough: selectedProduct.sale }">{{
                                selectedProduct.cost }} €</span></h2>
                        </div>

                        <button @click="goToWarenkorb()" class="primary-btn add-to-cart-btn">
                            Warenkorb hinzufügen
                        </button>



                        <div class="action-buttons">
                            <button v-if="isValidLength" class="secondary-btn"
                                @click="selectedProduct.customize && goToEditor()"
                                :disabled="!selectedProduct.customize"
                                :class="{ 'disabled-btn': !selectedProduct.customize }">
                                Bearbeiten
                            </button>
                            <button v-else class="secondary-btn" @click="goToGenerator()"
                                :class="{ 'disabled-btn': !selectedProduct.customize }">
                                Bearbeiten
                            </button>

                            <div class="dropdown-wrapper">
                                <BaseDropdown v-if="isValidLength" :label="`Länge: ${selectedMaxLength}cm`"
                                    :options="selectedProduct.size.filter(s => s.active).map(s => ({ label: `${s.value}cm`, selection: s.value }))"
                                    @select="updateSelection($event.selection, 'length')" style="width: 100%;"
                                    :buttonStyle="{ padding: '12px 24px', justifyContent: 'center' }" />
                                <BaseDropdown v-else :label="`Größe: ${selectedMaxSize}`"
                                    :options="selectedProduct.size.filter(s => s.active).map(s => ({ label: s.value, selection: s.value }))"
                                    @select="updateSelection($event.selection, 'size')" style="width: 100%;"
                                    :buttonStyle="{ padding: '12px 24px', justifyContent: 'center' }" />
                            </div>
                        </div>
                        <div class="marginTop">
                            <p v-if="description1">{{ description1 }}</p>
                            <p v-if="description2">{{ description2 }}</p>
                            <h3 v-if="descriptionheader"> {{ descriptionheader }}</h3>
                            <ul v-if="descriptionul1 || descriptionul2 || descriptionul3 || descriptionul4">
                                <li v-if="descriptionul1">{{ descriptionul1 }}</li>
                                <li v-if="descriptionul2">{{ descriptionul2 }}</li>
                                <li v-if="descriptionul3">{{ descriptionul3 }}</li>
                                <li v-if="descriptionul4">{{ descriptionul4 }}</li>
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
.container {
    width: 90%;
    max-width: 1200px;
    margin: 40px auto;

    @media (max-width: 900px) {
        margin: 15px auto;
    }
}

.containerTop {
    display: flex;
    flex-direction: row;
    gap: 50px;
    margin-bottom: 60px;
    justify-content: center;

    @media (max-width: 900px) {
        flex-direction: column;
        gap: 15px;
    }
}

.page-title {
    font-size: 2.5rem;
    color: #111;
    margin-bottom: 20px;
    font-weight: bold;

    @media (max-width: 900px) {
        font-size: 1.8rem;
        line-height: 1.2;
    }
}

.mobile-title {
    margin-top: 0px;
    margin-bottom: 0px;
}

.desktop-title {
    margin-top: 0;
}

.product-details {
    flex: 1;
    max-width: 500px;
    display: flex;
    flex-direction: column;
    text-align: left;

    @media (max-width: 900px) {
        max-width: 100%;
        /* Begrenzung aufheben */
        width: 100%;
        text-align: center;
        align-items: center;
        margin: 0 auto;
        padding-left: 20px;
        padding-right: 20px;
        box-sizing: border-box;
    }
}

.price-section {
    margin-bottom: 30px;
}

.regular-price {
    font-size: 1.5rem;
    color: #333;
    font-weight: 400;
    margin: 0;
}

.sale-price {
    font-size: 1.5rem;
    color: #d9534f;
    font-weight: 500;
    margin: 0 0 5px 0;
}

.primary-btn {
    background-color: #111;
    color: #fff;
    border: none;
    padding: 18px 30px;
    font-size: 1.2rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    cursor: pointer;
    border-radius: 4px;
    transition: background-color 0.3s ease, transform 0.2s ease;
    width: 100%;
    margin-bottom: 20px;
    box-sizing: border-box;
    /* Verhindert Überstehen */

    @media (max-width: 900px) {
        padding: 14px 20px;
        /* Kompakter auf Mobile */
        font-size: 1rem;
        width: 95%;
        margin-left: auto;
        margin-right: auto;
        display: block;
    }

    &:hover {
        background-color: #333;
        transform: translateY(-2px);
    }
}

.action-buttons {
    display: flex;
    gap: 15px;
    align-items: center;
    margin-top: 10px;

    @media (max-width: 900px) {
        justify-content: center;
        flex-wrap: nowrap;
        width: 100%;
    }
}

.secondary-btn {
    background-color: transparent;
    color: #111;
    border: 1px solid #111;
    padding: 12px 24px;
    font-size: 1rem;
    cursor: pointer;
    border-radius: 4px;
    transition: all 0.3s ease;
    white-space: nowrap;
    flex: 1;
    text-align: center;

    &:hover:not(.disabled-btn) {
        background-color: #111;
        color: #fff;
    }
}

.disabled-btn {
    opacity: 0.4;
    cursor: not-allowed;
    border-color: #ccc;
    color: #999;
}

.dropdown-wrapper {
    flex-grow: 1;
    min-width: 200px;
}

.marginTop {
    margin-top: 40px;
    color: #555;
    line-height: 1.6;

    h3 {
        color: #111;
        margin-top: 25px;
        margin-bottom: 10px;
        font-weight: bold;
    }

    ul {
        list-style-type: none;
        padding-left: 0;

        @media (max-width: 900px) {
            display: inline-block;
            /* Damit der Text-Block als Ganzes zentrierbar bleibt */
            text-align: left;
            /* Text in der Liste bleibt linksbündig */
        }

        li {
            position: relative;
            padding-left: 20px;
            margin-bottom: 8px;

            &:before {
                content: "•";
                position: absolute;
                left: 0;
                color: #111;
            }
        }
    }
}

.textBox {
    max-width: 800px;
    margin: 60px auto;
    padding: 40px;
    background-color: #fafafa;
    border-radius: 8px;
    color: #444;
    line-height: 1.8;
    text-align: center;

    h4 {
        font-size: 1.5rem;
        color: #111;
        margin-bottom: 20px;
        font-weight: 300;
    }

    @media (max-width: 768px) {
        margin: 40px 20px;
        padding: 30px 20px;
    }
}

.strikethrough {
    text-decoration: line-through;
    color: #999;
    font-size: 1.2rem;
    margin-left: 10px;
}
</style>
