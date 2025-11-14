import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB1lBO4Sx6oX7cVIhMyLRANgLD_u_y5cn8",
  authDomain: "voyagevault-4a339.firebaseapp.com",
  projectId: "voyagevault-4a339",
  storageBucket: "voyagevault-4a339.appspot.com",
  messagingSenderId: "910535395404",
  appId: "1:910535395404:web:436d177c7a3544809c4ce9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firestore database
export const db = getFirestore(app);
