// // src/services/destinationService.js

// import { db } from "./firebase";
// import { 
//   collection, 
//   addDoc, 
//   serverTimestamp, 
//   query, 
//   orderBy, 
//   onSnapshot, 
//   doc, 
//   deleteDoc, 
//   getDoc 
// } from "firebase/firestore";
// import { getUserId } from "../utils/userId"; // helper to track local user

// // Reference to "destinations" collection
// const destinationsCollection = collection(db, "destinations");

// /**
//  * Add a new destination
//  * @param {Object} param0 - { title, highlights, tips, imageUrl }
//  * @returns {string} doc ID of new destination
//  */
// export async function addDestination({ title, highlights, tips, imageUrl }) {
//   const ownerId = getUserId();

//   const newDestination = {
//     title,
//     highlights,
//     tips,
//     imageUrl,
//     ownerId,
//     createdAt: serverTimestamp()
//   };

//   const docRef = await addDoc(destinationsCollection, newDestination);
//   return docRef.id;
// }

// /**
//  * Listen to destinations in real-time
//  * @param {Function} callback - called with array of destinations
//  * @returns {Function} unsubscribe function
//  */
// export function listenToDestinations(callback) {
//   const q = query(destinationsCollection, orderBy("createdAt", "desc"));

//   const unsubscribe = onSnapshot(q, (querySnapshot) => {
//     const destinations = querySnapshot.docs.map(doc => ({
//       id: doc.id,
//       ...doc.data()
//     }));
//     callback(destinations);
//   });

//   return unsubscribe; // call this to stop listening
// }

// /**
//  * Delete a destination if owned by the current user
//  * @param {string} id - document ID
//  * @returns {boolean} true if deleted, false if not allowed
//  */
// export async function deleteDestination(id) {
//   const docRef = doc(db, "destinations", id);
//   const snapshot = await getDoc(docRef);
//   const data = snapshot.data();
//   const localUserId = getUserId();

//   if (data?.ownerId === localUserId) {
//     await deleteDoc(docRef);
//     return true;
//   } else {
//     return false;
//   }
// }

// src/services/destinationService.js

// import { 
//   collection, 
//   addDoc, 
//   getDocs, 
//   getDoc, 
//   updateDoc, 
//   deleteDoc, 
//   doc 
// } from "firebase/firestore";

// import { db } from "./firebase";


// // Reference to the Firestore collection
// const destinationsRef = collection(db, "destinations");

// // -------------------------------
// // ADD NEW DESTINATION
// // -------------------------------
// export const addDestination = async (destinationData) => {
//   try {
//     const docRef = await addDoc(destinationsRef, destinationData);
//     return docRef.id;
//   } catch (error) {
//     console.error("Error adding destination:", error);
//     throw error;
//   }
// };

// // -------------------------------
// // GET ALL DESTINATIONS
// // -------------------------------
// export const getDestinations = async () => {
//   try {
//     const snapshot = await getDocs(destinationsRef);
//     return snapshot.docs.map((d) => ({
//       id: d.id,
//       ...d.data(),
//     }));
//   } catch (error) {
//     console.error("Error fetching destinations:", error);
//     throw error;
//   }
// };

// // -------------------------------
// // GET ONE DESTINATION BY ID
// // -------------------------------
// export const getDestinationById = async (id) => {
//   try {
//     const docRef = doc(db, "destinations", id);
//     const snapshot = await getDoc(docRef);

//     if (!snapshot.exists()) {
//       throw new Error("Destination not found");
//     }

//     return { id: snapshot.id, ...snapshot.data() };
//   } catch (error) {
//     console.error("Error fetching destination:", error);
//     throw error;
//   }
// };

// // -------------------------------
// // UPDATE DESTINATION
// // -------------------------------
// export const updateDestination = async (id, updatedData) => {
//   try {
//     const docRef = doc(db, "destinations", id);
//     await updateDoc(docRef, updatedData);
//     return true;
//   } catch (error) {
//     console.error("Error updating destination:", error);
//     throw error;
//   }
// };

// // -------------------------------
// // DELETE DESTINATION
// // -------------------------------
// export const deleteDestination = async (id) => {
//   try {
//     const docRef = doc(db, "destinations", id);
//     await deleteDoc(docRef);
//     return true;
//   } catch (error) {
//     console.error("Error deleting destination:", error);
//     throw error;
//   }
// };
// src/services/destinationService.js
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  query,
  orderBy,
} from "firebase/firestore";

import { db } from "./firebase";

// COLLECTION reference
const destinationRef = collection(db, "destinations");

// ⭐ Add a new destination
export const addDestination = async (data) => {
  return await addDoc(destinationRef, {
    ...data,
    createdAt: serverTimestamp(),
  });
};

// ⭐ Listen to destination updates (real-time)
export const listenToDestinations = (callback) => {
  const q = query(destinationRef, orderBy("createdAt", "desc"));

  return onSnapshot(q, (snapshot) => {
    const list = snapshot.docs.map((docItem) => ({
      id: docItem.id,
      ...docItem.data(),
    }));
    callback(list);
  });
};

// ⭐ Delete a destination
export const deleteDestination = async (id) => {
  return await deleteDoc(doc(db, "destinations", id));
};
