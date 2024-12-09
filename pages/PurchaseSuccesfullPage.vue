<template>
    <div class="purchase-success">
        <h1>Herzlichen Glückwunsch!</h1>
        <p>Ihre Zahlung war erfolgreich.</p>

        <div v-if="orderDetails">
            <h2>Bestelldetails</h2>
            <p><strong>Bestell-ID:</strong> {{ orderDetails.id }}</p>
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
    console.log("innnnn")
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
    console.log("hieeeerrr")
    console.log(data)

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
        // Anfrage an die API, um die Session-Daten von Stripe zu erhalten
        const response = await fetch(`/api/verify-checkout-session?session_id=${sessionId}`)
        const data = await response.json()

        if (data.status === 'paid') {
            // Wenn der Kauf erfolgreich war, zeige die Bestellinformationen
            orderDetails.value = {
                id: data.id,
                amount: (data.amount_total / 100).toFixed(2), // Betrag in EUR
                id_order: data.payment_intent_id
            }

            saveOrder(data)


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
.purchase-success {
    text-align: center;
    padding: 20px;
}

.purchase-success h1 {
    font-size: 2rem;
    color: green;
}

.purchase-success h2 {
    margin-top: 20px;
}

.purchase-success button {
    margin-top: 20px;
    padding: 10px 20px;
    background-color: #4CAF50;
    color: white;
    border: none;
    cursor: pointer;
}

.purchase-success button:hover {
    background-color: #45a049;
}
</style>