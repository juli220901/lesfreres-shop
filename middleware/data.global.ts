import { collection, getDocs, Firestore } from 'firebase/firestore';
import { useData } from '~/stores/data';

type Perle = {
    length: number;
    spezial: string;
    name: string;
    image: string;
    cost: number;
    color: string;
}

type Perlen = Perle[];


export default defineNuxtRouteMiddleware(async (to, from) => {
    const dataStore = useData();
    const nuxtApp = useNuxtApp();

    const $firebaseFirestore = nuxtApp.$firebaseFirestore as Firestore;


    const getUniqueNamesArray = async (): Promise<string[]> => {
        const collectionRef = collection($firebaseFirestore, 'perlen');
        const uniqueNames = new Set<string>();

        try {
            const querySnapshot = await getDocs(collectionRef);
            querySnapshot.forEach((doc) => {
                const spezial = doc.data().spezial;
                if (typeof spezial === 'string') { // Stellen Sie sicher, dass spezial ein String ist
                    uniqueNames.add(spezial);
                }
            });
            return Array.from(uniqueNames);
        } catch (error) {
            console.error('Error getting unique names: ', error);
            return []; // Ein leeres Array zurückgeben, falls ein Fehler auftritt
        }
    };


    const getImagesArray = async (): Promise<Perlen> => {
        const collectionRef = collection($firebaseFirestore, 'perlen');
        const images = new Set<Perle>(); // Stellen Sie sicher, dass der Typ hier korrekt ist

        try {
            const querySnapshot = await getDocs(collectionRef);
            querySnapshot.forEach((doc) => {
                const data = doc.data() as Perle; // Nehmen Sie an, dass die Daten dem Perle-Typ entsprechen
                images.add(data);
            });

            return Array.from(images);
        } catch (error) {
            console.error('Error getting images: ', error);
            return []; // Ein leeres Array zurückgeben, falls ein Fehler auftritt
        }
    }


    if (dataStore.categories.length === 0 || dataStore.perlen.length === 0) {
        // Laden Sie hier Ihre Daten und speichern Sie sie im Store
        const cats = await getUniqueNamesArray(); // Warten auf das Promise, um es aufzulösen
        await dataStore.setCats(cats);

        const perlen = await getImagesArray();
        await dataStore.setPerlen(perlen);
    }



})