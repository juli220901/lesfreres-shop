import Stripe from 'stripe';

export default defineEventHandler(async (event) => {
    // 1. Hole Stripe Stage aus der Runtime Config
    const config = useRuntimeConfig();
    const stage = config.public.stripeStage; // 'test' oder 'prod'

    // Stripe-Schlüssel abhängig vom Stage
    const stripeKey = stage === 'prod' ? config.stripeLiveKey : config.stripeTestKey;

    // Fehler werfen, falls Key fehlt
    if (!stripeKey) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Stripe Secret Key ist nicht konfiguriert.',
        });
    }

    const stripe = new Stripe(stripeKey, {
        apiVersion: '2025-02-24.acacia',
    });

    try {
        // Extrahiere die Session-ID aus den Query-Parametern
        const queryParams = getQuery(event);
        const session_id = queryParams.session_id as string;

        if (!session_id || typeof session_id !== 'string') {
            throw createError({
                statusCode: 400,
                statusMessage: 'Ungültige oder fehlende Session-ID.',
            });
        }

        // Rufe die Stripe-Session ab
        const session = await stripe.checkout.sessions.retrieve(session_id);

        if (session.payment_status === 'paid') {
            return {
                status: 'paid',
                id: session.id, // Die Checkout-Session ID
                amount_total: session.amount_total, // Der Gesamtbetrag
                shipping_cost: session.shipping_cost, // Versandkosten
                payment_intent_id: session.payment_intent, // Die ID des PaymentIntents
                metadata: session.metadata || {}, // Metadata mitgeben
            };
        } else {
            throw createError({
                statusCode: 400,
                statusMessage: 'Zahlung nicht erfolgreich.',
            });
        }
    } catch (error: any) {
        console.error('Fehler beim Abrufen der Session:', error);

        throw createError({
            statusCode: 500,
            statusMessage: 'Fehler beim Abrufen der Session.',
            data: error,
        });
    }
});
