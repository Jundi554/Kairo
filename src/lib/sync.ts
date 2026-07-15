import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  collection, 
  query, 
  where, 
  getDocs,
  onSnapshot,
  Timestamp,
  addDoc,
  deleteDoc
} from 'firebase/firestore';
import { db } from './firebase';
import { UserProfile, Bagasi, WalletTransaction } from '../types';

/**
 * Synchronize user profile with Firestore
 */
export const syncUserProfile = async (uid: string, profile: UserProfile) => {
  const userRef = doc(db, 'users', uid);
  
  // Force admin role for the specific user
  if (profile.email === 'jundi554siap@gmail.com') {
    profile.role = 'admin';
  }

  try {
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      // Create new user profile in Firestore
      await setDoc(userRef, {
        ...profile,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      });
      return profile;
    } else {
      // Return the existing profile from Firestore, but update role if necessary
      const data = userSnap.data() as UserProfile;
      
      if (profile.email === 'jundi554siap@gmail.com' && data.role !== 'admin') {
        await updateDoc(userRef, { role: 'admin', updatedAt: Timestamp.now() });
        data.role = 'admin';
      }
      
      return data;
    }
  } catch (err: any) {
    console.warn('Failed to sync user profile:', err);
    // If offline or other error, return the local profile so the app doesn't crash
    return profile;
  }
};

/**
 * Update existing user profile in Firestore
 */
export const updateUserProfileInFirestore = async (uid: string, updates: Partial<UserProfile>) => {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, {
    ...updates,
    updatedAt: Timestamp.now()
  });
};

/**
 * Generic function to subscribe to a public collection
 */
export const subscribeToCollection = <T>(collectionName: string, callback: (data: T[]) => void) => {
  const q = query(collection(db, collectionName));
  return onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as T));
    callback(data);
  }, (err) => {
    console.warn(`Error subscribing to ${collectionName}:`, err);
  });
};

/**
 * Generic function to subscribe to an owned collection
 */
export const subscribeToOwnedCollection = <T>(collectionName: string, uid: string, callback: (data: T[]) => void) => {
  const q = query(collection(db, collectionName), where('userId', '==', uid));
  return onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as T));
    callback(data);
  }, (err) => {
    console.warn(`Error subscribing to ${collectionName} for user ${uid}:`, err);
  });
};

/**
 * Generic function to add a document to a collection
 */
export const addDocToCollection = async (collectionName: string, data: any) => {
  const docRef = await addDoc(collection(db, collectionName), {
    ...data,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now()
  });
  return docRef.id;
};

/**
 * Generic function to update a document in a collection
 */
export const updateDocInCollection = async (collectionName: string, docId: string, updates: any) => {
  const docRef = doc(db, collectionName, docId);
  await updateDoc(docRef, {
    ...updates,
    updatedAt: Timestamp.now()
  });
};

/**
 * Generic function to delete a document from a collection
 */
export const deleteDocFromCollection = async (collectionName: string, docId: string) => {
  const docRef = doc(db, collectionName, docId);
  await deleteDoc(docRef);
};

// Legacy exports matching original ones for backward compatibility
export const subscribeToShipments = (uid: string, callback: (shipments: any[]) => void) => subscribeToCollection('shipments', callback);
export const addShipmentToFirestore = async (uid: string, shipment: any) => addDocToCollection('shipments', { ...shipment, userId: uid });
export const updateShipmentInFirestore = async (shipmentId: string, updates: any) => updateDocInCollection('shipments', shipmentId, updates);
export const deleteShipmentFromFirestore = async (shipmentId: string) => deleteDocFromCollection('shipments', shipmentId);

export const subscribeToTransactions = (uid: string, callback: (transactions: WalletTransaction[]) => void) => subscribeToOwnedCollection('wallet_transactions', uid, callback);
export const addTransactionToFirestore = async (uid: string, transaction: Partial<WalletTransaction>) => addDocToCollection('wallet_transactions', { ...transaction, userId: uid });
