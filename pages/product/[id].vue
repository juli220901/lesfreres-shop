<template>
    <div>
        <title>Produkt</title>
        <div class="container">
            <div class="containerTop">
                <div class="left">
                    <img :src="`/images/produkte/${productStore.products[id].image}`"
                        :alt="productStore.products[id].image" />
                </div>
                <div class="right">
                    <h1 style="margin-top: 30%;">{{ productStore.products[id].name }}</h1>
                    <h2>Preis: {{ productStore.products[id].cost }} €</h2>
                    <div>
                        <button style="margin-right: 10px;" @click="productStore.products[id].customize && goToEditor()"
                            :disabled="!productStore.products[id].customize"
                            :style="productStore.products[id].customize ? '' : 'opacity: 0.5; cursor: not-allowed;'">
                            Bearbeiten
                        </button>
                        <div class="dropdown">
                            <button class="dropdown-button" @click="toggleDropdown1">
                                Länge: {{ selectedMaxLength }}cm
                            </button>
                            <div class="dropdown-content" v-if="dropdownOpen1">
                                <p v-for="size in productStore.products[id].size" :key="size"
                                    @click="updateLength(size)">
                                    {{ size }}cm
                                </p>
                            </div>
                        </div>
                    </div>
                    <button @click="goToWarenkorb()" style="margin-top: 10px;">Warenkorb</button>
                </div>
            </div>
            <div class="containerBotton">
                <h2>Beschreibung</h2>
                <p v-html="description"></p>
            </div>

        </div>
    </div>
</template>

<script setup>
import { useRoute } from 'vue-router';
import { useProductStore } from '~/stores/product';
import { useDotsStore } from '~/stores/dots';
import { useRouter } from 'vue-router';
import { useShoppingcartStore } from '~/stores/shoppingcart';


const router = useRouter();
const productStore = useProductStore();
const shoppingcartStore = useShoppingcartStore();
const { id } = useRoute().params
const dotsStore = useDotsStore();
const selectedMaxLength = ref(10)
const dropdownOpen1 = ref(false);
const description = productStore.products[id].description;

const goToWarenkorb = async () => {
    shoppingcartStore.addItemWithValidation({
        length: selectedMaxLength.value,
        costItem: parseFloat(productStore.products[id].cost),
        allDots: productStore.products[id].dots,
        description: productStore.products[id].name,
        customized: false,
    });
};

const toggleDropdown1 = async () => {
    dropdownOpen1.value = !dropdownOpen1.value;
};

const updateLength = async (length_) => {
    selectedMaxLength.value = length_;

    dropdownOpen1.value = false; // Schließt das Dropdown nach der Auswahl


};

const goToEditor = async () => {
    console.log("out");
    dotsStore.setDots(productStore.products[id].dots, selectedMaxLength.value);
    router.push({ path: `/EditorPage` });
};


</script>

<style scoped lang="scss">
@import '~/style.scss';

.container {

    padding: 20px;
}

.containerTop {
    margin-bottom: 20px;
    display: flex;
    /* Aktiviert Flexbox */
    flex-direction: row;
    /* Legt die Hauptachse horizontal */
    max-height: 700px;

}

.left {
    background-color: $primary-color;
    border-radius: 5px;
    border: 2px solid black;
    margin-right: 8px;
    width: 50%;
}

.right {
    background-color: $primary-color;
    border-radius: 5px;
    border: 2px solid black;
    width: 50%;
    padding: 7px;
    text-align: center;
}

.containerBotton {
    background-color: $primary-color;
    border-radius: 5px;
    border: 2px solid black;
    padding: 7px;
}

.left img {
    width: 100%;
    /* Setzt die Breite des Bildes auf 100% des Containers */
    height: 100%;
    /* Setzt die Höhe des Bildes auf 100% des Containers */
    object-fit: cover;
    /* Stellt sicher, dass das Bild den Container bedeckt, ohne seine Proportionen zu verzerren */
    object-position: center;
    /* Optional, zentriert das Bild im Container */
}
</style>
