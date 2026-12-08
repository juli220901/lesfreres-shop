<template>
    <div class="purchase-success center">
        <h1 style="margin-top: 30px;">Herzlichen Glückwunsch!</h1>
        <p>Ihre Zahlung war erfolgreich!</p>

        <div v-if="orderDetails" style="margin-top: 60px;">
            <h2>Bestelldetails</h2>
            <p><strong>Bestell-ID:</strong> {{ orderDetails.id_order }}</p>

            <p><strong>Gesamtbetrag:</strong> {{ orderDetails.amount }} EUR</p>
        </div>

        <button @click="redirectHome">Zurück zur Startseite</button>

    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useShoppingcartStore } from '~/stores/shoppingcart';
import { onAuthStateChanged } from 'firebase/auth';
const { $auth, $firebaseFirestore } = useNuxtApp();
import { collection, addDoc, updateDoc, query, where, getDocs } from 'firebase/firestore';


const shoppingcartStore = useShoppingcartStore();
const activeUser = ref(false);
const { trackEvent } = useTracking();


// Reaktive Variablen
const orderDetails = ref(null)
const route = useRoute()
const router = useRouter()

const saveOrder = async (data) => {
    let user = activeUser.value ? activeUser.value.uid : "noUser";
    const items = shoppingcartStore.items

    // Helper function to remove undefined fields
    const removeUndefinedFields = (obj) => {
        if (!obj) return;
        Object.keys(obj).forEach(key => {
            if (obj[key] === undefined) {
                delete obj[key];
            } else if (typeof obj[key] === 'object' && !Array.isArray(obj[key]) && obj[key] !== null) {
                removeUndefinedFields(obj[key]);
            }
        });
    };

    const myObject = {
        processed: "no",
        Bestellnummer: data.id_order,
        userId: user,
        item: items.map(item => {
            const cleanedItem = { ...item };
            removeUndefinedFields(cleanedItem);
            return cleanedItem;
        }),
        amount: shoppingcartStore.itemCount,
        voucher: data.metadata?.voucherCode || null,
        voucherPercent: data.metadata?.voucherPercent ? Number(data.metadata.voucherPercent) : null,
        voucherSale: data.metadata?.voucherSale ? Number(data.metadata.voucherSale) : null,
        shipping_cost: data.shipping_cost?.amount_total ? data.shipping_cost.amount_total / 100 : 0,
        stripeDetails: data,
        timestamp: new Date().toISOString(),
    };

    removeUndefinedFields(myObject);

    try {
        await $fetch('/api/orders/create', {
            method: 'POST',
            headers: await authHeaders(),
            body: myObject
        });

        console.log('Order successfully saved to the database!');
        // Assuming dotsStore is defined elsewhere or will be added.
        // await dotsStore.resetStore(); 
        // The original deleteCart() is called after the try/catch block.
        // If shoppingcartStore.removeAllItems() is meant to be part of the success path,
        // it should be here or deleteCart() should be called here.
        // For now, keeping deleteCart() outside as per original structure.
    } catch (e) {
        console.error('Fehler beim Hinzufügen des Dokuments: ', e);
    }

    deleteCart()

};


const deleteCart = async () => {
    shoppingcartStore.removeVoucher()
    shoppingcartStore.removeAllItems()
    shoppingcartStore.calculateTotalCost()
}


// Beim Laden der Seite
onMounted(async () => {
    const sessionId = route.query.session_id

    // 🔐 Sicherstellen, dass der Login-Status geladen ist, bevor wir speichern
    await new Promise((resolve) => {
        const unsubscribe = onAuthStateChanged($auth, (user) => {
            activeUser.value = user;
            unsubscribe();
            resolve();
        });
    });

    if (!sessionId) {
        router.push('/')
        return
    }

    if (sessionId === 'test_session') {
        const dummyData = {
            status: 'paid',
            id: 'cs_test_123',
            amount_total: Math.round(shoppingcartStore.allCost * 100) || 5000,
            payment_intent_id: "pi_TEST_" + Math.random().toString(36).substring(7),
            customer_details: {
                name: "Test User",
                email: "test@example.com",
                address: {
                    line1: "Teststrasse 1",
                    city: "Teststadt",
                    postal_code: "12345",
                    country: "DE"
                }
            }
        };

        orderDetails.value = {
            id: dummyData.id,
            amount: (dummyData.amount_total / 100).toFixed(2), // Betrag in EUR
            id_order: dummyData.payment_intent_id
        };

        // 📊 Tracking: purchase event (before saveOrder clears the cart)
        trackEvent('purchase', {
            ecommerce: {
                transaction_id: dummyData.payment_intent_id,
                value: (dummyData.amount_total / 100).toFixed(2),
                currency: 'EUR',
                items: shoppingcartStore.items.map(item => ({
                    item_id: String(item.id),
                    item_name: item.description,
                    price: item.costItem,
                    quantity: item.itemCount ?? 1,
                }))
            }
        })
        // 🛒 Bestellung in Firestore speichern
        saveOrder(dummyData);
        return;
    }

    try {
        // Anfrage an die interne API, um die Session-Daten von Stripe zu erhalten
        const response = await fetch(`/api/stripe/verify-checkout?session_id=${sessionId}`)

        // Error handling if response is not ok
        if (!response.ok) {
            console.error('API Error:', await response.text())
            router.push('/error')
            return
        }

        const data = await response.json()

        // Nuxt gibt die Properties direkt im Body zurück
        if (data && data.status === 'paid') {
            orderDetails.value = {
                id: data.id,
                amount: (data.amount_total / 100).toFixed(2), // Betrag in EUR
                id_order: data.payment_intent_id
            }

            // 📊 Tracking: purchase event (before saveOrder clears the cart)
            trackEvent('purchase', {
                ecommerce: {
                    transaction_id: data.payment_intent_id,
                    value: (data.amount_total / 100).toFixed(2),
                    currency: 'EUR',
                    items: shoppingcartStore.items.map(item => ({
                        item_id: String(item.id),
                        item_name: item.description,
                        price: item.costItem,
                        quantity: item.itemCount ?? 1,
                    }))
                }
            })
            // 🛒 Bestellung in Firestore speichern
            saveOrder(data)


        } else {
            router.push('/error')
        }
    } catch (error) {
        console.error('Fehler beim Abrufen der Bestellinformationen:', error)
        router.push('/error')
    }
});


// Zurück zur Startseite
const redirectHome = () => {
    router.push('/')
}
</script>

<style scoped>
.center {
    text-align: center;
    height: 100%;
    margin-bottom: 25%;
}
</style>