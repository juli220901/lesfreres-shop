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
        let stripeVerifiedMetadata: Record<string, string> = {};

        const config = useRuntimeConfig();
        if (config.stripeKey) {
            const stripe = new Stripe(config.stripeKey, { apiVersion: '2025-02-24.acacia' });

            // 1. Try PaymentIntent first (iOS app + normal web checkout)
            const paymentIntentId = body.stripeDetails?.payment_intent_id;
            if (paymentIntentId) {
                try {
                    const pi = await stripe.paymentIntents.retrieve(paymentIntentId, { expand: ['latest_charge'] });
                    // Use Stripe-side metadata as source of truth (cannot be manipulated by client)
                    stripeVerifiedMetadata = { ...stripeVerifiedMetadata, ...(pi.metadata || {}) } as Record<string, string>;

                    const shipping = pi.shipping;
                    const charge = pi.latest_charge as Stripe.Charge | null;
                    const billing = charge?.billing_details;

                    if (shipping?.address) {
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
                    } else if (billing?.address) {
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
                } catch (e) {
                    console.error("Fehler beim Abrufen des PaymentIntents:", e);
                }
            }

            // 2. Fall back to Checkout Session (handles 0€ orders where Stripe creates no PaymentIntent)
            // verify-checkout returns the session ID as `id` in the response body
            const checkoutSessionId = body.stripeDetails?.id;
            if (checkoutSessionId) {
                try {
                    const session = await stripe.checkout.sessions.retrieve(checkoutSessionId, {
                        expand: ['customer_details']
                    });
                    // Merge session metadata (often more complete for Web)
                    stripeVerifiedMetadata = { ...stripeVerifiedMetadata, ...(session.metadata || {}) } as Record<string, string>;

                    const cd = session.customer_details as Stripe.Checkout.Session.CustomerDetails | null;
                    const sa = session.shipping_details?.address || cd?.address;
                    if (cd || sa) {
                        customerInfo = {
                            name: cd?.name || '',
                            email: cd?.email || '',
                            address: {
                                line1: sa?.line1 || '',
                                line2: sa?.line2 || '',
                                city: sa?.city || '',
                                postal_code: sa?.postal_code || '',
                                country: sa?.country || ''
                            }
                        };
                    }
                } catch (e) {
                    console.error("Fehler beim Abrufen der Checkout-Session:", e);
                }
            }
        }

        // 3. Fallback for "isFree" orders (0€ app checkout or similar)
        // SECURITY: We re-calculate everything from scratch to ensure the user really didn't have to pay.
        if (!body.stripeDetails?.payment_intent_id && !body.stripeDetails?.id && body.isFree) {
            console.log("Processing isFree order with server-side re-validation...");

            // Re-calculate raw subtotal from items in body
            let reCalcSubtotalCents = 0;
            if (body.item && Array.isArray(body.item)) {
                body.item.forEach((i: any) => {
                    reCalcSubtotalCents += Math.round((i.costItem || 0) * 100) * (i.itemCount || 1);
                });
            }

            // Re-validate voucher
            let vDiscountCents = 0;
            if (body.voucher) {
                const vSnap = await db.collection('vouchers').where('code', '==', body.voucher).get();
                if (!vSnap.empty) {
                    const vData = vSnap.docs[0]?.data();
                    if (vData && vData.active) {
                        if (vData.value === 'percent') {
                            const pct = vData.salePercent ? parseFloat(vData.salePercent) : vData.sale * 100;
                            vDiscountCents = Math.round(reCalcSubtotalCents * (pct / 100));
                        } else if (vData.sale) {
                            vDiscountCents = Math.round(vData.sale * 100);
                        }
                    }
                }
            }

            const afterVoucherCents = Math.max(0, reCalcSubtotalCents - vDiscountCents);
            const originalShippingCents = reCalcSubtotalCents > 0 && reCalcSubtotalCents < 3000 ? 499 : 0;

            // Voucher overflow covers shipping
            const vSpillover = Math.max(0, vDiscountCents - reCalcSubtotalCents);
            let calculatedShippingCents = Math.max(0, originalShippingCents - vSpillover);

            // Re-validate Store Credits
            let appliedSCCents = 0;
            if (body.useStoreCredit && body.userId && body.userId !== "noUser") {
                const creditsSnap = await db.collection("storeCredits")
                    .where("userId", "==", body.userId)
                    .where("used", "==", false)
                    .get();

                let balanceEur = 0;
                creditsSnap.forEach(docSnap => {
                    balanceEur += (docSnap.data().amount || 0);
                });
                const availableSCCents = Math.round(balanceEur * 100);
                const remainingTotalCents = afterVoucherCents + calculatedShippingCents;
                appliedSCCents = Math.min(availableSCCents, remainingTotalCents);

                if (appliedSCCents > afterVoucherCents) {
                    calculatedShippingCents = Math.max(0, calculatedShippingCents - (appliedSCCents - afterVoucherCents));
                }
            }

            const reCalcTotal = Math.max(0, afterVoucherCents + calculatedShippingCents - appliedSCCents);

            if (reCalcTotal > 0) {
                throw createError({
                    statusCode: 400,
                    statusMessage: "Sicherheitsfehler: Diese Bestellung ist nicht kostenlos (0€), erfordert aber Bezahlung."
                });
            }

            // If we reach here, the 0€ claim is verified!
            stripeVerifiedMetadata = {
                subtotalCents: reCalcSubtotalCents.toString(),
                shippingCents: calculatedShippingCents.toString(),
                originalShippingCents: originalShippingCents.toString(),
                voucherDiscountCents: (vDiscountCents + (originalShippingCents - calculatedShippingCents)).toString(),
                appliedStoreCreditAmount: (appliedSCCents / 100).toString(),
                voucherCode: body.voucher || ''
            };

            // Use customer info from body if provided (since Stripe didn't collect it)
            if (body.customerInfo) {
                customerInfo = body.customerInfo;
            }
        }

        const orderData: any = {
            ...body,
            timestamp: admin.firestore.FieldValue.serverTimestamp()
        };

        // Use Stripe-verified metadata (server-side) for discount summary — NOT client-sent values
        const appliedSC = parseFloat(stripeVerifiedMetadata.appliedStoreCreditAmount || '0');
        const shippingCharged = parseFloat(stripeVerifiedMetadata.shippingCents || '0') / 100;
        const originalShipping = parseFloat(stripeVerifiedMetadata.originalShippingCents || '0') / 100;
        const rawSubtotal = parseFloat(stripeVerifiedMetadata.subtotalCents || '0') / 100;

        orderData.discountSummary = {
            voucherCode: body.voucher || null,
            appliedStoreCreditAmount: appliedSC > 0 ? appliedSC : null,
            shippingCharged: shippingCharged,
            originalShippingCharged: originalShipping > 0 ? originalShipping : shippingCharged,
            subtotalBeforeDiscounts: rawSubtotal > 0 ? rawSubtotal : null,
        };

        if (customerInfo) {
            orderData.customerInfo = customerInfo;
        }

        // Füge das Dokument zur orders Collection hinzu
        const docRef = await db.collection('orders').add(orderData);

        // Füge die ID zum Dokument hinzu (wie zuvor im Frontend)
        await docRef.update({ id: docRef.id });

        // --- STORE CREDIT EARNING ---
        if (body.item && Array.isArray(body.item)) {
            for (const orderItem of body.item) {
                if (orderItem.inspirationAuthorId && orderItem.inspirationAuthorId !== body.userId) {
                    await db.collection('storeCredits').add({
                        amount: 1,
                        used: false,
                        userId: orderItem.inspirationAuthorId,
                        earnedFromOrderId: docRef.id,
                        timestamp: admin.firestore.FieldValue.serverTimestamp()
                    });
                }
            }
        }

        // --- STORE CREDIT BURNING ---
        if (appliedSC > 0 && body.userId && body.userId !== "noUser") {
            let amountToBurn = appliedSC;
            const creditsToBurnSnap = await db.collection('storeCredits')
                .where('userId', '==', body.userId)
                .where('used', '==', false)
                .get();

            // In-Memory-Sortierung (älteste zuerst), um einen "requires composite index" Fehler zu vermeiden
            const creditsDocs = creditsToBurnSnap.docs.sort((a, b) => {
                const tA = (a.data().timestamp?.toMillis?.() || 0);
                const tB = (b.data().timestamp?.toMillis?.() || 0);
                return tA - tB;
            });

            for (const creditDoc of creditsDocs) {
                if (amountToBurn <= 0) break;

                const creditData = creditDoc.data();
                const availableInDoc = creditData.amount || 0;

                if (availableInDoc <= amountToBurn) {
                    // Fully burn this document
                    await creditDoc.ref.update({
                        used: true,
                        usedInOrderId: docRef.id,
                        usedTimestamp: admin.firestore.FieldValue.serverTimestamp()
                    });
                    amountToBurn -= availableInDoc;
                } else if (availableInDoc > amountToBurn) {
                    // Partially burn this document
                    await creditDoc.ref.update({
                        amount: availableInDoc - amountToBurn
                    });

                    // Create a new "used" document for the burned portion
                    await db.collection('storeCredits').add({
                        amount: amountToBurn,
                        used: true,
                        userId: body.userId,
                        usedInOrderId: docRef.id,
                        earnedFromOrderId: creditData.earnedFromOrderId || null,
                        timestamp: creditData.timestamp,
                        usedTimestamp: admin.firestore.FieldValue.serverTimestamp()
                    });

                    amountToBurn = 0;
                }
            }
        }

        // Wenn ein Gutschein verwendet wurde, prüfe ob reuse === false. Wenn ja, markiere ihn als inaktiv (verbraucht) oder ziehe das Guthaben ab
        if (body.voucher) {
            const voucherQuery = await db.collection('vouchers').where('code', '==', body.voucher).get();

            if (!voucherQuery.empty) {
                const docSnap = voucherQuery.docs[0];
                if (docSnap) {
                    const voucherData = docSnap.data();

                    if (voucherData.reuse === false && voucherData.active !== false) {
                        const discountCents = parseInt(stripeVerifiedMetadata.voucherDiscountCents || '0');
                        const isPercent = voucherData.value === 'percent';

                        if (isPercent) {
                            // Percentage vouchers are always deactivated after one use if reuse: false
                            await docSnap.ref.update({ active: false });
                            console.log(`Prozent-Gutschein ${body.voucher} wurde deaktiviert.`);
                        } else {
                            // Fixed-amount voucher: subtract from balance
                            const currentBalance = parseFloat(voucherData.sale || '0');
                            const usedAmount = discountCents / 100;
                            const newBalance = Math.max(0, currentBalance - usedAmount);

                            const updateData: any = { sale: newBalance };
                            if (newBalance <= 0) {
                                updateData.active = false;
                                console.log(`Gutschein ${body.voucher} aufgebraucht und deaktiviert.`);
                            } else {
                                console.log(`Gutschein ${body.voucher} Restguthaben: ${newBalance}€`);
                            }
                            await docSnap.ref.update(updateData);
                        }
                    }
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
