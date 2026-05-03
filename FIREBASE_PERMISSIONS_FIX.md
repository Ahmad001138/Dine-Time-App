# Firebase Permissions Error Fix

## Problem
The app was encountering `[FirebaseError: Missing or insufficient permissions.]` because:

1. The home screen was trying to upload data to Firestore on every render
2. Firestore security rules were blocking unauthenticated write operations
3. No proper error handling for Firestore operations

## Solution Implemented

### 1. Updated Firestore Security Rules
Created `config/firestoreRules.js` with proper security rules that:
- Allow **read access** to restaurants, slots, and images for all users (including guests)
- Require **authentication** for write operations
- Protect user-specific data (bookings, profiles)

### 2. Enhanced Upload Data Logic
Updated `config/uploadData.js` to:
- Check if user is authenticated before uploading
- Verify if data already exists to avoid duplicate uploads
- Provide better error handling and logging
- Support uploading all data collections (restaurants, images, slots)

### 3. Created Firestore Service Layer
Added `config/firestoreService.js` with:
- Safe read operations for restaurants and slots
- Authenticated operations for bookings and user profiles
- Proper error handling and fallbacks

### 4. Fixed Home Screen
Updated `app/(tabs)/home.jsx` to:
- Use safe read operations instead of write operations
- Implement loading states and error handling
- Fallback to local data when Firestore is unavailable
- Remove automatic data upload on every render

## Steps to Apply the Fix

### Step 1: Update Firebase Security Rules
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `dine-time-yt`
3. Navigate to **Firestore Database** → **Rules**
4. Replace existing rules with the rules from `config/firestoreRules.js`
5. Click **Publish**

### Step 2: Test the Application
The app should now work without permissions errors:
- **Guest users** can browse restaurants (read-only access)
- **Authenticated users** can create bookings and profiles
- **Fallback** to local data if Firestore is unavailable

### Step 3: Optional - Upload Initial Data
If you want to populate Firestore with restaurant data:

```javascript
// In your app, after user authentication
import { uploadAllData } from './config/uploadData';

// Call this once after user signs in
await uploadAllData();
```

## Key Changes Made

### Security Rules (Apply in Firebase Console)
```javascript
// Allow read access to restaurants for all users
match /restaurants/{restaurantId} {
  allow read: if true;
  allow write: if request.auth != null;
}

// User data only accessible by owner
match /users/{userId} {
  allow read, write: if request.auth != null && request.auth.uid == userId;
}

// Bookings only accessible by owner
match /bookings/{bookingId} {
  allow read, write: if request.auth != null && 
    (request.auth.uid == resource.data.user_id || 
     request.auth.uid == request.resource.data.user_id);
}
```

### Code Changes
- ✅ Safe Firestore read operations
- ✅ Authentication checks before writes
- ✅ Graceful error handling
- ✅ Local data fallback
- ✅ Proper loading states

## Benefits
1. **No more permissions errors** - proper security rules
2. **Better user experience** - graceful fallbacks and loading states
3. **Secure data access** - authentication required for sensitive operations
4. **Guest access** - users can browse without signing up
5. **Scalable architecture** - proper service layer for Firestore operations

## Usage Examples

### Reading Restaurants (Works for all users)
```javascript
import { getRestaurants } from './config/firestoreService';

const restaurants = await getRestaurants();
```

### Creating Bookings (Requires authentication)
```javascript
import { createBooking } from './config/firestoreService';

// User must be signed in
const booking = await createBooking({
  res_id: 'restaurant_1',
  date: '2025-12-30',
  persons: 2
});
```

The app now handles Firebase permissions correctly and provides a smooth experience for both guest and authenticated users.