<template>
    <div>
        <title>Über Uns</title>
        <div class="container">
            <h1>Generator</h1>
            <div class="imageContainerTop">
                <NuxtImg src="/images/Generator/ganz/black.jpg" :placeholder="[400, 575]" width="200" alt="Thunder"
                    class="img2" />
                <NuxtImg src="/images/Generator/ganz/yellow.jpg" :placeholder="[400, 575]" width="200" alt="Thunder"
                    class="img2" />
                <NuxtImg src="/images/Generator/ganz/blue.jpg" :placeholder="[400, 575]" width="200" alt="Thunder"
                    class="img2" />
                <NuxtImg src="/images/Generator/ganz/green.jpg" :placeholder="[400, 575]" width="200" alt="Thunder"
                    class="img2" />
            </div>
            <div class="horizontal mainContainer">
                <!-- Button zum Generieren der Zufallszahl -->

                <div style="width: 50%;">



                    <h3>Regeln:</h3>
                    <ul>
                        <li>zahle 5€ und bekomme einen 5€ Gutschein + einen Colorway-Generator-Spin
                        </li>
                        <li>es wird zufällig eine Farbkombination erstellt (siehe verschiedene Colorways)
                        </li>
                        <li>nach kauf kann man seine genreierte Kombination kaufen
                        </li>
                        <li>erwirbt man eine der besonderen Kombinationen (siehe oben) erhält man eine speziel Kette
                            dazu...
                        </li>


                    </ul>

                    <button @click="generateRandomNumbers()">Generiere Colorway</button>


                </div>


                <div v-if="showGenerator" class="image-stack">
                    <NuxtImg :src="`/images/Generator/${imageTop[randomNumber1]}`" :placeholder="[400, 575]" width="400"
                        max-height="575px" alt="Thunder" class="img border imgSmall"
                        sizes="(max-width: 1000px) 100vw, 600px" />
                    <NuxtImg :src="`/images/Generator/${imageMid[randomNumber2]}`" :placeholder="[400, 575]" width="400"
                        max-height="575px" alt="Thunder" class="img border imgSmall"
                        sizes="(max-width: 1000px) 100vw, 600px" />
                    <NuxtImg :src="`/images/Generator/${imageBotton[randomNumber3]}`" :placeholder="[400, 575]"
                        width="400" max-height="575px" alt="Thunder" class="img border imgSmall"
                        sizes="(max-width: 1000px) 100vw, 600px" />
                </div>
                <div v-else>
                    <h4 style="margin-top: 50px; text-align: center;">Erwerbe mit etwas Glück den matching Colorway und
                        erhalte eine extra
                        Überraschung</h4>
                    <div class="imgSingle">
                        <NuxtImg src="/images/Generator/ganz/match.jpg" :placeholder="[400, 575]" width="250"
                            alt="Thunder" class="img2" />
                    </div>
                </div>

            </div>
        </div>

    </div>
</template>

<script setup>
import { ref } from 'vue';

const showGenerator = ref(false)

// Definieren der Datenvariablen
const randomNumber1 = ref(3);
const randomNumber2 = ref(2);
const randomNumber3 = ref(1);

const imageTop = ref(["cloudBlack.png", "cloudGreen.png", "cloudYellow.png", "cloudBlue.png"]);
const imageMid = ref(["thunderBlack.png", "thunderGreen.png", "thunderYellow.png", "thunderBlue.png"]);
const imageBotton = ref(["treeBlack.png", "treeGreen.png", "treeYellow.png", "treeBlue.png"]);


// Methode zum Generieren der Zufallszahlen
const generateRandomNumbers = () => {

    showGenerator.value = true;

    randomNumber1.value = Math.floor(Math.random() * imageTop.value.length); // Generiert eine Zahl zwischen 0 und 7
    randomNumber2.value = Math.floor(Math.random() * imageMid.value.length);
    randomNumber3.value = Math.floor(Math.random() * imageBotton.value.length);
};
</script>

<style scoped lang="scss">
@import '~/style.scss';

.mainContainer {
    align-items: center;
}

.container {
    width: 80%;
    margin: auto;
    padding: 20px;
}

h1,
h2 {
    text-align: center;
    color: #333;
}

p {
    text-align: justify;
    line-height: 1.6;
}

.image-stack {
    border: 2px solid black;
    background-color: $primary-color;
    border-radius: 5px;
    position: relative;
    width: 400px;
    /* Breite des übergeordneten Containers */
    height: 575px;
    /* Höhe des übergeordneten Containers */
    margin: 20px auto;
}

.image-stack .img {
    position: absolute;
    top: 0;
    left: 0;
}

button {
    display: block;
    margin: 20px auto;
    padding: 10px 20px;
    font-size: 1em;
    cursor: pointer;
    height: 100px;
}

.footer {
    text-align: center;
    margin-top: 40px;
    font-size: 0.8em;
}

.img2 {
    padding: 5px;
    border: 2px solid black;
    border-radius: 5px;
}

.imageContainerTop {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    text-align: center;
    margin: 20px 0;
}

.imgSingle {
    text-align: center;
}
</style>
