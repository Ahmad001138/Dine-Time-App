import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [user, setUser] = useState(null);

  const toggleFavorite = (restaurantIndex) => {
    setFavorites(prev => 
      prev.includes(restaurantIndex) 
        ? prev.filter(id => id !== restaurantIndex)
        : [...prev, restaurantIndex]
    );
  };

  const addBooking = (booking) => {
    const newBooking = {
      id: Date.now().toString(),
      ...booking,
      createdAt: new Date().toISOString(),
      status: 'confirmed'
    };
    setBookings(prev => [newBooking, ...prev]);
    return newBooking;
  };

  const value = {
    favorites,
    toggleFavorite,
    bookings,
    addBooking,
    user,
    setUser
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};