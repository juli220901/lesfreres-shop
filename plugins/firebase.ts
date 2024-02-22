// plugins/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
    apiKey: "AIzaSyCTYRGeSJq7GBZA-ojT483rozEnHOG7OEY",
    authDomain: "store-58778.firebaseapp.com",
    projectId: "store-58778",
    storageBucket: "store-58778.appspot.com",
    messagingSenderId: "190090436487",
    appId: "1:190090436487:web:14c087c8698becac56fd22",
    measurementId: "G-79RKTRF23E"
};

export default defineNuxtPlugin(nuxtApp => {
    // Initialisiere Firebase
    const app = initializeApp(firebaseConfig);

    // Exportiere die Firebase-Authentifizierung
    const auth = getAuth(app);

    // Initialisiere Firestore
    const firebaseFirestore = getFirestore(app);

    // Bereitstellen der Firebase-Dienste für die gesamte App
    nuxtApp.provide('auth', auth);
    nuxtApp.provide('firebaseFirestore', firebaseFirestore);
});
