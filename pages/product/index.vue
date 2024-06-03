<template>
    <div>
        <title>Produkte Les Freres</title>
        <h1 class="yeseva-one-regular center" style="text-align: center;">Produkte</h1>
        <div class="container">
            <div class="filterContainer">
                <div class="horizontal">
                    <div class="dropdown" style="margin-right: 10px">
                        <button class="dropdown-button" @click="toggleDropdown1" style="min-width: 100px;">
                            Filter
                        </button>
                        <div :class="{ 'dropdown-content': true, 'dropdown-content-left': dropdownLeftAligned }"
                            v-if="dropdownOpen1" ref="dropdownContent" style="min-width: 130px;">
                            <div class="input" v-for="(item, index) in productStore.activeProductCategories"
                                :key="index">
                                <label :for="'checkbox-' + index">{{ item }}</label>
                                <input style="margin-left: 15px" type="checkbox" :id="'checkbox-' + index"
                                    :checked="activeCategorie.includes(item)" @change="updateCategorie(item, 'close1')">
                            </div>
                        </div>
                    </div>
                    <div class="dropdown" style="margin-right: 10px;margin-left: 10px;">
                        <button class="dropdown-button" @click="toggleDropdown2" style="min-width: 100px;">
                            Farbe
                        </button>
                        <div style="min-width: 85px;" class="dropdown-content" v-if="dropdownOpen2">
                            <div class="input" v-for="(item, index) in productStore.activeProductColors" :key="index">
                                <label :for="'checkbox-' + index">{{ item }}</label>
                                <input style="margin-left: 15px" type="checkbox" :id="'checkbox-' + index"
                                    :checked="activeCategorie.includes(item)" @change="updateCategorie(item, 'close2')">
                            </div>
                        </div>
                    </div>
                    <button v-show="activeCategorie.length != 0" @click="setBack()"
                        style="max-height: 27px;">zurücksetzen</button>
                </div>

                <div class="horizontal smallMarginTop">
                    <div class="horizontal" v-show="activeCategorie.length != 0">
                        <p style="margin-left: 10px; text-align: center">gefiltert nach: </p>
                        <div v-for=" (item, index) in activeCategorie" :key="index">
                            <p @click="updateCategorie(item, 'noclose')" style="margin-left: 10px; text-align: center;">
                                {{
                                    item }}</p>
                        </div>
                    </div>
                </div>



            </div>
            <div class="containerProduct">
                <div v-for="(item, index) in filteredProducts" :key="index" class="item-container">
                    <div @click="goToProduct(index)">
                        <NuxtImg class="imgSmall" :src="`/images/produkte/${item.image[0]}`" :alt="item.image[0]"
                            :placeholder="[390, 390]" width="390" height="390" />
                        <h2 style="text-align: center;">{{ item.name }}</h2>
                    </div>

                    <div class="sizeContainer">
                        <p>Size</p>
                        <div v-for="size in productStore.products[index].size" :key="size.value">
                            <p :disabled="!size.active" :style="size.active ? '' : 'opacity: 0.5; cursor: not-allowed;'"
                                class="block center" @click="updateLength(size.value)">
                                {{ size.value }}
                            </p>
                        </div>
                    </div>


                    <div class="center2 vertikalSmall">
                        <h4 style="text-align: center; margin-top: 15px; margin-bottom: 15px; margin-right: 20px;">{{
                            item.cost }}€</h4>
                        <button class="shoppingCartBtn" style="width: 100px; height: min-content; margin-top: 10px;"
                            @click="goToWarenkorb(index)">
                            Warenkorb
                        </button>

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

const shoppingcartStore = useShoppingcartStore();
const dropdownOpen1 = ref(false);
const dropdownOpen2 = ref(false);

const router = useRouter();
const productStore = useProductStore();
const activeCategorie = ref([])

import { computed } from 'vue';

const filteredProducts = computed(() => {
    return productStore.products.filter(item =>
        isActiveProduct(item.productCategories)
    );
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


const goToWarenkorb = async (index) => {
    shoppingcartStore.addItemWithValidation({
        length: 10,
        costItem: parseFloat(productStore.products[index].cost),
        allDots: productStore.products[index].dots,
        description: productStore.products[index].name,
        customized: false,
        closureType: productStore.products[index].closure,
        id: index,
        image: productStore.products[index].image
    });
};

const setBack = async () => {
    activeCategorie.value = [];
}

const toggleDropdown1 = async () => {
    dropdownOpen1.value = !dropdownOpen1.value;
    dropdownOpen2.value = false;
};

const toggleDropdown2 = async () => {
    dropdownOpen2.value = !dropdownOpen2.value;
    dropdownOpen1.value = false;
};

const updateCategorie = async (productCategorie, close) => {

    if (activeCategorie.value.includes(productCategorie)) {
        const index = activeCategorie.value.indexOf(productCategorie);
        if (index > -1) { // Sicherstellen, dass das Element existiert, bevor wir es entfernen
            activeCategorie.value.splice(index, 1); // Entfernen des Elements
        }
    } else {
        activeCategorie.value.push(productCategorie)
    }
    console.log(activeCategorie.value)
    if (close === "close1") {
        dropdownOpen1.value = !dropdownOpen1.value;
    }
    if (close === "close2") {
        dropdownOpen2.value = !dropdownOpen2.value;
    }

}

const goToProduct = async (index) => {
    router.push({ path: `/product/` + index });
}

</script>

<style scoped lang="scss">
@import '~/style.scss';


.imgSmall {
    @media (max-width: 768px) {
        // Passt für Tablets und größere Geräte
        width: 100%;
        height: auto;
    }
}

.smallMarginTop {
    @media (max-width: 768px) {
        // Passt für Tablets und größere Geräte
        margin-top: 20px;
    }
}

.center {
    width: 100%;
    /* Stellt sicher, dass die .center-Div die volle Breite ihres Elternelements einnimmt */
    display: flex;
    justify-content: center;
}

.center2 {
    width: 100%;
    /* Stellt sicher, dass die .center-Div die volle Breite ihres Elternelements einnimmt */
    display: flex;
    justify-content: center;
    align-items: center;
}

.filterContainer {
    display: flex;

    align-items: center;
    /* Diese Zeile hinzufügen, um Kinder vertikal zu zentrieren */
    margin-bottom: 10px;
    margin-left: 20px;
    width: 100%;

    @media (max-width: 768px) {
        margin-left: 0px;

    }

}

.horizontal {
    display: flex;
    flex-direction: row;
    margin: 10px;
    box-sizing: border-box;

    /* Richtet die Kinder horizontal aus */
    gap: 10px;
    /* Fügt einen kleinen Abstand zwischen den Elementen hinzu */
}

.shoppingCartBtn {
    @media (max-width: 768px) {
        margin-bottom: 5px;
        /* Zeigt das Element auf kleinen Bildschirmen an */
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
}

.input label {
    margin-right: 10px;
}

.container {
    padding: 20px;
}

.containerProduct {
    width: 100%;
    margin: 0px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px; // Optional, für etwas Abstand zwischen den Containern
}

.item-container {
    @media (max-width: 768px) {
        // Passt für Tablets und größere Geräte
        width: 45%;
        height: auto;
    }

    width: 24%;
    // Weitere gewünschte Stile (z.B. Border, Padding, etc.)
    background-color: $primary-color;
    border-radius: 5px;
    border: 2px solid black;
    max-height: 300;
}

.item-container img {
    width: 100%;
    /* Setzt die Breite des Bildes auf 100% des Containers */
    height: 80%;
    /* Setzt die Höhe des Bildes auf 100% des Containers */
    object-fit: cover;
    /* Stellt sicher, dass das Bild den Container bedeckt, ohne seine Proportionen zu verzerren */
    object-position: center;
    /* Optional, zentriert das Bild im Container */
}

.block {
    border-radius: 5px;
    border: 2px solid black;
    height: 20px;
    width: 20px;
    margin-left: 5px;
}

.sizeContainer {
    /* Aktiviert Flexbox */
    flex-direction: row;
    width: 100%;
    /* Stellt sicher, dass die .center-Div die volle Breite ihres Elternelements einnimmt */
    justify-content: center;
    /* Legt die Hauptachse horizontal */
    display: none;
    /* Versteckt das Element standardmäßig auf allen Bildschirmen */

    @media (min-width: 769px) {
        display: flex;
        /* Zeigt das Element auf größeren Bildschirmen an */
    }

}
</style>
