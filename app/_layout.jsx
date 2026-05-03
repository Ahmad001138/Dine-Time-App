import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View, StatusBar } from "react-native";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { Colors } from "../assets/Colors";
import "../global.css";

function RootLayoutNav() {
  const { isLoggedIn, isAdmin, loading, colors, theme } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === "(auth)";
    const inAdminGroup = segments[0] === "admin" || segments[0] === "restaurant-admin";

    if (!isLoggedIn) {
      if (inAdminGroup) {
        router.replace("/signin");
      }
    } else {
      if (inAuthGroup) {
        const destination = isAdmin ? "/admin" : "/(tabs)/home";
        router.replace(destination);
      } else if (inAdminGroup && !isAdmin) {
        router.replace("/(tabs)/home");
      }
    }
  }, [isLoggedIn, loading, segments, isAdmin]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors?.SECONDARY || '#1a1d23' }}>
        <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} backgroundColor={colors?.SECONDARY || '#1a1d23'} />
        <ActivityIndicator size="large" color={colors?.PRIMARY || '#E11D48'} />
      </View>
    );
  }

  return (
    <>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} backgroundColor={colors.SECONDARY} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(pages)/index" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="admin/index" />
        <Stack.Screen name="admin/restaurants" />
        <Stack.Screen name="admin/users" />
        <Stack.Screen name="admin/reports" />
        <Stack.Screen name="admin/restaurant-admin" />
        <Stack.Screen name="(pages)/search" />
        <Stack.Screen name="(pages)/restaurant/[id]" />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}
