import { Ionicons } from '@expo/vector-icons';
import { Redirect, useRouter } from 'expo-router';
import { ScrollView, Text, View, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEffect, useRef } from 'react';
import { Colors } from '../../assets/Colors';
import AppButton from '../../components/AppButton';
import { useAuth } from '../../context/AuthContext';

export default function AdminPanel() {
  const router = useRouter();
  const { isLoggedIn, isSuperAdmin, bookings, logout, colors, theme } = useAuth();
  const graphAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(graphAnim, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: false,
    }).start();
  }, []);

  if (!isLoggedIn) {
    return <Redirect href="/signin" />;
  }

  if (!isSuperAdmin) {
    return <Redirect href="/(tabs)/home" />;
  }

  const confirmedBookings = bookings.filter((booking) => booking.status === 'confirmed').length;
  const completedBookings = bookings.filter((booking) => booking.status === 'completed').length;
  const cancelledBookings = bookings.filter((booking) => booking.status === 'cancelled').length;
  const recentBookings = bookings.filter((booking) => booking.status !== 'cancelled').slice(0, 5);
  const totalGuests = bookings.reduce((sum, booking) => sum + (booking.guests || 0), 0);
  const totalRevenue = bookings
    .filter((booking) => booking.status !== 'cancelled')
    .reduce((sum, booking) => sum + (booking.totalPrice || (booking.guests || 0) * (booking.pricePerPerson || 0)), 0);

  const stats = [
    { label: 'Total Bookings', value: bookings.length, icon: 'calendar-outline' },
    { label: 'Confirmed', value: confirmedBookings, icon: 'checkmark-circle-outline' },
    { label: 'Completed', value: completedBookings, icon: 'trophy-outline' },
    { label: 'Cancelled', value: cancelledBookings, icon: 'close-circle-outline' }
  ];

  const getStatusBadge = (status) => {
    let color = colors.TEXT_MUTED;
    if (status === 'confirmed') color = '#10B981';
    if (status === 'completed') color = colors.PRIMARY;
    if (status === 'cancelled') color = '#EF4444';

    return (
      <View className="px-3 py-1.5 rounded-full items-center justify-center border" style={{ backgroundColor: `${color}15`, borderColor: `${color}30` }}>
        <Text className="text-[10px] font-extrabold uppercase tracking-wider" style={{ color }}>{status}</Text>
      </View>
    );
  };

  const maxStatValue = Math.max(...stats.map((item) => item.value), 1);

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.SECONDARY }}>
      <View className="flex-row items-center justify-between p-6 border-b" style={{ borderColor: `${colors.BORDER}55` }}>
        <View className="flex-row items-center">
          <Ionicons name="shield-checkmark" size={24} color={colors.PRIMARY} />
          <Text className="text-2xl font-bold ml-2" style={{ color: colors.TEXT_PRIMARY }}>Admin Panel</Text>
        </View>
      </View>

      <ScrollView className="flex-1 p-6" contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        <View className="mb-6">
          <Text className="text-xl font-extrabold mb-4" style={{ color: colors.TEXT_PRIMARY }}>Analytics Overview</Text>
          <View className="flex-row flex-wrap justify-between">
            {stats.map((stat) => (
              <View key={stat.label} className="rounded-2xl p-4 mb-3 w-[48%] shadow-sm" style={{ backgroundColor: colors.SURFACE }}>
                <View className="flex-row items-center justify-between">
                  <Text className="text-xs font-semibold" style={{ color: colors.TEXT_MUTED }}>{stat.label}</Text>
                  <View className="p-2 rounded-full" style={{ backgroundColor: `${colors.PRIMARY}15` }}>
                    <Ionicons name={stat.icon} size={18} color={colors.PRIMARY} />
                  </View>
                </View>
                <Text className="text-3xl font-black mt-4" style={{ color: colors.TEXT_PRIMARY }}>{stat.value}</Text>
              </View>
            ))}
          </View>
          <View className="rounded-xl p-4 mt-2" style={{ backgroundColor: `${colors.PRIMARY}10` }}>
            <Text className="text-sm font-semibold" style={{ color: colors.TEXT_PRIMARY }}>Estimated Revenue</Text>
            <Text className="text-2xl font-bold mt-1" style={{ color: colors.PRIMARY }}>PKR {totalRevenue.toLocaleString()}</Text>
            <Text className="text-xs mt-1" style={{ color: colors.TEXT_MUTED }}>Based on {totalGuests} guests served/reserved</Text>
          </View>
        </View>

        <View className="rounded-xl p-5 mb-4" style={{ backgroundColor: colors.SURFACE }}>
          <Text className="text-lg font-bold mb-4" style={{ color: colors.TEXT_PRIMARY }}>Booking Graph</Text>
          {stats.map((stat) => {
            const widthPercent = Math.max(8, Math.round((stat.value / maxStatValue) * 100));
            return (
              <View key={`${stat.label}-graph`} className="mb-3">
                <View className="flex-row justify-between mb-1">
                  <Text className="text-xs" style={{ color: colors.TEXT_MUTED }}>{stat.label}</Text>
                  <Text className="text-xs font-semibold" style={{ color: colors.TEXT_PRIMARY }}>{stat.value}</Text>
                </View>
                <View className="h-3 rounded-full overflow-hidden" style={{ backgroundColor: theme === 'dark' ? '#0f172a' : colors.BORDER }}>
                  <Animated.View 
                    className="h-3 rounded-full absolute left-0 top-0" 
                    style={{ 
                      width: graphAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['0%', `${widthPercent}%`]
                      }), 
                      backgroundColor: colors.PRIMARY 
                    }} 
                  />
                </View>
              </View>
            );
          })}
        </View>

        <View className="rounded-xl p-5 mb-4" style={{ backgroundColor: colors.SURFACE }}>
          <Text className="text-lg font-bold mb-3" style={{ color: colors.TEXT_PRIMARY }}>Orders</Text>
          {recentBookings.length === 0 ? (
            <Text style={{ color: colors.TEXT_MUTED }}>No bookings available yet.</Text>
          ) : (
            recentBookings.map((booking) => (
              <View
                key={booking.id}
                className="rounded-lg p-3 mb-2 flex-row items-center justify-between"
                style={{ backgroundColor: colors.SURFACE_LIGHT }}
              >
                <View className="flex-1 mr-3">
                  <Text className="font-semibold" style={{ color: colors.TEXT_PRIMARY }}>{booking.restaurantName}</Text>
                  <Text className="text-xs" style={{ color: colors.TEXT_MUTED }}>
                    {booking.date} at {booking.time} • {booking.guests} guests
                  </Text>
                  <Text className="text-xs mt-1" style={{ color: colors.PRIMARY }}>
                    PKR {booking.totalPrice || (booking.guests || 0) * (booking.pricePerPerson || 0)}
                  </Text>
                </View>
                <View>
                  {getStatusBadge(booking.status)}
                </View>
              </View>
            ))
          )}
        </View>

        <View className="rounded-xl p-5" style={{ backgroundColor: colors.SURFACE }}>
          <Text className="text-lg font-bold mb-3" style={{ color: colors.TEXT_PRIMARY }}>Quick Actions</Text>
          <AppButton
            title="Manage Restaurants"
            onPress={() => router.push('/admin/restaurants')}
            style={{ marginBottom: 12 }}
          />
          <AppButton
            title="View All Users"
            onPress={() => router.push('/admin/users')}
            style={{ marginBottom: 12 }}
          />
          <AppButton
            title="Export Booking Report"
            onPress={() => router.push('/admin/reports')}
          />
        </View>

        <AppButton
          title="Logout"
          variant="danger"
          style={{ marginTop: 16 }}
          icon={<Ionicons name="log-out-outline" size={20} color="white" style={{ marginRight: 8 }} />}
          onPress={() => {
            logout();
            router.replace('/signin');
          }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
