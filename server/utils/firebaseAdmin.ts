import admin from 'firebase-admin';
import type { H3Event } from 'h3';

/**
 * Liefert die Firestore-Instanz des Firebase Admin SDK.
 *
 * Der Dienstkonto-Schlüssel kommt ausschließlich aus der Umgebungsvariable
 * FIREBASE_SERVICE_ACCOUNT (kompletter JSON-Inhalt der Schlüsseldatei) und liegt
 * nie im Repository. Ist sie nicht gesetzt, antworten die Endpunkte mit 503:
 * Bestellung, Gutscheine und Guthaben sind dann deaktiviert, der Rest der Seite
 * läuft normal weiter.
 */
export function getAdminDb(): admin.firestore.Firestore {
    if (!admin.apps.length) {
        const raw = useRuntimeConfig().firebaseServiceAccount;
        if (!raw) {
            throw createError({
                statusCode: 503,
                statusMessage: 'Diese Funktion ist derzeit deaktiviert.',
            });
        }
        try {
            admin.initializeApp({
                credential: admin.credential.cert(JSON.parse(raw) as admin.ServiceAccount),
            });
        } catch (initError: any) {
            console.error('Firebase Admin konnte nicht initialisiert werden:', initError?.message);
            throw createError({
                statusCode: 500,
                statusMessage: 'Konnte Firebase Admin nicht initialisieren.',
            });
        }
    }
    return admin.firestore();
}

/**
 * Prüft das Firebase-ID-Token aus dem Header `Authorization: Bearer <token>`
 * und gibt die Nutzer-ID zurück, der es gehört. Ohne gültiges Token: null.
 * So entscheidet der Server, wessen Daten abgefragt werden, nicht der Browser.
 */
export async function getVerifiedUid(event: H3Event): Promise<string | null> {
    const header = getHeader(event, 'authorization') || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';
    if (!token) return null;
    getAdminDb(); // stellt sicher, dass das Admin SDK initialisiert ist
    try {
        const decoded = await admin.auth().verifyIdToken(token);
        return decoded.uid;
    } catch {
        return null;
    }
}
