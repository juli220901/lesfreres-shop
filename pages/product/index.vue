<template>
    <div>
        <title>Produkte Les Freres</title>
        <h1 style="text-align: center;">Produkte</h1>
        <div class="container">
            <div class="filterContainer">
                <div class="dropdown" style="margin-right: 10px; min-width: 150px;">
                    <button class="dropdown-button" @click="toggleDropdown1" style="min-width: 150px;">
                        Filter
                    </button>
                    <div style="min-width: 150px;" class="dropdown-content" v-if="dropdownOpen1">
                        <div class="input" v-for="(item, index) in productStore.activeProductCategories" :key="index">
                            <label :for="'checkbox-' + index">{{ item }}</label>
                            <input style="margin-left: 15px" type="checkbox" :id="'checkbox-' + index"
                                :checked="activeCategorie.includes(item)" @change="updateCategorie(item, 'close')">
                        </div>
                    </div>
                </div>
                <button v-show="activeCategorie.length != 0" @click="setBack()"
                    style="max-height: 27px;">zurücksetzen</button>
                <div class="horizontal" v-show="activeCategorie.length != 0">
                    <p style="margin-left: 10px; text-align: center">gefiltert nach: </p>
                    <div v-for=" (item, index) in activeCategorie" :key="index">
                        <p @click="updateCategorie(item, 'noclose')" style="margin-left: 10px; text-align: center;">{{
                        item }}</p>
                    </div>
                </div>


            </div>
            <div class="containerProduct">
                <div v-for="(item, index) in filteredProducts" :key="index" class="item-container">
                    <div @click="goToProduct(index)">
                        <NuxtImg :src="`/images/produkte/${item.image[0]}`" :alt="item.image[0]"
                            :placeholder="[390, 520]" width="390" height="520" />
                        <h2 style="text-align: center;">{{ item.name }}</h2>
                        <h4 style="text-align: center;">{{ item.cost }}€</h4>
                    </div>
                </div>

            </div>
        </div>
    </div>
</template>

<script setup>
import { useProductStore } from '~/stores/product';
import { useRouter } from 'vue-router';

const dropdownOpen1 = ref(false);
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



const setBack = async () => {
    activeCategorie.value = [];
}

const toggleDropdown1 = async () => {
    dropdownOpen1.value = !dropdownOpen1.value;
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
    if (close === "close") {
        dropdownOpen1.value = !dropdownOpen1.value;
    }

}

const goToProduct = async (index) => {
    router.push({ path: `/product/` + index });
}

</script>

<style scoped lang="scss">
@import '~/style.scss';

.filterContainer {
    display: flex;
    /* Aktiviert Flexbox */
    flex-direction: row;
    /* Legt die Hauptachse horizontal */
    align-items: center;
    /* Diese Zeile hinzufügen, um Kinder vertikal zu zentrieren */
    margin-bottom: 20px;

}

.horizontal p {
    margin: 0px;
}

.input {
    margin-top: 6px;
    margin-bottom: 6px;

}

.container {
    padding: 20px;
}

.containerProduct {
    margin: 0px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px; // Optional, für etwas Abstand zwischen den Containern
}

.item-container {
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
</style>
