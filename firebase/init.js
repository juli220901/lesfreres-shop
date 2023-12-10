import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBfKzhlV19fqv2tlHhWYwQJLeSXDvlP9QY",
    authDomain: "ketteshopfinal.firebaseapp.com",
    projectId: "ketteshopfinal",
    storageBucket: "ketteshopfinal.appspot.com",
    messagingSenderId: "587976268898",
    appId: "1:587976268898:web:7c7ad5d3088b4bacc5853b",
    measurementId: "G-WHDVJFEV8S"
  };

// init firebase
const firebaseApp = initializeApp(firebaseConfig)

// init firestore service
const firebaseFirestore = getFirestore(firebaseApp)

export default firebaseFirestore