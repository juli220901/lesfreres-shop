<template>
    <div>
        <h1>Checkout</h1>
        <button @click="handleCheckout">Zahlen mit Stripe</button>
    </div>
</template>

<script setup>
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