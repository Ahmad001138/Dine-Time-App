import { createContext, useContext, useState, useEffect } from 'react';
import initialRestaurants from '../store/restaurants';
import { auth, db } from '../config/firebaseConfig';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut 
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { Colors } from '../assets/Colors';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('dark');
  const [favorites, setFavorites] = useState([]);
  const [loggedInUserIds, setLoggedInUserIds] = useState([]);
  const [restaurants, setRestaurants] = useState(initialRestaurants);
  const [accounts, setAccounts] = useState([
    {
      id: 'admin-1',
      name: 'DineTime Super Admin',
      email: 'admin@dine.com',
      password: 'Admin@123',
      phone: '0300-0000000',
      role: 'super_admin',
    },
    {
      id: 'rest-admin-1',
      name: 'Bundu Khan Manager',
      email: 'manager@dine.com',
      password: 'Manager@123',
      phone: '0300-9999999',
      role: 'restaurant_admin',
      assignedRestaurantId: 'res-001',
    },
    {
      id: 'user-1',
      name: 'Ahmed Ali',
      email: 'demo@dine.com',
      password: 'password123',
      phone: '0300-1234567',
      role: 'user',
    },
  ]);
  const [bookings, setBookings] = useState([
    {
      id: '1',
      userId: 'user-1',
      restaurantName: 'Bundu Khan',
      date: '2025-12-30',
      time: '19:00',
      guests: 4,
      pricePerPerson: 1200,
      totalPrice: 4800,
      status: 'confirmed'
    },
    {
      id: '2',
      userId: 'user-1',
      restaurantName: 'Haveli Restaurant',
      date: '2025-12-28',
      time: '20:30',
      guests: 2,
      pricePerPerson: 1500,
      totalPrice: 3000,
      status: 'completed'
    }
  ]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (userDoc.exists()) {
            const userData = userDoc.data();
            setUser({
              id: firebaseUser.uid,
              ...userData,
              email: firebaseUser.email,
            });
          } else {
            setUser({
              id: firebaseUser.uid,
              name: firebaseUser.displayName || 'User',
              email: firebaseUser.email,
              role: 'user',
            });
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      } else {
        // Only clear if not a mock admin
        setUser(prev => (prev?.isMock ? prev : null));
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const markUserAsLoggedIn = (accountId) => {
    if (!accountId) return;
    setLoggedInUserIds((prev) => (prev.includes(accountId) ? prev : [accountId, ...prev]));
  };

  const login = async (email, password) => {
    if (!email || !password) return { success: false, message: 'Email and password are required' };

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedPassword = password.trim();

    // 1. Check Mock Admins first (as per user request: "not for admins")
    const matchedAccount = accounts.find(
      (account) =>
        account.email === normalizedEmail &&
        account.password === normalizedPassword &&
        (account.role === 'super_admin' || account.role === 'restaurant_admin')
    );

    if (matchedAccount) {
      const adminUser = {
        id: matchedAccount.id,
        name: matchedAccount.name,
        email: normalizedEmail,
        phone: matchedAccount.phone,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        role: matchedAccount.role,
        assignedRestaurantId: matchedAccount.assignedRestaurantId || null,
        isMock: true,
      };
      setUser(adminUser);
      markUserAsLoggedIn(matchedAccount.id);
      return { success: true, user: adminUser };
    }

    // 2. Use Firebase for regular users
    try {
      const userCredential = await signInWithEmailAndPassword(auth, normalizedEmail, normalizedPassword);
      markUserAsLoggedIn(userCredential.user.uid);
      return { success: true };
    } catch (error) {
      let message = 'Login failed. Please check your credentials.';
      
      // Map Firebase error codes to user-friendly messages
      switch (error.code) {
        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
          message = 'Invalid username or password.';
          break;
        case 'auth/invalid-email':
          message = 'The email address is invalid.';
          break;
        case 'auth/user-disabled':
          message = 'This account has been disabled.';
          break;
        case 'auth/too-many-requests':
          message = 'Too many failed attempts. Please try again later.';
          break;
        case 'auth/invalid-api-key':
          message = 'Server configuration error. Please check your API key.';
          break;
        default:
          message = 'An unexpected error occurred. Please try again.';
      }
      
      return { success: false, message };
    }
  };

  const signup = async (name, email, password) => {
    if (!name || !email || !password) return { success: false, message: 'Missing required fields' };

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedPassword = password.trim();
    const normalizedName = name.trim();

    try {
      // Create Firebase Auth user
      const userCredential = await createUserWithEmailAndPassword(auth, normalizedEmail, normalizedPassword);
      const uid = userCredential.user.uid;

      // Create Firestore document for the user
      const userData = {
        name: normalizedName,
        email: normalizedEmail,
        phone: '03xx-xxxxxxx',
        role: 'user',
        createdAt: new Date().toISOString(),
      };

      await setDoc(doc(db, 'users', uid), userData);
      
      markUserAsLoggedIn(uid);
      return { success: true };
    } catch (error) {
      let message = 'Failed to create account.';
      
      switch (error.code) {
        case 'auth/email-already-in-use':
          message = 'An account already exists with this email.';
          break;
        case 'auth/invalid-email':
          message = 'The email address is invalid.';
          break;
        case 'auth/operation-not-allowed':
          message = 'Email/password accounts are not enabled.';
          break;
        case 'auth/weak-password':
          message = 'The password is too weak.';
          break;
        default:
          message = error.message;
      }
      
      return { success: false, message };
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error("Error signing out:", error);
      setUser(null); // Fallback to local clear
    }
  };

  const updateProfile = (updates) => {
    setUser((prev) => {
      if (!prev) return prev;
      return { ...prev, ...updates };
    });
    setAccounts((prev) =>
      prev.map((account) =>
        account.id === user?.id
          ? {
              ...account,
              name: updates.name ?? account.name,
              email: updates.email ?? account.email,
              phone: updates.phone ?? account.phone,
            }
          : account
      )
    );
  };

  const toggleFavorite = (restaurantIndex) => {
    setFavorites((prev) =>
      prev.includes(restaurantIndex)
        ? prev.filter((id) => id !== restaurantIndex)
        : [...prev, restaurantIndex]
    );
  };

  const addBooking = (booking) => {
    if (!user) return;
    const guestsCount = booking.guests || 1;
    const pricePerPerson = booking.pricePerPerson || 0;
    const newBooking = {
      id: Date.now().toString(),
      userId: user.id,
      ...booking,
      guests: guestsCount,
      pricePerPerson,
      totalPrice: booking.totalPrice || guestsCount * pricePerPerson,
      status: 'confirmed'
    };
    setBookings(prev => [newBooking, ...prev]);
  };

  const cancelBooking = (bookingId) => {
    setBookings(prev => 
      prev.map(booking => 
        booking.id === bookingId 
          ? { ...booking, status: 'cancelled', cancelledAt: Date.now() }
          : booking
      )
    );
  };

  const addRestaurant = (restaurant) => {
    setRestaurants((prev) => [restaurant, ...prev]);
  };

  const updateRestaurant = (index, updates) => {
    setRestaurants((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, ...updates } : item))
    );
  };

  const updateRestaurantById = (restaurantId, updates) => {
    if (!restaurantId) return;
    setRestaurants((prev) =>
      prev.map((item) => (item.restaurantId === restaurantId ? { ...item, ...updates } : item))
    );
  };

  const deleteRestaurant = (index) => {
    setRestaurants((prev) => prev.filter((_, idx) => idx !== index));
    setFavorites((prev) => prev.filter((favIndex) => favIndex !== index).map((favIndex) => (favIndex > index ? favIndex - 1 : favIndex)));
  };

  const value = {
    user,
    favorites,
    bookings: bookings.filter(b => b.userId === user?.id),
    accounts,
    loggedInUserIds,
    restaurants,
    loading,
    login,
    signup,
    logout,
    updateProfile,
    toggleFavorite,
    addBooking,
    cancelBooking,
    addRestaurant,
    updateRestaurant,
    updateRestaurantById,
    deleteRestaurant,
    theme,
    toggleTheme: () => setTheme(prev => prev === 'light' ? 'dark' : 'light'),
    colors: Colors[theme],
    isLoggedIn: !!user,
    isAdmin: user?.role === 'super_admin' || user?.role === 'restaurant_admin',
    isSuperAdmin: user?.role === 'super_admin',
    isRestaurantAdmin: user?.role === 'restaurant_admin',
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};