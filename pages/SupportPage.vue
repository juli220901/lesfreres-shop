<template>
    <div>
        <title>Les Freres - Support | Individuelle Ketten selbst gestalten</title>
        <h1 class="center">Support</h1>
        <div class="container">
            <p class="background-color">Wenn Sie ein anliegen oder Fragen zu Ihrere Bestellung haben verwenden Sie
                gerne diese Formular. Wir
                werden uns schnellstmöglich um die Bearbeitung Ihrer Anfrage kümmern. </p>
            <p class="background-color">Oder schreiben sie direkt eine E-Mail an <a href=" mailto:support@lesfreres.de">
                    support@lesfreres.de</a>
            </p>
            <form @submit.prevent="submitForm">
                <div>
                    <input class="mailInput" type="email" v-model="email" placeholder="Deine E-Mail-Adresse" />
                </div>
                <div>
                    <textarea class="messageInput" v-model="message" placeholder="Deine Nachricht"></textarea>
                </div>
                <div>
                    <button class="btn" type="submit">Absenden</button>
                </div>
                <div v-if="showBanner">
                    <p class="complet-msg">Danke für Ihre Support-Anfrage</p>
                </div>
            </form>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { collection, addDoc, updateDoc } from 'firebase/firestore';
import { useNuxtApp } from '#imports';

// Firebase Firestore injizieren

// Refs für Formulardaten und Banner-Anzeigestatus
const email = ref('');
const message = ref('');
const showBanner = ref(false); // Steuert die Anzeige des Banners
const activeUser = ref(false);
const { $auth, $firebaseFirestore } = useNuxtApp();
import { onAuthStateChanged } from 'firebase/auth';


onAuthStateChanged($auth, (user) => {
    activeUser.value = user;
});


// Funktion zum Absenden des Formulars
const submitForm = async () => {

    let user = activeUser.value ? activeUser.value.uid : "noUser";


    const msg = {
        email: email.value,
        message: message.value,
        timestamp: new Date().toISOString(),
        userId: user,
    };

    const collectionRef = collection($firebaseFirestore, 'messages');

    try {
        const docRef = await addDoc(collectionRef, msg);
        await updateDoc(docRef, { id: docRef.id });

        console.log("Dokument geschrieben mit ID: ", docRef.id);

        // Banner anzeigen
        showBanner.value = true;
        setTimeout(() => {
            showBanner.value = false;
        }, 5000); // Nach 5 Sekunden ausblenden

        // Formulardaten zurücksetzen
        email.value = '';
        message.value = '';
    } catch (error) {
        console.error("Fehler beim Hinzufügen des Dokuments: ", error);
    }
};

</script>

<style scoped lang="scss">
@use '~/style.scss' as style;





.container {
    width: 80%;
    margin: auto;
    padding: 20px;
    text-align: center;
}

.center {
    text-align: center;
}

.messageInput,
.mailInput {
    font-size: 18px;
    /* Beispiel für eine größere Schriftgröße */
    border: 2px solid black;
    border-radius: 5px;
    width: 80%;
    margin-bottom: 20px;
    // font-family: Times New Roman, serif;

}

.messageInput {
    min-height: 200px;
    font-size: 18px;
    //   font-family: Times New Roman, serif;


}

.mailInput {
    margin-top: 50px;
}

a {
    font-weight: bold;
}
</style>