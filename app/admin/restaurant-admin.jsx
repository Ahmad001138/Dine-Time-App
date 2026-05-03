import { Ionicons } from '@expo/vector-icons';
import { Redirect } from 'expo-router';
import { useMemo, useState } from 'react';
import { Modal, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../assets/Colors';
import AppButton from '../../components/AppButton';
import { useAuth } from '../../context/AuthContext';

export default function RestaurantAdminPanel() {
  const { isLoggedIn, isRestaurantAdmin, user, restaurants, bookings, updateRestaurantById, logout, colors, theme } = useAuth();
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [image, setImage] = useState('');
  const [pricePerPerson, setPricePerPerson] = useState('');
  const [capacity, setCapacity] = useState('');

  const myRestaurant = useMemo(
    () => restaurants.find((item) => item.restaurantId === user?.assignedRestaurantId),
    [restaurants, user?.assignedRestaurantId]
  );

  const myOrders = useMemo(
    () => bookings.filter((booking) => booking.restaurantName === myRestaurant?.name),
    [bookings, myRestaurant?.name]
  );

  if (!isLoggedIn) return <Redirect href="/signin" />;
  if (!isRestaurantAdmin) return <Redirect href="/(tabs)/home" />;

  const openEdit = () => {
    if (!myRestaurant) return;
    setName(myRestaurant.name || '');
    setAddress(myRestaurant.address || '');
    setImage(myRestaurant.image || '');
    setPricePerPerson(String(myRestaurant.pricePerPerson || ''));
    setCapacity(String(myRestaurant.capacity || ''));
    setEditModalVisible(true);
  };

  const saveChanges = () => {
    if (!myRestaurant) return;
    updateRestaurantById(myRestaurant.restaurantId, {
      name: name.trim() || myRestaurant.name,
      address: address.trim() || myRestaurant.address,
      image: image.trim() || myRestaurant.image,
      pricePerPerson: Number(pricePerPerson) || myRestaurant.pricePerPerson,
      capacity: Number(capacity) || myRestaurant.capacity,
    });
    setEditModalVisible(false);
  };

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.SECONDARY }}>
      <View className="flex-row items-center justify-between p-5 border-b" style={{ borderColor: `${colors.BORDER}55` }}>
        <View className="flex-row items-center">
          <Ionicons name="storefront-outline" size={22} color={colors.PRIMARY} />
          <Text className="text-xl font-bold ml-2" style={{ color: colors.TEXT_PRIMARY }}>Restaurant Admin</Text>
        </View>
      </View>

      <ScrollView className="flex-1 p-5" contentContainerStyle={{ paddingBottom: 36 }} showsVerticalScrollIndicator={false}>
        {!myRestaurant ? (
          <View className="rounded-xl p-5" style={{ backgroundColor: colors.SURFACE }}>
            <Text className="font-semibold" style={{ color: colors.TEXT_PRIMARY }}>No restaurant is assigned to this admin account.</Text>
          </View>
        ) : (
          <>
            <View className="rounded-xl p-5 mb-4" style={{ backgroundColor: colors.SURFACE }}>
              <Text className="text-lg font-bold mb-2" style={{ color: colors.TEXT_PRIMARY }}>{myRestaurant.name}</Text>
              <Text style={{ color: colors.TEXT_MUTED }}>{myRestaurant.address}</Text>
              <Text className="mt-1" style={{ color: colors.TEXT_MUTED }}>
                {myRestaurant.opening} - {myRestaurant.closing}
              </Text>
              <Text className="mt-1 font-semibold" style={{ color: colors.PRIMARY }}>
                PKR {myRestaurant.pricePerPerson}/person
              </Text>
              <Text className="mt-1" style={{ color: colors.TEXT_MUTED }}>Capacity: {myRestaurant.capacity}</Text>
              <AppButton title="Edit My Restaurant" style={{ marginTop: 16 }} onPress={openEdit} />
            </View>

            <View className="rounded-xl p-5 mb-4" style={{ backgroundColor: colors.SURFACE }}>
              <Text className="text-lg font-bold mb-3" style={{ color: colors.TEXT_PRIMARY }}>My Orders</Text>
              {myOrders.length === 0 ? (
                <Text style={{ color: colors.TEXT_MUTED }}>No orders yet for your restaurant.</Text>
              ) : (
                myOrders.map((order) => (
                  <View
                    key={order.id}
                    className="rounded-lg p-3 mb-2"
                    style={{ backgroundColor: colors.SURFACE_LIGHT }}
                  >
                    <Text className="font-semibold" style={{ color: colors.TEXT_PRIMARY }}>{order.date} at {order.time}</Text>
                    <Text className="text-xs mt-1" style={{ color: colors.TEXT_MUTED }}>{order.guests} guests • {order.status}</Text>
                    <Text className="text-xs mt-1 font-semibold" style={{ color: colors.PRIMARY }}>
                      PKR {order.totalPrice || 0}
                    </Text>
                  </View>
                ))
              )}
            </View>
          </>
        )}

        <AppButton
          title="Logout"
          variant="danger"
          icon={<Ionicons name="log-out-outline" size={20} color="white" style={{ marginRight: 8 }} />}
          onPress={logout}
        />
      </ScrollView>

      <Modal visible={editModalVisible} transparent animationType="fade" onRequestClose={() => setEditModalVisible(false)}>
        <View className="flex-1 bg-black/60 justify-center px-6">
          <View className="rounded-3xl p-6" style={{ backgroundColor: colors.SURFACE }}>
            <Text className="text-xl font-bold mb-6 text-center" style={{ color: colors.TEXT_PRIMARY }}>Edit Restaurant Details</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Restaurant Name"
              placeholderTextColor={theme === 'dark' ? '#9ca3af' : '#666'}
              className="rounded-xl px-4 py-3 mb-3"
              style={{ backgroundColor: colors.SURFACE_LIGHT, color: colors.TEXT_PRIMARY }}
            />
            <TextInput
              value={address}
              onChangeText={setAddress}
              placeholder="Address"
              placeholderTextColor={theme === 'dark' ? '#9ca3af' : '#666'}
              className="rounded-xl px-4 py-3 mb-3"
              style={{ backgroundColor: colors.SURFACE_LIGHT, color: colors.TEXT_PRIMARY }}
            />
            <TextInput
              value={image}
              onChangeText={setImage}
              placeholder="Image URL"
              placeholderTextColor={theme === 'dark' ? '#9ca3af' : '#666'}
              autoCapitalize="none"
              className="rounded-xl px-4 py-3 mb-3"
              style={{ backgroundColor: colors.SURFACE_LIGHT, color: colors.TEXT_PRIMARY }}
            />
            <TextInput
              value={pricePerPerson}
              onChangeText={setPricePerPerson}
              placeholder="Price per person"
              placeholderTextColor={theme === 'dark' ? '#9ca3af' : '#666'}
              keyboardType="numeric"
              className="rounded-xl px-4 py-3 mb-3"
              style={{ backgroundColor: colors.SURFACE_LIGHT, color: colors.TEXT_PRIMARY }}
            />
            <TextInput
              value={capacity}
              onChangeText={setCapacity}
              placeholder="Capacity"
              placeholderTextColor={theme === 'dark' ? '#9ca3af' : '#666'}
              keyboardType="numeric"
              className="rounded-xl px-4 py-3 mb-6"
              style={{ backgroundColor: colors.SURFACE_LIGHT, color: colors.TEXT_PRIMARY }}
            />
            <View className="flex-row">
              <AppButton
                title="Cancel"
                variant="secondary"
                style={{ flex: 1, marginRight: 8 }}
                onPress={() => setEditModalVisible(false)}
              />
              <AppButton title="Save" style={{ flex: 1, marginLeft: 8 }} onPress={saveChanges} />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
