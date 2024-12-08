// server/api/create-checkout-session.ts
import Stripe from 'stripe';
import { readBody } from "h3";

// Dein geheimer Stripe API-Schlüssel
const stripe = new Stripe('sk_test_ENTFERNT', {
  apiVersion: '2024-11-20.acacia', // Passe die API-Version an
});


export default defineEventHandler(async (event) => {
  try {
    const { items, totalCost } = await readBody(event);

    console.log("Empfangene Artikel:", items);
    console.log("Gesamtkosten:", totalCost);

    // Versandkosten: 5€, falls der Einkauf unter 30€ liegt
    const shippingCost = totalCost < 3000 ? 499 : 0; // Betrag in Cent (5€ = 500 Cent)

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

    // Versandkosten als eigenes Line-Item hinzufügen (falls erforderlich)
    if (shippingCost > 0) {
      lineItems.push({
        price_data: {
          currency: "eur",
          product_data: {
            name: "Versandkosten",
          },
          unit_amount: shippingCost,
        },
        quantity: 1,
      });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `http://localhost:3000/purchaseSuccesfullPage`,
      cancel_url: `http://localhost:3000/shoppingcartPage`,
    });

    return { id: session.id };
  } catch (error) {
    console.error("Fehler bei der Session-Erstellung:", error);
    return { error: "Fehler bei der Erstellung der Checkout-Session." };
  }
});

