// plugins/firebase.client.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

export default defineNuxtPlugin(nuxtApp => {
    // useRuntimeConfig() must be called inside the plugin callback (Nuxt context)
    const runtimeConfig = useRuntimeConfig();

    const firebaseConfig = {
        apiKey: (runtimeConfig.public.firebaseApiKey as string) || '',
        authDomain: "store-58778.firebaseapp.com",
        projectId: "store-58778",
        storageBucket: "store-58778.firebasestorage.app",
        messagingSenderId: "190090436487",
        appId: "1:190090436487:web:14c087c8698becac56fd22",
        measurementId: "G-79RKTRF23E"
    };

    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const firebaseFirestore = getFirestore(app);
    const firebaseStorage = getStorage(app);

    nuxtApp.provide('auth', auth);
    nuxtApp.provide('firebaseFirestore', firebaseFirestore);
    nuxtApp.provide('firebaseStorage', firebaseStorage);
});
