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
                    <div class="horizontal">
                        <p style="width: 50%;">Versand</p>
                        <p style="width: 20%; text-align: center;"></p>
                        <p style="width: 20%;">{{ shoppingcartStore.shippingCost }} €</p>
                    </div>
                    <div v-if="shoppingcartStore.voucher.sale != 0">
                        <div class="horizontal linieTop">
                            <p style="width: 50%;">Rabatt</p>
                            <p style="width: 20%;">{{ shoppingcartStore.voucher.salePercent }}%</p>
                            <p style="width: 20%;">{{ (shoppingcartStore.allCostWithoutShipping -
                                shoppingcartStore.allCostWithoutShippingSale).toFixed(2) }} €</p>
                        </div>
                        <div class="horizontal linieTopGrey">
                            <p style="width: 50%;">MwSt.</p>
                            <p style="width: 20%;"></p>
                            <p style="width: 20%;">{{ (shoppingcartStore.allCost.toFixed(2) * 0.19).toFixed(2) }}€</p>
                        </div>
                        <div class="horizontal linieTopGrey">
                            <p style="width: 50%;">Gesamt</p>
                            <p style="width: 20%;"></p>
                            <p style="width: 20%;">{{ shoppingcartStore.allCost.toFixed(2) }}€</p>
                        </div>
                    </div>
                    <div v-else>
                        <div class="horizontal linieTopGrey">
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
                    <div v-if="true">
                        <div style="margin-top: 5%;" class="paymantBox" v-if="shoppingcartStore.items.length > 0">
                            <div class="paymantBoxData">
                                <div id="paypal-button-container"></div>
                                <button @click="handleCheckout">Zahlen mit Stripe</button>

                            </div>
                        </div>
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

const checkVoucherCode = async (code) => {
    // Entfernen Sie den bestehenden Gutscheinartikel
    const existingVoucherIndex = shoppingcartStore.items.findIndex(item => item.id === 9999999999);
    if (existingVoucherIndex !== -1) {
        shoppingcartStore.removeItemAtIndex(shoppingcartStore.items[existingVoucherIndex].key);
    }

    // Entfernen Sie den bestehenden Prozentgutschein
    if (shoppingcartStore.voucher.code) {
        shoppingcartStore.clearVoucher();
    }

    const vouchersRef = collection($firebaseFirestore, 'vouchers');
    const q = query(vouchersRef, where("code", "==", code), where("active", "==", true));

    try {
        const querySnapshot = await getDocs(q);
        if (querySnapshot.empty) {
            console.log('Ungültiger oder inaktiver Gutscheincode');
        } else {
            const doc = querySnapshot.docs[0];

            if (doc.data().value === 'percent') {
                shoppingcartStore.setVoucher(doc.data());
            } else if (shoppingcartStore.voucher.salePercent === 0) {
                const codeFromDoc = doc.data().code;
                const saleFromDoc = -doc.data().sale;

                const codeExists = shoppingcartStore.items.some(item => item.closureType === codeFromDoc);

                if (!codeExists) {
                    addVoucherAmount(saleFromDoc, codeFromDoc);
                }
            }

            console.log('Der Gutscheincode wurde erfolgreich angewendet!');
        }
    } catch (error) {
        console.error("Fehler bei der Gutscheincodesuche:", error);
    }
};

const applyVoucher = () => {
    console.log(voucherCode.value);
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

const deactivateVoucher = async (code) => {
    const vouchersRef = collection($firebaseFirestore, 'vouchers');
    const q = query(vouchersRef, where("code", "==", code), where("reuse", "==", false));

    try {
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
            const doc = querySnapshot.docs[0];
            const voucherRef = doc.ref;

            await updateDoc(voucherRef, { active: false });
            console.log('Gutschein erfolgreich deaktiviert.');
        } else {
            console.log('Gutscheincode nicht gefunden oder bereits deaktiviert.');
        }
    } catch (error) {
        console.error("Fehler beim Deaktivieren des Gutscheins:", error);
    }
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

const initializePaypalButtons = () => {
    if (!window.paypal || !shoppingcartStore.items.length) return;

    nextTick(() => {
        const paypalContainer = document.getElementById('paypal-button-container');
        paypalContainer.innerHTML = ''; // Clear the container before rendering the new button

        window.paypal.Buttons({
            createOrder(data, actions) {
                let itemsPayload = shoppingcartStore.items
                    .filter(item => item.id !== 9999999999)
                    .map((item, index) => {
                        const discountedPrice = item.costItem - (item.costItem * shoppingcartStore.voucher.sale);

                        return {
                            name: item.description,
                            unit_amount: {
                                currency_code: "EUR",
                                value: discountedPrice.toFixed(2)
                            },
                            quantity: item.itemCount,
                            description: item.length
                        };
                    });

                const calculatedItemTotal = itemsPayload.reduce((total, item) => {
                    return total + (item.unit_amount.value * item.quantity);
                }, 0);

                return actions.order.create({
                    purchase_units: [{
                        amount: {
                            currency_code: "EUR",
                            value: shoppingcartStore.allCost.toFixed(2),
                            breakdown: {
                                item_total: {
                                    currency_code: "EUR",
                                    value: calculatedItemTotal.toFixed(2)
                                },
                                shipping: {
                                    currency_code: "EUR",
                                    value: shoppingcartStore.shippingCost.toFixed(2)
                                },
                                discount: {
                                    currency_code: "EUR",
                                    value: shoppingcartStore.discountAmount.toFixed(2)
                                }
                            }
                        },
                        items: itemsPayload
                    }]
                });
            },
            onApprove: async (data, actions) => {
                const details = await actions.order.capture();
                saveOrder(details, shoppingcartStore.items, shoppingcartStore.voucher.sale);
                deactivateVoucher(shoppingcartStore.voucher.code);
                shoppingcartStore.items.forEach((item) => {
                    if (item.id === 9999999999) {
                        deactivateVoucher(item.closureType);
                    }
                });

                shoppingcartStore.removeAllItems();
                router.push('/PurchaseSuccesfullPage');
            },
            onError: (err) => {
                console.error("PayPal-Zahlungsfehler", err);
                alert("Ein Fehler ist aufgetreten: " + err.message);
            },
            shipping: {
                address: {
                    country_code: 'DE'
                }
            },
        }).render('#paypal-button-container');
    });
};

onMounted(() => {
    shoppingcartStore.initializeCart();

    if (shoppingcartStore.itemCount) {
        selectedCounts.value = shoppingcartStore.itemCount;
    }
    shoppingcartStore.items.forEach((_, index) => {
        dropdownStates.value[index] = false;
    });

    initializePaypalButtons();

    document.addEventListener('click', handleClickOutside);
});

onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside);
});

watch(
    () => shoppingcartStore.items.length,
    (newLength) => {
        if (newLength > 0) {
            initializePaypalButtons();
        }
    }
);
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe('pk_test_51QSziuRxbxOapuxiyKdyEUGbMsMR8zxipNu52n3nxj6tiEEmDxII3LeT6TyfHvslTW4pbWQR5k1mafp79J7Mv3Lm00D0pJutIU');

const handleCheckout = async () => {
    try {
        const stripe = await stripePromise;

        // Anfrage an dein Backend, um eine Checkout-Session zu erstellen
        const response = await fetch('/api/create-checkout-session', { method: 'POST' });
        const session = await response.json();

        console.log(session)

        // Leite den Benutzer zu Stripe Checkout weiter
        const { error } = await stripe.redirectToCheckout({ sessionId: session.id });

        if (error) {
            console.error(error.message);
        }
    } catch (error) {
        console.error('Fehler im Event-Handler:', error);
    }
};
</script>

<style scoped lang="scss">
@import '~/style.scss';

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

    @media (max-width: 768px) {
        // Passt für Tablets und größere Geräte
        width: 100%;
    }
}

.overviewContainer {
    width: 30%;
    margin-top: 38px;

    @media (max-width: 768px) {
        // Passt für Tablets und größere Geräte
        width: 100%;
    }
}
</style>
