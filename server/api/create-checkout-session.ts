// server/api/create-checkout-session.ts
import Stripe from 'stripe';
import { readBody } from "h3";

// Dein geheimer Stripe API-Schlüssel
const stripe = new Stripe('sk_test_ENTFERNT', {
  apiVersion: '2024-11-20.acacia', // Passe die API-Version an
});


export default defineEventHandler(async (event) => {
  try {
    const { items, voucherCode, shippingCost } = await readBody(event);

    console.log("Empfangene Artikel:", items);
    console.log("Gutscheincode:", voucherCode);


    // Line-Items aus den Artikeln erstellen
    const lineItems = items.map((item: any) => ({
      price_data: {
        currency: "eur",
        product_data: {
          name: item.description,
        },
        unit_amount: Math.round(item.costItem), // Preis in Cent
      },
      quantity: item.itemCount,
    }));


    // Erstelle die Checkout-Session
    const sessionParams: Stripe.Checkout.SessionCreateParams = {
      payment_method_types: ["card", "paypal"],
      line_items: lineItems,
      mode: "payment",
      success_url: `http://localhost:3000/purchaseSuccesfullPage?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `http://localhost:3000/shoppingcartPage`,
      shipping_address_collection: {
        allowed_countries: ['DE'], // Beispiel für erlaubte Länder
      },
      shipping_options: [
        {
          shipping_rate_data: {
            display_name: "Standard Versand",
            fixed_amount: {
              amount: shippingCost, // Betrag in Cent
              currency: "eur",
            },
            type: "fixed_amount",
          },
        },
      ],
    };

    // Gutschein in die Session einfügen, falls vorhanden
    if (voucherCode) {
      const promotionCodes = await stripe.promotionCodes.list({ code: voucherCode });
      if (promotionCodes.data.length > 0) {
        const promotionCode = promotionCodes.data[0];
        if (promotionCode.active) {
          sessionParams.discounts = [
            {
              promotion_code: promotionCode.id,
            },
          ];
        } else {
          console.log("Promotion Code ist inaktiv.");
        }
      } else {
        console.log("Promotion Code wurde nicht gefunden.");
      }
    }

    const session = await stripe.checkout.sessions.create(sessionParams);

    return { id: session.id };
  } catch (error) {
    console.error("Fehler bei der Session-Erstellung:", error);
    return { error: "Fehler bei der Erstellung der Checkout-Session." };
  }
});



