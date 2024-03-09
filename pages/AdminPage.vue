<template>
    <div>
        <button @click="add">add</button>
    </div>
</template>

<script setup>
import { collection, getDocs, addDoc, updateDoc } from 'firebase/firestore';
const { $firebaseFirestore } = useNuxtApp();

const images = ["letterA.png"
    , "letterB.png"
    , "letterC.png"
    , "letterD.png"
    , "letterE.png"
    , "letterF.png"
    , "letterG.png"
    , "letterH.png"
    , "letterI.png"
    , "letterJ.png"
    , "letterK.png"
    , "letterL.png"
    , "letterM.png"
    , "letterN.png"
    , "letterO.png"
    , "letterP.png"
    , "letterQ.png"
    , "letterR.png"
    , "letterS.png"
    , "letterT.png"
    , "letterU.png"
    , "letterV.png"
    , "letterW.png"
    , "letterX.png"
    , "letterY.png"
    , "letterZ.png"]

const add = async () => {

    for (const image of images) {
        console.log(image); // Beispielaktion: Ausgabe des aktuellen Elements
        // erstellt ein Object einer Kette
        const myObject = {
            color: "white",
            cost: 0.1,
            image: image,
            length: 0.1,
            special: "Buchstaben",
            sizeX: 0.1,
            sizeY: 0.1,
        };

        // Verweisen Sie auf die gewünschte Sammlung in Ihrer Firestore-Datenbank
        const collectionRef = collection($firebaseFirestore, 'perlen'); // Ersetzen Sie 'IhreSammlung' durch den tatsächlichen Namen Ihrer Sammlung

        try {
            // Fügen Sie das Objekt zur Sammlung hinzu
            const docRef = await addDoc(collectionRef, myObject);
            console.log("done")
            // Greifen Sie auf die automatisch erstellte ID zu und fügen Sie sie als Feld im Dokument hinzu

        } catch (error) {
            console.error('Fehler beim Hinzufügen des Dokuments:', error);
        }


    }
}


</script>