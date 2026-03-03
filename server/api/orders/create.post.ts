import Stripe from 'stripe';
import admin from 'firebase-admin';
import serviceAccount from '~/scripts/credentials.json';

export default defineEventHandler(async (event) => {
    // Initialisiere Admin SDK, falls noch nicht geschehen
    if (!admin.apps.length) {
        try {
            admin.initializeApp({
                credential: admin.credential.cert(serviceAccount as admin.ServiceAccount)
            });
        } catch (initError: any) {
            console.error("Fehler bei der Firebase Admin Initialisierung:", initError);
            throw createError({
                statusCode: 500,
                statusMessage: "Konnte Firebase Admin nicht initialisieren.",
            });
        }
    }

    const db = admin.firestore();

    try {
        const body = await readBody(event);

        let customerInfo = null;

        // Versuche, Kundeninfos direkt von Stripe zu holen, wenn eine payment_intent_id vorhanden ist
        const paymentIntentId = body.stripeDetails?.payment_intent_id;
        if (paymentIntentId) {
            const config = useRuntimeConfig();
            if (config.stripeKey) {
                try {
                    const stripe = new Stripe(config.stripeKey, { apiVersion: '2025-02-24.acacia' });
                    // Hole PaymentIntent inklusive der neuesten Zahlung
                    const pi = await stripe.paymentIntents.retrieve(paymentIntentId, {
                        expand: ['latest_charge']
                    });

                    if (pi) {
                        // Präferenz: 1. Shipping von PaymentIntent (Web Checkout), 2. Billing Details von Latest Charge (iOS PaymentSheet)
                        const shipping = pi.shipping;
                        const charge = pi.latest_charge as Stripe.Charge | null;
                        const billing = charge?.billing_details;

                        if (shipping && shipping.address) {
                            customerInfo = {
                                name: shipping.name || billing?.name || '',
                                email: billing?.email || '',
                                address: {
                                    line1: shipping.address.line1 || '',
                                    line2: shipping.address.line2 || '',
                                    city: shipping.address.city || '',
                                    postal_code: shipping.address.postal_code || '',
                                    country: shipping.address.country || ''
                                }
                            };
                        } else if (billing && billing.address) {
                            customerInfo = {
                                name: billing.name || '',
                                email: billing.email || '',
                                address: {
                                    line1: billing.address.line1 || '',
                                    line2: billing.address.line2 || '',
                                    city: billing.address.city || '',
                                    postal_code: billing.address.postal_code || '',
                                    country: billing.address.country || ''
                                }
                            };
                        }
                    }
                } catch (stripeError) {
                    console.error("Fehler beim Abrufen der Stripe-Daten:", stripeError);
                    // Wir werfen hier keinen Fehler, damit die Bestellung trotzdem gespeichert wird, auch wenn Stripe-Fetch fehlschlägt
                }
            }
        }

        const orderData: any = {
            ...body,
            timestamp: admin.firestore.FieldValue.serverTimestamp() // Nutze Server-Zeit für Korrektheit
        };

        if (customerInfo) {
            orderData.customerInfo = customerInfo;
        }

        // Füge das Dokument zur orders Collection hinzu
        const docRef = await db.collection('orders').add(orderData);

        // Füge die ID zum Dokument hinzu (wie zuvor im Frontend)
        await docRef.update({ id: docRef.id });

        // Wenn ein Gutschein verwendet wurde, prüfe ob reuse === false. Wenn ja, markiere ihn als inaktiv (verbraucht)
        if (body.voucher) {
            const voucherQuery = await db.collection('vouchers').where('code', '==', body.voucher).get();

            if (!voucherQuery.empty) {
                const docSnap = voucherQuery.docs[0];
                if (!docSnap) return;
                const voucherData = docSnap.data();

                // Wir deaktivieren den Gutschein nur, wenn reuse false ist UND er noch aktiv war
                if (voucherData.reuse === false && voucherData.active !== false) {
                    await docSnap.ref.update({ active: false });
                    console.log(`Gutschein ${body.voucher} wurde erfolgreich deaktiviert.`);
                }
            }
        }

        return {
            success: true,
            id: docRef.id
        };
    } catch (error: any) {
        console.error("Fehler beim Speichern der Bestellung im Backend:", error);
        throw createError({
            statusCode: 500,
            statusMessage: "Fehler beim Speichern der Bestellung in Firebase.",
            data: error.message
        });
    }
});
