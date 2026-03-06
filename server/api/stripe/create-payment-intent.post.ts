import Stripe from 'stripe';
import admin from 'firebase-admin';
import serviceAccount from '~/scripts/credentials.json';
import productsData from '~/scripts/produkte.json';

// Gleiche Base-Cost Staffelung wie create-checkout und Frontend Editor
function getBaseCost(len: number): number {
    if (len <= 4) return 4;
    if (len <= 6) return 6;
    if (len <= 7) return 16;
    if (len <= 8) return 18;
    if (len <= 15) return 19;
    if (len <= 16) return 21;
    if (len <= 18) return 22;
    if (len <= 20) return 25;
    if (len <= 26) return 29;
    if (len <= 29) return 31;
    if (len <= 31) return 32;
    if (len <= 35) return 33;
    return 36;
}

export default defineEventHandler(async (event) => {
    const config = useRuntimeConfig();
    const stripeKey = config.stripeKey;
    const stripePublicKey = config.public.stripePublicKey;

    if (!stripeKey) {
        throw createError({ statusCode: 500, statusMessage: 'Stripe Secret Key fehlt.' });
    }

    const stripe = new Stripe(stripeKey, { apiVersion: '2025-02-24.acacia' });

    // Firebase Admin initialisieren
    if (!admin.apps.length) {
        try {
            admin.initializeApp({
                credential: admin.credential.cert(serviceAccount as admin.ServiceAccount)
            });
        } catch (e: any) {
            console.error('Firebase Admin Init Fehler:', e);
        }
    }
    const db = admin.firestore();

    try {
        const body = await readBody(event);
        const { items, voucherCode, useStoreCredit, userId } = body;

        // 1. Produkte + Perlen aus Firebase laden (für Preisvalidierung)
        const productsSnap = await db.collection('products').get();
        let products = productsSnap.docs.map(doc => doc.data() as any);
        if (products.length === 0) products = productsData;

        const beadsSnap = await db.collection('beads').get();
        const beadsList = beadsSnap.docs.map(doc => doc.data() as any);

        // 2. Items validieren + Subtotal berechnen
        let subtotalCents = 0;
        const itemSummary: any[] = [];

        items
            .filter((item: any) => item.id !== 9999999999 && item.costItem !== undefined)
            .forEach((item: any) => {
                let realPrice = 0;

                if (item.customized === true && Array.isArray(item.allDots)) {
                    // Personalisierte Kette
                    let totalBeadCost = 0;
                    let totalLength = 0;
                    for (const dot of item.allDots) {
                        const realBead = beadsList.find((b: any) => b.image === dot.image);
                        if (realBead) {
                            totalBeadCost += realBead.cost || 0;
                            totalLength += realBead.length || 0;
                        } else {
                            totalBeadCost += dot.cost || 0;
                            totalLength += dot.length || 0;
                        }
                    }
                    realPrice = getBaseCost(totalLength) + totalBeadCost;
                } else {
                    // Normales Produkt
                    const product = products.find((p: any) => p.id == item.id);
                    realPrice = product ? (product.sale ? product.saleCost : product.cost) : item.costItem;
                }

                const amountCents = Math.round(realPrice * 100);
                subtotalCents += amountCents * item.itemCount;
                itemSummary.push({ description: item.description || item.name || 'Produkt', amountCents, quantity: item.itemCount });
            });

        // 3. Gutschein-Logik (Serverseitig validiert)
        let totalVoucherDiscountCents = 0;
        let metadata: Record<string, string> = {};

        if (voucherCode) {
            const voucherSnap = await db.collection('vouchers').where('code', '==', voucherCode).get();
            if (!voucherSnap.empty) {
                const vData = voucherSnap.docs[0]?.data();
                if (vData?.active) {
                    if (vData.value === 'percent') {
                        const pct = vData.salePercent ? parseFloat(vData.salePercent) : vData.sale * 100;
                        totalVoucherDiscountCents = Math.round(subtotalCents * (pct / 100));
                        metadata = { voucherCode, voucherPercent: String(pct) };
                    } else if (vData.sale) {
                        totalVoucherDiscountCents = Math.round(vData.sale * 100);
                        metadata = { voucherCode, voucherSale: String(vData.sale) };
                    }
                }
            }
        }

        // 4. Versandkosten berechnen (first, using RAW subtotal)
        const originalShippingCents = subtotalCents > 0 && subtotalCents < 3000 ? 499 : 0;
        let calculatedShippingCents = originalShippingCents;

        // Apply voucher spillover to shipping
        const voucherProductDiscountCents = Math.min(totalVoucherDiscountCents, subtotalCents);
        const voucherLeftoverCents = totalVoucherDiscountCents - voucherProductDiscountCents;

        if (voucherLeftoverCents > 0) {
            calculatedShippingCents = Math.max(0, calculatedShippingCents - voucherLeftoverCents);
        }

        const afterVoucherCents = subtotalCents - voucherProductDiscountCents;
        const voucherDiscountCents = voucherProductDiscountCents + (originalShippingCents - calculatedShippingCents);

        // 3.1 Store Credit-Logik (Serverseitig validiert)
        let appliedStoreCreditCents = 0;
        if (useStoreCredit && userId) {
            const creditsSnap = await db.collection("storeCredits")
                .where("userId", "==", userId)
                .where("used", "==", false)
                .get();

            let balanceEur = 0;
            creditsSnap.forEach(docSnap => {
                balanceEur += (docSnap.data().amount || 0);
            });
            const availableStoreCreditCents = Math.round(balanceEur * 100);

            // Apply store credit to the remaining total (products after voucher + shipping after voucher spillover)
            const remainingTotalCents = afterVoucherCents + calculatedShippingCents;
            appliedStoreCreditCents = Math.min(availableStoreCreditCents, remainingTotalCents);

            // If credits cover the remaining shipping portion
            const coverageAfterProduct = appliedStoreCreditCents - afterVoucherCents;
            if (coverageAfterProduct > 0) {
                calculatedShippingCents = Math.max(0, calculatedShippingCents - coverageAfterProduct);
            }
        }

        // Always set these basic metadata fields
        metadata = {
            ...metadata,
            userId: userId || "noUser",
            subtotalCents: String(subtotalCents),
            shippingCents: String(calculatedShippingCents),
            originalShippingCents: String(originalShippingCents),
            voucherDiscountCents: String(voucherDiscountCents)
        };

        if (appliedStoreCreditCents > 0) {
            metadata.appliedStoreCreditAmount = (appliedStoreCreditCents / 100).toString();
        }

        const discountedTotal = Math.max(0, afterVoucherCents + calculatedShippingCents - appliedStoreCreditCents);

        if (discountedTotal <= 0) {
            return {
                isFree: true,
                amount: 0,
                shippingCents: calculatedShippingCents,
                metadata,
                appliedStoreCreditAmount: appliedStoreCreditCents > 0 ? (appliedStoreCreditCents / 100).toString() : undefined
            };
        }

        // Stripe requires a minimum charge of 0.50 EUR (50 cents)
        const totalCents = Math.max(50, discountedTotal);

        const paymentIntent = await stripe.paymentIntents.create({
            amount: totalCents,
            currency: 'eur',
            metadata: metadata,
            automatic_payment_methods: { enabled: true },
        });

        return {
            clientSecret: paymentIntent.client_secret,
            publishableKey: stripePublicKey,
            amount: totalCents,
            shippingCents: calculatedShippingCents,
            appliedStoreCreditAmount: appliedStoreCreditCents > 0 ? (appliedStoreCreditCents / 100).toString() : undefined
        };

    } catch (error: any) {
        console.error('Fehler beim Erstellen des PaymentIntent:', error);
        throw createError({
            statusCode: 500,
            statusMessage: 'Fehler beim Erstellen des PaymentIntent.',
            data: error.message,
        });
    }
});
