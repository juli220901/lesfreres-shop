<template>

    <div class="editor">
        <h1 style="text-align: center;">Gestalte deine persönliche Kette</h1>

        <EditorToolbar :dotAmount="dotAmount" :actionText="buttonText" :viewText="buttonTextView"
            @updateDotAmount="updateDotAmount" @toggleAction="toggleButton" @deleteAll="deleteAll" @zoomOut="zoomOut"
            @zoomBack="zoomBack" @zoomIn="zoomIn" @toggleView="toggleButtonView" @resetDots="resetDots" />

        <EditorCanvas :dots="dots" :isToggledView="isToggledView" :zoom="zoom" :mid="mid"
            :saveSpaceIndex="saveSpaceIndex" @clickDot="handleClick" @doubleClickDot="handleDoubleClick" />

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
                            <button @click="addAllDotsToCart(dots)" data-v-inspector="pages/editor/index.vue:198:74">In
                                den Warenkorb</button>
                        </td>
                        <td data-v-inspector="pages/editor/index.vue:201:25">
                            <form @submit.prevent="saveKetteFirestore(dots)" class="horizontal"
                                :disabled="!isValidSaveName" data-v-inspector="pages/editor/index.vue:202:29">
                                <input :maxlength="15" class="inputBtn" placeholder="Name der Kette" v-model="saveName"
                                    data-v-inspector="pages/editor/index.vue:204:33" />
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


    <EditorSidebar :isToggledView="isToggledView" @resetDots="resetDots" @addDot="addDot"
        @addDotRandom="addDotRandom" />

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
    return isToggled.value ? 'Einsetzen per Klick' : 'Löschen per Klick';
});

const buttonTextView = computed(() => {
    return isToggledView.value ? 'Gerade Ansicht' : 'Vorschau (beta)';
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
};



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

.editor {
    position: sticky;
    top: 60px;
    /* Offset to clear fixed header if any */
    z-index: 100;
    background-color: white;
    /* Ensure background is solid so items scroll underneath */
    padding-bottom: 5px;
}




.sticky-buttons {
    position: sticky;
    z-index: 10;
    /* Ensure it is above other elements */
    top: 250px;
    /* Adjust top value as needed */
    /* Ensure background color matches your design */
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
</style>