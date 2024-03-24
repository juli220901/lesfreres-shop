import { collection, getDocs, Firestore } from 'firebase/firestore';
import { useData } from '~/stores/data';

type Perle = {
    length: number;
    special: string;
    name: string;
    image: string;
    cost: number;
    color: string;
    categoriesArray: [];
}

type Perlen = Perle[];


export default defineNuxtRouteMiddleware(async (to, from) => {
    const dataStore = useData();
    const nuxtApp = useNuxtApp();

    const $firebaseFirestore = nuxtApp.$firebaseFirestore as Firestore;


    const getUniqueCategoriesArray = async (): Promise<string[]> => {
        const collectionRef = collection($firebaseFirestore, 'perlen');
        const uniqueNames = new Set<string>();
        try {

            const querySnapshot = await getDocs(collectionRef);
            querySnapshot.forEach((doc) => {
                const categories = doc.data().categories;
                if (Array.isArray(categories)) { // Überprüfen, ob special ein Array ist
                    categories.forEach((item) => {
                        if (typeof item === 'string') { // Stellen Sie sicher, dass jeder Eintrag im Array ein String ist
                            uniqueNames.add(item);
                        }
                    });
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


    if (dataStore.perlen.length === 0 || dataStore.categoriesUnique.length === 0) {

        // Laden Sie hier Ihre Daten und speichern Sie sie im Store
        const categories = await getUniqueCategoriesArray();
        await dataStore.setCategoriesUnique(categories);

        const perlen = await getImagesArray();
        await dataStore.setPerlen(perlen);
    }



})