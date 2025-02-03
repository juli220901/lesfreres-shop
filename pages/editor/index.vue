<template>
    <title>Les Freres - Erstelle deine individuelle Kette</title>

    <div class="editor" @click="handleOutsideClick">
        <title>Gestalte deine persönliche Kette</title>
        <h1 style="text-align: center;">Gestalte deine persönliche Kette</h1>

        <div class="sticky">
            <div class="button-row-top" style="margin-bottom: 15px;">

                <div v-if="false">
                    <button @click="exportDotsAsJSON">Export as JSON</button>
                </div>

                <div class="showSmall" style="width: 100%;">

                    <div class="button-row-top" style="justify-content: center; width: 100%;">
                        <div class="dropdown" style="margin-right: 10px;">
                            <button class="dropdown-button" @click.stop="toggleDropdown2" style=" height: auto;">
                                Perlen pro <br> Klick: {{ dotAmount }}
                            </button>
                            <div class="dropdown-content" style="z-index: 10" v-if="dropdownOpen2">
                                <p @click="updateDotAmount(1)">1</p>
                                <p @click="updateDotAmount(2)">2</p>
                                <p @click="updateDotAmount(3)">3</p>
                                <p @click="updateDotAmount(4)">4</p>
                                <p @click="updateDotAmount(5)">5</p>
                                <p @click="updateDotAmount(6)">6</p>
                                <p @click="updateDotAmount(7)">7</p>
                                <p @click="updateDotAmount(8)">8</p>
                                <p @click="updateDotAmount(9)">9</p>
                                <p @click="updateDotAmount(10)">10</p>
                            </div>
                        </div>

                        <button @click="toggleButton" style=" height: auto;">{{ buttonText }}</button>

                    </div>

                    <div class="button-row-top" style="justify-content: center; width: 100%;">


                        <button style="height: auto;" @click="deleteAll()">Alles
                            löschen</button>


                        <div class="zoomBtn button-mid" style="margin-left: 10px;margin-right: 10px;height: auto;">
                            <button class="noBtn" style="margin-right: 5px; width: 40px;" @click="zoomOut">-</button>
                            <p @click="zoomBack" style="text-align: center; margin: 0px;">Zoom</p>
                            <button class="noBtn" style="margin-left: 5px; width: 40px;" @click="zoomIn">+</button>
                        </div>

                        <button style="margin-right: 10px;height: auto;" @click="toggleButtonView">{{ buttonTextView
                            }}</button>



                    </div>

                </div>

                <div class="showBig" style="width: 100%;">
                    <div class="button-row-top">
                        <div class="button-left">
                            <div class="dropdown" style="margin-right: 10px;">
                                <button class="dropdown-button" @click.stop="toggleDropdown2" style="height: auto;">
                                    Perlen pro Klick: {{ dotAmount }}
                                </button>
                                <div class="dropdown-content" style="z-index: 10" v-if="dropdownOpen2">
                                    <p @click="updateDotAmount(1)">1</p>
                                    <p @click="updateDotAmount(2)">2</p>
                                    <p @click="updateDotAmount(3)">3</p>
                                    <p @click="updateDotAmount(4)">4</p>
                                    <p @click="updateDotAmount(5)">5</p>
                                    <p @click="updateDotAmount(6)">6</p>
                                    <p @click="updateDotAmount(7)">7</p>
                                    <p @click="updateDotAmount(8)">8</p>
                                    <p @click="updateDotAmount(9)">9</p>
                                    <p @click="updateDotAmount(10)">10</p>
                                </div>
                            </div>

                            <button style="margin-right: 10px;" @click="toggleButton">{{ buttonText
                                }}</button>
                            <button @click="resetDots()"> Zurücksetzen</button>

                        </div>

                        <div class="zoomBtn">
                            <div class="button-mid">
                                <button class="noBtn" style="margin-right: 5px; width: 40px;"
                                    @click="zoomOut">-</button>
                                <p @click="zoomBack" style="text-align: center; margin: 0px;">Zoom</p>
                                <button class="noBtn" style="margin-left: 5px; width: 40px;" @click="zoomIn">+</button>
                            </div>
                        </div>


                        <div class="button-rigth">


                            <button style="margin-right: 10px;" @click="toggleButtonView">{{ buttonTextView }}</button>

                            <button @click="deleteAll()" style="margin-left: 10px; margin-right: opx;">Alles
                                löschen</button>
                        </div>

                    </div>
                </div>



            </div>

            <div v-if="isToggledView" class="circle-container" style="margin-top: 20px;">
                <div v-for="(dot, index) in dots" :key="index" :style="calculateCirclePosition(index, dots.length)"
                    @dblclick="handleDoubleClick(index, dot)" @click="handleClick(index)" class="circle-item">
                    <div v-show="index === saveSpaceIndex" style="width: 20px;">*</div>
                    <img :alt="`perlen${dot.image}`" :src="`/images/perlen/${dot.image}`" alt="Mein Bild" loading="lazy"
                        class="perlen-imageCircle" :style="{
                            width: dot.sizeX * (zoom * 100) + 'px',
                            height: dot.sizeY * (zoom * 100) + 'px'
                        }" />
                </div>
            </div>


            <div v-if="!isToggledView"
                style="min-height: 80px; width: 100%; margin-bottom: 15px; display: flex; flex-direction: column;"
                class="frame" id="scrollBox">


                <div>
                    <div :style="{ width: `${mid * 2}px` }" class="mitte" v-if="mid > 100">
                        <div class="borderTop" v-if="mid > 100"
                            :style="{ width: `${mid}px`, display: 'flex', justifyContent: 'space-around' }">
                        </div>mitte
                    </div>
                </div>

                <div class="dot-container">
                    <div v-for="(dot, index) in dots" :key="index" @dblclick="handleDoubleClick(index, dot)"
                        @click="handleClick(index)">
                        <div style="display: flex; justify-content: space-around;">
                            <div v-show="index === saveSpaceIndex" style="width: 20px;"></div>
                            <img :alt="`perlen${dot.image}`" :src="`/images/perlen/${dot.image}`" alt="Mein Bild"
                                loading="lazy" class="perlen-image"
                                :style="{ '--zoom': zoom, '--sizeX': dot.sizeX, '--sizeY': dot.sizeY }" />
                            <!-- pixel * faktor-->
                        </div>
                    </div>
                </div>

            </div>

        </div>

        <div style="width: 100%; display: flex; justify-content: center;">
            <div class="showSmall" style="width: 100%;">
                <div class="horizontal" style="width: 100%;">
                    <div style="width: 33%; text-align:center;">
                        <h3 v-if="dataLoaded"> {{ cost.toFixed(2) }}€</h3>
                        <h3 v-else>0.00€</h3>
                    </div>
                    <div style="width: 33%;display: flex; justify-content: center; align-items: center;">
                        <button @click="addAllDotsToCart(dots)" class="cart-button">
                            <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" fill="currentColor"
                                class="bi bi-cart" viewBox="0 0 16 16">
                                <path
                                    d="M0 1.5A.5.5 0 0 1 .5 1h1a.5.5 0 0 1 .485.379L2.89 5H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 14H4a.5.5 0 0 1-.491-.408L1.01 1H.5a.5.5 0 0 1-.5-.5zM3.5 6l1.354 6h8.292l1.25-6H3.5zm6.5 8a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-7 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
                            </svg>
                        </button>
                    </div>
                    <div style="width: 33%; text-align:center;">
                        <h3 v-if="dataLoaded">{{ length.toFixed(2) }}cm</h3>
                        <h3 v-else> 0cm</h3>
                    </div>

                </div>
                <div style="margin-top: 10px;display: flex; justify-content: center; align-items: center;">
                    <form @submit.prevent="saveKetteFirestore(dots)" class="horizontal" :disabled="!isValidSaveName">
                        <input :maxlength="13" class="inputBtn" placeholder="Name der Kette" v-model="saveName" />
                        <button class="buttonInput" type="submit">speichern</button>
                    </form>
                </div>
            </div>

            <div class="showBig" style="width: 100%; justify-items: center;">
                <table style="width: 100%; border-collapse: collapse; text-align: center;"
                    data-v-inspector="pages/editor/index.vue:187:17">
                    <tbody>
                        <tr data-v-inspector="pages/editor/index.vue:188:21">
                            <td style="padding: 10px;" data-v-inspector="pages/editor/index.vue:189:25">
                                <h3 v-if="dataLoaded" data-v-inspector="pages/editor/index.vue:190:29">Preis: {{
                                    cost.toFixed(2) }}€</h3>
                                <h3 v-else data-v-inspector="pages/editor/index.vue:191:29">Preis: 0.00€</h3>
                            </td>
                            <td style="padding: 10px;" data-v-inspector="pages/editor/index.vue:193:25">
                                <h3 v-if="dataLoaded" data-v-inspector="pages/editor/index.vue:194:29">Länge: {{
                                    length.toFixed(2) }}cm</h3>
                                <h3 v-else data-v-inspector="pages/editor/index.vue:195:29">Länge: 0cm</h3>
                            </td>
                            <td style="padding: 10px;padding-right: 100px;"
                                data-v-inspector="pages/editor/index.vue:198:25">
                                <button @click="addAllDotsToCart(dots)"
                                    data-v-inspector="pages/editor/index.vue:198:74">In den Warenkorb</button>
                            </td>
                            <td data-v-inspector="pages/editor/index.vue:201:25">
                                <form @submit.prevent="saveKetteFirestore(dots)" class="horizontal"
                                    :disabled="!isValidSaveName" data-v-inspector="pages/editor/index.vue:202:29">
                                    <input :maxlength="15" class="inputBtn" placeholder="Name der Kette"
                                        v-model="saveName" data-v-inspector="pages/editor/index.vue:204:33" />
                                    <button class="buttonInput" type="submit"
                                        data-v-inspector="pages/editor/index.vue:206:33">speichern</button>
                                </form>
                            </td>
                        </tr>
                    </tbody>
                </table>

            </div>

        </div>


        <div style="height: 48px; width:100%;">
            <div v-if="errorMsg">
                <p class="error-msg">{{ errorMsg }}</p>
            </div>

            <div v-if="completMsg">
                <p class="complet-msg">{{ completMsg }}</p>
            </div>
        </div>


        <div class="showSmall sticky-buttons" :style="{ top: isToggledView ? '460px' : '250px' }">
            <div class="horizontal" style="width: 100%">
                <div class="dropdown horizontal" style="margin-right: 10px;">
                    <button class="dropdown-button" @click.stop="toggleDropdown3"
                        style="white-space: nowrap; font-size: 22px; box-sizing: border-box;overflow: hidden;height: 100%;">
                        Kategorie
                    </button>
                    <div class="dropdown-content" style="z-index: 10" v-if="dropdownOpen3">
                        <p @click="toggleBoom(closure)">{{ closure
                            }}</p>
                        <p @click="toggleBoom(all)">{{ all }}</p>


                        <div v-for="(cat, index) in AllCats" :key="index" style="justify-content: center;">
                            <p @click="toggleBoom(cat)">{{ cat }}</p>

                        </div>


                    </div>
                </div>
                <div style="display: flex; justify-content: right; width: 100%;">
                    <button @click="resetDots()">Zurücksetzen</button>

                </div>
            </div>


        </div>

        <div class="categories-container">

            <div class="showBig" style="width: 12%;">

                <div class="categories-buttons-container">

                    <div>
                        <h3 style="text-align: center;">Kategorien</h3>
                    </div>
                    <div style="justify-content: center;">
                        <div :class="{ 'cat-container-bold': closure === activeCategorie, 'cat-container': true }">
                            <div @click="toggleBoom(closure)">
                                <button :class="{ 'bold': closure === activeCategorie, 'closure': true }">{{ closure
                                    }}</button>
                            </div>
                        </div>
                    </div>

                    <div style="justify-content: center;">
                        <div :class="{ 'cat-container-bold': all === activeCategorie, 'cat-container': true }">
                            <div @click="toggleBoom(all)">
                                <button :class="{ 'bold': all === activeCategorie, 'all': true }">{{ all }}</button>
                            </div>
                        </div>
                    </div>

                    <div v-for="(cat, index) in AllCats" :key="index" style="justify-content: center;">
                        <div :class="{ 'cat-container-bold': cat === activeCategorie, 'cat-container': true }">
                            <div @click="toggleBoom(cat)">
                                <button :class="{ 'bold': cat === activeCategorie, 'cat': true }">{{ cat }}</button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>






            <div class="perlen-button-container" v-if="category">
                <div class="perlen-button-row">

                    <div v-for="(dot, index) in AllPerlen" :key="dot.id">
                        <div
                            v-if="dot.categories.includes(activeCategorie) && activeCategorie != 'Farbig' && activeCategorie != 'Farbig Shiny'">

                            <div class="perlenContainer padding5px" v-if="dot.active" @click="addDot(dot)">

                                <img :alt="`perlenBild ${dot.image}`" :src="`/images/perlen/${dot.imageEditor}`"
                                    loading="lazy" alt="Mein Bild" class="dot-size1" />

                                <div style="display: flex; justify-content: space-between;">
                                    <p v-if="dot.cost != 0"
                                        style="margin-top: 0px; flex: 1; text-align: left; white-space: nowrap;">{{
                                            dot.cost }} €</p>
                                    <p v-if="dot.cost === 0" style="margin-top: 0px; flex: 1; text-align: left;"></p>
                                    <p v-if="dot.cost != 0"
                                        style="margin-top: 0px;margin-left: 5px; flex: 1; text-align: right;">|</p>
                                    <p style="margin-top: 0px;margin-left: 5px; flex: 1; text-align: right;">{{
                                        dot.length
                                        }}cm</p>
                                </div>
                            </div>
                            <div class="perlenContainer padding5px" v-else>

                                <img :alt="`perlenCat${dot.image}`" :src="`/images/perlen/${dot.imageEditor}`"
                                    loading="lazy" alt="Mein Bild" class="dot-size1" />

                                <div style="display: flex; justify-content: space-between;">

                                    <p style="margin-top: 0px;margin-left: 5px; flex: 1; text-align: right;">Sold out
                                    </p>
                                </div>
                            </div>




                        </div>
                    </div>



                    <div v-for="(dot, index) in AllPerlen" :key="dot.id">
                        <div
                            v-if="dot.categories.includes(activeCategorie) && (activeCategorie === 'Farbig' || activeCategorie === 'Farbig Shiny')">
                            <div class="perlenContainer" v-if="dot.active" @click="addDot(dot)">


                                <img :alt="`perlenCat${dot.image}`" :src="`/images/perlen/${dot.imageEditor}`"
                                    loading="lazy" alt="Mein Bild" class="dot-size2" />


                                <p class="showBigNoFlex">
                                    {{ dot.special
                                    }}</p>


                                <div style="display: flex; justify-content: space-between;">
                                    <p v-if="dot.cost != 0"
                                        style="margin-top: 0px; flex: 1; text-align: left; white-space: nowrap;">{{
                                            dot.cost }} €</p>
                                    <p v-if="dot.cost === 0" style="margin-top: 0px; flex: 1; text-align: left;"></p>
                                    <p v-if="dot.cost != 0"
                                        style="margin-top: 0px;margin-left: 5px; flex: 1; text-align: right;">|</p>
                                    <p style="margin-top: 0px;margin-left: 5px; flex: 1; text-align: right;">{{
                                        dot.length
                                        }}cm</p>

                                </div>
                            </div>
                            <div class="perlenContainer" v-else>


                                <img :alt="`perlenCat${dot.image}`" :src="`/images/perlen/${dot.imageEditor}`"
                                    loading="lazy" alt="Mein Bild" style="width:110px; height: 110px" />

                                <p
                                    style="font-size: 18px; margin-top: 3px; display: flex; justify-content: space-between;">
                                    Sold out</p>

                            </div>

                        </div>
                    </div>

                    <div v-if="'Gruppen' === activeCategorie" class="perlen-button "
                        style=" width: 100%;display: flex; flex-direction: column; height: auto">
                        <div>
                            <p>Nutze Gruppen um Perlen einer Gruppe zufällig zu platzieren. Benutze
                                das Setzen mehrerer
                                Perlen aufeinmal
                                um ein Muster leichter zu kreiren!</p>
                        </div>
                        <div class="horizontal" style="flex-wrap: wrap;justify-content: center;">
                            <div v-for="(gruppe, gruppenName) in gruppenObjekt " :key="gruppenName">
                                <div v-for="(detail, index) in gruppe.details" :key="index" class="perlenContainer"
                                    @click="addDotRandom(gruppe.dotGroup)">
                                    <img :alt="`perlenCat${detail.name}`"
                                        :src="`/images/perlen/gruppen/${detail.image}`" alt="Mein Bild" loading="lazy"
                                        class="dot-size4" />
                                    <p style="margin-top: 0px;">{{ gruppenName }}</p>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div v-if="closure === activeCategorie" class="perlen-button" style="padding-top: 40px;">
                        <div :class="{
                            'activeClosure': dotsStore.closureType === 'gold',
                            'closureContainer': true
                        }" @click="changeClosure('gold')">
                            <img alt="Verschluss Gold" src="/images/perlen/closer/GoldClose.webp" class="dot-size5"
                                loading="lazy" />
                            <p style="margin-top: 0px;">Gold</p>
                        </div>
                        <div :class="{
                            'activeClosure': dotsStore.closureType === 'silver',
                            'closureContainer': true
                        }" @click="changeClosure('silver')"> <img alt="Verschluss Silber"
                                src="/images/perlen/closer/SilverClose.png" class="dot-size5" loading="lazy" />
                            <p style="margin-top: 0px;">Silber</p>
                        </div>
                    </div>


                    <div v-if="all === activeCategorie" v-for="(dot, index) in AllPerlen" :key="dot.id">
                        <div v-if="dot.active" class="perlenContainer" @click="addDot(dot)">
                            <img :alt="`perlenCat${dot.image}`" :src="`/images/perlen/${dot.imageEditor}`"
                                alt="Mein Bild" class="dot-size1" loading="lazy" />

                            <div style="display: flex; justify-content: space-between;">
                                <p v-if="dot.cost != 0"
                                    style="margin-top: 0px; flex: 1; text-align: left; white-space: nowrap;">{{
                                        dot.cost }} €</p>
                                <p v-if="dot.cost === 0" style="margin-top: 0px; flex: 1; text-align: left;"></p>
                                <p v-if="dot.cost != 0"
                                    style="margin-top: 0px;margin-left: 5px; flex: 1; text-align: right;">|</p>
                                <p style="margin-top: 0px;margin-left: 5px; flex: 1; text-align: right;">{{ dot.length
                                    }}cm</p>
                            </div>

                        </div>
                        <div v-else class="perlenContainer padding5px">
                            <img :alt="`perlenCat${dot.image}`" :src="`/images/perlen/${dot.imageEditor}`"
                                alt="Mein Bild" class="dot-size1" loading="lazy" />

                            <div style="display: flex; justify-content: space-between;">

                                <p style="margin-top: 0px;margin-left: 5px; flex: 1; text-align: right;">Sold out</p>
                            </div>

                        </div>
                    </div>

                </div>
            </div>

            <div class="perlen-button-container-info" v-if="!category">

                <h2 style="text-align: center;">Einführung:</h2>
                <p style="font-weight: bold;">1. Klicke auf eine Kategorie (links) um die dazugehörigen Perlen zu sehen.
                </p>
                <p style="font-weight: bold;">2. Wähle Perlen aus und nutze die Hilfen wie z.B. das setzen mehrere
                    Perlen auf
                    einmal.</p>
                <p style="font-weight: bold;">3. Nutze Gruppen um zufällig, ähnliche Perlen einer Gruppe zu setzen.</p>
                <p style="font-weight: bold;">4. Klicke auf eine gesetzte Perle um links daneben eine weitere Perle
                    einzufügen.
                </p>
                <p style="font-weight: bold;">Oder wechsel zu 'Löschen per Klick' um leichter Perlen zu entfernen.
                </p>


            </div>

        </div>


    </div>
</template>



<script setup>
import { onMounted, onUnmounted, ref, computed, watch } from 'vue';
import { collection, getDocs, addDoc, updateDoc, query, where } from 'firebase/firestore';
import { useDotsStore } from '~/stores/dots';
import { onAuthStateChanged } from 'firebase/auth';
import { useRoute, useRouter } from 'vue-router';
import { useData } from '~/stores/data';

const dataStore = useData();
const dotsStore = useDotsStore();
const router = useRouter();

const closure = ref("Verschluss");
const all = ref("Alle");
const { $addAllDotsToCart, $auth, $firebaseFirestore } = useNuxtApp();
const saveName = ref("");
const clickTimeout = ref(null);
const clickCount = ref(0);
const AllCats = dataStore.categoriesUnique;
const AllPerlen = dataStore.perlen;
const saveSpace = ref(false);
const saveSpaceIndex = ref(false);
const category = ref(false);
const errorMsg = ref("");
const completMsg = ref("");
const cost = ref(10);
const length = ref(0.0);
const dotAmount = ref(1);
const dropdownOpen1 = ref(false);
const dropdownOpen2 = ref(false);
const dropdownOpen3 = ref(false);

const isToggled = ref(false);
const isToggledView = ref(false);

const dots = ref([]);
const dotsForReset = ref([]);
const dataLoaded = ref(false);
const activeUser = ref(false);
const mid = ref(0);
const activeCategorie = ref(null);
const gruppenObjekt = dataStore.gruppen;
const dotContainerRef = ref(null);
const deletePressed = ref(false);
const zoom = ref(0.4);

const exportDotsAsJSON = () => {
    const dataStr = JSON.stringify(dots.value, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);

    const exportFileDefaultName = 'dots.json';

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
};


const zoomIn = () => {
    zoom.value += 0.04;
};

const zoomOut = () => {
    zoom.value -= 0.04;
};

const zoomBack = () => {
    zoom.value = 0.4;
};


const calculateMid = async () => {
    mid.value = 0;
    for (const dot of dots.value) {
        mid.value += zoom.value * (15 + (dot.sizeX * 100));
    }
    mid.value = Math.round(mid.value / 2);
};

const saveOldDots = async () => {
    dotsForReset.value = [...dots.value];
};

const resetDots = async () => {
    dots.value = [...dotsForReset.value];
};

onMounted(() => {
    onAuthStateChanged($auth, (user) => {
        activeUser.value = user;
    });
    fetchDataFromPiniaStore();
});

watch(dots, () => {
    if (!saveSpace.value && !deletePressed.value) {
        setTimeout(scrollRight, 10);
    }
    deletePressed.value = false;
    calculateMid();
    saveSpace.value = false;
    updateChainLength();
    calculateTotalCost();
}, { deep: true });

watch(length, () => {                //hier muss watch Length
    calculateTotalCost();
}, { deep: true });

watch(zoom, () => {
    calculateMid();
}, { deep: true });

watch(errorMsg, () => {
    setTimeout(() => {
        errorMsg.value = "";
    }, 5000);
}, { deep: true });

watch(completMsg, () => {
    setTimeout(() => {
        completMsg.value = "";
    }, 5000);
}, { deep: true });

const isValidSaveName = async () => {
    return saveName.trim().length > 0;
};

const buttonText = computed(() => {
    return isToggled.value ? 'Einsetzen per Klick' : 'Löschen per Klick';
});

const buttonTextView = computed(() => {
    return isToggledView.value ? 'Gerade Ansicht' : 'Vorschau';
});

const totalCost = async () => {  //
    if (length.value.toFixed(2) <= 4) {
        return 4 + dots.value.reduce((total, dot) => total + dot.cost, 0);
    }
    else if (length.value.toFixed(2) <= 6) {
        return 6 + dots.value.reduce((total, dot) => total + dot.cost, 0);
    } else if (length.value.toFixed(2) <= 7) {
        return 16 + dots.value.reduce((total, dot) => total + dot.cost, 0);
    } else if (length.value.toFixed(2) <= 8) {
        return 18 + dots.value.reduce((total, dot) => total + dot.cost, 0);
    }
    else if (length.value.toFixed(2) <= 10) {
        return 22 + dots.value.reduce((total, dot) => total + dot.cost, 0);
    }
    else if (length.value.toFixed(2) <= 12) {
        return 25 + dots.value.reduce((total, dot) => total + dot.cost, 0);
    } else if (length.value.toFixed(2) <= 13) {
        return 25 + dots.value.reduce((total, dot) => total + dot.cost, 0);
    }
    else if (length.value.toFixed(2) <= 14) {
        return 25 + dots.value.reduce((total, dot) => total + dot.cost, 0);
    } else if (length.value.toFixed(2) <= 15) {
        return 25 + dots.value.reduce((total, dot) => total + dot.cost, 0);
    } else if (length.value.toFixed(2) <= 16) {
        return 26 + dots.value.reduce((total, dot) => total + dot.cost, 0);
    } else if (length.value.toFixed(2) <= 17) {
        return 27 + dots.value.reduce((total, dot) => total + dot.cost, 0);
    } else if (length.value.toFixed(2) <= 18) {
        return 27 + dots.value.reduce((total, dot) => total + dot.cost, 0);
    } else if (length.value.toFixed(2) <= 20) {
        return 25 + dots.value.reduce((total, dot) => total + dot.cost, 0);
    } else if (length.value.toFixed(2) <= 23) {
        return 29 + dots.value.reduce((total, dot) => total + dot.cost, 0);
    } else if (length.value.toFixed(2) <= 26) {
        return 34 + dots.value.reduce((total, dot) => total + dot.cost, 0);
    } else if (length.value.toFixed(2) <= 29) {
        return 39 + dots.value.reduce((total, dot) => total + dot.cost, 0);
    }
    else if (length.value.toFixed(2) <= 31) {
        return 43 + dots.value.reduce((total, dot) => total + dot.cost, 0);
    } else if (length.value.toFixed(2) <= 35) {
        return 47 + dots.value.reduce((total, dot) => total + dot.cost, 0);
    } else {
        return 48 + dots.value.reduce((total, dot) => total + dot.cost, 0);
    }
};

// Berechnen Sie den Preis asynchron und aktualisieren Sie cost, wenn die Berechnung abgeschlossen ist
const calculateTotalCost = async () => {
    cost.value = await totalCost();

};

const toggleDropdown1 = () => {
    dropdownOpen1.value = !dropdownOpen1.value;
    if (dropdownOpen1.value) {
        document.addEventListener('click', handleOutsideClick);
    } else {
        document.removeEventListener('click', handleOutsideClick);
    }
};

const toggleDropdown2 = () => {
    dropdownOpen2.value = !dropdownOpen2.value;
    if (dropdownOpen2.value) {
        document.addEventListener('click', handleOutsideClick);
    } else {
        document.removeEventListener('click', handleOutsideClick);
    }
};

const toggleDropdown3 = () => {
    dropdownOpen3.value = !dropdownOpen3.value;
    if (dropdownOpen3.value) {
        document.addEventListener('click', handleOutsideClick);
    } else {
        document.removeEventListener('click', handleOutsideClick);
    }
};

const changeClosure = async (closureTyp) => {
    dotsStore.updateClosure(String(closureTyp));
};

const toggleButton = () => {
    isToggled.value = !isToggled.value;
    saveSpaceIndex.value = null;
    saveSpace.value = null;
};

const toggleButtonView = () => {
    isToggledView.value = !isToggledView.value;
};

const handleClick = (index) => {
    if (isToggled.value) {
        removeDot(index);
    } else {
        clickCount.value++;
        if (!clickTimeout.value) {
            clickTimeout.value = setTimeout(() => {
                if (clickCount.value === 1) {
                    handleSingleClick(index);
                }
                resetClick();
            }, 300);
        }
    }
};

const handleOutsideClick = (event) => {
    const dropdown1 = document.querySelector('.dropdown-content');
    const dropdown2 = document.querySelector('.dropdown-content');
    const dropdown3 = document.querySelector('.dropdown-content');
    if (dropdown1 && !dropdown1.contains(event.target) && dropdownOpen1.value) {
        dropdownOpen1.value = false;
    }
    if (dropdown2 && !dropdown2.contains(event.target) && dropdownOpen2.value) {
        dropdownOpen2.value = false;
    }
    if (dropdown3 && !dropdown3.contains(event.target) && dropdownOpen3.value) {
        dropdownOpen3.value = false;
    }
    if (!dropdownOpen1.value && !dropdownOpen2.value && !dropdownOpen3.value) {
        document.removeEventListener('click', handleOutsideClick);
    }
};

onMounted(() => {
    document.addEventListener('click', handleOutsideClick);
});

onUnmounted(() => {
    document.removeEventListener('click', handleOutsideClick);
});

const deleteAll = async () => {
    saveOldDots();
    dots.value = [];
    dotsStore.resetDots();
    updateChainLength();
};

const toggleBoom = (cat) => {
    if (activeCategorie.value === cat) {
        category.value = false;
        activeCategorie.value = "";
    } else {
        activeCategorie.value = cat;
        category.value = true;
    }
    dropdownOpen3.value = false;
};

const resetClick = () => {
    clickCount.value = 0;
    clickTimeout.value = null;
};

const handleDoubleClick = (index) => {
    saveSpace.value = false;
    saveSpaceIndex.value = null;
    clearTimeout(clickTimeout.value);
    clickTimeout.value = null;
    removeDot(index);
    resetClick();

};

const removeDot = (index) => {
    saveOldDots();
    deletePressed.value = true;
    dots.value.splice(index, 1);
    updateChainLength();
};

const handleSingleClick = (index) => {

    if (true) {
        saveSpace.value = true;
        if (saveSpaceIndex.value === index) {
            saveSpaceIndex.value = null;
            saveSpace.value = null;
        } else {
            saveSpaceIndex.value = index;
        }
    }
};

const updateDotAmount = (amount) => {
    dotAmount.value = amount;
    dropdownOpen2.value = false;
};

const addDotRandom = (dots) => {
    addDot(dots);
};

const addDot = (dot) => {
    saveOldDots();
    for (let i = 0; i < dotAmount.value; i++) {
        let dot_ = [];
        if (dot.length >= 1) {
            const randomIndex = Math.floor(Math.random() * dot.length);
            dot_ = dot[randomIndex];
        } else {
            dot_ = dot;
        }
        const currentLength = (parseFloat(length.value) + parseFloat(dot_.length)).toFixed(2);
        const maxLength = parseFloat(40);
        if (currentLength <= maxLength) {
            const noneIndex = dots.value.findIndex(dot_ => dot_.image === 'none');
            if (saveSpace.value) {
                dots.value.splice(saveSpaceIndex.value, 0, { image: dot_.image, length: dot_.length, cost: dot_.cost, sizeX: dot_.sizeX, sizeY: dot_.sizeY });
            } else if (noneIndex !== -1) {
                dots.value.splice(noneIndex, 1, { image: dot_.image, length: dot_.length, cost: dot_.cost, sizeX: dot_.sizeX, sizeY: dot_.sizeY });
            } else {
                dots.value.push({ image: dot_.image, length: dot_.length, cost: dot_.cost, sizeX: dot_.sizeX, sizeY: dot_.sizeY });
            }
            updateChainLength();
        }
        if (errorMsg.value === "Kein Inhalt in der Kette.") {
            errorMsg.value = "";
        }
    }
    saveSpaceIndex.value = null;
};

const scrollRight = () => {
    const container = document.getElementById('scrollBox');
    container.scrollLeft = container.scrollWidth;
};


const saveKetteFirestore = async (input) => {
    const loggedIn = !!activeUser.value;
    if (!loggedIn && saveName.value) {
        console.log('Benutzer nicht angemeldet.');
        errorMsg.value = "Benutzer nicht angemeldet";
        return;
    }
    if (input.length === 0) {
        console.log('Kein Inhalt in der Kette.');
        errorMsg.value = "Kein Inhalt in der Kette";
        return;
    }
    if (!saveName.value) {
        console.log('Kein Namen vergeben');
        errorMsg.value = "Kein Namen vergeben";
        return;
    }
    if (length.value.toFixed(2) > 100) {
        console.log('Kette zu lang. Perlen entfernen/Kette verlängern');
        errorMsg.value = "Kette zu Lang";
        return;
    } else {
        errorMsg.value = "";
    }

    const collectionRef = collection($firebaseFirestore, 'customKette');
    const queryRef = query(collectionRef, where('name', '==', saveName.value), where('userId', '==', activeUser.value.uid));
    const querySnapshot = await getDocs(queryRef);

    const currentTimestamp = new Date().toISOString(); // Zeitstempel im ISO-Format

    if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0];
        await updateDoc(doc.ref, {
            length: 10,
            dots: input,
            cost: cost.value,
            closure: dotsStore.closureType,
            timestamp: currentTimestamp  // Datum der Speicherung hinzufügen

        });
        console.log('Dokument erfolgreich aktualisiert.');
    } else {
        const myObject = {
            length: 10,
            name: saveName.value,
            userId: activeUser.value.uid,
            dots: input,
            cost: cost.value,
            closure: dotsStore.closureType,
            timestamp: currentTimestamp  // Neues Dokument mit Datum erstellen

        };
        try {
            const docRef = await addDoc(collectionRef, myObject);
            const autoGeneratedId = docRef.id;
            await updateDoc(docRef, { id: autoGeneratedId });
            console.log('Dokument mit der ID:', docRef.id, 'erfolgreich hinzugefügt.');
        } catch (error) {
            console.error('Fehler beim Hinzufügen des Dokuments:', error);
        }
    }

    saveName.value = "";
    useDotsStore().setSaveName("");
    completMsg.value = "Kette erfolgreich gespeichert";
};

const addAllDotsToCart = async (input) => {
    if (length.value.toFixed(2) <= 100) {
        const resultMessage = ref('');
        resultMessage.value = await $addAllDotsToCart(input, cost.value, length.value.toFixed(2), dotsStore.closureType);
        if (resultMessage.value === "Kette zum Warenkorb hinzugefügt!") {
            completMsg.value = resultMessage.value;

            // Google Ads Conversion Tracking auslösen
            const gtag = useGtag();

            if (gtag?.gtag) {
                gtag.gtag('event', 'conversion', {
                    'send_to': 'AW-16634316051/9q0SCLDtsJYaEJOK7vs9',
                    'value': parseFloat(cost.value),
                    'currency': 'EUR',
                    'event_callback': () => {
                        console.log('succed gtag');
                    }
                });
            } else {
                console.error("error");
            }
        } else {
            errorMsg.value = resultMessage.value;
        }
    } else {
        errorMsg.value = "Zu wenig/viele Perlen ausgewählt";
    }
};

const updateChainLength = () => {
    length.value = dots.value.reduce((total, dot) => total + dot.length, 0);
};

const fetchDataFromPiniaStore = async () => {
    dataLoaded.value = true;
    dots.value = dotsStore.dots;
    saveName.value = dotsStore.saveName;


    updateChainLength();
};

const calculateCirclePosition = (index, totalDots) => {

    const radius = 140; // Radius des Kreises in Pixel
    const angle = (index / totalDots) * 2 * Math.PI; // Winkel für jede Perle
    const x = radius * Math.cos(angle) + radius; // X-Position
    const y = radius * Math.sin(angle) + radius; // Y-Position

    //console.log(`Perle ${index}: Winkel=${(index / totalDots) * 360}°, X=${x}, Y=${y}`);


    return {
        left: `${x}px`,
        top: `${y}px`
    };
};
</script>


<style scoped lang="scss">
@use '~/style.scss' as style;

.circle-container {
    position: relative;
    width: 300px;
    /* Größe des Kreises */
    height: 300px;
    margin: auto;
    //border: 1px dashed #ccc;
    /* Optional, um den Kreis sichtbar zu machen */
    border-radius: 50%;
}

.circle-item {
    position: absolute;
    transform: translate(-50%, -50%);
}

.perlen-imageCircle {
    width: var(--sizeX, 20px);
    /* Beispielwerte */
    height: var(--sizeY, 20px);
}

.perlen-image {
    width: calc(var(--zoom) * (15px + (var(--sizeX) * 100px)));
    height: calc(var(--zoom) * (15px + (var(--sizeY) * 100px)));
}


.mitte {
    text-align: center;
}


.sticky-buttons {
    position: sticky;
    z-index: 10;
    /* Ensure it is above other elements */
    top: 250px;
    /* Adjust top value as needed */
    /* Ensure background color matches your design */
}

.sticky {
    position: sticky;
    z-index: 1;
    /* Stellt sicher, dass der Header über anderen Elementen liegt */
    top: 60px;
    background-image: url("/images/startPage/background.jpg");
}

button {
    height: 30px;
}


.button-left {
    width: 50%;
    height: 20px;
}

.button-rigth {
    width: 50%;
    height: 20px;
    text-align: right;
}

.noBtn {
    text-decoration: none;
    border: none;
}

.button-row-top {
    width: 100%;
    height: auto;
    min-height: 30px;
    display: flex;
}

.zoomBtn {
    border: 2px solid black;
    border-radius: 5px;
    background-color: style.$primary-color;
}


.frame {
    width: auto;
    padding-top: 15px;
    box-sizing: border-box;
    overflow: auto;
    white-space: nowrap;
    border: 1px solid black;
    border-radius: 5px;
    background-color: style.$primary-color;
    display: flex;
    /* Aktiviert Flexbox */
}




.centerObject {
    display: flex;
    justify-content: center;
    /* Horizontal zentrieren */
    align-items: center;
}

.categories-container {
    display: flex;
    margin-top: 10px;
    min-height: 200px;
    border-radius: 4px;
    border: 1px solid #000;
    // background-color: $primary-color;

    @media (max-width: 768px) {
        padding: 0px;
        border: none;
        background-color: none;
    }
}

.categories-buttons-container {
    display: flex;
    flex-direction: column;
    margin: 4px;
    min-height: 215px;
    //justify-content: center;

}

.perlen-button-container {
    flex: 1;
    background-image: url("/images/startPage/background.jpg");

    display: flex;
    flex-direction: column;
    border: 1px solid black;
    border-radius: 4px;
    margin: 8px;
    min-height: 215px;
    //background-color: $primary-color-2;
    overflow: hidden;
    /* oder overflow: auto; je nach Bedarf */
    padding: 16px;
    /* Stelle genug Padding ein, um den Innenabstand zu berücksichtigen */
    box-sizing: border-box;
    /* Damit Padding und Border nicht zur Gesamtbreite hinzugefügt werden */

    @media (max-width: 768px) {
        padding: 0px;
        border: none;
    }

}

.buttonInput {
    border-top-left-radius: 0px;
    border-bottom-left-radius: 0px;
    border-top-right-radius: 4px;
    border-bottom-right-radius: 4px;
    text-align: center;
    border-top: 2px solid #000;
    border-right: 2px solid #000;
    border-left: 2px solid #000;
    border-bottom: 2px solid #000;
}

.inputBtn {
    text-align: center;
    border-top: 2px solid #000;
    border-left: 2px solid #000;
    border-bottom: 2px solid #000;
    border-right: none;
    border-top-left-radius: 4px;
    border-bottom-left-radius: 4px;
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
}

button,
img {
    touch-action: manipulation;
}


.perlen-button-container-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    margin: 8px;
    min-height: 215px;

    @media (max-width: 768px) {
        border: 1px solid black;
        border-radius: 4px;
    }

}

.bold {
    font-weight: bold;
}

.perlen-button-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
}

.perlenContainer p {
    margin-bottom: 0px;
}

.closureContainer p {
    margin-bottom: 0px;
}



.closureContainer {
    padding: 5px;
    padding-left: 10px;
    padding-right: 10px;
    margin-right: 5px;
    margin-left: 5px;
    background-color: style.$primary-color;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    border: 1px solid black;
    border-radius: 4px;
    flex-direction: column;
    margin-top: 10px;
    box-sizing: border-box;
    /* Damit Padding und Border nicht zur Gesamtbreite hinzugefügt werden */
}

.padding5px {
    padding: 5px;
}


.perlenContainer {

    margin-right: 5px;
    margin-left: 5px;
    background-color: style.$primary-color;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    border: 1px solid black;
    border-radius: 4px;
    flex-direction: column;
    margin-top: 10px;
    box-sizing: border-box;
    /* Damit Padding und Border nicht zur Gesamtbreite hinzugefügt werden */
}

.perlenContainerInnner {


    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;

    flex-direction: column;

    /* Damit Padding und Border nicht zur Gesamtbreite hinzugefügt werden */
}

.perlen-button {
    margin: 5px;
    width: 50px;
    height: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;

}

.cat {
    background-color: style.$primary-color;
    border: none;
    margin: 5px;
    height: 40px;
    align-items: center;
    justify-content: center;
    font-size: large;
    color: black;

}

.borderTop {
    border-top: 2px solid #000;

}

.all {
    background-color: style.$primary-color;
    border: none;
    margin: 5px;
    height: 40px;
    align-items: center;
    justify-content: center;
    font-size: large;
    color: black;

}

.closure {
    background-color: style.$primary-color;
    border: none;
    margin: 5px;
    height: 40px;
    align-items: center;
    justify-content: center;
    font-size: large;
    color: black;

}

.button-row {
    display: flex;
    justify-content: space-between;
    /* Adjust this to 'start' to align items to the start of the container */
    margin-top: 20px;
}



.input {
    font-size: medium;
    border: none;
    text-align: center;
    min-height: 25px;
}

.editor {
    padding: 15px;

    @media (max-width: 768px) {
        padding-left: 0px;
        padding-right: 0px;


    }
}

.cat-container {
    margin: 2px;
    border-radius: 4px;
    text-align: center;
    border: 1px solid black;
    background-color: style.$primary-color;
}

input:focus {
    outline: none;
    box-shadow: none;
}



.cat-container-bold {
    border-radius: 4px;
    text-align: center;
    border: 2px solid black;
}

#max-length-select {
    font-size: medium;
    /* Schriftgröße */
    margin: 5px;
    /* Außenabstand */
    background-color: white;
    /* Hintergrundfarbe */
    box-sizing: border-box;
    /* Box-Modell */
    text-align: center;
    /* Textausrichtung */
    outline: none;
    box-shadow: none;
    border: none;

}

.activeClosure {
    border: 3px solid green;
}

#max-length-select {
    -webkit-appearance: none;
    /* Entfernt die Standard-Darstellung in WebKit-Browsern */
    -moz-appearance: none;
    /* Entfernt die Standard-Darstellung in Mozilla-Browsern */
    appearance: none;
    /* Entfernt die Standard-Darstellung */
}

/* Stil für das Pfeilsymbol, falls gewünscht */
#max-length-select::-ms-expand {
    display: none;
}

span {
    //  font-family: Arial, sans-serif;
    /* Beispiel für eine globale Schriftart */
    font-size: large;
    margin-left: 6px;
}

.leftbutton {
    display: flex;
    /* This will make the buttons inside these divs to be in-line */

}

.select:focus {
    outline: none;
}


.button-left {
    width: 50%;
    height: 20px;
}

.button-rigth {
    width: 50%;
    height: 20px;
    text-align: right;
}

.button-row-top {
    width: 100%;
    height: auto;
    min-height: 30px;
    display: flex;
    margin-top: 10px;
}

.select {
    /* Weißer Hintergrund */
    color: black;
    /* Schwarzer Text */
    border: none;
    /* Kein Rand */
    appearance: none;
    /* Standard-Browser-Styling entfernen */
    -webkit-appearance: none;
    /* Speziell für WebKit-Browser */
    -moz-appearance: none;
    /* Speziell für Mozilla-Browser */
    //   font-family: Times New Roman, serif;
    font-size: medium;
}

.button-mid {
    text-align: center;
    display: flex;
    /* Aktiviert Flexbox */
    flex-direction: row;
    /* Legt die Hauptachse horizontal */
    /* Aktiviert Flexbox für die horizontale Anordnung */
    align-items: center;
    /* Zentriert die Inhalte vertikal auf der gleichen Achse */
    justify-content: center;
}

select {
    font-family: inherit;
    /* Erbt die Schriftart des Elternelements */
    font-size: inherit;
    /* Erbt die Schriftgröße des Elternelements */
}

.select::placeholder {
    /* Beispiel-Stile für den Placeholder */
    color: gray;

    font-family: inherit;
    font-size: inherit;
    text-align: center;

}

.dotContainerMain {
    border: 1px solid #000;
    border-radius: 4px;
    height: 70px;
    display: flex;
    margin-left: auto;
    margin-right: auto;
    align-items: center;
    width: 100%;
    margin-top: 25px;
}



.cart-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 50px;
    /* Adjust as needed */
    height: 50px;
    /* Adjust as needed */
    border: 2px solid #000;
    /* Border color */
    border-radius: 8px;
    /* Optional: rounded corners */
    background-color: transparent;
    /* Button background color */
    padding: 0;
    cursor: pointer;
}

.cart-button svg {
    width: 35px;
    height: 35px;
}

.dot-container {
    /* Horizontale Scrollleiste anzeigen, wenn der Inhalt über den Container hinausragt */
    white-space: nowrap;
    align-items: center;
    display: flex;
    /* Verhindert, dass Bilder in einer neuen Zeile umbrechen */
}

.dot-container>div {
    display: inline-block;
    /* Bilder nebeneinander anzeigen */
}



.dot-size1 {
    width: 80px;
    height: 80px;

    @media (max-width: 768px) {
        width: 70px;
        height: 70px;

    }
}

.dot-size2 {
    width: 110px;
    height: 110px;

    @media (max-width: 768px) {
        width: 70px;
        height: 70px;

    }
}

.dot-size3 {
    width: 100px;
    height: 100px;

    @media (max-width: 768px) {
        width: 70px;
        height: 70px;

    }
}

.dot-size5 {
    width: 100px;
    height: 100px;

    @media (max-width: 768px) {
        width: 70px;
        height: 70px;

    }
}

.dot-size4 {
    width: 100px;
    height: 100px;

    @media (max-width: 768px) {
        width: 70px;
        height: 70px;

    }
}

.showBigNoFlex {
    display: flex;
    font-size: 18px;
    margin-top: 3px;
    display: flex;
    justify-content: space-between;

    @media (max-width: 768px) {
        display: none;
    }
}
</style>