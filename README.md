# Les Freres Online Store

Nuxt-3-Shop für personalisierbare Schmuckstücke (z. B. Armbänder/Ketten) mit Checkout, Gutschein-Logik und Produkt-Generator. Das Projekt ist auf Deutsch lokalisiert und nutzt Stripe für Zahlungen sowie Firebase für Auth/Firestore.

## Features

- Produktseiten, Kategorien und statische Inhaltsseiten
- Einkaufswagen mit Gutscheinprüfung
- Stripe Checkout (inkl. Versandoptionen)
- Nuxt Server-API für Stripe-Operationen
- Firebase Auth & Firestore (Plugin-Integration)
- Sitemap-Generierung inkl. Ausschlüsse
- Nuxt Image und Device-Detection

## Tech-Stack

- Nuxt 3 / Vue 3
- Pinia (State-Management)
- Stripe (Checkout + Promotion Codes)
- Firebase (Auth + Firestore)
- Sass

## Voraussetzungen

- Node.js (empfohlen: aktuelle LTS)
- npm (oder pnpm/yarn/bun)
- Stripe Test- oder Live-Keys
- Firebase Projekt (falls Auth/Firestore genutzt wird)

## Setup

```bash
npm install
```

## Entwicklung

```bash
npm run dev
```

App läuft standardmäßig unter `http://localhost:3000`.

## Build & Preview

```bash
npm run build
npm run preview
```

## Wichtige Konfiguration

### Umgebungsvariablen

Die Stripe-API nutzt derzeit `STRIPE_TEST` aus der Umgebung:

```bash
STRIPE_TEST="sk_test_..."
```

Optional kannst du diese Variable auch für Live-Keys verwenden. Achte darauf, die passende Checkout-URL/Mode zu verwenden.

### Firebase

Die Firebase-Konfiguration wird in `plugins/firebase.ts` gepflegt. Trage dort deine Projektwerte ein:

- `apiKey`
- `authDomain`
- `projectId`
- `storageBucket`
- `messagingSenderId`
- `appId`
- `measurementId`

## Server-API (Nuxt)

Die Stripe-Logik befindet sich in `server/api/`:

- `create-checkout-session.ts` erstellt die Checkout-Session
- `verify-checkout-session.ts` validiert den Zahlungsstatus
- `verify-voucher.ts` prüft Promotion Codes

Hinweis: `create-checkout-session.ts` verwendet aktuell lokale Success/Cancel-URLs. Für Produktion solltest du diese URLs an deine Domain anpassen.

## Projektstruktur (Auszug)

```
.
├── data/                 # Produkt-/Bead-Daten (z. B. perlen.ts)
├── pages/                # Routen/Seiten (Nuxt Pages)
├── plugins/              # Nuxt Plugins (Firebase, Cart)
├── public/               # Statische Assets
├── server/api/            # Server-Routen (Stripe)
├── services/             # Service-Layer (z. B. DB)
├── stores/               # Pinia Stores
├── layouts/              # Nuxt Layouts
├── nuxt.config.ts        # Nuxt Konfiguration
└── style.scss            # Globales Styling
```

## Stores & Daten

- `stores/shoppingcart.ts` verwaltet Warenkorb und Preise
- `stores/product.ts` & `stores/data.ts` enthalten Produkt- und Datensichten
- `data/perlen.ts` enthält die Perlen-/Produktdatenbasis

## Sitemap & SEO

Die Sitemap wird über `nuxt-simple-sitemap` erzeugt. Ausgeschlossen sind aktuell:

- `PurchaseSuccesfullPage`
- `/documents/returnForm.pdf`

Meta-Tags (Beschreibung, Verifizierungen, Viewport) werden zentral in `nuxt.config.ts` gepflegt.

## Deployment

Empfohlen: Nuxt-Standard-Deployment (Node-Server oder Static Generate). Details:
`https://nuxt.com/docs/getting-started/deployment`

## Troubleshooting

- **Stripe Fehler**: Prüfe `STRIPE_TEST` und ob die Keys zum verwendeten Modus passen.
- **Checkout-Redirects**: Passe `success_url` und `cancel_url` in `create-checkout-session.ts` an.
- **Firebase Fehler**: Stelle sicher, dass die Config vollständig ist und die Dienste im Firebase-Projekt aktiv sind.
