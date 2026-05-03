import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Dimensions,
  Image,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import AppButton from '../../../components/AppButton';
import { useAuth } from '../../../context/AuthContext';

const { width } = Dimensions.get('window');

export default function RestaurantDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { isLoggedIn, restaurants, colors } = useAuth();
  const [authModalVisible, setAuthModalVisible] = useState(false);

  const restaurant = restaurants[parseInt(id)] || restaurants[0];

  const discountPercent = restaurant.discountPercent || 0;

  const handleBookTable = () => {
    if (!isLoggedIn) {
      setAuthModalVisible(true);
      return;
    }
    router.push(`/(pages)/restaurant/book-table?id=${id}`);
  };

  return (
    <View className="flex-1" style={{ backgroundColor: colors.SECONDARY }}>
      <ScrollView className="flex-1" bounces={false} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Hero Image */}
        <View className="relative w-full h-80">
          <Image
            source={{ uri: restaurant.image }}
            className="w-full h-full absolute"
            resizeMode="cover"
          />
          <View className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/70 to-transparent" />
          <View className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

          <TouchableOpacity
            className="absolute top-12 left-4 w-10 h-10 bg-black/40 rounded-full items-center justify-center border border-white/20"
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={20} color="white" />
          </TouchableOpacity>

          {!isLoggedIn && (
            <View className="absolute top-12 right-4 px-4 py-1.5 rounded-full" style={{ backgroundColor: colors.DANGER }}>
              <Text className="text-white text-[10px] font-black tracking-widest uppercase">Login to Book</Text>
            </View>
          )}

          <View className="absolute bottom-6 left-6 right-6">
            <Text className="text-3xl font-black text-white mb-2">{restaurant.name}</Text>
            <View className="flex-row items-center mb-3">
              <Ionicons name="location" size={14} color={colors.PRIMARY} />
              <Text className="text-white text-sm ml-1.5 font-medium">{restaurant.address}</Text>
            </View>
            <View className="flex-row items-center">
              <View className="bg-green-500 px-2 py-1 rounded-md mr-3">
                <Text className="text-white text-[10px] font-black uppercase tracking-wider">Open Now</Text>
              </View>
              <Text className="text-white text-sm font-bold">PKR {restaurant.pricePerPerson} / head</Text>
            </View>
          </View>
        </View>

        {/* Info Grid */}
        <View className="p-6">
          <View className="flex-row flex-wrap justify-between mb-6">
            {[
              { icon: 'time', label: 'Timing', value: `${restaurant.opening} - ${restaurant.closing}` },
              { icon: 'people', label: 'Capacity', value: `${restaurant.capacity} Max` },
              { icon: 'grid', label: 'Table', value: `No. ${restaurant.tableNumber}` },
              {
                icon: restaurant.availability ? 'checkmark-circle' : 'close-circle',
                label: 'Status',
                value: restaurant.availability ? 'Available' : 'Unavailable',
                color: restaurant.availability ? '#10B981' : '#EF4444',
              },
            ].map((item) => (
              <View
                key={item.label}
                className="w-[48%] rounded-2xl p-4 mb-4"
                style={{ backgroundColor: colors.SURFACE, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 }}
              >
                <View
                  className="w-8 h-8 rounded-full items-center justify-center mb-2"
                  style={{ backgroundColor: item.color ? `${item.color}15` : `${colors.PRIMARY}15` }}
                >
                  <Ionicons name={item.icon} size={16} color={item.color || colors.PRIMARY} />
                </View>
                <Text className="text-[10px] font-bold uppercase tracking-wider" style={{ color: colors.TEXT_MUTED }}>{item.label}</Text>
                <Text className="text-sm font-black mt-1" style={{ color: item.color || colors.TEXT_PRIMARY }}>{item.value}</Text>
              </View>
            ))}
          </View>

          {discountPercent > 0 && (
            <View
              className="rounded-2xl p-4 flex-row items-center justify-between mb-6 border"
              style={{ backgroundColor: `${colors.PRIMARY}10`, borderColor: `${colors.PRIMARY}30` }}
            >
              <View className="flex-row items-center">
                <Ionicons name="pricetag" size={20} color={colors.PRIMARY} />
                <Text className="font-bold ml-2 text-base" style={{ color: colors.PRIMARY }}>Special Discount</Text>
              </View>
              <View className="px-3 py-1 rounded-full" style={{ backgroundColor: colors.PRIMARY }}>
                <Text className="font-black text-sm text-white">{discountPercent}% OFF</Text>
              </View>
            </View>
          )}

          {!isLoggedIn && (
            <View
              className="rounded-2xl p-4 flex-row items-start mb-6 border"
              style={{ backgroundColor: '#EAB30810', borderColor: '#EAB30830' }}
            >
              <Ionicons name="information-circle" size={24} color="#EAB308" />
              <View className="ml-3 flex-1">
                <Text className="font-bold text-base" style={{ color: '#EAB308' }}>Login Required</Text>
                <Text className="text-sm mt-1" style={{ color: '#EAB30880' }}>You need to sign in to book a table.</Text>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Floating Book Button */}
      <View
        style={{
          position: 'absolute',
          bottom: 44,
          left: 20,
          right: 20,
          shadowColor: colors.PRIMARY,
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.3,
          shadowRadius: 16,
          elevation: 10,
        }}
      >
        <AppButton
          title={!restaurant.availability ? 'Not Available Right Now' : isLoggedIn ? 'Book a Table' : 'Sign In to Book'}
          onPress={handleBookTable}
          disabled={!restaurant.availability}
        />
      </View>

      {/* Auth Modal */}
      <Modal visible={authModalVisible} transparent animationType="fade" onRequestClose={() => setAuthModalVisible(false)}>
        <View className="flex-1 bg-black/60 justify-center px-6">
          <View className="rounded-2xl p-5" style={{ backgroundColor: colors.SURFACE }}>
            <Text className="text-lg font-bold" style={{ color: colors.TEXT_PRIMARY }}>Login Required</Text>
            <Text className="mt-2" style={{ color: colors.TEXT_MUTED }}>Please sign in to book a table at this restaurant.</Text>
            <View className="flex-row mt-5">
              <AppButton
                title="Cancel"
                variant="secondary"
                style={{ flex: 1, marginRight: 8 }}
                onPress={() => setAuthModalVisible(false)}
              />
              <AppButton
                title="Sign In"
                style={{ flex: 1, marginLeft: 8 }}
                onPress={() => {
                  setAuthModalVisible(false);
                  router.push('/signin');
                }}
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
