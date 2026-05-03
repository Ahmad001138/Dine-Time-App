import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../../../components/AppButton';
import { useAuth } from '../../../context/AuthContext';

export default function BookingSuccess() {
  const router = useRouter();
  const { colors } = useAuth();
  const { restaurantName, date, time, guests, total } = useLocalSearchParams();

  const rows = [
    { label: 'Restaurant', value: restaurantName },
    { label: 'Date', value: date },
    { label: 'Time', value: time },
    { label: 'Guests', value: `${guests} People` },
  ];

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.SECONDARY }}>
      <View className="flex-1 justify-center items-center px-6">
        {/* Glow Ring */}
        <View
          style={{
            width: 128, height: 128, borderRadius: 64, marginBottom: 28,
            backgroundColor: `${colors.PRIMARY}18`,
            shadowColor: colors.PRIMARY, shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.45, shadowRadius: 30, elevation: 14,
            alignItems: 'center', justifyContent: 'center',
          }}
        >
          <View
            style={{
              width: 96, height: 96, borderRadius: 48,
              backgroundColor: `${colors.PRIMARY}30`,
              alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Ionicons name="checkmark-circle" size={72} color={colors.PRIMARY} />
          </View>
        </View>

        <Text className="text-3xl font-black mb-2 text-center" style={{ color: colors.TEXT_PRIMARY }}>
          Booking Confirmed!
        </Text>
        <Text className="text-base text-center mb-8" style={{ color: colors.TEXT_MUTED }}>
          Your table is reserved. We can't wait to see you! 🎉
        </Text>

        {/* Details Card */}
        <View
          className="w-full rounded-3xl overflow-hidden mb-6"
          style={{
            backgroundColor: colors.SURFACE,
            shadowColor: '#000', shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.08, shadowRadius: 20, elevation: 8,
          }}
        >
          <View style={{ height: 6, backgroundColor: colors.PRIMARY }} />
          <View className="p-6">
            {rows.map((row, i) => (
              <View
                key={row.label}
                className="flex-row justify-between items-center py-3"
                style={{ borderBottomWidth: 1, borderBottomColor: `${colors.BORDER}30` }}
              >
                <Text className="text-xs font-extrabold uppercase tracking-widest" style={{ color: colors.TEXT_MUTED }}>
                  {row.label}
                </Text>
                <Text className="text-sm font-black flex-1 text-right ml-4" style={{ color: colors.TEXT_PRIMARY }} numberOfLines={1}>
                  {row.value}
                </Text>
              </View>
            ))}

            {/* Dashed separator */}
            <View className="flex-row overflow-hidden my-4">
              {Array.from({ length: 30 }).map((_, i) => (
                <View key={i} style={{ flex: 1, height: 1, marginRight: 4, backgroundColor: `${colors.BORDER}50` }} />
              ))}
            </View>

            <View className="flex-row justify-between items-center">
              <Text className="text-base font-extrabold" style={{ color: colors.TEXT_PRIMARY }}>Total Paid</Text>
              <Text className="text-2xl font-black" style={{ color: colors.PRIMARY }}>
                PKR {Number(total).toLocaleString()}
              </Text>
            </View>
          </View>
        </View>

        <AppButton
          title="Done  ✓"
          style={{ width: '100%' }}
          onPress={() => router.replace('/(tabs)/home')}
        />
      </View>
    </SafeAreaView>
  );
}
