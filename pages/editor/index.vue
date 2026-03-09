<template>

    <h1 class="editor-main-title">Gestalte deine persönliche Kette</h1>

    <div class="editor">
        <EditorToolbar :dotAmount="dotAmount" :actionText="buttonText" :viewText="buttonTextView"
            @updateDotAmount="updateDotAmount" @toggleAction="toggleButton" @deleteAll="deleteAll" @zoomOut="zoomOut"
            @zoomBack="zoomBack" @zoomIn="zoomIn" @toggleView="toggleButtonView" @resetDots="resetDots" />

        <EditorCanvas :dots="dots" :isToggledView="isToggledView" :zoom="zoom" :mid="mid"
            :saveSpaceIndex="saveSpaceIndex" @clickDot="handleClick" @doubleClickDot="handleDoubleClick"
            @updateSaveSpaceIndex="saveSpaceIndex = $event" @dropNewDot="handleDropNewDot" @moveDot="handleMoveDot"
            @dragBeadStart="isDraggingBead = true" @dragBeadEnd="isDraggingBead = false" />

    </div>

    <div class="responsive-summary-container">
        <div class="summary-card">
            <div class="summary-metrics">
                <div class="summary-item">
                    <span class="summary-label">Preis:</span>
                    <span class="summary-value" v-if="dataLoaded">{{ cost.toFixed(2) }}€</span>
                    <span class="summary-value" v-else>0.00€</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">Länge:</span>
                    <span class="summary-value" v-if="dataLoaded">{{ length.toFixed(2) }}cm</span>
                    <span class="summary-value" v-else>0cm</span>
                </div>
            </div>
            <div class="summary-actions">
                <button @click="deleteAll()" class="action-btn delete-icon-btn" title="Kette leeren">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>
                <button @click="addAllDotsToCart(dots)" class="action-btn primary">
                    <span class="showBig">In den Warenkorb</span>
                    <span class="showSmall">Warenkorb</span>
                </button>
                <button @click="saveKetteFirestore(dots)" class="action-btn secondary">Speichern</button>
            </div>
        </div>
    </div>

    <div v-show="errorMsg || completMsg" style="width:100%; display: flex; justify-content: center; padding: 10px 0;">
        <div v-if="errorMsg" style="width: 90%;">
            <p class="error-msg" style="margin: 0;">{{ errorMsg }}</p>
        </div>

        <div v-if="completMsg" style="width: 90%;">
            <p class="complet-msg" style="margin: 0;">{{ completMsg }}</p>
        </div>
    </div>

    <EditorSidebar :isToggledView="isToggledView" @resetDots="resetDots" @addDot="addDot"
        @addDotRandom="addDotRandom" />

    <Transition name="fade">
        <div v-if="isDraggingBead" class="trash-zone" @dragover.prevent @drop="handleDropDelete"
            :class="{ 'hover': isHoveringTrash }">
            <div class="trash-content" @dragenter="isHoveringTrash = true" @dragleave="isHoveringTrash = false">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    <line x1="10" y1="11" x2="10" y2="17"></line>
                    <line x1="14" y1="11" x2="14" y2="17"></line>
                </svg>
                <span>Perle löschen</span>
            </div>
        </div>
    </Transition>

</template>

<script setup>
import { onMounted, onUnmounted, ref, computed, watch } from 'vue';
import { collection, getDocs, addDoc, updateDoc, query, where } from 'firebase/firestore';
import { useDotsStore } from '~/stores/dots';
import { onAuthStateChanged } from 'firebase/auth';
import { useRoute, useRouter } from 'vue-router';
import { useData } from '~/stores/data';
import EditorSidebar from '~/components/editor/EditorSidebar.vue';
import { useNuxtApp } from '#imports';

const dataStore = useData();
const dotsStore = useDotsStore();
const router = useRouter();

useHead({
    title: 'Kette gestalten | Les Freres - Individuelle Schmuckstücke personalisieren',
    meta: [
        {
            name: 'description',
            content: 'Gestalten Sie Ihre eigene individuelle Kette bei Les Freres. Wählen Sie Perlen, Farben und Designs, um ein einzigartiges Schmuckstück zu kreieren.',
        },
        {
            name: 'keywords',
            content: 'Kette gestalten, individueller Schmuck, Perlenkette personalisieren, Les Freres, Schmuck Editor',
        },
    ],
});

const { $addAllDotsToCart, $auth, $firebaseFirestore } = useNuxtApp();
const saveName = ref("");
const clickTimeout = ref(null);
const clickCount = ref(0);
const saveSpace = ref(false);
const saveSpaceIndex = ref(null);
const errorMsg = ref("");
const completMsg = ref("");
const dotAmount = ref(1);

const isToggled = ref(false);
const isToggledView = ref(false);
const isDraggingBead = ref(false);
const isHoveringTrash = ref(false);

const dots = ref([]);
const dotsForReset = ref([]);
const dataLoaded = ref(false);
const activeUser = ref(false);
const dotContainerRef = ref(null);
const deletePressed = ref(false);
const zoom = ref(0.4);

const length = computed(() => dots.value.reduce((total, dot) => total + dot.length, 0));

const cost = computed(() => {
    const len = length.value;
    let baseCost = 36;
    if (len <= 4) baseCost = 4;
    else if (len <= 6) baseCost = 6;
    else if (len <= 7) baseCost = 16;
    else if (len <= 8) baseCost = 18;
    else if (len <= 15) baseCost = 19;
    else if (len <= 16) baseCost = 21;
    else if (len <= 18) baseCost = 22;
    else if (len <= 20) baseCost = 25;
    else if (len <= 26) baseCost = 29;
    else if (len <= 29) baseCost = 31;
    else if (len <= 31) baseCost = 32;
    else if (len <= 35) baseCost = 33;

    return baseCost + dots.value.reduce((total, dot) => total + dot.cost, 0);
});

const mid = computed(() => {
    let m = 0;
    for (const dot of dots.value) {
        m += zoom.value * (15 + (dot.sizeX * 100));
    }
    return Math.round(m / 2);
});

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


const saveOldDots = async () => {
    dotsForReset.value = [...dots.value];
};

const resetDots = async () => {
    dots.value = [...dotsForReset.value];
};

onMounted(() => {
    if ($auth) {
        onAuthStateChanged($auth, (user) => {
            activeUser.value = user;
        });
    }
    fetchDataFromPiniaStore();
});

watch(dots, () => {
    if (!saveSpace.value && !deletePressed.value) {
        setTimeout(scrollRight, 10);
    }
    deletePressed.value = false;
    saveSpace.value = false;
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
    return isToggled.value ? 'Einsetzen' : 'Löschen';
});

const buttonTextView = computed(() => {
    return isToggledView.value ? '2D Ansicht' : '3D Vorschau';
});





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
}



const deleteAll = async () => {
    saveOldDots();
    dots.value = [];
    dotsStore.resetDots();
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
};

const addDotRandom = (dots) => {
    addDot(dots);
};

const addDot = (dot, targetIndex = null) => {
    saveOldDots();
    const amount = targetIndex !== null ? 1 : dotAmount.value;
    for (let i = 0; i < amount; i++) {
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
            
            if (targetIndex !== null) {
                dots.value.splice(targetIndex + i, 0, { image: dot_.image, length: dot_.length, cost: dot_.cost, sizeX: dot_.sizeX, sizeY: dot_.sizeY });
            } else if (saveSpace.value) {
                dots.value.splice(saveSpaceIndex.value, 0, { image: dot_.image, length: dot_.length, cost: dot_.cost, sizeX: dot_.sizeX, sizeY: dot_.sizeY });
            } else if (noneIndex !== -1) {
                dots.value.splice(noneIndex, 1, { image: dot_.image, length: dot_.length, cost: dot_.cost, sizeX: dot_.sizeX, sizeY: dot_.sizeY });
            } else {
                dots.value.push({ image: dot_.image, length: dot_.length, cost: dot_.cost, sizeX: dot_.sizeX, sizeY: dot_.sizeY });
            }
        }
        if (errorMsg.value === "Kein Inhalt in der Kette.") {
            errorMsg.value = "";
        }
    }
    saveSpaceIndex.value = null;
};

const handleDropNewDot = ({ index, dots: newDots }) => {
    addDot(newDots, index);
};

const handleMoveDot = ({ from, to }) => {
    saveOldDots();
    const dotToMove = dots.value[from];
    dots.value.splice(from, 1);
    
    // Adjust target index if it was after the source index
    const adjustedTo = from < to ? to - 1 : to;
    dots.value.splice(adjustedTo, 0, dotToMove);
};

const handleDropDelete = (event) => {
    isHoveringTrash.value = false;
    isDraggingBead.value = false;
    const rawData = event.dataTransfer.getData('application/json');
    if (!rawData) return;

    try {
        const data = JSON.parse(rawData);
        if (data.type === 'move-dot' && typeof data.index === 'number') {
            removeDot(data.index);
        }
    } catch (e) {
        console.error('Failed to parse drop delete data', e);
    }
};

const scrollRight = () => {
    const container = document.getElementById('scrollBox');
    container.scrollLeft = container.scrollWidth;
};


const saveKetteFirestore = async (input) => {
    const loggedIn = !!activeUser.value;
    if (!loggedIn) {
        errorMsg.value = "Benutzer nicht angemeldet";
        return;
    }
    if (input.length === 0) {
        errorMsg.value = "Kein Inhalt in der Kette";
        return;
    }
    if (length.value.toFixed(2) > 100) {
        errorMsg.value = "Kette zu Lang";
        return;
    }
    errorMsg.value = "";

    const currentTimestamp = new Date().toISOString();
    const collectionRef = collection($firebaseFirestore, 'customKette');
    const myObject = {
        length: 10,
        userId: activeUser.value.uid,
        dots: input,
        cost: cost.value,
        closure: dotsStore.closureType,
        timestamp: currentTimestamp
    };
    try {
        const docRef = await addDoc(collectionRef, myObject);
        await updateDoc(docRef, { id: docRef.id });
        completMsg.value = "Kette erfolgreich gespeichert";
    } catch (error) {
        console.error('Fehler beim Hinzufügen des Dokuments:', error);
        errorMsg.value = "Fehler beim Speichern";
    }
};

const addAllDotsToCart = async (input) => {
    if (length.value.toFixed(2) <= 100) {
        const resultMessage = ref('');
        resultMessage.value = await $addAllDotsToCart(input, cost.value, length.value.toFixed(2), dotsStore.closureType);
        if (resultMessage.value === "Kette zum Warenkorb hinzugefügt!") {
            completMsg.value = resultMessage.value;


        } else {
            errorMsg.value = resultMessage.value;
        }
    } else {
        errorMsg.value = "Zu wenig/viele Perlen ausgewählt";
    }
};

const fetchDataFromPiniaStore = async () => {
    dataLoaded.value = true;
    dots.value = dotsStore.dots;
    saveName.value = dotsStore.saveName;
};


</script>


<style scoped lang="scss">
@use '~/style.scss' as style;

.editor-main-title {
    text-align: center;
    margin: 15px 10px;
    font-size: 2.2rem;
}

@media (max-width: 768px) {
    .editor-main-title {
        font-size: 1.7rem;
        margin: 10px 5px;
    }
}

.editor {
    position: sticky;
    top: 60px;
    z-index: 100;
    background: white;
    padding-bottom: 10px;
}

.responsive-summary-container {
    padding: 12px;
    width: 100%;
    display: flex;
    justify-content: center;
    box-sizing: border-box;
}

.summary-card {
    background: white;
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: style.$radius-md;
    padding: 16px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    box-shadow: style.$shadow-md;
    width: 95%;
    max-width: 800px;

    @media (max-width: 768px) {
        padding: 12px 16px;
        gap: 12px;
        flex-direction: column;
        align-items: stretch;
    }
}

.summary-metrics {
    display: flex;
    gap: 32px;
    flex: 1;
    justify-content: center;

    @media (max-width: 768px) {
        gap: 20px;
        justify-content: space-around;
    }
}

.summary-item {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.summary-label {
    font-size: 12px;
    color: #666;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 2px;
}

.summary-value {
    font-size: 20px;
    font-weight: bold;
    color: black;

    @media (min-width: 769px) {
        font-size: 24px;
    }
}

.summary-actions {
    display: flex;
    gap: 10px;

    @media (max-width: 768px) {
        width: 100%;
    }
}

.action-btn {
    padding: 10px 20px;
    border-radius: style.$radius-sm;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: style.$transition-base;
    flex: 1;
    white-space: nowrap;

    @media (min-width: 769px) {
        padding: 12px 24px;
        font-size: 16px;
    }

    &.primary {
        background: black;
        color: white;
        border: none;

        &:hover {
            background: #333;
            transform: translateY(-2px);
        }
    }

    &.secondary {
        background: white;
        color: black;
        border: 1px solid black;

        &:hover {
            background: #f0f0f0;
            transform: translateY(-2px);
        }
    }
}

.delete-icon-btn {
    padding: 10px;
    background: transparent;
    color: #ff4444;
    border: 1px solid rgba(255, 68, 68, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;

    &:hover {
        background: #fff0f0;
        color: #cc0000;
        border-color: #ff4444;
        transform: translateY(-2px);
    }

    @media (min-width: 769px) {
        padding: 12px;
    }
}

.trash-zone {
    position: fixed;
    bottom: 40px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1000;
    pointer-events: auto;

    &.hover {
        .trash-content {
            background: #ff4444;
            color: white;
            transform: scale(1.1);
            box-shadow: 0 8px 32px rgba(255, 68, 68, 0.4);
        }
    }
}

.trash-content {
    background: white;
    padding: 20px 40px;
    border-radius: 50px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    border: 2px dashed #ff4444;
    color: #ff4444;
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);

    span {
        font-weight: 600;
        font-size: 14px;
        text-transform: uppercase;
        letter-spacing: 0.05em;
    }
}

.fade-enter-active,
.fade-leave-active {
    transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
    transform: translate(-50%, 20px);
}
</style>