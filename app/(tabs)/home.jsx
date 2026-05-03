import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, Image, ImageBackground, Modal, Platform, RefreshControl, ScrollView, Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../assets/Colors';
import { useAuth } from '../../context/AuthContext';

// Enhanced Restaurant card component
const RestaurantCard = ({ restaurant, favorites, toggleFavorite, router }) => {
  const { colors } = useAuth();
  const originalIndex = restaurant.originalIndex ?? restaurant.index;
  const isFavorite = (favorites || []).includes(originalIndex);
  const rating = (4.0 + Math.random() * 1).toFixed(1);
  const distance = (1 + Math.random() * 4).toFixed(1);
  const deliveryTime = Math.floor(15 + Math.random() * 20);
  const [imgLoading, setImgLoading] = useState(true);
  
  return (
    <TouchableOpacity
      className="mr-4 rounded-2xl w-72 shadow-sm overflow-hidden"
      style={{ backgroundColor: colors.SURFACE, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 3 }}
      activeOpacity={0.85}
      onPress={() => router.push(`/restaurant/${originalIndex}`)}
    >
      <View className="relative w-full h-40">
        <Image
          source={{ uri: restaurant.image }}
          className="w-full h-full absolute"
          resizeMode="cover"
          onLoadEnd={() => setImgLoading(false)}
        />
        {/* Dark overlay for contrast */}
        <View className="absolute inset-0 bg-black/10" />
        <View className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
        
        {imgLoading && (
          <View className="absolute inset-0 items-center justify-center bg-gray-800/50">
            <ActivityIndicator color={colors.PRIMARY} />
          </View>
        )}
        
        {/* Favorite button */}
        <TouchableOpacity
          className="absolute top-3 right-3 w-8 h-8 bg-black/60 rounded-full items-center justify-center"
          onPress={() => toggleFavorite(originalIndex)}
        >
          <Ionicons 
            name={isFavorite ? "heart" : "heart-outline"} 
            size={16} 
            color={isFavorite ? colors.PRIMARY : "white"} 
          />
        </TouchableOpacity>
        
        {/* Rating badge */}
        <View className="absolute bottom-3 left-3 bg-black/70 px-2 py-1 rounded-lg flex-row items-center">
          <Ionicons name="star" size={12} color={colors.PRIMARY} />
          <Text className="text-white text-xs font-bold ml-1">{rating}</Text>
        </View>
      </View>

      {/* Content Wrapper */}
      <View className="p-4 pt-4 border-t" style={{ borderColor: `${colors.BORDER}30` }}>
        {/* Restaurant info */}
        <View className="flex-row justify-between items-center mb-1">
          <Text className="text-base font-extrabold flex-1 mr-2" style={{ color: colors.TEXT_PRIMARY }} numberOfLines={1}>
            {restaurant.name}
          </Text>
          <View className="px-2 py-1.5 rounded-md" style={{ backgroundColor: `${colors.PRIMARY}15` }}>
            <Text className="text-xs font-bold" style={{ color: colors.PRIMARY }}>PKR {restaurant.pricePerPerson}/head</Text>
          </View>
        </View>

        <View className="flex-row items-center mb-3">
          <Ionicons name="location" size={12} color={colors.PRIMARY} style={{ marginRight: 4 }} />
          <Text className="text-xs font-medium" style={{ color: colors.TEXT_MUTED }} numberOfLines={1}>
            {restaurant.address}
          </Text>
        </View>

        {/* Timing and distance */}
        <View className="flex-row justify-between items-center rounded-xl p-2.5" style={{ backgroundColor: `${colors.PRIMARY}10` }}>
          <View className="flex-row items-center">
            <Ionicons name="time-outline" size={14} color={colors.TEXT_PRIMARY} style={{ marginRight: 4 }} />
            <Text className="text-xs font-semibold" style={{ color: colors.TEXT_PRIMARY }}>
              {restaurant.opening} - {restaurant.closing}
            </Text>
          </View>
          <View className="flex-row items-center">
            <Ionicons name="bicycle-outline" size={14} color={colors.PRIMARY} style={{ marginRight: 4 }} />
            <Text className="text-xs font-bold" style={{ color: colors.PRIMARY }}>
              {deliveryTime} min
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const Home = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, isLoggedIn, favorites, toggleFavorite, restaurants, bookings, colors, theme } = useAuth();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [notificationModalVisible, setNotificationModalVisible] = useState(false);

  const filters = ['All', 'Pakistani', 'Chinese', 'Italian', 'Cafes', 'Fast Food'];
  const discountRestaurants = restaurants
    .map((restaurant, index) => ({ ...restaurant, index }))
    .sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0))
    .slice(0, 8);

  // Simulate loading time
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  // Pull to refresh
  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  // Filter restaurants based on selected filter
  const getFilteredRestaurants = () => {
    const allWithIndex = restaurants.map((r, i) => ({ ...r, originalIndex: i }));
    if (selectedFilter === 'All') return allWithIndex;
    
    const filterMap = {
      'Pakistani': ['Bundu Khan', 'Haveli Restaurant', 'Cooco\'s Den', 'Butt Karahi', 'Jalal Sons', 'Shiraz Ronaq'],
      'Chinese': ['Ginsoy Extreme Chinese', 'Yum Chinese & Thai'],
      'Italian': ['Cosa Nostra'],
      'Cafes': ['Cafe Aylanto', 'Cafe Zouk', 'Arcadian Cafe', 'Cafe Barbera', 'Cafe Upstairs', 'Cafe Crunch', 'Cafe Flo'],
      'Fast Food': ['Salt\'n Pepper Village', 'Nando\'s DHA']
    };
    
    return allWithIndex.filter(restaurant => 
      filterMap[selectedFilter]?.includes(restaurant.name)
    );
  };

  // Loading skeleton component
  const SkeletonCard = () => (
    <View className="mr-4 rounded-2xl p-4 w-72" style={{ backgroundColor: colors.SURFACE }}>
      <View className="w-full h-40 bg-gray-600 rounded-xl mb-3 opacity-20" />
      <View className="h-4 bg-gray-600 rounded mb-2 opacity-20" />
      <View className="h-3 bg-gray-600 rounded w-3/4 mb-2 opacity-20" />
      <View className="h-3 bg-gray-600 rounded w-1/2 opacity-20" />
    </View>
  );

  // Loading component
  const LoadingView = () => (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
      {[1, 2, 3].map((item) => (
        <SkeletonCard key={item} />
      ))}
    </ScrollView>
  );

  const DiscountCircleCard = ({ item }) => (
    <TouchableOpacity
      className="items-center mr-5"
      activeOpacity={0.85}
      onPress={() => router.push(`/restaurant/${item.index}`)}
    >
      <View
        className="w-24 h-24 rounded-full items-center justify-center shadow-sm"
        style={{ backgroundColor: colors.SURFACE, shadowColor: colors.PRIMARY, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 5 }}
      >
        <Image source={{ uri: item.image }} className="w-22 h-22 rounded-full" style={{ width: 88, height: 88 }} resizeMode="cover" />
        
        {/* Badge positioned overlapping the circle */}
        <View
          className="absolute -bottom-2 px-3 py-1 rounded-full border border-white dark:border-gray-800"
          style={{ backgroundColor: colors.PRIMARY }}
        >
          <Text className="text-[10px] font-black text-white tracking-wider">
            {item.discountPercent || 0}% OFF
          </Text>
        </View>
      </View>
      
      <Text className="text-xs mt-4 font-bold text-center w-24" style={{ color: colors.TEXT_PRIMARY }} numberOfLines={1}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  // Restaurant list component
  const RestaurantList = ({ title, showFilters = false }) => {
    const filteredRestaurants = getFilteredRestaurants();
    
    return (
      <View className="mb-6">
        <View className="flex-row justify-between items-center px-6 mb-4">
          <Text className="text-2xl font-extrabold" style={{ color: colors.TEXT_PRIMARY }}>
            {title}
          </Text>
        </View>

        {/* Filter chips */}
        {showFilters && (
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            className="mb-4"
            contentContainerStyle={{ paddingHorizontal: 24 }}
          >
            {filters.map((filter) => (
              <TouchableOpacity
                key={filter}
                className="px-4 py-2 rounded-full mr-3"
                style={{ backgroundColor: selectedFilter === filter ? colors.PRIMARY : colors.SURFACE_LIGHT }}
                onPress={() => setSelectedFilter(filter)}
              >
                <Text className={`text-sm font-medium ${
                  selectedFilter === filter ? 'text-white' : ''
                }`} style={{ color: selectedFilter === filter ? 'white' : colors.TEXT_MUTED }}>
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {loading ? (
          <LoadingView />
        ) : filteredRestaurants.length > 0 ? (
          <FlatList
            data={filteredRestaurants}
            renderItem={({ item }) => (
              <RestaurantCard 
                restaurant={item} 
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                router={router}
              />
            )}
            keyExtractor={(item, index) => index.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
          />
        ) : (
          <View className="flex-1 justify-center items-center py-8">
            <Ionicons name="restaurant-outline" size={48} color={colors.TEXT_MUTED} />
            <Text className="mt-2" style={{ color: colors.TEXT_MUTED }}>No restaurants found for "{selectedFilter}"</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <View className="flex-1" style={{ backgroundColor: colors.SECONDARY, paddingTop: insets.top }}>
      {/* Enhanced Header */}
      <View className="px-5 mt-4 mb-4">
        <View className="rounded-2xl px-4 py-4" style={{ backgroundColor: colors.SURFACE }}>
          <View className="flex-row items-center justify-between">
            <View className="flex-1">
              <Text style={{ color: colors.TEXT_MUTED }} className="text-sm">
                {bookings.length > 0 ? 'Welcome back' : 'Welcome'}, {user?.name || 'Guest'}
              </Text>
              <Text style={{ color: colors.TEXT_PRIMARY }} className="text-2xl font-bold mt-1">Discover great food</Text>
            </View>
            <Image
              source={require('../../assets/images/dinetimelogo.png')}
              className="w-20 h-14"
              style={{ tintColor: colors.PRIMARY }}
              resizeMode="contain"
            />
          </View>

          <View className="flex-row items-center mt-4">
            <TouchableOpacity
              className="flex-1 rounded-xl px-4 py-3 mr-2 flex-row items-center"
              style={{ backgroundColor: colors.SURFACE_LIGHT }}
              onPress={() => router.push('/search')}
            >
              <Ionicons name="search" size={24} color={colors.PRIMARY} />
              <Text style={{ color: colors.TEXT_MUTED }} className="ml-2">Search restaurants</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="rounded-xl p-3"
              style={{ backgroundColor: colors.SURFACE_LIGHT }}
              onPress={() => setNotificationModalVisible(true)}
            >
              <Ionicons name="notifications-outline" size={24} color={colors.PRIMARY} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.PRIMARY}
            colors={[colors.PRIMARY]}
          />
        }
      >
        {/* Hero Banner */}
        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80' }}
          className="mx-4 rounded-2xl overflow-hidden h-52 mb-6"
          resizeMode="cover"
        >
          <View 
            className="flex-1 items-center justify-center p-6"
            style={{ backgroundColor: 'rgba(0,0,0,0.45)' }}
          >
            <Text className="text-center text-3xl font-extrabold text-white">
              Dine with your loved ones
            </Text>
            <Text className="text-center text-lg mt-2 text-white font-semibold">
              Discover the best restaurants in Lahore
            </Text>
          </View>
        </ImageBackground>

        {/* All Restaurants Section with Filters */}
        <RestaurantList title="All Restaurants" showFilters={true} />

        <View className="mb-24">
          <View className="flex-row justify-between items-center px-6 mb-4">
            <Text className="text-2xl font-bold" style={{ color: colors.TEXT_PRIMARY }}>Special Discounts</Text>
            <Text style={{ color: colors.TEXT_MUTED }} className="text-sm">Limited offers</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 10 }}>
            {discountRestaurants.map((item) => (
              <DiscountCircleCard key={`discount-${item.index}`} item={item} />
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity 
        className="absolute bottom-24 right-4 w-14 h-14 rounded-full items-center justify-center shadow-lg"
        onPress={() => router.push(isLoggedIn ? '/(tabs)/history' : '/signin')}
        style={{
          backgroundColor: colors.PRIMARY,
          shadowColor: colors.PRIMARY,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 8,
        }}
      >
        <Ionicons name="calendar" size={24} color="white" />
      </TouchableOpacity>

      <Modal visible={notificationModalVisible} transparent animationType="fade" onRequestClose={() => setNotificationModalVisible(false)}>
        <View className="flex-1 bg-black/60 justify-center px-6">
          <View className="rounded-3xl p-6 items-center" style={{ backgroundColor: colors.SURFACE }}>
            <Ionicons name="notifications-outline" size={50} color={colors.PRIMARY} />
            <Text className="text-xl font-bold mt-4" style={{ color: colors.TEXT_PRIMARY }}>Notifications</Text>
            <Text className="text-center mt-2" style={{ color: colors.TEXT_MUTED }}>You are all caught up for now.</Text>
            <TouchableOpacity 
              className="mt-6 w-full py-3 rounded-xl items-center" 
              style={{ backgroundColor: colors.PRIMARY }}
              onPress={() => setNotificationModalVisible(false)}
            >
              <Text className="text-white font-bold">OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Home;