<template>
    <div>
        <h1 class="center">Warenkorb</h1>
        <!-- Iteration über die einzelnen Kosten der Items und somit über alle Items im Warenkorb -->
        <div style="margin-top: 100px; margin-bottom: 150px;" v-if="shoppingcartStore.items.length === 0">
            <p style="text-align: center;">Ihr Warenkorb ist leer.</p>
        </div>

        <div class="vertikalSmall horizontal">
            <div class="cartItemContainer">
                <CartItem v-for="(item, index) in shoppingcartStore.items" :key="index" :item="item" :index="index"
                    @remove="removeCostItemAtIndex" @edit="openEditor" @updateCount="updateCount"
                    @updateSize="updateSize" @goToProduct="goToProduct" />
            </div>
            <div class="overviewContainer" v-if="shoppingcartStore.items.length > 0">
                <div style="min-height: 100%; margin-top: 0%; padding-left: 30px;" class="itemContainer">
                    <h2 class="center">Übersicht</h2>
                    <div class="horizontal linieBottom">
                        <p style="width: 50%;">Beschreibung</p>
                        <p style="width: 20%;">Anzahl</p>
                        <p style="width: 25%; text-align: center;">Preis</p>
                    </div>
                    <div v-for="(item, index) in shoppingcartStore.items" :key="index" class="horizontal">
                        <p style="width: 50%;">{{ item.description }}</p>
                        <p style="width: 20%; text-align: center;">{{ item.itemCount }}</p>
                        <p style="width: 25%; text-align: center;">{{ item.costItem }} €</p>
                    </div>
                    <div class="horizontal linieTopGrey" v-if="shoppingcartStore.voucherPercent != 0">
                        <p style="width: 50%;">Rabatt</p>
                        <p style="width: 20%; text-align: center;"></p>
                        <p style="width: 25%; text-align: center;">- {{ shoppingcartStore.voucherPercent }} %</p>
                    </div>
                    <div class="horizontal linieTopGrey"
                        v-if="shoppingcartStore.useStoreCredit && storeCreditBalance > 0">
                        <p style="width: 50%;">Store Credit</p>
                        <p style="width: 20%; text-align: center;"></p>
                        <p style="width: 25%; text-align: center;" v-if="shoppingcartStore.voucherPercent != 0">- {{
                            Math.min(shoppingcartStore.allCostWithoutShippingSale * (1 -
                                (shoppingcartStore.voucherPercent / 100)), storeCreditBalance).toFixed(2) }} €</p>
                        <p style="width: 25%; text-align: center;" v-else>- {{
                            Math.min(shoppingcartStore.allCostWithoutShippingSale, storeCreditBalance).toFixed(2) }} €
                        </p>
                    </div>
                    <div class="horizontal linieTopGrey">
                        <p style="width: 50%;">Versand</p>
                        <p style="width: 20%; text-align: center;"></p>
                        <p style="width: 25%; text-align: center;">{{ shoppingcartStore.shippingCost }} €</p>
                    </div>

                    <div>
                        <div class="linieTop horizontal">
                            <p style="width: 50%;">Gesamt</p>
                            <p style="width: 20%;"></p>
                            <p style="width: 25%; text-align: center;">{{ shoppingcartStore.allCost.toFixed(2) }}€</p>
                        </div>
                    </div>


                    <div v-if="shoppingcartStore.shippingCost > 0">
                        <h3>Gratis versand ab 30€</h3>
                    </div>
                    <div class="center" style=" padding-right: 30px; display: flex; flex-direction: column; gap: 10px;">

                        <button v-if="config.public.isTest" class="kasseBtn" @click="handleCheckout">
                            <p class="kasseTxt">ZUR KASSE</p>
                        </button>

                    </div>

                </div>
            </div>
        </div>
        <div
            style="margin-top: 10px; display: flex; flex-direction: column; justify-content: center; align-items: center;">
            <form @submit.prevent="applyVoucher()" class="horizontal" style="margin: 0; gap: 0;">
                <input :maxlength="25" class="inputBtn"
                    style="border-top-right-radius: 0; border-bottom-right-radius: 0; border-right: none; margin: 0; outline: none; padding: 5px 10px;"
                    placeholder="Gutschein-Code eingeben" v-model="voucherCode" />
                <button class="buttonInput" type="submit"
                    style="border-top-left-radius: 0; border-bottom-left-radius: 0; margin: 0; padding: 5px 15px;">einlösen</button>
            </form>
            <div v-if="storeCreditBalance > 0" class="store-credit-toggle" style="margin-top: 15px;">
                <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; justify-content: center;">
                    <input type="checkbox" :checked="shoppingcartStore.useStoreCredit" @change="toggleStoreCredit" />
                    <span>{{ storeCreditBalance.toFixed(2) }}€ Store Credit einl&ouml;sen</span>
                </label>
            </div>
        </div>
    </div>
</template>

<script setup>
import { watch, ref, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { useShoppingcartStore } from '~/stores/shoppingcart';
import { useRouter } from 'vue-router';
import { useDotsStore } from '~/stores/dots';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, addDoc, updateDoc, query, where, getDocs, Firestore } from 'firebase/firestore';
import { useNuxtApp } from '#imports';
import { useProductStore } from '~/stores/product';
import CartItem from '~/components/cart/CartItem.vue';

const VOUCHER_ITEM_ID = 9999999999;

const productStore = useProductStore();
const router = useRouter();
const dotsStore = useDotsStore();
const shoppingcartStore = useShoppingcartStore();

useHead({
    title: 'Warenkorb | Les Freres - Deine Auswahl',
    meta: [
        {
            name: 'description',
            content: 'Überprüfe deine Auswahl im Warenkorb von Les Freres. Deine hochwertigen und individuellen Schmuckstücke warten auf dich.',
        },
    ],
});

const activeUser = ref(false);
const { $auth, $firebaseFirestore } = useNuxtApp();

const voucherCode = ref('');
const voucher = ref(null); // Hier wird das Ergebnis der Gutscheinprüfung gespeichert
const { trackEvent } = useTracking();

import { loadStripe } from '@stripe/stripe-js';
const config = useRuntimeConfig();

// Stripe Public Key aus der Konfiguration holen
const stripePromise = loadStripe(config.public.stripePublicKey);

const storeCreditBalance = ref(0);
const loadingStoreCredit = ref(false);

const fetchStoreCredits = async (uid) => {
    loadingStoreCredit.value = true;
    try {
        const response = await $fetch(`/api/user/store-credits?userId=${uid}`);
        const balance = response.balance || 0;
        storeCreditBalance.value = balance;
        shoppingcartStore.setStoreCreditAmount(balance);
    } catch (error) {
        console.error('Error fetching store credits:', error);
    } finally {
        loadingStoreCredit.value = false;
    }
};

const toggleStoreCredit = () => {
    shoppingcartStore.toggleStoreCredit(!shoppingcartStore.useStoreCredit);
};

const addVoucherAmount = async (amount, id) => {
    const newItem = {
        costItem: amount,
        description: 'Gutschein',
        image: ['gutschein.png'],
        id: VOUCHER_ITEM_ID,
        closureType: id,
        itemCount: 1,
    };
    shoppingcartStore.addItemWithValidation(newItem);
    const itemIndex = shoppingcartStore.items.findIndex(item => item.id === VOUCHER_ITEM_ID);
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

const updateCount = async (count, key, index) => {
    shoppingcartStore.changeCountByKey(count, key);
};

const updateSize = async (size, index, key) => {
    shoppingcartStore.changeSize(key, size);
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

onMounted(() => {
    shoppingcartStore.initializeCart();
    if ($auth) {
        onAuthStateChanged($auth, async (user) => {
            activeUser.value = user;
            if (user && user.emailVerified) {
                await fetchStoreCredits(user.uid);
            }
        });
    }
});


const handleCheckout = async () => {
    // 📊 Tracking: begin_checkout event
    trackEvent('begin_checkout', {
        ecommerce: {
            value: shoppingcartStore.allCost,
            currency: 'EUR',
            items: shoppingcartStore.items.map(item => ({
                item_id: String(item.id),
                item_name: item.description,
                price: item.costItem,
                quantity: item.itemCount ?? 1,
            }))
        }
    })

    try {
        const stripe = await stripePromise;
        // Nutze interne Nuxt Route anstelle von AWS Lambda
        const apiUrl = `/api/stripe/create-checkout`;

        const response = await fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                items: shoppingcartStore.items,
                voucherCode: shoppingcartStore.voucher, // Gutscheincode senden
                shippingCost: Math.round(shoppingcartStore.shippingCost * 100), // In Cent
                useStoreCredit: shoppingcartStore.useStoreCredit,
                userId: activeUser.value?.uid // User ID für Store Credit Prüfung
            }),
        });

        if (!response.ok) {
            let errorMsg = "Fehler bei der Erstellung der Checkout-Session.";
            try {
                const errData = await response.json();
                if (errData && errData.statusMessage) {
                    errorMsg = errData.statusMessage;
                } else if (errData && errData.message) {
                    errorMsg = errData.message;
                }
            } catch (e) {
                // Ignore parse errors from generic 500 HTML responses
            }
            throw new Error(`Server Error: ${errorMsg}`);
        }

        const session = await response.json();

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


const checkVoucherCode = async (inputVoucherCode) => {
    // Entfernen Sie den bestehenden Gutscheinartikel
    const existingVoucherIndex = shoppingcartStore.items.findIndex(item => item.id === VOUCHER_ITEM_ID);
    if (existingVoucherIndex !== -1) {
        shoppingcartStore.removeItemAtIndex(shoppingcartStore.items[existingVoucherIndex].key);
    }

    shoppingcartStore.removeVoucher();


    try {
        // Nutze interne Nuxt Route anstelle von AWS Lambda
        const apiUrl = `/api/stripe/validate-voucher`;

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ voucherCode: inputVoucherCode }),
        });

        // Überprüfe, ob die Antwort erfolgreich war
        if (!response.ok) {
            throw new Error("Fehler bei der Gutscheinprüfung.");
        }

        // Verarbeite die Antwort (z.B. JSON)
        const voucherData = await response.json();

        // Wenn der Gutschein erfolgreich ist, speichere ihn
        if (voucherData && voucherData.valid) {
            // Hier kannst du das voucher-Objekt erstellen und speichern
            const voucher = {
                code: inputVoucherCode,
                discount_amount: voucherData.amount ? voucherData.amount / 100 : null, // Rabattbetrag in EUR (war Cent)
                discount_percent: voucherData.percent, // Rabattprozent
            };

            if (voucher.discount_amount) {
                addVoucherAmount((-voucher.discount_amount), voucher.code);
                shoppingcartStore.applyVoucherCode(voucher.code);
            } else if (voucher.discount_percent) {
                shoppingcartStore.applyVoucher(voucher);
            }
        } else {
            alert("Ungültiger Gutscheincode.");
        }
    } catch (error) {
        console.error("Fehler bei der Gutscheinanfrage:", error);
        alert("Es gab einen Fehler bei der Gutscheinprüfung. Bitte versuche es später erneut.");
    }
};

const testCheckout = async () => {
    router.push({ path: '/PurchaseSuccesfullPage', query: { session_id: 'test_session' } });
};

</script>

<style scoped lang="scss">
@use '~/style.scss' as style;


.kasseBtn {
    width: 100%;
    background-color: black;
    height: auto;
    min-height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32px;
    margin-bottom: 10px;
    border: none;
    cursor: pointer;
}

.kasseBtn:hover {
    background-color: white;
}

.kasseBtn:hover .kasseTxt {
    color: black;
}

.kasseTxt {
    color: white;
    margin-top: 5px;
    margin-bottom: 5px;
}

/* Extracted redundant classes like .image-stack, .cartItem, .linie* */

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
