import Stripe from 'stripe';
import admin from 'firebase-admin';
import serviceAccount from '~/scripts/credentials.json';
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
    const stripeKey = config.stripeKey;

    if (!stripeKey) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Stripe Secret Key ist nicht konfiguriert.',
        });
    }

    const stripe = new Stripe(stripeKey, {
        apiVersion: '2025-02-24.acacia',
    });

    const frontendUrl = config.public.frontendUrl;
    const successUrl = `${frontendUrl}/purchaseSuccesfullPage?session_id={CHECKOUT_SESSION_ID}`;
    const cancelUrl = `${frontendUrl}/einkaufswagen`;

    // Initialisiere Admin SDK
    if (!admin.apps.length) {
        try {
            admin.initializeApp({
                credential: admin.credential.cert(serviceAccount as admin.ServiceAccount)
            });
        } catch (initError: any) {
            console.error("Firebase Admin Initialisierung fehlgeschlagen:", initError);
        }
    }

    const db = admin.firestore();

    try {
        const body = await readBody(event);
        const { items, voucherCode, useStoreCredit, userId } = body; // Wir ignorieren shippingCost vom Client!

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

        let metadata: any = {};
        // 3. Gutschein-Logik (Serverseitig validiert)
        let totalVoucherDiscountCents = 0;
        if (voucherCode) {
            const voucherSnapshot = await db.collection('vouchers').where('code', '==', voucherCode).get();

            if (!voucherSnapshot.empty) {
                const firstDoc = voucherSnapshot.docs[0];
                if (firstDoc) {
                    const data = firstDoc.data();
                    if (data.active) {
                        const isPercent = data.value === 'percent';
                        if (isPercent) {
                            const percentVal = data.salePercent ? parseFloat(data.salePercent) : data.sale * 100;
                            totalVoucherDiscountCents = Math.round(subtotalCents * (percentVal / 100));
                            metadata = { ...metadata, voucherCode, voucherPercent: percentVal.toString() };
                        } else if (data.sale) {
                            totalVoucherDiscountCents = Math.round(data.sale * 100);
                            metadata = { ...metadata, voucherCode, voucherSale: data.sale.toString() };
                        }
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

        let totalLineItemDiscountCents = voucherProductDiscountCents + Math.min(appliedStoreCreditCents, afterVoucherCents);

        // Always set these basic metadata fields
        metadata = {
            ...metadata,
            userId: userId || "noUser",
            subtotalCents: subtotalCents.toString(),
            shippingCents: calculatedShippingCents.toString(),
            originalShippingCents: originalShippingCents.toString(),
            voucherDiscountCents: voucherDiscountCents.toString()
        };

        if (appliedStoreCreditCents > 0) {
            metadata.appliedStoreCreditAmount = (appliedStoreCreditCents / 100).toString();
        }

        // 3.2 Combine product discounts into a single Stripe Coupon (on line items only)
        let couponId = null;
        if (totalLineItemDiscountCents > 0) {
            const safeDiscountCents = Math.min(totalLineItemDiscountCents, subtotalCents);
            const couponParams: Stripe.CouponCreateParams = {
                duration: 'once',
                max_redemptions: 1,
                amount_off: safeDiscountCents,
                currency: 'eur'
            };
            const stripeCoupon = await stripe.coupons.create(couponParams);
            couponId = stripeCoupon.id;
        }
        // calculatedShippingCents already set above (reduced to 0 if store credit covers it)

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
            payment_intent_data: {
                metadata: metadata
            },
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
