<template>
    <div>
        <!-- Trigger Button -->
        <button @click="openModal">Newsletter anmelden</button>
        <h1>adsddfsfdsfffffdfdfdsdsdfssdasdasdasd</h1>

        <!-- Modal Component -->
        <ModalComponent :isOpen="isModalOpen" @close="closeModal">
            <template #default>
                <div>
                    <h2>Melde dich für unseren Newsletter an</h2>
                    <form @submit.prevent="submitNewsletter">
                        <input class="inputOnly" style="margin: 6px;" v-model="email" type="email"
                            placeholder="Deine E-Mail Adresse" required>
                        <button style="height: 15%;" type="submit">Anmelden</button>
                    </form>
                </div>
            </template>
        </ModalComponent>


        <h1>adsdasdasdasd</h1>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import ModalComponent from '~/component/ModalComponent.vue'; // Pfad zu deiner Modal-Komponente anpassen
import { collection, query, where, getDocs, addDoc, updateDoc } from 'firebase/firestore';

const isModalOpen = ref(false);
const email = ref('');
const { $firebaseFirestore } = useNuxtApp();

const openModal = () => {
    isModalOpen.value = true;
};

const closeModal = () => {
    isModalOpen.value = false;
};


const submitNewsletter = async () => {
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
        const docRef = querySnapshot.docs[0]; // Nehme das erste Dokument (sollte nur eines sein)
        const docData = docRef.data();
        console.log(`E-Mail existiert bereits. Allowed: ${docData.allowed}`);
    } else {
        // E-Mail existiert nicht, füge sie hinzu und setze `allowed` auf "yes"
        await addDoc(newsletterRef, {
            email: emailValue,
            allowed: "yes"
        });
        console.log(`E-Mail ${emailValue} erfolgreich zum Newsletter hinzugefügt und als erlaubt markiert.`);
    }

    closeModal(); // Funktion zum Schließen des Modals, annehmen dass diese bereits definiert ist
};

</script>
