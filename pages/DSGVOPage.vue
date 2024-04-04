<template>
    <div>
        <title>AGB</title>
        <div class="container">
            <h1>Datenschutzerklärung</h1>

            <h2>Datenschutz</h2>
            <p>[Erklärung, wie Kundendaten gesammelt, verwendet und geschützt werden].</p>


            <div class="footer spaceBottom">
                <p>&copy; 2024 Les Freres. Alle Rechte vorbehalten.</p>
            </div>

            <h2>Newsletter</h2>
            <p>Hier können Sie sich für den Newsletter abmelden und lauter tolle Sachen verpassen :(</p>
            <form @submit.prevent="unsubmitNewsletter()" class="horizontal spaceBottom">

                <input class="inputOnly inputBtn" type="email" placeholder="Email" v-model="email" />
                <button class="buttonInput" type="submit">abmelden</button>
            </form>

            <div v-if="errorMsg">
                <p class="error-msg">{{ errorMsg }}</p>
            </div>

            <div v-if="completMsg">
                <p class="complet-msg">{{ completMsg }}</p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { collection, query, where, getDocs, updateDoc } from 'firebase/firestore';

const { $firebaseFirestore } = useNuxtApp();
const email = ref('');
const errorMsg = ref("");
const completMsg = ref("");

// Watcher für errorMsg
watch(errorMsg, () => {
    setTimeout(() => {
        errorMsg.value = "";
    }, 5000);
}, { deep: true });

// Watcher für completMsg
watch(completMsg, () => {
    setTimeout(() => {
        completMsg.value = "";
    }, 5000);
}, { deep: true });

const unsubmitNewsletter = async () => {
    const emailValue = email.value; // Stelle sicher, dass `email` korrekt aus deinem Formular bezogen wird
    if (!emailValue) {
        console.log('Keine E-Mail angegeben.');
        return; // Beende die Funktion, falls keine E-Mail angegeben wurde
    }

    const newsletterRef = collection($firebaseFirestore, 'newsletter');
    const q = query(newsletterRef, where('email', '==', emailValue));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) {
        // E-Mail existiert bereits in der Collection
        const docRef = querySnapshot.docs[0].ref; // Erhalte die Referenz des ersten Dokuments
        const docData = querySnapshot.docs[0].data();
        if (docData.allowed === "yes") {
            await updateDoc(docRef, { allowed: "no" }); // Setze `allowed` auf "no", falls es vorher auf "yes" gesetzt war
            completMsg.value = "Erfolgreich abgemeldet";
            console.log(`E-Mail ${emailValue} wurde erfolgreich im Newsletter deaktiviert.`);
        } else {
            errorMsg.value = "Newsletter bereits deaktiviert";
            console.log(`E-Mail ${emailValue} ist bereits deaktiviert.`);
        }
    } else {
        errorMsg.value = "Keine Newsletter anmeldung vorhanden";

        console.log(`E-Mail nicht angemeldet.`);
    }
    email.value = ""; // Setze das E-Mail-Feld zurück
};

</script>

<style scoped lang="scss">
@import '~/style.scss';

.container {
    width: 80%;
    margin: auto;
    padding: 20px;
}

h1 {
    text-align: center;
}

.spaceBottom {
    margin-bottom: 50px;
}

h2 {
    color: black;
}

p {
    text-align: justify;
}

.footer {
    text-align: center;
    margin-top: 40px;
    font-size: 0.8em;
}

.buttonInput {
    border-top-left-radius: 0px;
    border-bottom-left-radius: 0px;
    border-top-right-radius: 4px;
    border-bottom-right-radius: 4px;
}

.inputBtn {
    border-top: 2px solid #000;
    border-left: 2px solid #000;
    border-bottom: 2px solid #000;
    border-right: none;
    border-top-left-radius: 4px;
    border-bottom-left-radius: 4px;
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
}
</style>