<template>
    <div>
        <div class="showSmall sticky-buttons" :style="{ top: isToggledView ? '460px' : '250px' }">
            <div class="horizontal-controls">
                <div class="dropdown">
                    <button class="dropdown-button premium-btn" @click.stop="toggleDropdown">
                        <span>Kategorie</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
                            viewBox="0 0 16 16">
                            <path
                                d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z" />
                        </svg>
                    </button>
                    <div class="dropdown-content-premium" v-if="dropdownOpen">
                        <p @click="toggleBoom(closureText)" :class="{ 'active': closureText === activeCategorie }">{{
                            closureText }}</p>
                        <p @click="toggleBoom(allText)" :class="{ 'active': allText === activeCategorie }">{{ allText }}
                        </p>
                        <p @click="toggleBoom('Gruppen')" :class="{ 'active': 'Gruppen' === activeCategorie }">Gruppen
                        </p>
                        <div v-for="(cat, index) in dynamicCategories" :key="index">
                            <p @click="toggleBoom(cat)" :class="{ 'active': cat === activeCategorie }">{{ cat }}</p>
                        </div>
                    </div>
                </div>
                <button class="reset-btn premium-btn" @click="$emit('resetDots')">Zurücksetzen</button>
            </div>
        </div>

        <div class="categories-container">
            <div class="showBig categories-sidebar">
                <div class="categories-list">
                    <h3 class="sidebar-title">Kategorien</h3>
                    <div class="category-item-wrapper">
                        <button :class="{ 'active': closureText === activeCategorie }" class="category-btn"
                            @click="toggleBoom(closureText)">
                            {{ closureText }}
                        </button>
                    </div>
                    <div class="category-item-wrapper">
                        <button :class="{ 'active': allText === activeCategorie }" class="category-btn"
                            @click="toggleBoom(allText)">
                            {{ allText }}
                        </button>
                    </div>
                    <div class="category-item-wrapper">
                        <button :class="{ 'active': 'Gruppen' === activeCategorie }" class="category-btn"
                            @click="toggleBoom('Gruppen')">
                            Gruppen
                        </button>
                    </div>
                    <div v-for="(cat, index) in dynamicCategories" :key="index" class="category-item-wrapper">
                        <button :class="{ 'active': cat === activeCategorie }" class="category-btn"
                            @click="toggleBoom(cat)">
                            {{ cat }}
                        </button>
                    </div>
                </div>
            </div>

            <div class="perlen-button-container" v-if="category">
                <!-- Info boxes outside of the bead grid -->
                <div v-if="'Gruppen' === activeCategorie" class="groups-info">
                    <p>Nutze Gruppen um Perlen einer Gruppe zufällig zu platzieren. Benutze das Setzen mehrerer
                        Perlen auf einmal um ein Muster leichter zu kreieren!</p>
                </div>

                <div class="perlen-button-row">
                    <!-- Standard and Color Beads -->
                    <div v-if="!['Gruppen', closureText, allText].includes(activeCategorie)"
                        v-for="dot in filteredPerlen" :key="dot.id"
                        :class="['bead-card', { 'large': isSpecialCategory, 'disabled': !dot.active }]"
                        draggable="true"
                        @dragstart="handleDragStart($event, dot)"
                        @click="dot.active && $emit('addDot', dot)">

                        <div class="bead-image-wrapper">
                            <img :alt="`perlenBild ${dot.image}`" :src="`/images/perlen/${dot.imageEditor}`"
                                loading="lazy" class="bead-img" />
                            <div v-if="!dot.active" class="sold-out-badge">Sold out</div>
                        </div>

                        <div class="bead-info">
                            <span class="bead-price" v-if="dot.cost != 0">{{ dot.cost.toFixed(2) }}€</span>
                            <span class="bead-divider" v-if="dot.cost != 0"></span>
                            <span class="bead-length">{{ dot.length }}cm</span>
                        </div>

                        <p v-if="isSpecialCategory && dot.special" class="bead-special showBigNoFlex">{{ dot.special }}
                        </p>
                    </div>

                    <!-- Groups category -->
                    <template v-if="'Gruppen' === activeCategorie">
                        <div v-for="(gruppe, gruppenName) in gruppenObjekt" :key="gruppenName" class="bead-card"
                            draggable="true"
                            @dragstart="handleDragStart($event, gruppe.dotGroup)"
                            @click="$emit('addDotRandom', gruppe.dotGroup)">
                            <div v-for="(detail, index) in gruppe.details" :key="index" class="bead-image-wrapper">
                                <img :alt="`perlenCat${detail.name}`" :src="`/images/perlen/gruppen/${detail.image}`"
                                    loading="lazy" class="bead-img" />
                            </div>
                            <p class="bead-name">{{ gruppenName }}</p>
                        </div>
                    </template>

                    <!-- Closure category -->
                    <template v-if="closureText === activeCategorie">
                        <div :class="['bead-card', { 'active': dotsStore.closureType === 'gold' }]"
                            @click="changeClosure('gold')">
                            <div class="bead-image-wrapper">
                                <img alt="Verschluss Gold" src="/images/perlen/closer/GoldClose.webp" class="bead-img"
                                    loading="lazy" />
                            </div>
                            <p class="bead-name">Gold</p>
                        </div>
                        <div :class="['bead-card', { 'active': dotsStore.closureType === 'silver' }]"
                            @click="changeClosure('silver')">
                            <div class="bead-image-wrapper">
                                <img alt="Verschluss Silber" src="/images/perlen/closer/SilverClose.png"
                                    class="bead-img" loading="lazy" />
                            </div>
                            <p class="bead-name">Silber</p>
                        </div>
                    </template>

                    <!-- All Beads category -->
                    <div v-if="allText === activeCategorie" v-for="dot in AllPerlen" :key="dot.id"
                        :class="['bead-card', { 'disabled': !dot.active }]"
                        draggable="true"
                        @dragstart="handleDragStart($event, dot)"
                        @click="dot.active && $emit('addDot', dot)">

                        <div class="bead-image-wrapper">
                            <img :alt="`perlenCat${dot.image}`" :src="`/images/perlen/${dot.imageEditor}`"
                                class="bead-img" loading="lazy" />
                            <div v-if="!dot.active" class="sold-out-badge">Sold out</div>
                        </div>

                        <div class="bead-info">
                            <span class="bead-price" v-if="dot.cost != 0">{{ dot.cost.toFixed(2) }}€</span>
                            <span class="bead-divider" v-if="dot.cost != 0"></span>
                            <span class="bead-length">{{ dot.length }}cm</span>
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
import { ref, computed, onMounted, onUnmounted } from 'vue';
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

const filteredPerlen = computed(() => {
    if (!activeCategorie.value || activeCategorie.value === allText.value || activeCategorie.value === closureText.value || activeCategorie.value === 'Gruppen') {
        return [];
    }
    return AllPerlen.filter(dot => dot.categories.includes(activeCategorie.value));
});

const isSpecialCategory = computed(() => {
    return activeCategorie.value === 'Farbig' || activeCategorie.value === 'Farbig Shiny';
});

const dynamicCategories = computed(() => {
    return AllCats.filter(cat =>
        cat !== 'Gruppen' &&
        cat !== closureText.value &&
        cat !== allText.value
    );
});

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

const handleDragStart = (event, dot) => {
    if (!dot) return;
    
    // If it's a group, we might want to handle it differently, or just pass the whole group
    // The requirement says "ziehe eine Perle", but groups add random beads.
    // For now, let's pass the data as JSON
    const data = Array.isArray(dot) ? dot : [dot];
    event.dataTransfer.setData('application/json', JSON.stringify({
        type: 'new-dot',
        dots: data
    }));
    event.dataTransfer.dropEffect = 'copy';
};
</script>

<style scoped lang="scss">
@use '~/style.scss' as style;

.sticky-buttons {
    position: sticky;
    z-index: 10;
    padding: 10px;
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.horizontal-controls {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    gap: 12px;
}

.premium-btn {
    background: white;
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: style.$radius-sm;
    padding: 10px 16px;
    font-size: 14px;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    transition: style.$transition-base;
    box-shadow: style.$shadow-sm;

    &:hover {
        background: style.$hover-color;
        transform: translateY(-1px);
        box-shadow: style.$shadow-md;
    }

    &:active {
        transform: translateY(0);
    }
}

.dropdown-button span {
    white-space: nowrap;
}

.dropdown-content-premium {
    position: absolute;
    top: 100%;
    left: 0;
    margin-top: 8px;
    background: white;
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: style.$radius-md;
    box-shadow: style.$shadow-lg;
    overflow: hidden;
    min-width: 160px;
    z-index: 100;

    p {
        margin: 0;
        padding: 12px 16px;
        cursor: pointer;
        transition: style.$transition-base;
        font-size: 14px;

        &:hover {
            background: style.$hover-color;
        }

        &.active {
            font-weight: bold;
            background: style.$secondary-color;
            border-left: 3px solid black;
        }
    }
}

.categories-container {
    display: flex;
    margin-top: 0px;
    min-height: 800px;
    gap: 20px;
    padding: 10px;

    @media (max-width: 768px) {
        flex-direction: column;
        padding: 0;
        gap: 0;
    }
}

.categories-sidebar {
    width: 200px;
    background: white;
    border-radius: style.$radius-md;
    padding: 20px;
    box-shadow: style.$shadow-sm;
    height: fit-content;
    position: sticky;
    top: 280px;
    z-index: 90;
}

.sidebar-title {
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 20px;
    color: #333;
}

.categories-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.category-btn {
    width: 100%;
    text-align: left;
    background: transparent;
    border: none;
    padding: 10px 15px;
    border-radius: style.$radius-sm;
    cursor: pointer;
    font-size: 15px;
    transition: style.$transition-base;
    color: #666;

    &:hover {
        background: style.$hover-color;
        color: black;
    }

    &.active {
        background: black;
        color: white;
        font-weight: 500;
        transform: translateX(4px);
    }
}

.perlen-button-container {
    flex: 1;
    background: transparent;
    border-radius: style.$radius-md;
    padding: 24px;
    min-height: 400px;

    @media (max-width: 768px) {
        padding: 16px;
    }
}

.perlen-button-row {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
    gap: 16px;
    justify-items: center;

    @media (max-width: 768px) {
        grid-template-columns: repeat(auto-fill, minmax(75px, 1fr));
        gap: 8px;
    }
}

.bead-card {
    background: white;
    border-radius: style.$radius-md;
    padding: 10px;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    transition: style.$transition-base;
    border: 1px solid rgba(0, 0, 0, 0.05);
    box-shadow: style.$shadow-sm;
    position: relative;
    box-sizing: border-box;

    @media (max-width: 768px) {
        padding: 6px;
    }

    &:hover {
        transform: translateY(-4px);
        box-shadow: style.$shadow-md;
        border-color: rgba(0, 0, 0, 0.1);
    }

    &.active {
        border: 2px solid black;
        box-shadow: 0 0 0 4px rgba(0, 0, 0, 0.05);
    }

    &.disabled {
        opacity: 0.6;
        cursor: not-allowed;

        &:hover {
            transform: none;
            box-shadow: style.$shadow-sm;
        }
    }
}

.bead-image-wrapper {
    width: 100%;
    aspect-ratio: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 12px;
    position: relative;

    @media (max-width: 768px) {
        margin-bottom: 0px;
    }
}

.bead-img {
    max-width: 85%;
    max-height: 85%;
    object-fit: contain;
}

.bead-info {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: #666;
    margin-top: auto;

    @media (max-width: 768px) {
        display: none;
    }
}

.bead-price {
    font-weight: 600;
    color: black;
}

.bead-divider {
    width: 1px;
    height: 12px;
    background: #ddd;
}

.bead-special {
    font-size: 12px;
    margin-top: 4px;
    color: #888;
}

.bead-name {
    margin-top: 8px;
    font-size: 14px;
    font-weight: 500;
    text-align: center;
}

.sold-out-badge {
    position: absolute;
    background: rgba(0, 0, 0, 0.7);
    color: white;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 10px;
    text-transform: uppercase;
    font-weight: bold;
}

.groups-info {
    background: style.$secondary-color;
    padding: 16px 20px;
    border-radius: style.$radius-md;
    border-left: 4px solid black;
    margin-bottom: 24px;
    width: 100%;
    box-sizing: border-box;

    p {
        margin: 0;
        font-size: 14px;
        color: #444;
        line-height: 1.5;
    }
}

.perlen-button-container-info {
    flex: 1;
    background: white;
    padding: 40px;
    border-radius: style.$radius-md;
    box-shadow: style.$shadow-sm;
    max-width: 600px;
    margin: 0 auto;

    h2 {
        margin-bottom: 24px;
        font-size: 24px;
    }

    p {
        margin-bottom: 16px;
        color: #444;
        line-height: 1.6;
    }
}
</style>
