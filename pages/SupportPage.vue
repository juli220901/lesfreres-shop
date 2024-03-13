<template>
    <div>
        <title>Support</title>
        <h1 class="center">Support</h1>
        <div class="container">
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
            </form>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { collection, addDoc, updateDoc } from 'firebase/firestore';
import { useNuxtApp } from '#imports';

// Firebase Firestore injizieren
const { $firebaseFirestore } = useNuxtApp();

// Refs für Formulardaten
const email = ref('');
const message = ref('');

// Funktion zum Absenden des Formulars
const submitForm = async () => {
    const msg = {
        email: email.value,
        message: message.value,
        timestamp: new Date().toISOString(),
    };

    const collectionRef = collection($firebaseFirestore, 'messages');

    try {
        const docRef = await addDoc(collectionRef, msg);
        await updateDoc(docRef, { id: docRef.id });

        console.log("Dokument geschrieben mit ID: ", docRef.id);

        // Formulardaten zurücksetzen
        email.value = '';
        message.value = '';
    } catch (error) {
        console.error("Fehler beim Hinzufügen des Dokuments: ", error);
    }
};
</script>

<style scoped lang="scss">
@import '~/style.scss';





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
}

.messageInput {
    min-height: 200px;
}

.mailInput {
    margin-top: 50px;
}
</style>