<template>
    <div>
        <title>Editor Produkt Auswahl</title>
        <div class="container">
            <h1 style="text-align: center; margin-bottom: 100px;">Was möchtes du gestalten</h1>
            <div class="vertikalSmall containerBox horizontal">
                <router-link class="box" :to="{ path: '/editor/14' }">
                    <h2>Armband</h2>
                </router-link>
                <router-link class="box mid" :to="{ path: '/editor/31' }">
                    <h2>Halskette</h2>
                </router-link>
                <router-link class="box" :to="{ path: '/editor/4' }">
                    <h2>Verbindungen</h2>
                </router-link>

            </div>

        </div>
    </div>
</template>

<script setup>
import { useDotsStore } from '~/stores/dots';
import { ref, onMounted } from 'vue';

const dotsStore = useDotsStore();

onMounted(() => {
    dotsStore.setSaveName("");

})

</script>

<style scoped lang="scss">
@import '~/style.scss';

.containerBox {
    display: flex;
    align-items: center; // Zentriert die Boxen vertikal
    justify-content: center; // Zentriert die Boxen horizontal
    flex-wrap: wrap;
    height: 400px;
    text-align: center;

    @media (max-width: 768px) {
        flex-direction: row;
    }
}



p {
    margin-top: 20px;
}

.box {
    background-color: white;
    width: 20%;
    height: 20%;
    border: 1px solid #000;
    border-radius: 4px;

    @media (max-width: 768px) {
        width: 50%;
        margin-bottom: 10px;
    }
}

.mid {

    @media (min-width: 769px) {
        margin-left: 20px;
        margin-right: 20px;
    }
}
</style>
