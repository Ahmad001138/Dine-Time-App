import React from 'react';
import { Redirect, Tabs } from 'expo-router';
import { Colors } from '../../assets/Colors';
import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';
import { useAuth } from '../../context/AuthContext';

const Tabslayout = () => {
  const { isSuperAdmin, isRestaurantAdmin, colors, theme } = useAuth();

  if (isSuperAdmin) {
    return <Redirect href="/admin" />;
  }

  if (isRestaurantAdmin) {
    return <Redirect href="/admin/restaurant-admin" />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.PRIMARY,
        tabBarInactiveTintColor: colors.TEXT_MUTED,
        tabBarShowLabel: false,
        lazy: true, // Only load the tab when it's clicked
        tabBarStyle: {
          backgroundColor: colors.SURFACE,
          borderTopWidth: 0,
          paddingBottom: 12,
          paddingTop: 10,
          height: 74,
          position: 'absolute',
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          elevation: 20,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
        },
      }}
    >
      <Tabs.Screen name="home" options={{ title: 'Home',
        tabBarIcon:({color, focused})=>(
          <View
            className="items-center justify-center rounded-full"
            style={{ width: 42, height: 42, backgroundColor: focused ? `${colors.PRIMARY}22` : 'transparent' }}
          >
            <Ionicons name={focused ? "home" : "home-outline"} size={22} color={color} />
          </View>
        )
       }} />
      <Tabs.Screen name="history" options={{ title: 'History',
        tabBarIcon:({color, focused})=>(
          <View
            className="items-center justify-center rounded-full"
            style={{ width: 42, height: 42, backgroundColor: focused ? `${colors.PRIMARY}22` : 'transparent' }}
          >
            <Ionicons name={focused ? "time" : "time-outline"} size={22} color={color} />
          </View>
        )
       }} />
      <Tabs.Screen name="favorites" options={{ title: 'Favorites',
        tabBarIcon:({color, focused})=>(
          <View
            className="items-center justify-center rounded-full"
            style={{ width: 42, height: 42, backgroundColor: focused ? `${colors.PRIMARY}22` : 'transparent' }}
          >
            <Ionicons name={focused ? "heart" : "heart-outline"} size={22} color={color} />
          </View>
        )
       }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile',
        tabBarIcon:({color, focused})=>(
          <View
            className="items-center justify-center rounded-full"
            style={{ width: 42, height: 42, backgroundColor: focused ? `${colors.PRIMARY}22` : 'transparent' }}
          >
            <Ionicons name={focused ? "person" : "person-outline"} size={22} color={color} />
          </View>
        )
       }} />
    </Tabs>
  );
};

export default Tabslayout;
