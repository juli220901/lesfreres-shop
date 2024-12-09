import Stripe from 'stripe';
import { readBody } from 'h3';

// Dein geheimer Stripe API-Schlüssel
const stripe = new Stripe('sk_test_ENTFERNT', {
    apiVersion: '2024-11-20.acacia', // Stelle sicher, dass die API-Version aktuell ist
});

export default defineEventHandler(async (event) => {
    try {
        // Lese den Body der Anfrage, der den Gutscheincode enthält
        const { voucherCode } = await readBody(event);
        console.log(`Versuche, Promotion Code mit Code: ${voucherCode} zu laden...`);

        // Versuche, alle Promotion Codes mit diesem Code zu suchen
        const promotionCodes = await stripe.promotionCodes.list({
            code: voucherCode,  // Filtere nach dem Gutscheincode
        });

        // Prüfen, ob der Promotion Code gefunden wurde
        if (promotionCodes.data.length > 0) {
            const promotionCode = promotionCodes.data[0];  // Der erste (und hoffentlich einzige) Code, der gefunden wird
            console.log(`Promotion Code gefunden: ${JSON.stringify(promotionCode)}`);
            const coupon = promotionCode.coupon;


            // Überprüfen, ob der Coupon existiert und aktive ist
            if (coupon && promotionCode.active) {
                // Hier kann die Prüfung der Anzahl der Einlösungen in der Logik implementiert werden
                // Falls deine App eine solche Funktion bietet, könnte es eine eigene Datenbanktabelle sein, die diese Anzahl speichert.

                // Überprüfen, ob der Coupon noch gültig ist (nicht abgelaufen, etc.)
                if (coupon.valid) {
                    return {
                        valid: true,
                        percent: coupon.percent_off,
                        amount: coupon.amount_off, // Rabattbetrag oder Prozent
                        currency: coupon.currency, // Währung des Coupons
                    };
                } else {
                    console.log(`Coupon ist ungültig: ${JSON.stringify(coupon)}`);
                    return {
                        valid: false,
                        message: 'Der Gutscheincode ist ungültig.',
                    };
                }
            } else {
                console.log('Kein Coupon-Objekt gefunden.');
                return {
                    valid: false,
                    message: 'Der Gutscheincode ist ungültig.',
                };
            }
        } else {
            console.log(`Promotion Code mit dem Code '${voucherCode}' wurde nicht gefunden.`);
            return {
                valid: false,
                message: 'Der Gutscheincode existiert nicht oder ist nicht aktiv.',
            };
        }
    } catch (error: any) {  // Hier fügen wir : any hinzu
        // Fehlerbehandlung für verschiedene Fehlerarten
        console.error('Fehler bei der Gutscheinüberprüfung:', error);

        // Fehlerbehandlung für den Fall, dass der Promotion Code nicht existiert
        if (error.type === 'StripeInvalidRequestError') {
            if (error.message.includes('No such promotion code')) {
                return {
                    valid: false,
                    message: 'Der Gutscheincode existiert nicht oder wurde im falschen Modus erstellt.',
                };
            }
        }

        // Allgemeine Fehlerbehandlung
        return {
            valid: false,
            message: 'Fehler bei der Überprüfung des Gutscheincodes.',
        };
    }
});
