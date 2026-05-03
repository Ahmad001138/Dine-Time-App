import {
    addDoc,
    collection,
    doc,
    getDoc,
    getDocs,
    orderBy,
    query,
    updateDoc,
    where
} from "firebase/firestore";
import { auth, db } from "./firebaseConfig";

// Restaurant services
export const getRestaurants = async () => {
  try {
    const restaurantsRef = collection(db, "restaurants");
    const snapshot = await getDocs(restaurantsRef);
    
    if (snapshot.empty) {
      console.log("No restaurants found in database");
      return [];
    }
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.log("Error fetching restaurants:", error);
    throw error;
  }
};

export const getRestaurantById = async (restaurantId) => {
  try {
    const docRef = doc(db, "restaurants", restaurantId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    } else {
      console.log("No restaurant found with ID:", restaurantId);
      return null;
    }
  } catch (error) {
    console.log("Error fetching restaurant:", error);
    throw error;
  }
};

// Slot services
export const getAvailableSlots = async (restaurantId, date) => {
  try {
    const slotsRef = collection(db, "slots");
    const q = query(
      slotsRef,
      where("res_id", "==", restaurantId),
      where("available", "==", true)
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.log("Error fetching slots:", error);
    throw error;
  }
};

// Booking services (requires authentication)
export const createBooking = async (bookingData) => {
  try {
    if (!auth.currentUser) {
      throw new Error("User must be authenticated to create bookings");
    }
    
    const bookingWithUser = {
      ...bookingData,
      user_id: auth.currentUser.uid,
      createdAt: new Date().toISOString(),
      status: 'pending'
    };
    
    const docRef = await addDoc(collection(db, "bookings"), bookingWithUser);
    return { id: docRef.id, ...bookingWithUser };
  } catch (error) {
    console.log("Error creating booking:", error);
    throw error;
  }
};

export const getUserBookings = async () => {
  try {
    if (!auth.currentUser) {
      throw new Error("User must be authenticated to view bookings");
    }
    
    const bookingsRef = collection(db, "bookings");
    const q = query(
      bookingsRef,
      where("user_id", "==", auth.currentUser.uid),
      orderBy("createdAt", "desc")
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.log("Error fetching user bookings:", error);
    throw error;
  }
};

export const updateBookingStatus = async (bookingId, status) => {
  try {
    if (!auth.currentUser) {
      throw new Error("User must be authenticated to update bookings");
    }
    
    const bookingRef = doc(db, "bookings", bookingId);
    await updateDoc(bookingRef, { 
      status,
      updatedAt: new Date().toISOString()
    });
    
    return true;
  } catch (error) {
    console.log("Error updating booking:", error);
    throw error;
  }
};

// User profile services
export const createUserProfile = async (userData) => {
  try {
    if (!auth.currentUser) {
      throw new Error("User must be authenticated to create profile");
    }
    
    const userProfile = {
      ...userData,
      user_id: auth.currentUser.uid,
      email: auth.currentUser.email,
      createdAt: new Date().toISOString()
    };
    
    const userRef = doc(db, "users", auth.currentUser.uid);
    await setDoc(userRef, userProfile);
    
    return userProfile;
  } catch (error) {
    console.log("Error creating user profile:", error);
    throw error;
  }
};

export const getUserProfile = async () => {
  try {
    if (!auth.currentUser) {
      throw new Error("User must be authenticated to view profile");
    }
    
    const userRef = doc(db, "users", auth.currentUser.uid);
    const docSnap = await getDoc(userRef);
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    } else {
      console.log("No user profile found");
      return null;
    }
  } catch (error) {
    console.log("Error fetching user profile:", error);
    throw error;
  }
};