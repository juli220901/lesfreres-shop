<template>
    <div>
        <title>Editor Produkt Auswahl</title>
        <div class="container">
            <h1>Was möchtes du gestalten</h1>
            <div class="containerBox horizontal">
                <router-link class="box" :to="{ path: '/editor/10' }">
                    Armband
                </router-link>
                <router-link class="box" :to="{ path: '/editor/20' }">
                    Halskette
                </router-link>
                <router-link class="box" :to="{ path: '/editor/1' }">
                    Verbindungen
                </router-link>

            </div>

        </div>
    </div>
</template>

<script setup>

</script>

<style scoped lang="scss">
@import '~/style.scss';

.containerBox {
    width: 100%;
    height: 500px;
    text-align: center;
}

.box {
    background-color: white;
    width: 20%;
    height: 20%;
    border: 1px solid #000;
    border-radius: 4px;
}
</style>
