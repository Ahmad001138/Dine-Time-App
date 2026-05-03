// Firestore Security Rules for Dine Time App
// Copy these rules to your Firebase Console -> Firestore Database -> Rules

export const firestoreRules = `
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read access to restaurants for all users (authenticated and unauthenticated)
    match /restaurants/{restaurantId} {
      allow read: if true;
      allow write: if request.auth != null; // Only authenticated users can write
    }
    
    // Allow read access to restaurant images for all users
    match /restaurantImages/{imageId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Allow read access to slots for all users
    match /slots/{slotId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // User-specific data - only accessible by the user themselves
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Bookings - users can only access their own bookings
    match /bookings/{bookingId} {
      allow read, write: if request.auth != null && 
        (request.auth.uid == resource.data.user_id || 
         request.auth.uid == request.resource.data.user_id);
    }
    
    // Admin collection - only for authenticated admin users
    match /admin/{document=**} {
      allow read, write: if request.auth != null && 
        request.auth.token.admin == true;
    }
  }
}
`;

// Instructions for applying these rules:
// 1. Go to Firebase Console
// 2. Select your project (dine-time-yt)
// 3. Navigate to Firestore Database
// 4. Click on "Rules" tab
// 5. Replace the existing rules with the rules above
// 6. Click "Publish"