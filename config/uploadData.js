import { collection, doc, getDocs, setDoc } from "firebase/firestore";
import restaurants, { carouselImages, slots } from "../store/restaurants";
import { auth, db } from "./firebaseConfig";

// Check if restaurants collection already has data
export const checkDataExists = async () => {
  try {
    const restaurantsRef = collection(db, "restaurants");
    const snapshot = await getDocs(restaurantsRef);
    return !snapshot.empty;
  } catch (error) {
    console.log("Error checking data existence:", error);
    return false;
  }
};

// Upload restaurant data (only if authenticated and data doesn't exist)
export const uploadRestaurantData = async () => {
  try {
    // Check if user is authenticated
    if (!auth.currentUser) {
      console.log("User not authenticated. Skipping data upload.");
      return false;
    }

    // Check if data already exists
    const dataExists = await checkDataExists();
    if (dataExists) {
      console.log("Restaurant data already exists. Skipping upload.");
      return true;
    }

    console.log("Uploading restaurant data...");
    
    for (let i = 0; i < restaurants.length; i++) {
      const restaurant = restaurants[i];
      const docRef = doc(collection(db, "restaurants"), `restaurant_${i + 1}`);
      await setDoc(docRef, restaurant);
    }

    console.log("Restaurant data uploaded successfully");
    return true;
  } catch (error) {
    console.log("Error uploading restaurant data:", error);
    return false;
  }
};

// Upload all data collections
export const uploadAllData = async () => {
  try {
    if (!auth.currentUser) {
      console.log("User not authenticated. Cannot upload data.");
      return false;
    }

    // Upload restaurants
    await uploadRestaurantData();

    // Upload carousel images
    for (let i = 0; i < carouselImages.length; i++) {
      const imageData = carouselImages[i];
      const docRef = doc(collection(db, "restaurantImages"), `images_${i + 1}`);
      await setDoc(docRef, imageData);
    }

    // Upload slots
    for (let i = 0; i < slots.length; i++) {
      const slot = slots[i];
      const docRef = doc(collection(db, "slots"), slot.slot_id);
      await setDoc(docRef, slot);
    }

    console.log("All data uploaded successfully");
    return true;
  } catch (error) {
    console.log("Error uploading all data:", error);
    return false;
  }
};

// Legacy function for backward compatibility
export const uploadData = uploadRestaurantData;
