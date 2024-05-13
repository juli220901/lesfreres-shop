<template>
    <div>
        <title>Produkt</title>
        <div class="container">
            <div class="containerTop">
                <h1 class="showSmall" style="margin-top: 50px; text-align: center;">{{ productStore.products[id].name }}
                </h1>

                <div class="left horizontal generellContainer"
                    style="display: flex; justify-content: center; align-items: center;">
                    <div class="arrow-container leftArrow">
                        <button @click="nextImage('left')" class="arrow">◄</button>
                    </div>
                    <div class="image-container">
                        <NuxtImg :src="`/images/produkte/${productStore.products[id].image[imageCount]}`"
                            :placeholder="[500, 500]" :alt="productStore.products[id].image[imageCount]"
                            :sizes="'(max-width: 500px) 100vw, 500px'" width="500px" height="500px" />
                    </div>


                    <div class="arrow-container rightArrow">
                        <button @click="nextImage('right')" class="arrow">►</button>
                    </div>
                </div>
                <div class="right generellContainer">
                    <h1 class="showBig" style="margin-top: 50px;">{{ productStore.products[id].name }}</h1>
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
    justify-content: center;

    @media (max-width: 768px) {
        // Passt für Tablets und größere Geräte
        display: flex; // Standardmäßig auf 'block' gesetzt für kleinere Bildschirme
        flex-direction: column;
    }

}




.containerBotton {
    background-color: $primary-color;
    border-radius: 5px;
    border: 2px solid black;
    padding: 7px;
}

.right {


    padding: 7px;
    text-align: center;
}

.generellContainer {
    margin: 3%;
}

.left {
    display: flex; // Aktiviert Flexbox
    align-items: center; // Zentriert die Inhalte vertikal
    justify-content: space-between; // Verteilt den Raum zwischen den Elementen

    position: relative; // Wird benötigt für absolute Positionierung der Pfeile

    img {
        max-width: 100%;
        max-height: 100%;
        width: auto;
        height: auto;
        object-fit: contain;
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
        background-color: transparent;


        .arrow {
            background-color: transparent;
            /* Set background color to transparent */
            border: none;
            /* Remove any border */
            opacity: 0.5;
            /* Optional: set transparency level */
            color: black;
            /* Set the color of the arrow text/icon */
            cursor: pointer;
            /* Ensure the pointer cursor shows */
            font-size: 24px;
            /* Adjust the font size to make the arrow icon/buttons visible */
        }

        .arrow:hover {
            opacity: 1;
            border-radius: 5px;
            border: 2px solid black;
            /* Optional: Make the arrows fully visible when hovered */
        }

    }

    .image-container {
        width: 100%; // Adjust to available space
        height: auto; // Adjust height based on content
    }

    @media only screen and (max-width: 600px) {
        .image-container {
            max-width: 300px;
            max-height: 300px;
        }
    }

    @media only screen and (max-width: 400px) {
        .image-container {
            max-width: 200px;
            max-height: 200px;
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
