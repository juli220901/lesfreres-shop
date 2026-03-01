import admin from 'firebase-admin';
import { readFileSync } from 'fs';
import { resolve } from 'path';

export default defineEventHandler(async (event) => {
    // Initialisiere Admin SDK, falls noch nicht geschehen
    if (!admin.apps.length) {
        try {
            const serviceAccountPath = resolve(process.cwd(), 'scripts/credentials.json');
            const serviceAccount = JSON.parse(readFileSync(serviceAccountPath, 'utf8'));

            admin.initializeApp({
                credential: admin.credential.cert(serviceAccount)
            });
            console.log("Firebase Admin SDK erfolgreich initialisiert.");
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

        // Füge das Dokument zur orders Collection hinzu
        const docRef = await db.collection('orders').add({
            ...body,
            timestamp: admin.firestore.FieldValue.serverTimestamp() // Nutze Server-Zeit für Korrektheit
        });

        // Füge die ID zum Dokument hinzu (wie zuvor im Frontend)
        await docRef.update({ id: docRef.id });

        // Wenn ein Gutschein verwendet wurde, prüfe ob reuse === false. Wenn ja, markiere ihn als inaktiv (verbraucht)
        if (body.voucher) {
            const voucherQuery = await db.collection('vouchers').where('code', '==', body.voucher).get();

            if (!voucherQuery.empty) {
                const docSnap = voucherQuery.docs[0];
                const voucherData = docSnap.data();

                // Wir deaktivieren den Gutschein nur, wenn reuse false ist UND er noch aktiv war
                if (voucherData.reuse === false && voucherData.active !== false) {
                    await docSnap.ref.update({ active: false });
                    console.log(`Gutschein ${body.voucher} wurde erfolgreich deaktiviert.`);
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
