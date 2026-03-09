<template>
    <TextPageLayout title="Support">
        <p class="background-color centerText">
            Wenn Sie ein Anliegen oder Fragen zu Ihrer Bestellung haben, verwenden Sie gerne dieses Formular. Wir
            werden uns schnellstmöglich um die Bearbeitung Ihrer Anfrage kümmern.
        </p>
        <p class="background-color centerText">
            Oder schreiben Sie direkt eine E-Mail an <a href="mailto:support@lesfreres.de">support@lesfreres.de</a>
        </p>
        <form @submit.prevent="submitForm" novalidate>
            <div>
                <input class="mailInput" type="email" v-model="email" placeholder="Deine E-Mail-Adresse"
                    aria-label="Deine E-Mail-Adresse" />
                <p v-if="emailError" class="error-msg">{{ emailError }}</p>
            </div>
            <div>
                <textarea class="messageInput" v-model="message" placeholder="Deine Nachricht"
                    aria-label="Deine Nachricht"></textarea>
            </div>
            <div>
                <button class="btn" type="submit">Absenden</button>
            </div>
            <div v-if="showBanner">
                <p class="complet-msg">Danke für Ihre Support-Anfrage</p>
            </div>
        </form>
    </TextPageLayout>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { collection, addDoc, updateDoc } from "firebase/firestore";
import { useNuxtApp, useHead } from "#imports";
import { onAuthStateChanged } from "firebase/auth";
import TextPageLayout from '~/components/TextPageLayout.vue';

// SEO Optimierung mit useHead
useHead({
    title: "Support | Les Freres - Individuelle Ketten selbst gestalten",
    meta: [
        { name: "description", content: "Kontaktieren Sie unser Support-Team für Fragen oder Anliegen zu Ihrer Bestellung. Schnelle und zuverlässige Unterstützung!" },
        { name: "keywords", content: "Support, Les Freres, Kundenservice, Ketten gestalten, Hilfe, Bestellung, Kontakt" },
        { name: "author", content: "Les Freres" },
        { property: "og:title", content: "Support | Les Freres - Individuelle Ketten selbst gestalten" },
        { property: "og:description", content: "Kontaktieren Sie unser Support-Team für Fragen oder Anliegen zu Ihrer Bestellung. Schnelle und zuverlässige Unterstützung!" },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "https://www.lesfreres.de/hilfe" },
    ],
    link: [
        { rel: "canonical", href: "https://www.lesfreres.de/hilfe" },
    ],
});

// Refs für Formulardaten und Banner-Anzeigestatus
const email = ref("");
const message = ref("");
const showBanner = ref(false);
const emailError = ref("");
const activeUser = ref(false);
const { $auth, $firebaseFirestore } = useNuxtApp();

const validateEmail = (emailInput) => {
    if (!emailInput) return "Bitte gib deine E-Mail-Adresse ein.";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput)) return "Bitte gib eine gültige E-Mail-Adresse ein.";
    return "";
};

onMounted(() => {
    if ($auth) {
        onAuthStateChanged($auth, (user) => {
            activeUser.value = user;
        });
    }
});

// Funktion zum Absenden des Formulars
const submitForm = async () => {
    const validationError = validateEmail(email.value);
    emailError.value = validationError;
    if (validationError) return;

    if (!message.value.trim()) {
        emailError.value = "Bitte gib eine Nachricht ein.";
        return;
    }
    emailError.value = "";

    let user = activeUser.value ? activeUser.value.uid : "noUser";

    const msg = {
        email: email.value,
        message: message.value,
        timestamp: new Date().toISOString(),
        userId: user,
    };

    const collectionRef = collection($firebaseFirestore, "messages");

    try {
        const docRef = await addDoc(collectionRef, msg);
        await updateDoc(docRef, { id: docRef.id });

        console.log("Dokument geschrieben mit ID: ", docRef.id);

        // Banner anzeigen
        showBanner.value = true;
        setTimeout(() => {
            showBanner.value = false;
        }, 5000);

        // Formulardaten zurücksetzen
        email.value = "";
        message.value = "";
    } catch (error) {
        console.error("Fehler beim Hinzufügen des Dokuments: ", error);
    }
};
</script>

<style scoped lang="scss">
@use "~/style.scss" as style;

form {
    display: flex;
    flex-direction: column;
    align-items: stretch;
}

.messageInput,
.mailInput {
    font-size: 18px;
    border: 2px solid black;
    border-radius: 5px;
    width: 95%;
    margin: 0 auto 20px auto;
    display: block;
}

.messageInput {
    min-height: 200px;
}

.mailInput {
    margin-top: 50px;
    padding: 12px 14px;
}

a {
    font-weight: bold;
}

.error-msg {
    color: red;
    font-size: 14px;
    margin: -15px auto 10px auto;
    width: 95%;
    display: block;
}
</style>