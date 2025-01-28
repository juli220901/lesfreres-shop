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


// Reaktive Variablen
const orderDetails = ref(null)
const route = useRoute()
const router = useRouter()

onAuthStateChanged($auth, (user) => {
    activeUser.value = user;
});

const saveOrder = async (data) => {
    let user = activeUser.value ? activeUser.value.uid : "noUser";
    const items = shoppingcartStore.items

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
        Bestellnummer: data.id_order,
        userId: user,
        item: items.map(item => {
            const cleanedItem = { ...item };
            removeUndefinedFields(cleanedItem);
            return cleanedItem;
        }),
        amount: shoppingcartStore.itemCount,
        paypalDetails: data,
        timestamp: new Date().toISOString(),
    };

    removeUndefinedFields(myObject);

    const collectionRef = collection($firebaseFirestore, 'orders');

    try {
        const docRef = await addDoc(collectionRef, myObject);
        await updateDoc(docRef, { id: docRef.id });
    } catch (error) {
        console.error('Fehler beim Hinzufügen des Dokuments:', error);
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

    if (!sessionId) {
        // Falls keine session_id in der URL ist, zurück zur Startseite
        router.push('/')
        return
    }

    try {
        // !! ändern bei prod !!
        const stage = 'test'; // Oder 'prod', je nach Umgebung
        // Anfrage an die API, um die Session-Daten von Stripe zu erhalten
        const response = await fetch(`https://9jl6mbbgjk.execute-api.eu-north-1.amazonaws.com/test/verify-checkout?session_id=${sessionId}&stage=${stage}`)
        const data = await response.json()

        if (data.status === 'paid') {
            // Wenn der Kauf erfolgreich war, zeige die Bestellinformationen
            orderDetails.value = {
                id: data.id,
                amount: (data.amount_total / 100).toFixed(2), // Betrag in EUR
                id_order: data.payment_intent_id
            }

            saveOrder(data)

            // Google Ads Conversion Tracking
            const gtag = useGtag();
            if (gtag?.gtag) {
                gtag.gtag('event', 'conversion', {
                    'send_to': 'AW-16634316051/S28UCJ-ZpZYaEJOK7vs9',
                    'value': parseFloat(orderDetails.value.amount),
                    'currency': 'EUR',
                    'transaction_id': orderDetails.value.id_order,
                    'event_callback': function () {
                        console.log('Google Ads Purchase Conversion erfolgreich gesendet!');
                    }
                });
            } else {
                console.error("Google Ads gtag() nicht gefunden!");
            }


        } else {
            // Andernfalls zur Fehlerseite umleiten oder eine Nachricht anzeigen
            router.push('/error')
        }
    } catch (error) {
        console.error('Fehler beim Abrufen der Bestellinformationen:', error)
        router.push('/error')
    }
})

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