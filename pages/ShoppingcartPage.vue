<template>
    <div>
        <title>Warenkorb</title>
        <h1 class="center">Warenkorb</h1>
        <!-- Iteration über die einzelnen Kosten der Items und somit über alle Items im Warenkorb -->
        <div style="margin-top: 100px; margin-bottom: 150px;" v-if="shoppingcartStore.items.length === 0">
            <p style="text-align: center;">Ihr Warenkorb ist leer.</p>
        </div>

        <div class="vertikalSmall horizontal">
            <div class="cartItemContainer">
                <div v-for="(item, index) in shoppingcartStore.items" :key="index" class="vertikalSmall itemContainer"
                    style="display: flex;">

                    <div class="cartItem" style="width: auto; margin-top: 0%;">
                        <div>
                            <h3>{{ item.description }}</h3>
                        </div>
                        <div v-if="item.id != 9999999999" class="horizontal"
                            style="margin-bottom: 5px; margin-top: -5px; justify-content: space-between;">
                            <p style="margin-left: 20px;">Preis: {{ item.costItem.toFixed(2) }}€</p>
                            <p v-if="item.id != 9999998 && item.id != 20" style="margin-right: 20px;"> Länge: {{
                                item.length }}</p>
                            <div v-if="item.id == 9999998 || item.id == 20" class="dropdown">
                                <button class="dropdown-button" @click="toggleDropdown2(index)">
                                    Größe: {{ item.length }} </button>
                                <div class="dropdown-content" v-if="dropdownStates2[index]">
                                    <p @click="updateSize('S', index, item.key)">S</p>
                                    <p @click="updateSize('M', index, item.key)">M</p>
                                    <p @click="updateSize('L', index, item.key)">L</p>
                                </div>
                            </div>
                        </div>
                        <div v-if="item.id == 9999999999" class="horizontal"
                            style="margin-bottom: 5px; margin-top: -5px; justify-content: space-between; width: 100%; text-align: center;">
                            <p style="width: 100%; text-align: center;">Wert: {{ item.costItem.toFixed(2) }}€</p>
                        </div>
                        <div style="display: flex; justify-content: center;">
                            <button style="margin-left: 5px;" @click="removeCostItemAtIndex(item.key)">Löschen</button>
                            <div style="width: 5px;"></div>
                            <button v-if="item.id != 9999999999" @click="openEditor(index)" :disabled="!item.customized"
                                :style="item.customized ? '' : 'opacity: 0.5; cursor: not-allowed;'">
                                Bearbeiten
                            </button>
                            <div style="width: 5px;"></div>
                            <div v-if="item.id != 9999999999" class="dropdown">
                                <button class="dropdown-button" @click="toggleDropdown(index)">
                                    Menge: {{ item.itemCount }}
                                </button>
                                <div class="dropdown-content" v-if="dropdownStates[index]">
                                    <p @click="updateCount(1, item.key, index)">1</p>
                                    <p @click="updateCount(2, item.key, index)">2</p>
                                    <p @click="updateCount(3, item.key, index)">3</p>
                                </div>
                            </div>
                        </div>
                        <div style="height: 10px;"></div>
                    </div>

                    <div v-if="item.customized" class="image-container" style="height: 100px;">
                        <img v-for=" (dot, dotIndex) in item.allDots" :key="dotIndex"
                            :src="`/images/perlen/${dot.image}`" alt="Perle"
                            :style="{ width: `${(dot.sizeX * 40)}px`, height: `${(dot.sizeY * 40)}px` }" />
                    </div>
                    <div v-else-if="item.id === 9999998" class="imageContainer" style="padding: 5px;">
                        <div class="image-stack">
                            <NuxtImg @click="goToProduct(item.id)" :src="`/images/Generator/${item.generatorImages[0]}`"
                                alt="produkt Thunder Shirt" class="img" />
                            <NuxtImg @click="goToProduct(item.id)" :src="`/images/Generator/${item.generatorImages[1]}`"
                                alt="produkt Thunder Shirt" class="img" />
                            <NuxtImg @click="goToProduct(item.id)" :src="`/images/Generator/${item.generatorImages[2]}`"
                                alt="produkt Thunder Shirt" class="img" />
                        </div>
                    </div>
                    <div v-else class="imageContainer" style="padding: 5px;">
                        <NuxtImg @click="goToProduct(item.id)" class="borderBlack"
                            :src="`/images/produkte/${item.image[0]}`" :alt="`Produktbild ${item.description}`"
                            :placeholder="[140, 140]" width="140" height="140" />
                    </div>
                </div>
            </div>
            <div class="overviewContainer" v-if="shoppingcartStore.items.length > 0">
                <div style="min-height: 100%; margin-top: 0%; padding-left: 30px;" class="itemContainer">
                    <h2 class="center">Übersicht</h2>
                    <div class="horizontal linieBottom">
                        <p style="width: 50%;">Beschreibung</p>
                        <p style="width: 20%;">Anzahl</p>
                        <p style="width: 20%;">Preis</p>
                    </div>
                    <div v-for="(item, index) in shoppingcartStore.items" :key="index" class="horizontal">
                        <p style="width: 50%;">{{ item.description }}</p>
                        <p style="width: 20%; text-align: center;">{{ item.itemCount }}</p>
                        <p style="width: 20%;">{{ item.costItem }} €</p>
                    </div>
                    <div class="horizontal linieTopGrey" v-if="shoppingcartStore.voucherPercent != 0">
                        <p style="width: 50%;">Rabatt</p>
                        <p style="width: 20%; text-align: center;"></p>
                        <p style="width: 20%;">- {{ shoppingcartStore.voucherPercent }} %</p>
                    </div>
                    <div class="horizontal linieTopGrey">
                        <p style="width: 50%;">Versand</p>
                        <p style="width: 20%; text-align: center;"></p>
                        <p style="width: 20%;">{{ shoppingcartStore.shippingCost }} €</p>
                    </div>

                    <div>
                        <div v-if="false" class="horizontal linieTopGrey">
                            <p style="width: 50%;">MwSt.</p>
                            <p style="width: 20%;"></p>
                            <p style="width: 20%;">{{ (shoppingcartStore.allCost.toFixed(2) * 0.19).toFixed(2) }}€</p>
                        </div>
                        <div class="linieTop horizontal">
                            <p style="width: 50%;">Gesamt</p>
                            <p style="width: 20%;"></p>
                            <p style="width: 20%;">{{ shoppingcartStore.allCost.toFixed(2) }}€</p>
                        </div>
                    </div>


                    <div v-if="shoppingcartStore.shippingCost > 0">
                        <h3>Gratis versand ab 30€</h3>
                    </div>
                    <div v-if="true" class="center" style=" padding-right: 30px">

                        <button class="kasseBtn" @click="handleCheckout">
                            <p class="kasseTxt">ZUR KASSE</p>
                        </button>

                    </div>

                </div>
            </div>
        </div>
        <div style="margin-top: 10px; display: flex; justify-content: center; align-items: center;">
            <form @submit.prevent="applyVoucher()" class="horizontal">
                <input :maxlength="25" class="inputBtn" placeholder="Gutschein-Code eingeben" v-model="voucherCode" />
                <button class="buttonInput" type="submit">speichern</button>
            </form>
        </div>
    </div>
</template>

<script setup>
import { watch, ref, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { useShoppingcartStore } from '~/stores/shoppingcart';
import { useRouter } from 'vue-router';
import { useDotsStore } from '~/stores/dots';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, addDoc, updateDoc, query, where, getDocs } from 'firebase/firestore';
import { useNuxtApp } from '#imports';
import { useProductStore } from '~/stores/product';

const productStore = useProductStore();
const router = useRouter();
const dotsStore = useDotsStore();
const shoppingcartStore = useShoppingcartStore();
const activeUser = ref(false);
const { $auth, $firebaseFirestore } = useNuxtApp();
const selectedCount = ref(1);

const dropdownStates = ref({});
const dropdownStates2 = ref({});

const selectedCounts = ref([]);
const voucherCode = ref('');
const voucher = ref(null); // Hier wird das Ergebnis der Gutscheinprüfung gespeichert


const addVoucherAmount = async (amount, id) => {
    const newItem = {
        costItem: amount,
        description: 'Gutschein',
        image: ['gutschein.png'],
        id: 9999999999,
        closureType: id,
        itemCount: 1,
    };
    shoppingcartStore.addItemWithValidation(newItem);
    const itemIndex = shoppingcartStore.items.findIndex(item => item.id === 9999999999);
    shoppingcartStore.itemCount[itemIndex] = 1;
};






const applyVoucher = () => {
    if (voucherCode.value.trim() !== '') {
        checkVoucherCode(voucherCode.value);
    } else {
        alert('Bitte geben Sie einen Gutscheincode ein.');
    }

    voucherCode.value = '';
};

onAuthStateChanged($auth, (user) => {
    activeUser.value = user;
});

const toggleDropdown2 = (index) => {
    dropdownStates2.value[index] = !dropdownStates2.value[index];
};

const toggleDropdown = (index) => {
    dropdownStates.value[index] = !dropdownStates.value[index];
};

const updateCount = async (count, key, index) => {
    shoppingcartStore.changeCountByKey(count, key);
    dropdownStates.value[index] = false;
};

const updateSize = async (size, index, key) => {
    dropdownStates2.value[index] = false;
    shoppingcartStore.changeSize(key, size);
};

const saveOrder = async (paypalDetails, items, sale) => {
    let user = activeUser.value ? activeUser.value.uid : "noUser";

    // Helper function to remove undefined fields
    const removeUndefinedFields = (obj) => {
        Object.keys(obj).forEach(key => {
            if (obj[key] === undefined) {
                delete obj[key];
            } else if (typeof obj[key] === 'object' && !Array.isArray(obj[key])) {
                removeUndefinedFields(obj[key]);
            }
        });
    };

    const myObject = {
        processed: "no",
        Bestellnummer: paypalDetails.id,
        userId: user,
        item: items.map(item => {
            const cleanedItem = { ...item };
            removeUndefinedFields(cleanedItem);
            return cleanedItem;
        }),
        amount: shoppingcartStore.itemCount,
        paypalDetails: paypalDetails,
        timestamp: new Date().toISOString(),
    };

    removeUndefinedFields(myObject);

    shoppingcartStore.setPurchaseDetails(myObject, sale);

    const collectionRef = collection($firebaseFirestore, 'orders');

    try {
        const docRef = await addDoc(collectionRef, myObject);
        await updateDoc(docRef, { id: docRef.id });
    } catch (error) {
        console.error('Fehler beim Hinzufügen des Dokuments:', error);
    }
};


const openEditor = async (index) => {
    dotsStore.setDots(shoppingcartStore.items[index].allDots, shoppingcartStore.items[index].length, shoppingcartStore.items[index].closureType);
    router.push({ path: `/editor` });
};

const removeCostItemAtIndex = (key) => {
    shoppingcartStore.removeItemAtIndex(key);
};


const goToProduct = async (index) => {
    router.push({ path: `/product/` + index });
};

const handleClickOutside = (event) => {
    if (!event.target.closest('.dropdown-button') && !event.target.closest('.dropdown-content')) {
        Object.keys(dropdownStates.value).forEach(index => {
            dropdownStates.value[index] = false;
        });
        Object.keys(dropdownStates2.value).forEach(index => {
            dropdownStates2.value[index] = false;
        });
    }
};


onMounted(() => {
    shoppingcartStore.initializeCart();

    if (shoppingcartStore.itemCount) {
        selectedCounts.value = shoppingcartStore.itemCount;
    }
    shoppingcartStore.items.forEach((_, index) => {
        dropdownStates.value[index] = false;
    });

    document.addEventListener('click', handleClickOutside);
});

onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside);
});

import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe('pk_test_51QSziuRxbxOapuxiyKdyEUGbMsMR8zxipNu52n3nxj6tiEEmDxII3LeT6TyfHvslTW4pbWQR5k1mafp79J7Mv3Lm00D0pJutIU');



const handleCheckout = async () => {
    const shoppingCartStripe = shoppingcartStore.items
        .filter(item => item.id !== 9999999999) // Entferne Artikel mit id = 9999999999
        .map(item => ({
            costItem: item.costItem * 100,
            itemCount: item.itemCount,
            description: item.description,
        }));

    //const voucherCode = shoppingcartStore.voucherCode; // Annahme: Gutschein wird im Store gespeichert

    try {
        const stripe = await stripePromise;

        const response = await fetch("/api/create-checkout-session", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                items: shoppingCartStripe,
                shippingCost: shoppingcartStore.shippingCost * 100,
                voucherCode: shoppingcartStore.voucher, // Gutscheincode senden
            }),
        });

        if (!response.ok) {
            throw new Error("Fehler bei der Erstellung der Checkout-Session.");
        }

        const session = await response.json();
        console.log("Session ID:", session.id);

        const { error } = await stripe.redirectToCheckout({
            sessionId: session.id,
        });

        if (error) {
            console.error("Stripe-Fehler:", error.message);
        }
    } catch (error) {
        console.error("Fehler beim Checkout:", error);
    }
};


const checkVoucherCode = async (code) => {
    // Entfernen Sie den bestehenden Gutscheinartikel
    const existingVoucherIndex = shoppingcartStore.items.findIndex(item => item.id === 9999999999);
    if (existingVoucherIndex !== -1) {
        shoppingcartStore.removeItemAtIndex(shoppingcartStore.items[existingVoucherIndex].key);
    }

    shoppingcartStore.removeVoucher();


    try {
        // Sende die Anfrage an dein Backend oder Stripe-Server
        const response = await fetch('/api/verify-voucher', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ voucherCode: code }), // Code an das Backend schicken
        });

        // Überprüfe, ob die Antwort erfolgreich war
        if (!response.ok) {
            throw new Error("Fehler bei der Gutscheinprüfung.");
        }

        // Verarbeite die Antwort (z.B. JSON)
        const voucherData = await response.json();

        // Wenn der Gutschein erfolgreich ist, speichere ihn
        if (voucherData.valid) {
            // Hier kannst du das voucher-Objekt erstellen und speichern
            const voucher = {
                code: code,
                discount_amount: voucherData.amount / 100, // Beispiel: Rabattbetrag
                discount_percent: voucherData.percent, // Beispiel: Rabattbetrag
            };

            console.log('Voucher successfully applied:', voucher);

            if (voucher.discount_amount) {
                addVoucherAmount((-voucher.discount_amount), voucher.code)
            }
            else if (voucher.discount_percent) {
                shoppingcartStore.applyVoucher(voucher);
            }
            console.log("hier" + shoppingcartStore.voucher)
            console.log("hier" + shoppingcartStore.voucherPercent)


            // Füge den Gutschein in den Warenkorb ein (optional)
        } else {
            alert("Ungültiger Gutscheincode.");
        }
    } catch (error) {
        console.error("Fehler bei der Gutscheinanfrage:", error);
        alert("Es gab einen Fehler bei der Gutscheinprüfung. Bitte versuche es später erneut.");
    }
};

</script>

<style scoped lang="scss">
@import '~/style.scss';


.kasseBtn {
    width: 100%;
    margin-right: 300px;
    background-color: black;
    min-height: fit-content;
    font-size: 32px;
    margin-bottom: 10px;
}

.kasseBtn:hover {
    background-color: white;

}

.kasseTxt {
    color: white;
    margin-top: 5px;
    margin-bottom: 5px;
}

.kasseTxt:hover {
    color: black;
}

.image-stack {
    position: relative;
    width: 100px;
    height: 140px;
}

.img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100px;
    height: 140px;
    border: 2px solid black;
    border-radius: 5px;
}

.imageContainer {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.cartItem {
    min-width: 300px;
}

.cartItemContent {
    display: flex;
    justify-content: space-between;
}

.itemImage {
    max-width: 100px;
    /* Adjust the max-width as needed */
}

.paymantBox {
    display: flex;
    justify-content: center;
    /* Zentriert den Inhalt horizontal */
    width: 100%;
}

.linieBottom {
    border-bottom: 2px solid #000;
}

.linieTop {
    border-top: 2px solid #000;
}

.linieTopGrey {
    border-top: 2px solid #71817f;
}

.paymantBoxData {
    display: flex;
    justify-content: center;
    /* Zentriert den Inhalt horizontal */
    width: 100%;
    /* Stellt sicher, dass der Container die volle Breite einnimmt */
}

.center {
    text-align: center;
}

.frame {
    width: auto;
    padding: 10px 0;
    box-sizing: border-box;
    overflow: auto;
    white-space: nowrap;
    display: flex;
    margin-left: 10px;
    margin-right: 15px;
}

.inputVoucher::placeholder {
    /* Beispiel-Stile für den Placeholder */
    color: gray;
    font-family: inherit;
    font-size: inherit;
    text-align: center;
}

button {
    max-height: 28px;
    white-space: nowrap;
    /* Verhindert den Textumbruch im Button */
}

.cartItemContainer {
    width: 70%;
    height: fit-content;

    @media (max-width: 768px) {
        // Passt für Tablets und größere Geräte
        width: 100%;
        height: fit-content;

    }
}

.overviewContainer {
    width: 30%;
    margin-top: 38px;
    height: fit-content;

    @media (max-width: 768px) {
        // Passt für Tablets und größere Geräte
        width: 100%;
        height: fit-content;

    }
}
</style>
