import { Ionicons } from '@expo/vector-icons';
import { Redirect, useRouter } from 'expo-router';
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../assets/Colors';
import { useAuth } from '../../context/AuthContext';

export default function AdminUsers() {
  const router = useRouter();
  const { isLoggedIn, isSuperAdmin, accounts, loggedInUserIds, colors } = useAuth();

  if (!isLoggedIn) return <Redirect href="/signin" />;
  if (!isSuperAdmin) return <Redirect href="/(tabs)/home" />;

  const userList = accounts.filter(
    (account) => account.role !== 'super_admin' && loggedInUserIds.includes(account.id)
  );

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.SECONDARY }}>
      <View className="flex-row items-center justify-between p-5 border-b" style={{ borderColor: `${colors.BORDER}55` }}>
        <View className="flex-row items-center">
          <TouchableOpacity onPress={() => router.back()} className="mr-3">
            <Ionicons name="arrow-back" size={24} color={colors.TEXT_PRIMARY} />
          </TouchableOpacity>
          <Ionicons name="people-outline" size={22} color={colors.PRIMARY} />
          <Text className="text-xl font-bold ml-2" style={{ color: colors.TEXT_PRIMARY }}>All Users</Text>
        </View>
        <View />
      </View>

      <FlatList
        data={userList}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="rounded-xl p-5" style={{ backgroundColor: colors.SURFACE }}>
            <Text className="text-center" style={{ color: colors.TEXT_MUTED }}>No users have logged in yet.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View className="rounded-xl p-4 mb-3 flex-row items-center" style={{ backgroundColor: colors.SURFACE }}>
            <Image
              source={{ uri: item.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150' }}
              className="w-14 h-14 rounded-full mr-3"
            />
            <View className="flex-1">
              <Text className="font-bold" style={{ color: colors.TEXT_PRIMARY }}>{item.name}</Text>
              <Text className="text-xs" style={{ color: colors.TEXT_MUTED }}>{item.email}</Text>
              <Text className="text-xs mt-1" style={{ color: colors.TEXT_MUTED }}>
                {item.phone || 'N/A'} • {item.city || 'N/A'}
              </Text>
            </View>
          </View>
        )}
      />

    </SafeAreaView>
  );
}
