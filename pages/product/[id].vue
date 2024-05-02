<template>
    <div>
        <title>Produkt</title>
        <div class="container">
            <div class="containerTop">
                <div class="left horizontal" style="display: flex; justify-content: center; align-items: center;">
                    <div class="arrow-container leftArrow">
                        <button @click="nextImage('left')" class="arrow">←</button>
                    </div>
                    <div style="width: 80%; height: 80%;">
                        <NuxtImg :src="`/images/produkte/${productStore.products[id].image[imageCount]}`"
                            :alt="productStore.products[id].image[imageCount]" :placeholder="[500, 500]" width="500px"
                            height="500px" />
                    </div>

                    <div class="arrow-container rightArrow">
                        <button @click="nextImage('right')" class="arrow">→</button>
                    </div>
                </div>
                <div class="right">
                    <h1 style="margin-top: 30%;">{{ productStore.products[id].name }}</h1>
                    <h2>Preis: {{ productStore.products[id].cost }} €</h2>
                    <button @click="goToWarenkorb()" style="margin-top: 20px; font-size: 30px;">Warenkorb</button>

                    <div style="margin-top: 20px;">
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
                                <div v-for="size in productStore.products[id].size" :key="size.value">
                                    <p v-if="size.active" @click="updateLength(size.value)">
                                        {{ size.value }}cm
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>
                    <div style="margin-top: 40px;">
                        <h2>Beschreibung</h2>
                        <p v-html="description"></p>
                    </div>
                </div>
            </div>
            <div class="containerBotton" v-show="false">

            </div>

        </div>
    </div>
</template>

<script setup>
import { useRoute } from 'vue-router';
import { useProductStore } from '~/stores/product';
import { useDotsStore } from '~/stores/dots';
import { useShoppingcartStore } from '~/stores/shoppingcart';


const router = useRouter();
const productStore = useProductStore();
const shoppingcartStore = useShoppingcartStore();
const { id } = useRoute().params
const dotsStore = useDotsStore();
const selectedMaxLength = ref(parseInt(productStore.products[id].size[0].value, 10));
const dropdownOpen1 = ref(false);
const description = productStore.products[id].description;
const imageCount = ref(0)

const nextImage = async (direction) => {

    if (direction == "left") {
        if (imageCount.value > 0) {
            imageCount.value = imageCount.value - 1;
        }
        else {
            imageCount.value = productStore.products[id].image.length - 1;
        }
    } else {
        if (imageCount.value == (productStore.products[id].image.length - 1)) {
            imageCount.value = 0;
        } else {
            imageCount.value = imageCount.value + 1;
        }
    }

}

const goToWarenkorb = async () => {
    shoppingcartStore.addItemWithValidation({
        length: selectedMaxLength.value,
        costItem: parseFloat(productStore.products[id].cost),
        allDots: productStore.products[id].dots,
        description: productStore.products[id].name,
        closureType: productStore.products[id].closure,
        customized: false,
        id: id,
        image: productStore.products[id].image
    });
};

const toggleDropdown1 = async () => {
    dropdownOpen1.value = !dropdownOpen1.value;
};

const updateLength = async (length_) => {
    dropdownOpen1.value = false; // Schließt das Dropdown nach der Auswahl
    selectedMaxLength.value = length_;

};

const goToEditor = async () => {
    dotsStore.setDots(productStore.products[id].dots, selectedMaxLength, productStore.products[id].closure,
    );
    router.push({ path: `/editor/${selectedMaxLength}` });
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



.left {
    display: flex; // Aktiviert Flexbox
    align-items: center; // Zentriert die Inhalte vertikal
    justify-content: space-between; // Verteilt den Raum zwischen den Elementen
    background-color: $primary-color;
    border-radius: 5px;
    border: 2px solid black;
    margin-right: 8px;
    width: 50%;
    position: relative; // Wird benötigt für absolute Positionierung der Pfeile

    img {
        width: 100%; // Setzt die Breite des Bildes auf 100% des Containers
        height: 100%; // Behält das Seitenverhältnis des Bildes bei
        object-fit: cover; // Stellt sicher, dass das Bild den Container bedeckt
    }

    .arrow-container {
        position: absolute; // Ermöglicht die Positionierung der Pfeile
        top: 50%; // Setzt die Pfeile in die Mitte des Containers
        transform: translateY(-50%); // Zentriert die Pfeile vertikal
        display: flex;
        align-items: center;
        justify-content: center;
        width: 40px; // Breite des Pfeil-Containers
        height: 40px; // Höhe des Pfeil-Containers

        .arrow {
            display: flex;
            justify-content: center;
            align-items: center;
        }
    }

    .leftArrow {
        left: 0; // Positioniert den linken Pfeil
    }

    .rightArrow {
        right: 0; // Positioniert den rechten Pfeil
    }
}
</style>
