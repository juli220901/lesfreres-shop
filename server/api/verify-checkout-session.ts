import Stripe from 'stripe';

const stripeKey = process.env.STRIPE_TEST || "";


const stripe = new Stripe(stripeKey, {
    apiVersion: '2024-11-20.acacia',
});

export default defineEventHandler(async (event) => {
    const { session_id } = getQuery(event)

    if (!session_id || typeof session_id !== 'string') {
        throw createError({ statusCode: 400, message: 'Ungültige oder fehlende Session-ID.' })
    }

    try {
        const session = await stripe.checkout.sessions.retrieve(session_id);

        // Wenn die Zahlung erfolgreich war
        if (session.payment_status === 'paid') {
            return {
                status: 'paid',
                id: session.id,  // Die Checkout-Session ID
                amount_total: session.amount_total,  // Der Gesamtbetrag
                payment_intent_id: session.payment_intent,  // Die ID des PaymentIntents
            }
        } else {
            throw new Error('Zahlung nicht erfolgreich');
        }
    } catch (error) {
        console.error('Fehler beim Abrufen der Session:', error)
        return { error: 'Fehler beim Abrufen der Session.' }
    }
})
