import { Ionicons } from '@expo/vector-icons';
import { Redirect, useRouter } from 'expo-router';
import { FlatList, Image, Modal, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../assets/Colors';
import AppButton from '../../components/AppButton';
import { useAuth } from '../../context/AuthContext';

export default function ManageRestaurants() {
  const router = useRouter();
  const { isLoggedIn, isSuperAdmin, restaurants, addRestaurant, updateRestaurant, deleteRestaurant, colors, theme } = useAuth();
  const [addRestaurantModalVisible, setAddRestaurantModalVisible] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [editingRestaurant, setEditingRestaurant] = useState(null);
  const [editName, setEditName] = useState('');
  const [editAddress, setEditAddress] = useState('');
  const [editImage, setEditImage] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [newName, setNewName] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newImage, setNewImage] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newCapacity, setNewCapacity] = useState('');

  const openEditModal = (item, index) => {
    setEditingRestaurant({ ...item, index });
    setEditName(item.name || '');
    setEditAddress(item.address || '');
    setEditImage(item.image || '');
    setEditPrice(String(item.pricePerPerson || ''));
  };

  const saveRestaurantChanges = () => {
    if (!editingRestaurant) return;
    updateRestaurant(editingRestaurant.index, {
      name: editName.trim() || editingRestaurant.name,
      address: editAddress.trim() || editingRestaurant.address,
      image: editImage.trim() || editingRestaurant.image,
      pricePerPerson: Number(editPrice) || editingRestaurant.pricePerPerson,
    });
    setEditingRestaurant(null);
  };

  const handleAddRestaurant = () => {
    if (!newName.trim() || !newAddress.trim() || !newImage.trim()) return;
    const nextIndex = restaurants.length + 1;
    const pricePerPerson = Number(newPrice) || 1500;
    const capacity = Number(newCapacity) || 50;
    const newRestaurant = {
      restaurantId: `res-${Date.now()}`,
      name: newName.trim(),
      address: newAddress.trim(),
      image: newImage.trim(),
      opening: '12:00',
      closing: '23:00',
      seats: capacity,
      capacity,
      tableNumber: `T-${String(nextIndex).padStart(3, '0')}`,
      availability: true,
      pricePerPerson,
      discountPercent: 10,
    };
    addRestaurant(newRestaurant);
    setNewName('');
    setNewAddress('');
    setNewImage('');
    setNewPrice('');
    setNewCapacity('');
    setAddRestaurantModalVisible(false);
  };

  if (!isLoggedIn) return <Redirect href="/signin" />;
  if (!isSuperAdmin) return <Redirect href="/(tabs)/home" />;

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.SECONDARY }}>
      <View className="flex-row items-center justify-between p-5 border-b" style={{ borderColor: `${colors.BORDER}55` }}>
        <View className="flex-row items-center">
          <TouchableOpacity onPress={() => router.back()} className="mr-3">
            <Ionicons name="arrow-back" size={24} color={colors.TEXT_PRIMARY} />
          </TouchableOpacity>
          <Ionicons name="restaurant-outline" size={22} color={colors.PRIMARY} />
          <Text className="text-xl font-bold ml-2" style={{ color: colors.TEXT_PRIMARY }}>Manage Restaurants</Text>
        </View>
        <TouchableOpacity
          className="p-2 rounded-xl"
          style={{ backgroundColor: colors.SURFACE }}
          onPress={() => setAddRestaurantModalVisible(true)}
        >
          <Ionicons name="add-circle-outline" size={22} color={colors.PRIMARY} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={restaurants}
        keyExtractor={(item, index) => `${item.name}-${index}`}
        contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="rounded-xl p-5" style={{ backgroundColor: colors.SURFACE }}>
            <Text className="text-center" style={{ color: colors.TEXT_MUTED }}>No restaurants left.</Text>
          </View>
        }
        renderItem={({ item, index }) => (
          <View className="rounded-2xl p-4 mb-4 shadow-sm" style={{ backgroundColor: colors.SURFACE, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 }}>
            <View className="flex-row">
              <Image source={{ uri: item.image }} className="w-24 h-24 rounded-xl mr-4" resizeMode="cover" />
              <View className="flex-1 justify-between">
                <View>
                  <Text className="font-extrabold text-lg leading-tight" style={{ color: colors.TEXT_PRIMARY }}>{item.name}</Text>
                  <Text className="text-xs mt-1" style={{ color: colors.TEXT_MUTED }} numberOfLines={1}>{item.address}</Text>
                </View>
                <View className="mt-2">
                  <Text className="text-xs font-medium" style={{ color: colors.PRIMARY }}>PKR {item.pricePerPerson}/person</Text>
                  <Text className="text-[10px] uppercase font-bold mt-1 tracking-wider" style={{ color: item.availability ? '#10B981' : '#EF4444' }}>
                    {item.availability ? 'Available' : 'Unavailable'}
                  </Text>
                </View>
              </View>
            </View>
            
            <View className="flex-row justify-between items-center mt-4 pt-3 border-t" style={{ borderColor: `${colors.BORDER}40` }}>
              <View className="flex-row gap-4">
                <View>
                  <Text className="text-[10px]" style={{ color: colors.TEXT_MUTED }}>Timing</Text>
                  <Text className="text-xs font-semibold" style={{ color: colors.TEXT_PRIMARY }}>{item.opening} - {item.closing}</Text>
                </View>
                <View>
                  <Text className="text-[10px]" style={{ color: colors.TEXT_MUTED }}>Capacity</Text>
                  <Text className="text-xs font-semibold" style={{ color: colors.TEXT_PRIMARY }}>{item.capacity} max</Text>
                </View>
              </View>
              <View className="flex-row">
                <AppButton
                  title="Edit"
                  style={{ paddingVertical: 6, paddingHorizontal: 12, minHeight: 32, marginRight: 8, borderRadius: 8 }}
                  textStyle={{ fontSize: 12 }}
                  onPress={() => openEditModal(item, index)}
                />
                <AppButton
                  title="Delete"
                  variant="danger"
                  style={{ paddingVertical: 6, paddingHorizontal: 12, minHeight: 32, borderRadius: 8 }}
                  textStyle={{ fontSize: 12 }}
                  onPress={() => setPendingDelete({ index, name: item.name })}
                />
              </View>
            </View>
          </View>
        )}
      />

      <Modal visible={!!pendingDelete} transparent animationType="fade" onRequestClose={() => setPendingDelete(null)}>
        <View className="flex-1 bg-black/60 justify-center px-6">
          <View className="rounded-3xl p-6 items-center" style={{ backgroundColor: colors.SURFACE }}>
            <View className="w-16 h-16 rounded-full items-center justify-center mb-4 bg-red-500/20">
              <Ionicons name="trash-outline" size={40} color="#EF4444" />
            </View>
            <Text className="text-xl font-bold mb-2" style={{ color: colors.TEXT_PRIMARY }}>Delete Restaurant</Text>
            <Text className="text-center mb-6" style={{ color: colors.TEXT_MUTED }}>
              Are you sure you want to delete {pendingDelete?.name}?
            </Text>
            <View className="flex-row">
              <AppButton
                title="Cancel"
                variant="secondary"
                style={{ flex: 1, marginRight: 8 }}
                onPress={() => setPendingDelete(null)}
              />
              <AppButton
                title="Delete"
                variant="danger"
                style={{ flex: 1, marginLeft: 8 }}
                onPress={() => {
                  deleteRestaurant(pendingDelete.index);
                  setPendingDelete(null);
                }}
              />
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={!!editingRestaurant} transparent animationType="fade" onRequestClose={() => setEditingRestaurant(null)}>
        <View className="flex-1 bg-black/60 justify-center px-6">
          <View className="rounded-3xl p-6" style={{ backgroundColor: colors.SURFACE }}>
            <Text className="text-xl font-bold mb-6 text-center" style={{ color: colors.TEXT_PRIMARY }}>Edit Restaurant</Text>
            <TextInput
              value={editName}
              onChangeText={setEditName}
              placeholder="Restaurant Name"
              placeholderTextColor={theme === 'dark' ? '#9ca3af' : '#666'}
              className="rounded-xl px-4 py-3 mb-3"
              style={{ backgroundColor: colors.SURFACE_LIGHT, color: colors.TEXT_PRIMARY }}
            />
            <TextInput
              value={editAddress}
              onChangeText={setEditAddress}
              placeholder="Address"
              placeholderTextColor={theme === 'dark' ? '#9ca3af' : '#666'}
              className="rounded-xl px-4 py-3 mb-3"
              style={{ backgroundColor: colors.SURFACE_LIGHT, color: colors.TEXT_PRIMARY }}
            />
            <TextInput
              value={editImage}
              onChangeText={setEditImage}
              placeholder="Image URL"
              placeholderTextColor={theme === 'dark' ? '#9ca3af' : '#666'}
              className="rounded-xl px-4 py-3 mb-3"
              style={{ backgroundColor: colors.SURFACE_LIGHT, color: colors.TEXT_PRIMARY }}
              autoCapitalize="none"
            />
            <TextInput
              value={editPrice}
              onChangeText={setEditPrice}
              placeholder="Price per person"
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
                onPress={() => setEditingRestaurant(null)}
              />
              <AppButton
                title="Save"
                style={{ flex: 1, marginLeft: 8 }}
                onPress={saveRestaurantChanges}
              />
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        visible={addRestaurantModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setAddRestaurantModalVisible(false)}
      >
        <View className="flex-1 bg-black/60 justify-center px-6">
          <View className="rounded-3xl p-6" style={{ backgroundColor: colors.SURFACE }}>
            <Text className="text-xl font-bold mb-6 text-center" style={{ color: colors.TEXT_PRIMARY }}>Add Restaurant</Text>
            <TextInput
              value={newName}
              onChangeText={setNewName}
              placeholder="Restaurant Name"
              placeholderTextColor={theme === 'dark' ? '#9ca3af' : '#666'}
              className="rounded-xl px-4 py-3 mb-3"
              style={{ backgroundColor: colors.SURFACE_LIGHT, color: colors.TEXT_PRIMARY }}
            />
            <TextInput
              value={newAddress}
              onChangeText={setNewAddress}
              placeholder="Address"
              placeholderTextColor={theme === 'dark' ? '#9ca3af' : '#666'}
              className="rounded-xl px-4 py-3 mb-3"
              style={{ backgroundColor: colors.SURFACE_LIGHT, color: colors.TEXT_PRIMARY }}
            />
            <TextInput
              value={newImage}
              onChangeText={setNewImage}
              placeholder="Image URL"
              placeholderTextColor={theme === 'dark' ? '#9ca3af' : '#666'}
              className="rounded-xl px-4 py-3 mb-3"
              style={{ backgroundColor: colors.SURFACE_LIGHT, color: colors.TEXT_PRIMARY }}
              autoCapitalize="none"
            />
            <TextInput
              value={newPrice}
              onChangeText={setNewPrice}
              placeholder="Price per person (optional)"
              placeholderTextColor={theme === 'dark' ? '#9ca3af' : '#666'}
              keyboardType="numeric"
              className="rounded-xl px-4 py-3 mb-3"
              style={{ backgroundColor: colors.SURFACE_LIGHT, color: colors.TEXT_PRIMARY }}
            />
            <TextInput
              value={newCapacity}
              onChangeText={setNewCapacity}
              placeholder="Capacity (optional)"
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
                onPress={() => setAddRestaurantModalVisible(false)}
              />
              <AppButton
                title="Add"
                style={{ flex: 1, marginLeft: 8 }}
                onPress={handleAddRestaurant}
              />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
