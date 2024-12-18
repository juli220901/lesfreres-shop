<template>
    <div @click="handleOutsideClick">
        <title>Produkte Les Freres</title>


        <h1 class=" center" style="text-align: center;">{{ mainCategory }}</h1>


        <div class="container">
            <div class="filterContainer" style="flex-direction: column;">

                <div v-if="mainCategory === 'Produkte'"
                    style="justify-content: center; width: 100%; display: flex; margin-top: 50px;">
                    <div class="hover" @click="goToMainCat('Ketten')"
                        style="margin-bottom: 20%; justify-content: center;align-items: center; width: 100%; display: flex;flex-direction: column;">
                        <img class="imgCategory" src="/images/produkte/2.jpeg" :placeholder="[390, 390]"
                            style="margin-right: 7px;" />
                        <h2>Ketten</h2>
                    </div>



                    <div class="hover" @click="goToMainCat('Klamotten')"
                        style="margin-bottom: 20%; justify-content: center; align-items: center; width: 100%; display: flex;flex-direction: column;">
                        <img class="imgCategory" src="/images/produkte/1.jpeg" :placeholder="[390, 390]"
                            style="margin-left: 7px;" />
                        <h2>Klamotten</h2>
                    </div>


                </div>



                <button @click="goToMainCat('Produkte')" v-if="mainCategory !== 'Produkte'"
                    style="margin-bottom: 5px;">Kategorie Auswahl</button>

                <div v-if="mainCategory === 'Klamotten'">
                    <div v-show="activeCategorie.length == 0" class="dropdown onlyMobile"
                        style="margin-right: 10px; margin-left: 10px;">
                        <button class="toggle-button" @click="toggleFeature" :class="{ active: isFeatureActive }"
                            style="min-width: 80px;">
                            Raster {{ isFeatureActive ? '1' : '2' }}
                        </button>
                    </div>
                </div>


                <div v-if="mainCategory !== 'Produkte'">

                    <div class="filterContainerTop">
                        <div style="display: flex; align-items: center; margin-left: 10px;"
                            v-if="mainCategory === 'Ketten'">

                            <!-- Farben Dropdown -->
                            <div class="dropdown" style="margin-right: 10px; margin-left: 10px;">
                                <button class="dropdown-button" @click.stop="toggleDropdown2"
                                    style="min-width: 90px;">Farbe</button>
                                <div style="min-width: 80px;" class="dropdown-content" v-if="dropdownOpen2">
                                    <div class="input" v-for="(item, index) in productStore.activeProductColors"
                                        :key="index">
                                        <label :for="'checkbox-' + index">{{ item }}</label>
                                        <input style="margin-left: 15px" type="checkbox" :id="'checkbox-' + index"
                                            :checked="activeCategorie.includes(item)"
                                            @change="updateCategorie(item, 'close2')">
                                    </div>
                                </div>
                            </div>

                            <!-- Filter Dropdown -->
                            <div class="dropdown" style="margin-right: 10px;">
                                <button class="dropdown-button" @click.stop="toggleDropdown1"
                                    style="min-width: 80px;">Filter</button>
                                <div :class="{ 'dropdown-content': true, 'dropdown-content-left': dropdownLeftAligned }"
                                    v-if="dropdownOpen1" ref="dropdownContent" style="min-width: 120px;">
                                    <div class="input" v-for="(item, index) in productStore.activeProductCategories"
                                        :key="index">
                                        <label :for="'checkbox-' + index">{{ item }}</label>
                                        <input style="margin-left: 15px" type="checkbox" :id="'checkbox-' + index"
                                            :checked="activeCategorie.includes(item)"
                                            @change="updateCategorie(item, 'close1')">
                                    </div>
                                </div>
                            </div>

                            <div v-show="activeCategorie.length == 0" class="dropdown onlyMobile"
                                style="margin-right: 10px; margin-left: 10px;">
                                <button class="toggle-button" @click="toggleFeature"
                                    :class="{ active: isFeatureActive }" style="min-width: 80px;">
                                    Raster {{ isFeatureActive ? '1' : '2' }}
                                </button>
                            </div>

                            <!-- Reset Button -->
                            <div class="dropdown" style="margin-right: 10px; margin-left: 10px;">
                                <button class="dropdown-button" v-show="activeCategorie.length != 0" @click="setBack()"
                                    style="max-height: 27px; padding-left: 3px; padding-right: 3px;">zurücksetzen</button>
                            </div>

                        </div>

                        <!-- Skalierungs-Slider -->
                        <div class="slider-container">
                            <label for="width-slider" style="margin-right: 10px;">Skalierung:</label>
                            <input id="width-slider" type="range" min="14" max="35" v-model="itemWidthPercentage" />
                        </div>
                    </div>


                    <div class="smallMarginTop" v-if="mainCategory === 'Ketten'">
                        <div class="horizontal" v-show="activeCategorie.length != 0">
                            <p style="margin-left: 10px; text-align: center">gefiltert nach: </p>
                            <div v-for="(item, index) in activeCategorie" :key="index">
                                <p @click="updateCategorie(item, 'noclose')"
                                    style="margin-left: 10px; text-align: center;">
                                    {{ item }}</p>
                            </div>
                        </div>
                    </div>

                    <div class="containerProduct">
                        <div v-for="(item, index) in filteredProducts" :key="index" class="item-container"
                            :style="{ width: itemWidthPercentage + '%' }">
                            <div>
                                <div>

                                    <div>
                                        <div v-if="item.image.length > 1" class="arrow-container leftArrow">
                                            <button @click="nextImage('left', item)" class="arrow">◄</button>
                                        </div>

                                        <img @touchstart="handleTouchStart" @touchmove="handleTouchMove"
                                            @touchend="handleTouchEnd(item)" @click="goToProduct(item.id - 1)"
                                            class="imgSmall"
                                            :src="`/images/produkte/${item.image[productStatus[item.id]]}`"
                                            :alt="`Produktbild ${item.name}`" :placeholder="[390, 390]" width="390"
                                            height="390" />

                                        <div v-if="item.image.length > 1" class="arrow-container rightArrow">
                                            <button @click="nextImage('right', item)" class="arrow">►</button>
                                        </div>
                                    </div>

                                </div>

                                <h3 @click="goToProduct(item.id - 1)" style="text-align: center; margin-bottom: 0px;">{{
                                    item.name
                                    }}</h3>




                                <div v-show="false" class="sizeContainer" @click="goToProduct(item.id - 1)">
                                    <p>Size</p>
                                    <div v-for="size in productStore.products[item.id - 1].size" :key="size.value">
                                        <p :disabled="!size.active"
                                            :style="size.active ? '' : 'opacity: 0.5; cursor: not-allowed;'"
                                            class="block center">
                                            {{ size.value }}
                                        </p>
                                    </div>
                                </div>

                                <div class="center2">

                                    <div class="costContainer">
                                        <h4 v-show="item.sale" style="align-items: center; margin: 15px 5px 15px 0;">
                                            {{ item.saleCost }}€
                                        </h4>

                                        <h4 style="text-align: center; " :class="{ strikethrough: item.sale }">
                                            {{ item.cost }}€
                                        </h4>
                                    </div>
                                    <div class="shoppingCartBtnContainer" v-show="false"> <button
                                            style="width: min-content; height: min-content;"
                                            @click="goToWarenkorb(item.id - 1, productStore.products[item.id - 1].size[0])">
                                            Warenkorb
                                        </button></div>

                                </div>
                            </div>


                        </div>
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
import { onMounted, onUnmounted, ref, computed } from 'vue';

const shoppingcartStore = useShoppingcartStore();
const dropdownOpen1 = ref(false);
const dropdownOpen2 = ref(false);
const activeCategorie = ref([]);
const router = useRouter();
const productStore = useProductStore();
const itemWidthPercentage = ref(22); // Standardbreite in Prozent
const productStatus = ref({});
const isFeatureActive = ref(false);
const touchStartX = ref(0); // Startpunkt des Touches
const touchEndX = ref(0);   // Endpunkt des Touches

const mainCategory = ref("Produkte")


// Zugriff auf den Query-Parameter

const handleTouchStart = (event) => {
    touchStartX.value = event.changedTouches[0].clientX;
};

const handleTouchMove = (event) => {
    touchEndX.value = event.changedTouches[0].clientX;
};

const handleTouchEnd = (product) => {
    const swipeDistance = touchEndX.value - touchStartX.value;
    const swipeThreshold = 50; // Mindestdistanz für einen Swipe

    if (swipeDistance > swipeThreshold) {
        // Swipe nach rechts
        nextImage('left', product);
    } else if (swipeDistance < -swipeThreshold) {
        // Swipe nach links
        nextImage('right', product);
    }
};


const toggleFeature = () => {
    isFeatureActive.value = !isFeatureActive.value;
    updateWidthForSmallScreens()
};

const nextImage = (direction, product) => {

    if (direction === "left") {
        productStatus.value[product.id] = productStatus.value[product.id] > 0
            ? productStatus.value[product.id] - 1
            : product.image.length - 1;
    } else {
        productStatus.value[product.id] = (productStatus.value[product.id] + 1) % product.image.length;
    }

};

const updateWidthForSmallScreens = () => {
    if (window.innerWidth <= 768) {
        if (!isFeatureActive.value) {
            itemWidthPercentage.value = 46; // Feste Breite bei kleinen Bildschirmen
        }
        else {
            itemWidthPercentage.value = 95; // Feste Breite bei kleinen Bildschirmen
        }
    }
};

import { useRoute } from 'vue-router';

const route = useRoute();

onMounted(async () => {
    updateWidthForSmallScreens();
    window.addEventListener('resize', updateWidthForSmallScreens);

    productStore.products.forEach(product => {
        productStatus.value[product.id] = 0; // Setze Standardwert auf 0
    });

    await shoppingcartStore.initializeCart();
    document.addEventListener('click', handleOutsideClick);

    if (route.query.key === 'Ketten') {
        mainCategory.value = "Ketten"
    } else if (route.query.key === 'Klamotten') {
        mainCategory.value = "Klamotten"

    }


});

onUnmounted(() => {
    document.removeEventListener('click', handleOutsideClick);
    window.removeEventListener('resize', updateWidthForSmallScreens);
});

const goToMainCat = (mainCat) => {
    mainCategory.value = mainCat;
};

// Filtered Products basierend auf mainCategory
const filteredProducts = computed(() => {
    if (mainCategory.value === "Produkte") {
        return []; // Keine Produkte anzeigen, wenn keine Kategorie gewählt ist
    }
    if (mainCategory.value === "Ketten") {
        return productStore.products.filter(item =>
            isActiveProduct(item.productCategories) && item.active !== false && item.productCategories[0] !== "T-Shirt"
        );
    }
    if (mainCategory.value === "Klamotten") {
        return productStore.products.filter(item =>
            item.active !== false && item.productCategories[0] === "T-Shirt"
        );
    }
    return [];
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

const goToWarenkorb = async (index, size) => {

    let cost = 0
    if (productStore.products[index].sale) {
        cost = productStore.products[index].saleCost
    } else {
        cost = productStore.products[index].cost
    }

    await shoppingcartStore.addItemWithValidation({
        length: size.value,
        costItem: parseFloat(cost),
        allDots: productStore.products[index].dots,
        description: productStore.products[index].name,
        customized: false,
        itemCount: 1,
        closureType: productStore.products[index].closure,
        id: productStore.products[index].id - 1, // This is the product ID
        image: productStore.products[index].image,
    });
};

const setBack = async () => {
    activeCategorie.value = [];
};

const toggleDropdown1 = async () => {
    dropdownOpen1.value = !dropdownOpen1.value;
    if (dropdownOpen1.value) {
        document.addEventListener('click', handleOutsideClick);
    } else {
        document.removeEventListener('click', handleOutsideClick);
    }
    dropdownOpen2.value = false;
};

const toggleDropdown2 = async () => {
    dropdownOpen2.value = !dropdownOpen2.value;
    if (dropdownOpen2.value) {
        document.addEventListener('click', handleOutsideClick);
    } else {
        document.removeEventListener('click', handleOutsideClick);
    }
    dropdownOpen1.value = false;
};

const updateCategorie = async (productCategorie, close) => {
    if (activeCategorie.value.includes(productCategorie)) {
        const index = activeCategorie.value.indexOf(productCategorie);
        if (index > -1) {
            activeCategorie.value.splice(index, 1);
        }
    } else {
        activeCategorie.value.push(productCategorie);
    }
    if (close === 'close1') {
        dropdownOpen1.value = false;
        document.removeEventListener('click', handleOutsideClick);
    }
    if (close === 'close2') {
        dropdownOpen2.value = false;
        document.removeEventListener('click', handleOutsideClick);
    }
};

const goToProduct = async (index) => {
    router.push({ path: `/product/` + index });
};

const handleOutsideClick = (event) => {
    const dropdown1 = document.querySelector('.dropdown-content');
    const dropdown2 = document.querySelector('.dropdown-content');
    if (dropdown1 && !dropdown1.contains(event.target) && dropdownOpen1.value) {
        dropdownOpen1.value = false;
    }
    if (dropdown2 && !dropdown2.contains(event.target) && dropdownOpen2.value) {
        dropdownOpen2.value = false;
    }
    if (!dropdownOpen1.value && !dropdownOpen2.value) {
        document.removeEventListener('click', handleOutsideClick);
    }
};
</script>

<style scoped lang="scss">
@use '~/style.scss' as style;

.imgCategory {
    width: 60%;

    @media (max-width: 768px) {
        width: 92%;

    }
}

.hover {
    transition: all 0.3s ease;
    /* Sanfter Übergang */
}

.hover:hover {
    /* Leicht hellere Farbe */
    transform: scale(1.05);
    /* Leichtes Vergrößern */
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    /* Subtiler Schatten */
}

.imgSmall {
    @media (max-width: 768px) {
        width: 100%;
        height: auto;
    }
}


.smallMarginTop {
    @media (max-width: 768px) {
        margin-top: 20px;
    }
}

.onlyMobile {
    display: none;

    @media (max-width: 768px) {
        display: flex;
    }
}

.center {
    width: 100%;
    display: flex;
    justify-content: center;
}

.center2 {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: auto;

    /* ensures it is pushed to the bottom */
    @media (max-width: 768px) {
        display: block;
    }
}

.costContainer {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: auto;
}

.filterContainer {
    display: flex;
    justify-content: space-between;
    /* Teilt Platz zwischen Buttons und Slider */
    align-items: center;
    margin-bottom: 10px;
    margin-left: 30px;
    width: 100%;

    @media (max-width: 768px) {
        flex-direction: column;
        align-items: center;
        /* Mobile: linksbündig */
        margin-left: 0px;
    }
}

.filterContainerTop {
    width: 100%;
    margin: 0px;
    margin-bottom: 5px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;

    @media (max-width: 768px) {
        flex-direction: column;
        align-items: center;
        /* Mobile: linksbündig */
        margin-left: 0px;
    }
}

.leftArrow {
    left: 0;
}

.rightArrow {
    right: 0;
}

.shoppingCartBtnContainer {
    display: flex;
    justify-content: center;
    align-items: center;
    // margin-top: auto;

    @media (max-width: 768px) {
        margin-bottom: 5px;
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
    padding-left: 4px;
}

.input label {
    margin-right: 10px;
}

.container {
    padding: 20px;

    @media (max-width: 768px) {
        padding: 0px;
    }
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

        @media (max-width: 768px) {
            border: none;
        }
    }
}

.containerProduct {
    width: 100%;
    margin: 0px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
}

.item-container {


    position: relative; // Hinzufügen
    overflow: hidden;

    background-color: style.$primary-color;
    border-radius: 5px;
    border: 2px solid black;
    height: auto;

    img {
        width: 100%;
        height: 80%;
        object-fit: cover;
        object-position: center;
    }

    @media (max-width: 768px) {
        width: 49%;
        /* Feste Breite von 49% */
        height: auto;
    }
}

.block {
    border-radius: 5px;
    border: 2px solid black;
    height: 20px;
    width: 20px;
    margin-left: 5px;
}

.sizeContainer {
    flex-direction: row;
    width: 100%;
    justify-content: center;
    display: none;

    @media (min-width: 769px) {
        display: flex;
    }
}

.slider-container {
    border-radius: 5px;
    border: 2px solid black;
    display: flex;
    align-items: center;
    margin-left: auto;
    margin-right: 50px;
    padding: 2px;
    background-color: white;
    /* Rechtsbündig ausgerichtet */
    //margin-right: 20px;

    @media (max-width: 768px) {
        display: none;
    }
}

.dropdown {
    margin-right: 10px;

    @media (max-width: 768px) {
        margin-bottom: 10px;
    }
}
</style>
