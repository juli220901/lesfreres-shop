
export default defineEventHandler(async (event) => {
    // Initialisiere Admin SDK, falls noch nicht geschehen
    const db = getAdminDb();
    // Die Nutzer-ID kommt aus dem geprüften Login-Token, nicht aus der URL.
    const userId = await getVerifiedUid(event);
    if (!userId) {
        throw createError({
            statusCode: 401,
            statusMessage: "Nicht angemeldet.",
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
