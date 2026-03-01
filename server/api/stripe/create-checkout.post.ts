import Stripe from 'stripe';
import admin from 'firebase-admin';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import productsData from '~/scripts/produkte.json';

// Hilfsfunktion für die Base-Cost Staffelung (identisch zum Frontend Editor)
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

    const successUrl = stage === 'prod'
        ? 'https://lesfreres.de/purchaseSuccesfullPage?session_id={CHECKOUT_SESSION_ID}'
        : 'http://localhost:3000/purchaseSuccesfullPage?session_id={CHECKOUT_SESSION_ID}';
    const cancelUrl = stage === 'prod'
        ? 'https://lesfreres.de/einkaufswagen'
        : 'http://localhost:3000/einkaufswagen';

    // Initialisiere Admin SDK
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
        const { items, voucherCode } = body; // Wir ignorieren shippingCost vom Client!

        // 1. Hole alle Produkte und Perlen aus Firebase für die Validierung
        const productsSnap = await db.collection("products").get();
        let products = productsSnap.docs.map(doc => doc.data() as any);
        if (products.length === 0) {
            products = productsData;
        }

        const beadsSnap = await db.collection("beads").get();
        const beadsList = beadsSnap.docs.map(doc => doc.data() as any);

        // 2. Line-Items validieren und Subtotal (in Cent) berechnen
        let subtotalCents = 0;
        const lineItems = items
            .filter((item: any) => item.id !== 9999999999 && item.costItem !== undefined)
            .map((item: any) => {
                let realPrice = 0;

                // A. Fall: Personalisierte Kette (mit allDots)
                if (item.customized === true && Array.isArray(item.allDots)) {
                    let totalBeadCost = 0;
                    let totalLength = 0;

                    for (const dot of item.allDots) {
                        // Finde die echte Perle in unserer Liste (Lookup via Image oder Name)
                        const realBead = beadsList.find((b: any) => b.image === dot.image);
                        if (realBead) {
                            totalBeadCost += realBead.cost || 0;
                            totalLength += realBead.length || 0;
                        } else {
                            // Fallback, falls Perle nicht in DB (sollte nicht sein)
                            totalBeadCost += dot.cost || 0;
                            totalLength += dot.length || 0;
                        }
                    }

                    const baseCost = getBaseCost(totalLength);
                    realPrice = baseCost + totalBeadCost;
                }
                // B. Fall: Standard Produkt
                else {
                    const product = products.find((p: any) => p.id == item.id);
                    if (product) {
                        realPrice = product.sale ? product.saleCost : product.cost;
                    } else {
                        // Letzter Fallback (sollte vermieden werden)
                        realPrice = item.costItem;
                    }
                }

                const amountCents = Math.round(realPrice * 100);
                subtotalCents += amountCents * item.itemCount;

                return {
                    price_data: {
                        currency: "eur",
                        product_data: { name: item.description || item.name || 'Produkt' },
                        unit_amount: amountCents,
                    },
                    quantity: item.itemCount,
                };
            });

        let discountCents = 0;
        let couponId = null;
        let metadata = {};

        // 3. Gutschein-Logik (Serverseitig validiert)
        if (voucherCode) {
            const voucherSnapshot = await db.collection('vouchers').where('code', '==', voucherCode).get();

            if (!voucherSnapshot.empty) {
                const firstDoc = voucherSnapshot.docs[0];
                if (firstDoc) {
                    const data = firstDoc.data();
                    if (data.active) {
                        const isPercent = data.value === 'percent';
                        const couponParams: Stripe.CouponCreateParams = {
                            duration: 'once',
                            max_redemptions: 1,
                        };

                        if (isPercent) {
                            const percentVal = data.salePercent ? parseFloat(data.salePercent) : data.sale * 100;
                            couponParams.percent_off = percentVal;

                            // Berechne Rabatt für Versandkosten-Check
                            discountCents = Math.round(subtotalCents * (percentVal / 100));
                            metadata = { voucherCode, voucherPercent: percentVal.toString() };
                        } else if (data.sale) {
                            const saleAmountCents = Math.round(data.sale * 100);
                            couponParams.amount_off = saleAmountCents;
                            couponParams.currency = 'eur';

                            discountCents = saleAmountCents;
                            metadata = { voucherCode, voucherSale: data.sale.toString() };
                        }

                        const stripeCoupon = await stripe.coupons.create(couponParams);
                        couponId = stripeCoupon.id;
                    }
                }
            }
        }

        // 4. Versandkosten berechnen (Sicher auf dem Server!)
        // Discounted Subtotal für Versand-Schwellenwert
        const discountedTotalCents = Math.max(0, subtotalCents - discountCents);
        const discountedTotalEur = discountedTotalCents / 100;

        let calculatedShippingCents = 0;
        if (discountedTotalEur > 0 && discountedTotalEur < 30) {
            calculatedShippingCents = 499; // 4.99€ in Cent
        }

        const sessionParams: Stripe.Checkout.SessionCreateParams = {
            payment_method_types: ["card", "paypal"],
            line_items: lineItems,
            mode: "payment",
            success_url: successUrl,
            cancel_url: cancelUrl,
            shipping_address_collection: { allowed_countries: ['DE'] },
            shipping_options: [
                {
                    shipping_rate_data: {
                        display_name: "Standard Versand",
                        fixed_amount: { amount: calculatedShippingCents, currency: "eur" },
                        type: "fixed_amount",
                    },
                },
            ],
            metadata: metadata, // Voucher Metadata hier setzen
        };

        if (couponId) {
            sessionParams.discounts = [{ coupon: couponId }];
        }

        const session = await stripe.checkout.sessions.create(sessionParams);
        return { id: session.id };
    } catch (error: any) {
        console.error("Fehler bei der Session-Erstellung:", error);
        throw createError({
            statusCode: 500,
            statusMessage: "Fehler bei der Erstellung der Checkout-Session.",
            data: error.message,
        });
    }
});
