// server/api/create-checkout-session.ts
import Stripe from 'stripe';

// Dein geheimer Stripe API-Schlüssel
const stripe = new Stripe('sk_test_ENTFERNT', {
  apiVersion: '2024-11-20.acacia', // Passe die API-Version an
});

export default defineEventHandler(async (event) => {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card', 'paypal',
      ],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Beispiel Produkt',
            },
            unit_amount: 2000, // Preis in Cent (z.B. 20,00 USD)
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      shipping_address_collection: {
        allowed_countries: ['DE'], // Erlaubte Länder (ISO-Ländercodes)
      },
      success_url: `http://localhost:3000/success`,
      cancel_url: `http://localhost:3000/cancel`,
    });

    return { id: session.id };
  } catch (error: unknown) { // Typ 'unknown' explizit angeben
    // Fehler als Error behandeln, um auf 'message' zuzugreifen
    if (error instanceof Error) {
      return { error: error.message };
    }
    // Optional: Fehler behandeln, wenn der Fehler kein Error-Objekt ist
    return { error: 'Unbekannter Fehler aufgetreten.' };
  }
});