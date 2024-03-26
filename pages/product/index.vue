<template>
    <div>
        <title>Produkte</title>
        <h1 style="text-align: center;">Produkte</h1>
        <div class="container">
            <div class="containerProduct">
                <div v-for="(item, index) in productStore.products" :key="index" class="item-container">
                    <div @click="goToProduct(index)">
                        <img :src="`/images/produkte/${item.image}`" :alt="item.image" />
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


const router = useRouter();
const productStore = useProductStore();

const goToProduct = async (index) => {
    router.push({ path: `/product/` + index });
}

</script>

<style scoped lang="scss">
@import '~/style.scss';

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
