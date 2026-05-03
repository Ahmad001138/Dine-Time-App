import { useRouter } from "expo-router";
import { useAuth } from "../../context/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import { 
  Platform, 
  LayoutAnimation, 
  Dimensions, 
  Animated,
  ScrollView, 
  Text, 
  TouchableOpacity, 
  View, 
  Image, 
  ImageBackground 
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AppButton from "../../components/AppButton";
import logo from "../../assets/images/dinetimelogo.png";
import bottomImage from "../../assets/images/Frame.png";

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CAROUSEL_WIDTH = SCREEN_WIDTH - 48;

const CAROUSEL_DATA = [
  {
    id: '1',
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
    title: "Reserve better, dine smarter",
    subtitle: "Trending restaurants, instant table booking"
  },
  {
    id: '2',
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80",
    title: "Exquisite flavors await you",
    subtitle: "Discover the best dining spots in town"
  },
  {
    id: '3',
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    title: "Vibrant atmospheres",
    subtitle: "Find the perfect vibe for any occasion"
  },
  {
    id: '4',
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80",
    title: "Your perfect table",
    subtitle: "Just a tap away from an amazing meal"
  }
];

export default function Index() {
  const router = useRouter();
  const { colors } = useAuth();
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;

  // Auto-play logic
  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (activeIndex + 1) % CAROUSEL_DATA.length;
      animateToIndex(nextIndex);
    }, 5000);

    return () => clearInterval(timer);
  }, [activeIndex]);

  const animateToIndex = (index) => {
    Animated.spring(scrollX, {
      toValue: -index * CAROUSEL_WIDTH,
      useNativeDriver: true,
      tension: 20, // Lower tension for slower movement
      friction: 8,
    }).start();
    
    if (Platform.OS === 'ios' || Platform.OS === 'android') {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    }
    setActiveIndex(index);
  };

  const renderCarouselItem = (item, index) => (
    <View key={item.id} style={{ width: CAROUSEL_WIDTH, height: 320 }}>
      <ImageBackground
        source={{ uri: item.image }}
        className="flex-1 rounded-2xl overflow-hidden"
        resizeMode="cover"
      >
        <View 
          className="flex-1 justify-end p-7" 
          style={{ backgroundColor: "rgba(0, 0, 0, 0.45)" }}
        >
          <Text className="text-white text-3xl font-extrabold">{item.title}</Text>
          <Text className="text-white text-base font-semibold mt-2">{item.subtitle}</Text>
        </View>
      </ImageBackground>
    </View>
  );
  
  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.SECONDARY }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="px-6 pt-6">
          
          {/* Custom Animated Carousel Section */}
          <View className="w-full mb-4 items-center">
            <View style={{ width: CAROUSEL_WIDTH, height: 320, overflow: 'hidden' }} className="rounded-2xl">
              <Animated.View
                style={{
                  flexDirection: 'row',
                  width: CAROUSEL_WIDTH * CAROUSEL_DATA.length,
                  transform: [{ translateX: scrollX }]
                }}
              >
                {CAROUSEL_DATA.map((item, index) => renderCarouselItem(item, index))}
              </Animated.View>
            </View>
            
            {/* Pagination Dots */}
            <View className="flex-row justify-center mt-5">
              {CAROUSEL_DATA.map((_, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => animateToIndex(index)}
                  style={{
                    width: activeIndex === index ? 28 : 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: activeIndex === index ? colors.PRIMARY : colors.BORDER,
                    marginHorizontal: 4,
                    opacity: activeIndex === index ? 1 : 0.5,
                  }}
                />
              ))}
            </View>
          </View>

          <View className="items-center w-full">
            <Image source={logo} style={{ width: 200, height: 100, tintColor: colors.PRIMARY }} resizeMode="contain" />
            <Text className="text-center text-sm px-10 -mt-2" style={{ color: colors.TEXT_MUTED }}>
              Book your perfect table in seconds and discover top restaurants around you.
            </Text>
          </View>

          <View className="w-full flex-row justify-between mt-5">
            <View className="rounded-xl px-3 py-2 flex-row items-center" style={{ backgroundColor: colors.SURFACE }}>
              <Ionicons name="time-outline" size={16} color={colors.PRIMARY} />
              <Text className="text-xs ml-2" style={{ color: colors.TEXT_PRIMARY }}>Fast Booking</Text>
            </View>
            <View className="rounded-xl px-3 py-2 flex-row items-center" style={{ backgroundColor: colors.SURFACE }}>
              <Ionicons name="star-outline" size={16} color={colors.PRIMARY} />
              <Text className="text-xs ml-2" style={{ color: colors.TEXT_PRIMARY }}>Top Places</Text>
            </View>
            <View className="rounded-xl px-3 py-2 flex-row items-center" style={{ backgroundColor: colors.SURFACE }}>
              <Ionicons name="pricetag-outline" size={16} color={colors.PRIMARY} />
              <Text className="text-xs ml-2" style={{ color: colors.TEXT_PRIMARY }}>Best Deals</Text>
            </View>
          </View>

          <View className="w-full mt-7">
            <AppButton title="Create Account" onPress={() => router.push("/signup")} />
            <AppButton
              title="Continue as Guest"
              variant="outline"
              style={{ marginTop: 12 }}
              onPress={() => router.push("/(tabs)/home")}
            />
          </View>

          <View className="flex-row items-center justify-center my-6">
            <View className="w-24 border-b" style={{ borderColor: colors.BORDER }} />
            <Text className="font-semibold text-base mx-2" style={{ color: colors.TEXT_MUTED }}>or</Text>
            <View className="w-24 border-b" style={{ borderColor: colors.BORDER }} />
          </View>

          <View className="flex-row justify-center items-center">
            <Text className="text-base" style={{ color: colors.TEXT_PRIMARY }}>Already a user? </Text>
            <TouchableOpacity onPress={() => router.push("/signin")}>
              <Text className="font-semibold text-base" style={{ color: colors.PRIMARY }}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="flex-1 justify-end mt-4">
          <Image source={bottomImage} className="w-full h-32" style={{ tintColor: colors.PRIMARY }} resizeMode="contain" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
