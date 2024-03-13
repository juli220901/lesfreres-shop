<template>
    <div>
        <title>Warenkorb</title>
        <h1 class="center">Warenkorb</h1>
        <!-- Iteration über die einzelnen Kosten der Items und somit über alle Items im Warenkorb -->
        <div style="margin-top: 100px; margin-bottom: 150px;" v-if="shoppingcartStore.totalCost === 0">
            <p style="text-align: center;">Ihr warenkorb ist leer.</p>
        </div>
        <div v-for="(item, index) in shoppingcartStore.items" :key="index" class="itemContainer" style="display: flex;">

            <div class="cartItem" style="width: auto;">
                <div style="margin-bottom: 5px; margin-top: -5px;">
                    Preis: {{ item.costItem.toFixed(2) }}€
                </div>
                <div style=" display: flex;">
                    <button style="margin-left: 5px;" @click="removeCostItemAtIndex(index)">Löschen</button>
                    <div style="width: 5px;"></div>
                    <button @click="openEditor(index)">Bearbeiten</button>
                    <div style="width: 5px;"></div>

                    <div class="dropdown">
                        <button class="dropdown-button" @click="toggleDropdown(index)">
                            Menge: {{ selectedCounts[index] }}
                        </button>
                        <div class="dropdown-content" v-if="dropdownStates[index]">
                            <p @click="updateCount(1, index)">1</p>
                            <p @click="updateCount(2, index)">2</p>
                            <p @click="updateCount(3, index)">3</p>
                        </div>
                    </div>
                </div>
                <div style="height: 10px;"></div>
            </div>


            <div class="image-container" style="height: 100px;">
                <img v-for=" (dot, dotIndex) in item.allDots" :key="dotIndex" :src="`/images/perlen/${dot.image}`"
                    alt="Mein Bild"
                    :style="{ width: `${20 + (dot.length * 100)}px`, height: `${20 + (dot.length * 100)}px` }" />
            </div>


        </div>





        <h3 class="center">Gesamtkosten: {{ shoppingcartStore.totalCost.toFixed(2) }}€</h3>

        <div class="paymantBox" v-if="shoppingcartStore.totalCost != 0">
            <div class="paymantBoxData">
                <div id="paypal-button-container"></div>
            </div>
        </div>

    </div>
</template>

<script setup>
import { useShoppingcartStore } from '~/stores/shoppingcart';
import { useRouter } from 'vue-router';
import { useDotsStore } from '~/stores/dots';
import { ref, onMounted } from 'vue';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, addDoc, updateDoc } from 'firebase/firestore';
import { useNuxtApp } from '#imports';

const router = useRouter();
const dotsStore = useDotsStore();
const shoppingcartStore = useShoppingcartStore();
const price = ref(shoppingcartStore.totalCost);
const activeUser = ref(false);
const { $auth, $firebaseFirestore } = useNuxtApp();
const selectedCount = ref(1)
const dropdownOpen1 = ref(false);
const dropdownStates = ref({});
const selectedCounts = ref([])



onAuthStateChanged($auth, (user) => {
    activeUser.value = user;
});

const toggleDropdown1 = async () => {
    dropdownOpen1.value = !dropdownOpen1.value;
};

const toggleDropdown = (index) => {
    // Umschalten zwischen true und false für das spezifische Dropdown
    dropdownStates.value[index] = !dropdownStates.value[index];
};

const updateCount = async (count, index) => {
    selectedCounts.value[index] = count;
    // Schließe das Dropdown für das spezifische Item
    dropdownStates.value[index] = false;

    shoppingcartStore.setItemCount(selectedCounts.value)

    shoppingcartStore.calculateTotalCost()
};

const saveOrder = async (paypalDetails, items) => {
    let user = activeUser.value ? activeUser.value.uid : "noUser";
    const myObject = {
        processed: "no",
        userId: user,
        item: items,
        paypalDetails: paypalDetails,
    };

    shoppingcartStore.setPurchaseDetails(myObject);

    const collectionRef = collection($firebaseFirestore, 'orders');

    try {
        const docRef = await addDoc(collectionRef, myObject);
        await updateDoc(docRef, { id: docRef.id });
    } catch (error) {
        console.error('Fehler beim Hinzufügen des Dokuments:', error);
    }
};

const openEditor = async (index) => {
    dotsStore.setDots(shoppingcartStore.items[index].allDots, shoppingcartStore.items[index].length);
    router.push({ path: `/EditorPage` });
};

const removeCostItemAtIndex = (index) => {
    shoppingcartStore.removeItemAtIndex(index);

};

onMounted(() => {
    if (shoppingcartStore.itemCount) {
        selectedCounts.value = shoppingcartStore.itemCount
    }
    shoppingcartStore.items.forEach((_, index) => {
        dropdownStates.value[index] = false; // Initialisiere alle Dropdowns als geschlossen
        //selectedCounts.value[index] = 1; // Initialisiere alle Counts mit 1
    });

    if (window.paypal && shoppingcartStore.totalCost != 0) {
        window.paypal.Buttons({
            createOrder: (data, actions) => {
                return actions.order.create({
                    purchase_units: [{
                        amount: {
                            currency_code: "EUR", // oder eine andere Währung
                            value: price.value.toFixed(2), // der Gesamtwert aller Artikel
                            breakdown: {
                                item_total: { // Gesamtbetrag für alle Artikel
                                    currency_code: "EUR",
                                    value: price.value.toFixed(2)
                                }
                            }
                        },
                        items: shoppingcartStore.items.map(item => ({
                            name: item.description, // Name des Artikels
                            unit_amount: {
                                currency_code: "EUR",
                                value: item.costItem.toFixed(2) // Preis des einzelnen Artikels
                            },
                            quantity: 1 // Menge des Artikels
                        }))
                    }]
                });
            },

            onApprove: async (data, actions) => {
                const details = await actions.order.capture();
                saveOrder(details, shoppingcartStore.items);
                shoppingcartStore.removeAllItems();
                router.push('/PurchaseSuccesfullPage');
            },
            onError: (err) => {
                console.error("PayPal-Zahlungsfehler", err);
                alert("Ein Fehler ist aufgetreten: " + err.message);
            }
        }).render('#paypal-button-container');
    }
});
</script>

<style scoped lang="scss">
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
</style>