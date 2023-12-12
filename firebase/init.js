import { initializeApp } from "firebase/app";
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

// init firebase
const firebaseApp = initializeApp(firebaseConfig)

// init firestore service
const firebaseFirestore = getFirestore(firebaseApp)

export default firebaseFirestore