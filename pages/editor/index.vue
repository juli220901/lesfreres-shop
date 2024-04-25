<template>
    <div>
        <title>Editor Produkt Auswahl</title>
        <div class="container">
            <h1 style="text-align: center; margin-bottom: 100px;">Was möchtes du gestalten</h1>
            <div class="containerBox horizontal">
                <router-link class="box" :to="{ path: '/editor/10' }">
                    <p>Armband</p>
                </router-link>
                <router-link class="box mid" :to="{ path: '/editor/20' }">
                    <p>Halskette</p>
                </router-link>
                <router-link class="box" :to="{ path: '/editor/1' }">
                    <p>Verbindungen</p>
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
    width: 100%;
    height: 800px;
    text-align: center;
    //  align-items: center;
    justify-content: center;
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
}

.mid {
    margin-left: 20px;
    margin-right: 20px;
}
</style>
