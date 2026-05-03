import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  FlatList,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../assets/Colors';
import { useAuth } from '../../context/AuthContext';

export default function Search() {
  const router = useRouter();
  const { restaurants, colors, theme } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setFilteredRestaurants([]);
      return;
    }

    const filtered = restaurants.filter(restaurant =>
      restaurant.name.toLowerCase().includes(query.toLowerCase()) ||
      restaurant.address.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredRestaurants(filtered);
  };

  const SearchResultCard = ({ restaurant, index }) => {
    const rating = (4.0 + Math.random() * 1).toFixed(1);

    return (
      <TouchableOpacity
        className="rounded-xl p-4 mb-3 flex-row"
        style={{ backgroundColor: colors.SURFACE }}
        onPress={() => router.push(`/restaurant/${index}`)}
      >
        <Image
          source={{ uri: restaurant.image }}
          className="w-20 h-20 rounded-xl mr-4"
          resizeMode="cover"
        />
        <View className="flex-1">
          <Text className="text-lg font-bold mb-1" style={{ color: colors.TEXT_PRIMARY }}>{restaurant.name}</Text>
          <View className="flex-row items-center mb-1">
            <Ionicons name="star" size={14} color={colors.PRIMARY} />
            <Text className="ml-1 text-sm" style={{ color: colors.TEXT_PRIMARY }}>{rating}</Text>
          </View>
          <Text className="text-sm" style={{ color: colors.TEXT_MUTED }} numberOfLines={2}>
            {restaurant.address}
          </Text>
          <Text className="text-sm mt-1" style={{ color: colors.PRIMARY }}>
            {restaurant.opening} - {restaurant.closing}
          </Text>
          <Text className="text-xs mt-1" style={{ color: colors.TEXT_MUTED }}>
            PKR {restaurant.pricePerPerson}/person
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.SECONDARY }}>
      <View className="flex-row items-center p-4 border-b" style={{ borderColor: `${colors.BORDER}55` }}>
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <Ionicons name="arrow-back" size={24} color={colors.TEXT_PRIMARY} />
        </TouchableOpacity>
        <Text className="text-xl font-bold" style={{ color: colors.TEXT_PRIMARY }}>Search Restaurants</Text>
      </View>

      <View className="p-4">
        <View className="rounded-xl flex-row items-center px-4 py-3" style={{ backgroundColor: colors.SURFACE }}>
          <Ionicons name="search" size={20} color={colors.PRIMARY} />
          <TextInput
            className="flex-1 ml-3 text-base"
            style={{ color: colors.TEXT_PRIMARY }}
            placeholder="Search restaurants, cuisine..."
            placeholderTextColor={theme === 'dark' ? '#999' : '#666'}
            value={searchQuery}
            onChangeText={handleSearch}
            autoFocus
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <Ionicons name="close-circle" size={20} color={colors.TEXT_MUTED} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View className="flex-1 px-4">
        {searchQuery.trim() === '' ? (
          <View className="flex-1 justify-center items-center">
            <Ionicons name="search-outline" size={64} color={colors.TEXT_MUTED} />
            <Text className="text-lg mt-4 text-center" style={{ color: colors.TEXT_MUTED }}>Search for restaurants</Text>
            <Text className="text-sm mt-2 text-center" style={{ color: colors.TEXT_MUTED }}>
              Find your favorite restaurants in Lahore
            </Text>
          </View>
        ) : filteredRestaurants.length > 0 ? (
          <>
            <Text className="text-lg font-bold mb-4" style={{ color: colors.TEXT_PRIMARY }}>
              {filteredRestaurants.length} restaurant{filteredRestaurants.length !== 1 ? 's' : ''} found
            </Text>
            <FlatList
              data={filteredRestaurants}
              renderItem={({ item, index }) => <SearchResultCard restaurant={item} index={index} />}
              keyExtractor={(item, index) => index.toString()}
              showsVerticalScrollIndicator={false}
            />
          </>
        ) : (
          <View className="flex-1 justify-center items-center">
            <Ionicons name="restaurant-outline" size={64} color={colors.TEXT_MUTED} />
            <Text className="text-lg mt-4" style={{ color: colors.TEXT_MUTED }}>No restaurants found</Text>
            <Text className="text-sm mt-2 text-center" style={{ color: colors.TEXT_MUTED }}>
              Try searching with different keywords
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
