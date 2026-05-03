import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import { FlatList, Modal, ScrollView, Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { Colors } from '../../assets/Colors';

const History = () => {
  const insets = useSafeAreaInsets();
  const { user, bookings, isLoggedIn, cancelBooking, restaurants, colors, theme } = useAuth();
  const router = useRouter();
  const [selectedBookingDetails, setSelectedBookingDetails] = useState(null);
  const [cancelBookingData, setCancelBookingData] = useState(null);
  const [statusModalMessage, setStatusModalMessage] = useState('');
  const [currentTime, setCurrentTime] = useState(Date.now());

  // Update current time every second to handle the "disappearing" effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const filteredBookings = bookings.filter(booking => {
    if (booking.status !== 'cancelled') return true;
    if (!booking.cancelledAt) return true;
    
    // Hide if cancelled more than 5 seconds ago
    return (Date.now() - booking.cancelledAt) < 5000;
  });

  const handleViewBookingDetails = (booking) => {
    const restaurant = restaurants.find((item) => item.name === booking.restaurantName);
    const pricePerPerson = booking.pricePerPerson || restaurant?.pricePerPerson || 0;
    const subtotalPrice = booking.subtotalPrice || (booking.guests || 0) * pricePerPerson;
    const discountPercent = booking.discountPercent || restaurant?.discountPercent || 0;
    const discountAmount = booking.discountAmount || Math.round((subtotalPrice * discountPercent) / 100);
    const totalPrice = booking.totalPrice || Math.max(0, subtotalPrice - discountAmount);
    setSelectedBookingDetails({
      customer: user?.name || 'N/A',
      email: user?.email || 'N/A',
      restaurant: booking.restaurantName,
      date: booking.date,
      time: booking.time,
      members: booking.guests,
      status: booking.status,
      tableNumber: restaurant?.tableNumber || 'N/A',
      tableCapacity: restaurant?.capacity || 'N/A',
      pricePerPerson,
      subtotalPrice,
      discountPercent,
      discountAmount,
      totalPrice,
      availability: restaurant?.availability ? 'Available' : 'Unavailable',
      address: restaurant?.address || 'N/A',
    });
  };

  const handleCancelBooking = (booking) => {
    setCancelBookingData(booking);
  };

  // Booking card component
  const BookingCard = ({ booking }) => {
    const getStatusColor = (status) => {
      switch (status) {
        case 'confirmed': return 'text-green-400';
        case 'completed': return 'text-blue-400';
        case 'cancelled': return 'text-red-400';
        default: return 'text-gray-400';
      }
    };

    const getStatusIcon = (status) => {
      switch (status) {
        case 'confirmed': return 'checkmark-circle';
        case 'completed': return 'checkmark-done-circle';
        case 'cancelled': return 'close-circle';
        default: return 'time';
      }
    };

    const canCancel = booking.status === 'confirmed';

    return (
      <View className="rounded-xl p-4 mb-3" style={{ backgroundColor: colors.SURFACE }}>
        <View className="flex-row justify-between items-start mb-2">
          <Text className="text-lg font-bold flex-1" style={{ color: colors.TEXT_PRIMARY }}>
            {booking.restaurantName}
          </Text>
          <View className="flex-row items-center">
            <Ionicons 
              name={getStatusIcon(booking.status)} 
              size={16} 
              color={booking.status === 'confirmed' ? '#10B981' : 
                     booking.status === 'completed' ? '#3B82F6' : '#EF4444'} 
            />
            <Text className={`ml-1 text-sm font-medium ${getStatusColor(booking.status)}`}>
              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
            </Text>
          </View>
        </View>
        
        <View className="flex-row items-center mb-2">
          <Ionicons name="calendar-outline" size={16} color={colors.PRIMARY} />
          <Text className="ml-2" style={{ color: colors.TEXT_MUTED }}>{booking.date}</Text>
        </View>
        
        <View className="flex-row items-center mb-2">
          <Ionicons name="time-outline" size={16} color={colors.PRIMARY} />
          <Text className="ml-2" style={{ color: colors.TEXT_MUTED }}>{booking.time}</Text>
        </View>
        
        <View className="flex-row items-center mb-3">
          <Ionicons name="people-outline" size={16} color={colors.PRIMARY} />
          <Text className="ml-2" style={{ color: colors.TEXT_MUTED }}>{booking.guests} guests</Text>
        </View>
        <View className="flex-row items-center mb-3">
          <Ionicons name="cash-outline" size={16} color={colors.PRIMARY} />
          <Text className="ml-2" style={{ color: colors.TEXT_MUTED }}>
            PKR {booking.totalPrice || (booking.guests || 0) * (booking.pricePerPerson || 0)}
          </Text>
        </View>
        {!!booking.discountPercent && (
          <Text className="text-green-400 text-xs mb-3">
            Discount applied: {booking.discountPercent}% (saved PKR {booking.discountAmount || 0})
          </Text>
        )}

        {/* Action Buttons */}
        <View className="flex-row justify-between items-center pt-3 border-t" style={{ borderColor: `${colors.BORDER}55` }}>
          {canCancel ? (
            <TouchableOpacity 
              className="px-4 py-2 rounded-lg flex-row items-center"
              style={{ backgroundColor: colors.DANGER }}
              onPress={() => handleCancelBooking(booking)}
            >
              <Ionicons name="close-circle-outline" size={16} color="white" />
              <Text className="text-white font-medium ml-1">Cancel Booking</Text>
            </TouchableOpacity>
          ) : (
            <View className="px-4 py-2 rounded-lg" style={{ backgroundColor: colors.SURFACE_LIGHT }}>
              <Text className="font-medium" style={{ color: colors.TEXT_MUTED }}>
                {booking.status === 'cancelled' ? 'Cancelled' : 'Completed'}
              </Text>
            </View>
          )}
          
          <TouchableOpacity 
            className="px-4 py-2 rounded-lg flex-row items-center"
            style={{ backgroundColor: colors.PRIMARY }}
            onPress={() => handleViewBookingDetails(booking)}
          >
            <Ionicons name="information-circle-outline" size={16} color="white" />
            <Text className="text-white font-medium ml-1">Details</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  // Not logged in view
  const NotLoggedInView = () => (
    <View className="flex-1 justify-center items-center px-6">
      <Ionicons name="person-outline" size={80} color={colors.TEXT_MUTED} />
      <Text className="text-xl font-bold mt-4 mb-2" style={{ color: colors.TEXT_PRIMARY }}>Login Required</Text>
      <Text className="text-center mb-6" style={{ color: colors.TEXT_MUTED }}>
        Please sign in to view your booking history
      </Text>
      <TouchableOpacity 
        className="px-8 py-3 rounded-xl"
        style={{ backgroundColor: colors.PRIMARY }}
        onPress={() => router.push('/signin')}
      >
        <Text className="text-white font-bold text-lg">Sign In</Text>
      </TouchableOpacity>
    </View>
  );

  // Empty bookings view
  const EmptyBookingsView = () => (
    <View className="flex-1 justify-center items-center px-6">
      <Ionicons name="calendar-outline" size={80} color={colors.TEXT_MUTED} />
      <Text className="text-xl font-bold mt-4 mb-2" style={{ color: colors.TEXT_PRIMARY }}>No Bookings Yet</Text>
      <Text className="text-center mb-6" style={{ color: colors.TEXT_MUTED }}>
        Start exploring restaurants and make your first booking!
      </Text>
      <TouchableOpacity 
        className="px-8 py-3 rounded-xl"
        style={{ backgroundColor: colors.PRIMARY }}
        onPress={() => router.push('/(tabs)/home')}
      >
        <Text className="text-white font-bold text-lg">Explore Restaurants</Text>
      </TouchableOpacity>
    </View>
  );

  // Filter bookings by status for better organization
  const confirmedBookings = filteredBookings.filter(b => b.status === 'confirmed');
  const pastBookings = filteredBookings.filter(b => b.status === 'completed' || b.status === 'cancelled');

  const DetailRow = ({ label, value }) => (
    <View className="mb-3">
      <Text className="text-xs" style={{ color: colors.TEXT_MUTED }}>{label}</Text>
      <Text className="text-sm font-semibold mt-1" style={{ color: colors.TEXT_PRIMARY }}>{value}</Text>
    </View>
  );

  return (
    <View className="flex-1" style={{ backgroundColor: colors.SECONDARY, paddingTop: insets.top }}>
      {/* Header */}
      <View className="px-6 py-8 border-b" style={{ borderColor: `${colors.BORDER}55` }}>
        <Text className="text-3xl font-bold" style={{ color: colors.TEXT_PRIMARY }}>History</Text>
        <Text className="text-sm mt-1" style={{ color: colors.TEXT_MUTED }}>
          {isLoggedIn ? `Manage your previous bookings` : 'Sign in to see your history'}
        </Text>
      </View>

      {/* Content */}
      {!isLoggedIn ? (
        <NotLoggedInView />
      ) : filteredBookings.length === 0 ? (
        <EmptyBookingsView />
      ) : (
        <ScrollView className="flex-1" contentContainerStyle={{ padding: 24, paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
          {/* Stats */}
          <View className="flex-row justify-between mb-6">
            <View className="rounded-xl p-4 flex-1 mr-2" style={{ backgroundColor: colors.SURFACE }}>
              <Text className="text-2xl font-bold" style={{ color: colors.PRIMARY }}>{confirmedBookings.length}</Text>
              <Text className="text-sm" style={{ color: colors.TEXT_MUTED }}>Upcoming</Text>
            </View>
            <View className="rounded-xl p-4 flex-1 ml-2" style={{ backgroundColor: colors.SURFACE }}>
              <Text className="text-2xl font-bold" style={{ color: colors.PRIMARY }}>{pastBookings.length}</Text>
              <Text className="text-sm" style={{ color: colors.TEXT_MUTED }}>Past</Text>
            </View>
          </View>

          {/* Upcoming Bookings */}
          {confirmedBookings.length > 0 && (
            <View className="mb-6">
              <Text className="text-lg font-bold mb-3" style={{ color: colors.TEXT_PRIMARY }}>Upcoming Bookings</Text>
              {confirmedBookings.map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
            </View>
          )}

          {/* Past Bookings */}
          {pastBookings.length > 0 && (
            <View>
              <Text className="text-lg font-bold mb-3" style={{ color: colors.TEXT_PRIMARY }}>Past Bookings</Text>
              {pastBookings.map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))}
            </View>
          )}
        </ScrollView>
      )}

      <Modal
        visible={!!selectedBookingDetails}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedBookingDetails(null)}
      >
        <View className="flex-1 bg-black/60 justify-center px-5">
          <View className="rounded-2xl p-5 max-h-[85%]" style={{ backgroundColor: colors.SURFACE }}>
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-lg font-bold" style={{ color: colors.TEXT_PRIMARY }}>Booking Details</Text>
              <TouchableOpacity onPress={() => setSelectedBookingDetails(null)}>
                <Ionicons name="close" size={22} color={colors.TEXT_PRIMARY} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <DetailRow label="Customer" value={selectedBookingDetails?.customer} />
              <DetailRow label="Email" value={selectedBookingDetails?.email} />
              <DetailRow label="Restaurant" value={selectedBookingDetails?.restaurant} />
              <DetailRow label="Date" value={selectedBookingDetails?.date} />
              <DetailRow label="Time" value={selectedBookingDetails?.time} />
              <DetailRow label="Members" value={String(selectedBookingDetails?.members)} />
              <DetailRow label="Status" value={selectedBookingDetails?.status} />
              <DetailRow label="Table Number" value={selectedBookingDetails?.tableNumber} />
              <DetailRow label="Table Capacity" value={String(selectedBookingDetails?.tableCapacity)} />
              <DetailRow label="Price Per Person" value={`PKR ${selectedBookingDetails?.pricePerPerson || 0}`} />
              <DetailRow label="Subtotal" value={`PKR ${selectedBookingDetails?.subtotalPrice || 0}`} />
              <DetailRow label="Discount" value={`${selectedBookingDetails?.discountPercent || 0}%`} />
              <DetailRow label="Discount Amount" value={`PKR ${selectedBookingDetails?.discountAmount || 0}`} />
              <DetailRow label="Total Price" value={`PKR ${selectedBookingDetails?.totalPrice || 0}`} />
              <DetailRow label="Availability" value={selectedBookingDetails?.availability} />
              <DetailRow label="Address" value={selectedBookingDetails?.address} />
            </ScrollView>

            <TouchableOpacity
              className="rounded-xl py-3 mt-4"
              style={{ backgroundColor: colors.PRIMARY }}
              onPress={() => setSelectedBookingDetails(null)}
            >
              <Text className="text-white text-center font-bold">Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={!!cancelBookingData} transparent animationType="fade" onRequestClose={() => setCancelBookingData(null)}>
        <View className="flex-1 bg-black/60 justify-center px-5">
          <View className="rounded-2xl p-5" style={{ backgroundColor: colors.SURFACE }}>
            <Text className="text-lg font-bold" style={{ color: colors.TEXT_PRIMARY }}>Cancel Booking</Text>
            <Text className="mt-2" style={{ color: colors.TEXT_MUTED }}>
              Are you sure you want to cancel booking at {cancelBookingData?.restaurantName}?
            </Text>
            <View className="flex-row mt-5">
              <TouchableOpacity className="flex-1 rounded-xl py-3 mr-2" style={{ backgroundColor: colors.SURFACE_LIGHT }} onPress={() => setCancelBookingData(null)}>
                <Text className="text-center font-semibold" style={{ color: colors.TEXT_PRIMARY }}>No</Text>
              </TouchableOpacity>
              <TouchableOpacity
                className="flex-1 rounded-xl py-3 ml-2"
                style={{ backgroundColor: colors.DANGER }}
                onPress={() => {
                  cancelBooking(cancelBookingData.id);
                  setCancelBookingData(null);
                  setStatusModalMessage('Booking has been cancelled successfully.');
                }}
              >
                <Text className="text-white text-center font-semibold">Yes, Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={!!statusModalMessage} transparent animationType="fade" onRequestClose={() => setStatusModalMessage('')}>
        <View className="flex-1 bg-black/60 justify-center px-5">
          <View className="rounded-2xl p-5" style={{ backgroundColor: colors.SURFACE }}>
            <Text className="text-lg font-bold" style={{ color: colors.TEXT_PRIMARY }}>Update</Text>
            <Text className="mt-2" style={{ color: colors.TEXT_MUTED }}>{statusModalMessage}</Text>
            <TouchableOpacity className="rounded-xl py-3 mt-5" style={{ backgroundColor: colors.PRIMARY }} onPress={() => setStatusModalMessage('')}>
              <Text className="text-white text-center font-semibold">OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default History;