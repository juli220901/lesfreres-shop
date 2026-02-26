<template>
    <div>
        <div class="showSmall sticky-buttons" :style="{ top: isToggledView ? '460px' : '250px' }">
            <div class="horizontal" style="width: 100%">
                <div class="dropdown horizontal" style="margin-right: 10px;">
                    <button class="dropdown-button" @click.stop="toggleDropdown"
                        style="white-space: nowrap; font-size: 22px; box-sizing: border-box;overflow: hidden;height: 100%;">
                        Kategorie
                    </button>
                    <div class="dropdown-content" style="z-index: 10" v-if="dropdownOpen">
                        <p @click="toggleBoom(closureText)">{{ closureText }}</p>
                        <p @click="toggleBoom(allText)">{{ allText }}</p>
                        <div v-for="(cat, index) in AllCats" :key="index" style="justify-content: center;">
                            <p @click="toggleBoom(cat)">{{ cat }}</p>
                        </div>
                    </div>
                </div>
                <div style="display: flex; justify-content: right; width: 100%;">
                    <button @click="$emit('resetDots')">Zurücksetzen</button>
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
                        <div :class="{ 'cat-container-bold': closureText === activeCategorie, 'cat-container': true }">
                            <div @click="toggleBoom(closureText)">
                                <button :class="{ 'bold': closureText === activeCategorie, 'closure': true }">{{
                                    closureText }}</button>
                            </div>
                        </div>
                    </div>
                    <div style="justify-content: center;">
                        <div :class="{ 'cat-container-bold': allText === activeCategorie, 'cat-container': true }">
                            <div @click="toggleBoom(allText)">
                                <button :class="{ 'bold': allText === activeCategorie, 'all': true }">{{ allText
                                    }}</button>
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
                    <div v-for="(dot, index) in AllPerlen" :key="dot.id + '-1'">
                        <div
                            v-if="dot.categories.includes(activeCategorie) && activeCategorie != 'Farbig' && activeCategorie != 'Farbig Shiny'">
                            <div class="perlenContainer padding5px" v-if="dot.active" @click="$emit('addDot', dot)">
                                <img :alt="`perlenBild ${dot.image}`" :src="`/images/perlen/${dot.imageEditor}`"
                                    loading="lazy" class="dot-size1" />
                                <div style="display: flex; justify-content: space-between;">
                                    <p v-if="dot.cost != 0"
                                        style="margin-top: 0px; flex: 1; text-align: left; white-space: nowrap;">{{
                                            dot.cost }} €</p>
                                    <p v-if="dot.cost === 0" style="margin-top: 0px; flex: 1; text-align: left;"></p>
                                    <p v-if="dot.cost != 0"
                                        style="margin-top: 0px;margin-left: 5px; flex: 1; text-align: right;">|</p>
                                    <p style="margin-top: 0px;margin-left: 5px; flex: 1; text-align: right;">{{
                                        dot.length }}cm</p>
                                </div>
                            </div>
                            <div class="perlenContainer padding5px" v-else>
                                <img :alt="`perlenCat${dot.image}`" :src="`/images/perlen/${dot.imageEditor}`"
                                    loading="lazy" class="dot-size1" />
                                <div style="display: flex; justify-content: space-between;">
                                    <p style="margin-top: 0px;margin-left: 5px; flex: 1; text-align: right;">Sold out
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div v-for="(dot, index) in AllPerlen" :key="dot.id + '-2'">
                        <div
                            v-if="dot.categories.includes(activeCategorie) && (activeCategorie === 'Farbig' || activeCategorie === 'Farbig Shiny')">
                            <div class="perlenContainer" v-if="dot.active" @click="$emit('addDot', dot)">
                                <img :alt="`perlenCat${dot.image}`" :src="`/images/perlen/${dot.imageEditor}`"
                                    loading="lazy" class="dot-size2" />
                                <p class="showBigNoFlex">{{ dot.special }}</p>
                                <div style="display: flex; justify-content: space-between;">
                                    <p v-if="dot.cost != 0"
                                        style="margin-top: 0px; flex: 1; text-align: left; white-space: nowrap;">{{
                                            dot.cost }} €</p>
                                    <p v-if="dot.cost === 0" style="margin-top: 0px; flex: 1; text-align: left;"></p>
                                    <p v-if="dot.cost != 0"
                                        style="margin-top: 0px;margin-left: 5px; flex: 1; text-align: right;">|</p>
                                    <p style="margin-top: 0px;margin-left: 5px; flex: 1; text-align: right;">{{
                                        dot.length }}cm</p>
                                </div>
                            </div>
                            <div class="perlenContainer" v-else>
                                <img :alt="`perlenCat${dot.image}`" :src="`/images/perlen/${dot.imageEditor}`"
                                    loading="lazy" style="width:110px; height: 110px" />
                                <p
                                    style="font-size: 18px; margin-top: 3px; display: flex; justify-content: space-between;">
                                    Sold out</p>
                            </div>
                        </div>
                    </div>

                    <div v-if="'Gruppen' === activeCategorie" class="perlen-button "
                        style=" width: 100%;display: flex; flex-direction: column; height: auto">
                        <div>
                            <p>Nutze Gruppen um Perlen einer Gruppe zufällig zu platzieren. Benutze das Setzen mehrerer
                                Perlen aufeinmal um ein Muster leichter zu kreiren!</p>
                        </div>
                        <div class="horizontal" style="flex-wrap: wrap;justify-content: center;">
                            <div v-for="(gruppe, gruppenName) in gruppenObjekt" :key="gruppenName">
                                <div v-for="(detail, index) in gruppe.details" :key="index" class="perlenContainer"
                                    @click="$emit('addDotRandom', gruppe.dotGroup)">
                                    <img :alt="`perlenCat${detail.name}`"
                                        :src="`/images/perlen/gruppen/${detail.image}`" loading="lazy"
                                        class="dot-size4" />
                                    <p style="margin-top: 0px;">{{ gruppenName }}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div v-if="closureText === activeCategorie" class="perlen-button horizontal"
                        style="padding-top: 40px; flex-wrap: wrap; justify-content: center;">
                        <div :class="{ 'activeClosure': dotsStore.closureType === 'gold', 'closureContainer': true }"
                            @click="changeClosure('gold')">
                            <img alt="Verschluss Gold" src="/images/perlen/closer/GoldClose.webp" class="dot-size5"
                                loading="lazy" />
                            <p style="margin-top: 0px;">Gold</p>
                        </div>
                        <div :class="{ 'activeClosure': dotsStore.closureType === 'silver', 'closureContainer': true }"
                            @click="changeClosure('silver')">
                            <img alt="Verschluss Silber" src="/images/perlen/closer/SilverClose.png" class="dot-size5"
                                loading="lazy" />
                            <p style="margin-top: 0px;">Silber</p>
                        </div>
                    </div>

                    <div v-if="allText === activeCategorie" v-for="(dot, index) in AllPerlen" :key="dot.id + '-3'">
                        <div v-if="dot.active" class="perlenContainer" @click="$emit('addDot', dot)">
                            <img :alt="`perlenCat${dot.image}`" :src="`/images/perlen/${dot.imageEditor}`"
                                class="dot-size1" loading="lazy" />
                            <div style="display: flex; justify-content: space-between;">
                                <p v-if="dot.cost != 0"
                                    style="margin-top: 0px; flex: 1; text-align: left; white-space: nowrap;">{{ dot.cost
                                    }} €</p>
                                <p v-if="dot.cost === 0" style="margin-top: 0px; flex: 1; text-align: left;"></p>
                                <p v-if="dot.cost != 0"
                                    style="margin-top: 0px;margin-left: 5px; flex: 1; text-align: right;">|</p>
                                <p style="margin-top: 0px;margin-left: 5px; flex: 1; text-align: right;">{{ dot.length
                                    }}cm</p>
                            </div>
                        </div>
                        <div v-else class="perlenContainer padding5px">
                            <img :alt="`perlenCat${dot.image}`" :src="`/images/perlen/${dot.imageEditor}`"
                                class="dot-size1" loading="lazy" />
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
                    Perlen auf einmal.</p>
                <p style="font-weight: bold;">3. Nutze Gruppen um zufällig, ähnliche Perlen einer Gruppe zu setzen.</p>
                <p style="font-weight: bold;">4. Klicke auf eine gesetzte Perle um links daneben eine weitere Perle
                    einzufügen.</p>
                <p style="font-weight: bold;">Oder wechsel zu 'Löschen per Klick' um leichter Perlen zu entfernen.</p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useData } from '~/stores/data';
import { useDotsStore } from '~/stores/dots';

const props = defineProps({
    isToggledView: { type: Boolean, required: true }
});

const emit = defineEmits(['resetDots', 'addDot', 'addDotRandom']);

const dataStore = useData();
const dotsStore = useDotsStore();

const AllCats = dataStore.categoriesUnique;
const AllPerlen = dataStore.perlen;
const gruppenObjekt = dataStore.gruppen;

const closureText = ref("Verschluss");
const allText = ref("Alle");
const activeCategorie = ref(null);
const category = ref(false);
const dropdownOpen = ref(false);

const toggleDropdown = () => {
    dropdownOpen.value = !dropdownOpen.value;
};

const handleOutsideClick = (event) => {
    const dropdown = document.querySelector('.dropdown-content');
    if (dropdown && !dropdown.contains(event.target) && dropdownOpen.value) {
        dropdownOpen.value = false;
    }
};

onMounted(() => {
    document.addEventListener('click', handleOutsideClick);
});

onUnmounted(() => {
    document.removeEventListener('click', handleOutsideClick);
});

const changeClosure = async (closureTyp) => {
    dotsStore.updateClosure(String(closureTyp));
};

const toggleBoom = (cat) => {
    if (activeCategorie.value === cat) {
        category.value = false;
        activeCategorie.value = "";
    } else {
        activeCategorie.value = cat;
        category.value = true;
    }
    dropdownOpen.value = false;
};
</script>

<style scoped lang="scss">
@use '~/style.scss' as style;

.sticky-buttons {
    position: sticky;
    z-index: 10;
}

.categories-container {
    display: flex;
    margin-top: 10px;
    min-height: 200px;
    border-radius: 4px;
    border: 1px solid #000;

    @media (max-width: 768px) {
        padding: 0px;
        border: none;
        background-color: transparent;
    }
}

.categories-buttons-container {
    display: flex;
    flex-direction: column;
    margin: 4px;
    min-height: 215px;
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
    overflow: hidden;
    padding: 16px;
    box-sizing: border-box;

    @media (max-width: 768px) {
        padding: 0px;
        border: none;
    }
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

.cat-container {
    margin: 2px;
    border-radius: 4px;
    text-align: center;
    border: 1px solid black;
    background-color: style.$primary-color;
}

.cat-container-bold {
    border-radius: 4px;
    text-align: center;
    border: 2px solid black;
}

.bold {
    font-weight: bold;
}

.perlen-button-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
}

.perlenContainer {
    margin: 0 5px;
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
}

.padding5px {
    padding: 5px;
}

.closureContainer {
    padding: 5px 10px;
    margin: 10px 5px 0 5px;
    background-color: style.$primary-color;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    border: 1px solid black;
    border-radius: 4px;
    flex-direction: column;
    box-sizing: border-box;
}

.activeClosure {
    border: 3px solid green;
}

.cat,
.all,
.closure {
    background-color: style.$primary-color;
    border: none;
    margin: 5px;
    height: 40px;
    align-items: center;
    justify-content: center;
    font-size: large;
    color: black;
    cursor: pointer;
}

.showBigNoFlex {
    display: flex;
    font-size: 18px;
    margin-top: 3px;
    justify-content: space-between;

    @media (max-width: 768px) {
        display: none;
    }
}

.dot-size1 {
    width: 80px;
    height: 80px;
}

.dot-size2 {
    width: 110px;
    height: 110px;
}

.dot-size3 {
    width: 100px;
    height: 100px;
}

.dot-size4 {
    width: 100px;
    height: 100px;
}

.dot-size5 {
    width: 100px;
    height: 100px;
}

@media (max-width: 768px) {

    .dot-size1,
    .dot-size2,
    .dot-size3,
    .dot-size4,
    .dot-size5 {
        width: 70px;
        height: 70px;
    }
}
</style>
