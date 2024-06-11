<template>
    <div>
        <title>Warenkorb</title>
        <h1 class="center">Warenkorb</h1>
        <!-- Iteration über die einzelnen Kosten der Items und somit über alle Items im Warenkorb -->
        <div style="margin-top: 100px; margin-bottom: 150px;" v-if="shoppingcartStore.items.length === 0">
            <p style="text-align: center;">Ihr warenkorb ist leer.</p>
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
                            <p v-if="item.id != 9999998" style="margin-right: 20px;"> Länge: {{ item.length }}</p>
                            <div v-if="item.id === 9999998" class="dropdown">
                                <button class="dropdown-button" @click="toggleDropdown2(index)">
                                    Größe: {{ item.length }} </button>
                                <div class="dropdown-content" v-if="dropdownStates2[index]">
                                    <p @click="updateSize('S', index)">S</p>
                                    <p @click="updateSize('M', index)">M</p>
                                    <p @click="updateSize('L', index)">L</p>
                                </div>
                            </div>


                        </div>
                        <div v-if="item.id === 9999999999" class="horizontal"
                            style="margin-bottom: 5px; margin-top: -5px; justify-content: space-between; width: 100%; text-align: center;">
                            <p style="width: 100%; text-align: center; ">Wert: {{
                                item.costItem.toFixed(2) }}€</p>

                        </div>
                        <div style=" display: flex; justify-content: center;">
                            <button style="margin-left: 5px;" @click="removeCostItemAtIndex(index)">Löschen</button>

                            <div style="width: 5px;"></div>
                            <button v-if="item.id != 9999999999" @click="openEditor(index)" :disabled="!item.customized"
                                :style="item.customized ? '' : 'opacity: 0.5; cursor: not-allowed;'">
                                Bearbeiten
                            </button>
                            <div style="width: 5px;"></div>

                            <div v-if="item.id != 9999999999" class="dropdown">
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


                    <div v-if="item.customized" class="image-container" style="height: 100px;">
                        <img v-for=" (dot, dotIndex) in item.allDots" :key="dotIndex"
                            :src="`/images/perlen/${dot.image}`" alt="Mein Bild"
                            :style="{ width: `${(dot.sizeX * 40)}px`, height: `${(dot.sizeY * 40)}px` }" />
                    </div>
                    <div v-else-if="item.id === 9999998" class="imageContainer" style="padding: 5px;">

                        <div class="image-stack">
                            <NuxtImg @click="goToProduct(item.id)" :src="`/images/Generator/${item.generatorImages[0]}`"
                                :alt="produkt" class="img" />
                            <NuxtImg @click="goToProduct(item.id)" :src="`/images/Generator/${item.generatorImages[1]}`"
                                :alt="produkt" class="img" />
                            <NuxtImg @click="goToProduct(item.id)" :src="`/images/Generator/${item.generatorImages[2]}`"
                                :alt="produkt" class="img" />
                        </div>


                    </div>
                    <div v-else class="imageContainer" style="padding: 5px;">
                        <NuxtImg @click="goToProduct(item.id)" class="borderBlack"
                            :src="`/images/produkte/${item.image[0]}`" :alt="produkt" :placeholder="[140, 140]"
                            width="140" height="140" />
                    </div>


                </div>
            </div>
            <div class="overviewContainer" v-if="shoppingcartStore.items[0]">
                <div style="min-height: 100%; margin-top: 0%; padding-left: 30px;" class="itemContainer">
                    <h2 class="center">Übersicht</h2>
                    <div class="horizontal linieBottom">
                        <p style="width: 50%;">Beschreibung</p>
                        <p style="width: 20%;">Anzahl</p>
                        <p style="width: 20%;">Preis</p>
                    </div>

                    <div v-for="(item, index) in shoppingcartStore.items" :key="index" class="horizontal">
                        <p style="width: 50%;">{{ item.description }}</p>
                        <p style="width: 20%; text-align: center;">{{ shoppingcartStore.itemCount[index] }}</p>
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
                            <p style="width: 50%;">Gesamt</p>
                            <p style="width: 20%;"></p>
                            <p style="width: 20%;">{{ shoppingcartStore.allCost.toFixed(2) }}€</p>
                        </div>
                    </div>

                    <div v-else class="linieTop horizontal">
                        <p style="width: 50%;">Gesamt</p>
                        <p style="width: 20%;"></p>
                        <p style="width: 20%;">{{ shoppingcartStore.allCost.toFixed(2) }}€</p>
                    </div>

                    <div v-if="shoppingcartStore.shippingCost > 0">
                        <h3>Gratis versand ab 30€</h3>
                    </div>

                    <div style="margin-top: 5%;" class="paymantBox" v-if="shoppingcartStore.items.length != 0">
                        <div class="paymantBoxData">
                            <div id="paypal-button-container"></div>
                        </div>
                    </div>
                </div>

            </div>
        </div>



        <div style="text-align: center; margin-top: 20px; margin-bottom: 20px;">
            <input style="text-align: center;" class="inputVoucher" v-model="voucherCode" :maxlength="20"
                placeholder="Gutschein-Code eingeben" type="text" @keyup.space.prevent @keyup.enter="applyVoucher" />
        </div>

    </div>
</template>

<script setup>
import { useShoppingcartStore } from '~/stores/shoppingcart';
import { useRouter } from 'vue-router';
import { useDotsStore } from '~/stores/dots';
import { ref, onMounted } from 'vue';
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
const selectedCount = ref(1)
const dropdownOpen1 = ref(false);
const dropdownOpen2 = ref(false);

const dropdownStates = ref({});
const dropdownStates2 = ref({});

const selectedCounts = ref([])
const voucherCode = ref('');


const addVoucherAmount = async (amount, id) => {
    // Stellen Sie sicher, dass die Menge für Gutscheine immer auf 1 gesetzt wird
    const newItem = {
        costItem: amount,
        description: 'Gutschein',
        image: ['product2.png'],
        id: 9999999999, // Eine eindeutige ID, die Sie verwenden, um Gutscheine zu identifizieren
        closureType: id,
    };
    shoppingcartStore.addItemWithValidation(newItem);
    // Aktualisieren Sie die Menge sofort nach dem Hinzufügen des Gutscheins
    const itemIndex = shoppingcartStore.items.findIndex(item => item.id === 9999999999);
    shoppingcartStore.itemCount[itemIndex] = 1; // Stellen Sie sicher, dass die Menge auf 1 gesetzt ist
};



const checkVoucherCode = async (code) => {

    // Prüfen, ob ein Item mit der ID 999999999 im Array vorhanden ist
    if (shoppingcartStore.items.some(item => item.id === 9999999999)) {
        // Führen Sie hier den Code aus, der ausgeführt werden soll, wenn das Item gefunden wird
    } else {


        // Referenz zur 'vouchers'-Sammlung
        const vouchersRef = collection($firebaseFirestore, 'vouchers');

        // Erstelle eine Abfrage, um nach dem Gutscheincode zu suchen, der aktiv ist
        const q = query(vouchersRef, where("code", "==", code), where("active", "==", true));

        try {
            // Führe die Abfrage aus
            const querySnapshot = await getDocs(q);
            if (querySnapshot.empty) {
                // Kein Dokument gefunden oder Gutscheincode nicht aktiv
                console.log('Ungültiger oder inaktiver Gutscheincode');
            } else {
                const doc = querySnapshot.docs[0]; // Nehme das erste Dokument aus der Abfrage


                console.log(shoppingcartStore.voucher.salePercent)


                if (doc.data().value === 'percent') {
                    shoppingcartStore.setVoucher(doc.data())
                    console.log("test2")

                } else if (shoppingcartStore.voucher.salePercent === 0) {
                    console.log("test3")

                    // Angenommen, doc.data() gibt ein Objekt zurück mit den Eigenschaften sale und code
                    const codeFromDoc = doc.data().code;
                    const saleFromDoc = -doc.data().sale;

                    // Überprüfe, ob das Array mindestens ein Item mit diesem code als closureType enthält
                    const codeExists = shoppingcartStore.items.some(item => item.closureType === codeFromDoc);

                    if (!codeExists) {
                        // Wenn der code noch nicht existiert, führe addVoucherAmount aus
                        console.log("Code nicht gefunden, Voucher wird hinzugefügt.");
                        addVoucherAmount(saleFromDoc, codeFromDoc);
                    } else {
                        // Wenn der code bereits existiert, tue nichts
                        console.log("Code bereits vorhanden, keine Aktion notwendig.");
                    }



                }



                console.log('Der Gutscheincode wurde erfolgreich angewendet!');
                // Hier können Sie Logik zum Anwenden des Gutscheincodes hinzufügen,
                // z.B. Rabatt auf den Gesamtbetrag anwenden
            }
        } catch (error) {
            console.error("Fehler bei der Gutscheincodesuche:", error);
        }
    }
};



const applyVoucher = () => {
    // Hier Logik zur Überprüfung und Anwendung des Gutscheincodes einfügen
    console.log('Eingegebener Gutscheincode:', voucherCode.value);

    if (voucherCode.value.trim() !== '') {
        checkVoucherCode(voucherCode.value);
    } else {
        alert('Bitte geben Sie einen Gutscheincode ein.');
    }

    voucherCode.value = null;
};




onAuthStateChanged($auth, (user) => {
    activeUser.value = user;
});


const toggleDropdown2 = (index) => {
    dropdownStates2.value[index] = !dropdownStates2.value[index];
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

const updateSize = async (size, index) => {
    console.log("test")
    // Schließe das Dropdown für das spezifische Item
    dropdownStates2.value[index] = false;

    shoppingcartStore.changeSize(index, size)

    console.log(shoppingcartStore.items[0])

};

const saveOrder = async (paypalDetails, items, sale) => {
    let user = activeUser.value ? activeUser.value.uid : "noUser";
    const myObject = {
        processed: "no",
        userId: user,
        item: items,
        amount: shoppingcartStore.itemCount,
        paypalDetails: paypalDetails,
    };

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
    router.push({ path: `/editor/${shoppingcartStore.items[index].length}` });
};

const removeCostItemAtIndex = (index) => {
    shoppingcartStore.removeItemAtIndex(index);

};


const deactivateVoucher = async (code) => {
    const vouchersRef = collection($firebaseFirestore, 'vouchers');
    const q = query(vouchersRef, where("code", "==", code), where("reuse", "==", false));

    try {
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
            const doc = querySnapshot.docs[0]; // Nehme das erste Dokument aus der Abfrage
            const voucherRef = doc.ref;

            // Aktualisiere den 'active'-Status des Gutscheins auf false
            await updateDoc(voucherRef, {
                active: false
            });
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
}



onMounted(() => {
    if (shoppingcartStore.itemCount) {
        selectedCounts.value = shoppingcartStore.itemCount
    }
    shoppingcartStore.items.forEach((_, index) => {
        dropdownStates.value[index] = false; // Initialisiere alle Dropdowns als geschlossen
        //selectedCounts.value[index] = 1; // Initialisiere alle Counts mit 1
    });


    if (window.paypal && shoppingcartStore.items.length != 0) {
        window.paypal.Buttons({
            createOrder(data, actions) {
                let itemsPayload = shoppingcartStore.items
                    .filter(item => item.id !== 9999999999) // Filter out non-relevant items
                    .map((item, index) => {
                        const discountedPrice = item.costItem - (item.costItem * shoppingcartStore.voucher.sale);

                        return {
                            name: item.description,
                            unit_amount: {
                                currency_code: "EUR",
                                value: discountedPrice.toFixed(2)
                            },
                            quantity: shoppingcartStore.itemCount[index],
                            description: item.length
                        };
                    });

                // Calculate the sum of all item totals
                const calculatedItemTotal = itemsPayload.reduce((total, item) => {
                    return total + (item.unit_amount.value * item.quantity);
                }, 0);


                return actions.order.create({
                    purchase_units: [{
                        amount: {
                            currency_code: "EUR",
                            value: shoppingcartStore.allCost.toFixed(2), // Total cost including discounts and shipping
                            breakdown: {
                                item_total: {
                                    currency_code: "EUR",
                                    value: calculatedItemTotal.toFixed(2) // Use the calculated total instead of the potentially incorrect stored value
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
    }


});
</script>

<style scoped lang="scss">
@import '~/style.scss';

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


.inputVoucher {
    font-family: inherit;
    /* Erbt die Schriftart des Elternelements */
    /* Erbt die Schriftgröße des Elternelements */
    background-color: $button-select-input-color;
    border: 2px solid black;
    border-radius: 5px;
    font-size: 18px;
    margin-left: 10px;
    margin-right: 10px;
    height: 25px;
    width: 300px;
    color: black;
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