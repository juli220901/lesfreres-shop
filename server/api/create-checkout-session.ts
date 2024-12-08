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

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `http://localhost:3000/success`,
      cancel_url: `http://localhost:3000/cancel`,
    });

    return { id: session.id };
  } catch (error) {
    console.error("Fehler bei der Session-Erstellung:", error);
    return { error: "Fehler bei der Erstellung der Checkout-Session." };
  }
});
