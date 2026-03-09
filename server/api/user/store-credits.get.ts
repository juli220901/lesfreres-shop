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
    const query = getQuery(event);
    const userId = query.userId as string;

    if (!userId) {
        throw createError({
            statusCode: 400,
            statusMessage: "Missing userId",
        });
    }

    try {
        const creditsSnap = await db.collection('storeCredits')
            .where('userId', '==', userId)
            .where('used', '==', false)
            .get();

        let balance = 0;
        creditsSnap.forEach(docSnap => {
            const data = docSnap.data();
            balance += (data.amount || 0);
        });

        return { balance };
    } catch (error: any) {
        console.error("Fehler beim Abrufen der Store Credits:", error);
        throw createError({
            statusCode: 500,
            statusMessage: "Fehler beim Abrufen der Store Credits.",
            data: error.message
        });
    }
});
