import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FlatList, Image, Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../assets/Colors';
import AppButton from '../../components/AppButton';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';

const FavoriteItem = ({ item, router, toggleFavorite }) => {
  const { colors, theme } = useAuth();
  const [imgLoading, setImgLoading] = useState(true);
  return (
    <TouchableOpacity
      className="rounded-2xl p-4 mb-3"
      style={{ backgroundColor: colors.SURFACE }}
      onPress={() => router.push(`/restaurant/${item.index}`)}
    >
      <View className="flex-row">
        <View className="relative w-24 h-24 mr-3">
          <Image 
            source={{ uri: item.image }} 
            className="w-full h-full rounded-xl"
            onLoadEnd={() => setImgLoading(false)}
          />
          {imgLoading && (
            <View className="absolute inset-0 items-center justify-center bg-gray-800/50 rounded-xl">
              <ActivityIndicator color={colors.PRIMARY} />
            </View>
          )}
        </View>
        <View className="flex-1">
          <Text className="font-bold text-base" style={{ color: colors.TEXT_PRIMARY }}>{item.name}</Text>
          <Text className="text-xs mt-1" style={{ color: colors.TEXT_MUTED }} numberOfLines={2}>
            {item.address}
          </Text>
          <View className="flex-row items-center mt-2">
            <Text className="text-xs" style={{ color: colors.PRIMARY }}>PKR {item.pricePerPerson}/person</Text>
            <View className="ml-2 px-2 py-1 rounded-full" style={{ backgroundColor: `${colors.PRIMARY}22` }}>
              <Text className="text-[10px] font-bold" style={{ color: colors.PRIMARY }}>
                {item.discountPercent || 0}% OFF
              </Text>
            </View>
          </View>
        </View>
        <TouchableOpacity
          className="w-9 h-9 rounded-full items-center justify-center"
          style={{ backgroundColor: `${colors.PRIMARY}22` }}
          onPress={() => toggleFavorite(item.index)}
        >
          <Ionicons name="heart" size={18} color={colors.PRIMARY} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default function Favorites() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { favorites, toggleFavorite, restaurants, colors } = useAuth();

  const favoriteRestaurants = favorites
    .map((index) => ({ ...restaurants[index], index }))
    .filter((item) => !!item.name);

  return (
    <View className="flex-1" style={{ backgroundColor: colors.SECONDARY, paddingTop: insets.top }}>
      {/* Header */}
      <View className="px-6 py-8 border-b" style={{ borderColor: `${colors.BORDER}55` }}>
        <Text className="text-3xl font-bold" style={{ color: colors.TEXT_PRIMARY }}>Favorites</Text>
        <Text className="text-sm mt-1" style={{ color: colors.TEXT_MUTED }}>Manage your saved restaurants</Text>
      </View>

      {favoriteRestaurants.length === 0 ? (
        <View className="flex-1 items-center justify-center px-6">
          <Ionicons name="heart-outline" size={72} color={colors.TEXT_MUTED} />
          <Text className="text-xl font-bold mt-4" style={{ color: colors.TEXT_PRIMARY }}>No Favorites Yet</Text>
          <Text className="text-center mt-2" style={{ color: colors.TEXT_MUTED }}>
            Tap the heart icon on any restaurant from Home to add it here.
          </Text>
          <AppButton
            title="Explore Restaurants"
            onPress={() => router.push('/(tabs)/home')}
            style={{ marginTop: 24, paddingHorizontal: 24 }}
          />
        </View>
      ) : (
        <FlatList
          data={favoriteRestaurants}
          keyExtractor={(item) => `${item.index}`}
          contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
          renderItem={({ item }) => (
            <FavoriteItem 
              item={item} 
              router={router} 
              toggleFavorite={toggleFavorite} 
            />
          )}
        />
      )}
    </View>
  );
}
