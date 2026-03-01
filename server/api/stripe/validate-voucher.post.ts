import Stripe from 'stripe';
import admin from 'firebase-admin';
import { readFileSync } from 'fs';
import { resolve } from 'path';

export default defineEventHandler(async (event) => {
    const config = useRuntimeConfig();
    const stage = config.public.stripeStage;
    const stripeKey = stage === 'prod' ? config.stripeLiveKey : config.stripeTestKey;

    if (!stripeKey) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Stripe Secret Key ist nicht konfiguriert.',
        });
    }

    const stripe = new Stripe(stripeKey, {
        apiVersion: '2025-02-24.acacia',
    });

    // Initialisiere Admin SDK, falls noch nicht geschehen
    if (!admin.apps.length) {
        try {
            const serviceAccountPath = resolve(process.cwd(), 'scripts/credentials.json');
            const serviceAccount = JSON.parse(readFileSync(serviceAccountPath, 'utf8'));
            admin.initializeApp({
                credential: admin.credential.cert(serviceAccount)
            });
        } catch (initError: any) {
            console.error("Firebase Admin Initialisierung fehlgeschlagen:", initError);
        }
    }

    const db = admin.firestore();

    try {
        const body = await readBody(event);
        const { voucherCode } = body;

        if (!voucherCode) {
            throw createError({ statusCode: 400, statusMessage: 'Gutscheincode fehlt.' });
        }

        const querySnapshot = await db.collection('vouchers').where('code', '==', voucherCode).get();

        if (!querySnapshot.empty) {
            const firstDoc = querySnapshot.docs[0];
            if (!firstDoc) throw createError({ statusCode: 404, statusMessage: 'Gutscheincode-Datenfehler.' });
            const data = firstDoc.data();

            if (data.active) {
                const isPercent = data.value === 'percent';
                return {
                    valid: true,
                    percent: isPercent ? (data.salePercent ? parseFloat(data.salePercent) : data.sale * 100) : null,
                    amount: !isPercent && data.sale ? data.sale * 100 : null, // in Cent umrechnen!
                    currency: 'eur',
                };
            } else {
                throw createError({
                    statusCode: 400,
                    statusMessage: 'Der Gutscheincode ist bereits eingelöst oder abgelaufen.',
                });
            }
        } else {
            throw createError({ statusCode: 404, statusMessage: 'Gutscheincode nicht gefunden.' });
        }
    } catch (error: any) {
        if (error.statusCode) throw error;
        throw createError({
            statusCode: 500,
            statusMessage: 'Fehler bei der Überprüfung des Gutscheincodes.',
            data: error.message,
        });
    }
});
