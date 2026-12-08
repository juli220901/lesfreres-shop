# Les Frères – Online-Shop

**Perlenketten und Armbänder selbst gestalten.**
Webshop für mein eigenes Schmucklabel *Les Frères*: Kundinnen und Kunden stecken
im Editor Perle für Perle ihre eigene Kette zusammen, speichern Designs, teilen sie
in der Community und bestellen mit Stripe. Dazu gibt es Kollektionen mit fertigen
Ketten und T-Shirts.

> **Status:** Der Shop ist nicht mehr aktiv. [lesfreres.de](https://www.lesfreres.de)
> läuft weiter als Vorführung, der Kauf ist deaktiviert. Die passende iOS-App liegt
> in [lesfreres_app](https://github.com/juli220901/lesfreres_app).

![Nuxt](https://img.shields.io/badge/Nuxt_3-00DC82?logo=nuxt.js&logoColor=white)
![Vue](https://img.shields.io/badge/Vue_3-4FC08D?logo=vue.js&logoColor=white)
![Pinia](https://img.shields.io/badge/Pinia-FFD859?logo=pinia&logoColor=black)
![Firebase](https://img.shields.io/badge/Firebase-Auth_·_Firestore_·_Storage-FFCA28?logo=firebase&logoColor=black)
![Stripe](https://img.shields.io/badge/Stripe-Checkout-635BFF?logo=stripe&logoColor=white)
![AWS Amplify](https://img.shields.io/badge/AWS_Amplify-Hosting-FF9900?logo=awsamplify&logoColor=white)

<p align="center">
  <img src="docs/images/editor.png" width="100%" alt="Ketten-Editor mit fertig gesteckter Kette, Preis und Länge">
  <br><em>Ketten-Editor: Perlen setzen, Preis und Länge werden live berechnet.</em>
</p>

<p align="center">
  <img src="docs/images/startseite.png" width="32%" alt="Startseite">
  <img src="docs/images/kollektionen.png" width="32%" alt="Kollektionen">
  <img src="docs/images/produkt.png" width="32%" alt="Produktseite Star Armband Grün">
</p>

## Funktionen

- **Ketten-Editor:** Perlen nach Kategorien (Buchstaben, Farbig, Shiny, Smileys,
  Zahlen, Gruppen) setzen, mehrere Perlen pro Klick, Zoom und 3D-Vorschau
- **T-Shirt-Generator:** zufällige Farbkombinationen aus drei Motiv-Ebenen erzeugen und anfragen
- **Community:** Designs teilen, liken, kommentieren. Wer ein Design inspiriert,
  das jemand kauft, bekommt Shop-Guthaben.
- **Shop:** Kollektionen, Produktseiten mit Größen, Warenkorb mit Gutscheinen und Guthaben
- **Checkout:** Stripe Checkout inkl. Versandoptionen, Bestellungen werden serverseitig
  geprüft und gespeichert (inkl. 0-€-Bestellungen über Gutschein oder Guthaben)
- **Konto:** Registrierung, gespeicherte Ketten, Bestellübersicht, Datenschutz-Einstellungen
- SEO mit Sitemap, Meta-Tags und optimierten Bildern

## Technik

| Bereich | Umsetzung |
| --- | --- |
| Frontend | Nuxt 3, Vue 3, Pinia, Sass, Nuxt Image |
| Daten | Firebase Auth, Cloud Firestore, Firebase Storage (direkt aus dem Browser) |
| Server-API | Nuxt/Nitro-Routen mit Firebase Admin SDK und Stripe |
| Zahlung | Stripe Checkout und Payment Intents, Gutscheine als Promotion Codes |
| Hosting | AWS Amplify (Build per `amplify.yml`) |

### Server-API

| Route | Aufgabe |
| --- | --- |
| `POST /api/stripe/create-checkout` | Stripe-Checkout-Session anlegen, Preise serverseitig aus dem Katalog |
| `POST /api/stripe/create-payment-intent` | Payment Intent für die iOS-App |
| `GET  /api/stripe/verify-checkout` | Zahlungsstatus einer Session prüfen |
| `POST /api/stripe/validate-voucher` | Gutscheincode prüfen |
| `GET  /api/user/store-credits` | Guthaben des **angemeldeten** Nutzers |
| `POST /api/orders/create` | Bestellung speichern, Gutschein und Guthaben verbuchen |

Routen mit Nutzerbezug prüfen das Firebase-Login-Token
(`Authorization: Bearer <ID-Token>`, siehe `server/utils/firebaseAdmin.ts` und
`composables/authHeaders.ts`). Die Nutzer-ID wird nie ungeprüft aus der Anfrage übernommen.

### Aufbau

```
.
├── pages/            # Routen (Editor, Generator, Shop, Konto, Rechtliches …)
├── components/       # UI-Komponenten
├── stores/           # Pinia-Stores (Warenkorb, Produkte, Perlen)
├── composables/      # u. a. authHeaders für API-Aufrufe
├── plugins/          # Firebase-Initialisierung
├── server/api/       # Server-Routen (Stripe, Bestellungen, Guthaben)
├── server/utils/     # Firebase Admin, Token-Prüfung
├── scripts/          # Produktkatalog und Hilfsskripte
├── admin/            # Internes Admin-Panel (nicht öffentlich ausgeliefert)
└── public/           # Bilder und statische Dateien
```

## Konfiguration

Alle Schlüssel kommen aus **Umgebungsvariablen**, keiner liegt im Repository.
Lokal: `.env.example` nach `.env` kopieren. In Produktion: AWS Amplify → App →
*Umgebungsvariablen*.

| Variable | Wofür | Öffentlich? |
| --- | --- | --- |
| `STRIPE` | Stripe Secret Key (`sk_test_…` / `sk_live_…`) | nein |
| `STRIPE_PUBLIC_KEY` | Stripe Publishable Key | ja |
| `FIREBASE_API_KEY` | Firebase-Web-Konfiguration | ja (steckt im Frontend) |
| `FIREBASE_SERVICE_ACCOUNT` | Firebase-Admin-Dienstkonto als JSON-String. **Leer = Bestellung, Gutscheine und Guthaben sind deaktiviert** (Antwort 503), der Rest der Seite läuft normal. | nein |
| `FRONTEND_URL`, `API_BASE_URL` | URLs für Redirects und API | ja |
| `ISTEST` | `true` blendet den Kauf-Button ein | ja |

Die Sicherheit der Daten, die der Browser direkt liest und schreibt, hängt an den
**Firestore- und Storage-Regeln** in der Firebase-Konsole.

## Entwicklung

```bash
npm install
cp .env.example .env   # Werte eintragen
npm run dev            # http://localhost:3000
```

Build wie auf Amplify:

```bash
npm run build
node .output/server/index.mjs
```
