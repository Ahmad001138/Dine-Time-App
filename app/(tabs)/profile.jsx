import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, Modal, ScrollView, Text, TextInput, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../assets/Colors';
import AppButton from '../../components/AppButton';
import { useAuth } from '../../context/AuthContext';

const Profile = () => {
  const insets = useSafeAreaInsets();
  const { user, logout, isLoggedIn, bookings, isSuperAdmin, isRestaurantAdmin, updateProfile, theme, toggleTheme, colors } = useAuth();
  const router = useRouter();
  const [infoModal, setInfoModal] = useState({ visible: false, title: '', message: '' });
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPhone, setEditPhone] = useState('');

  const showInfo = (title, message) => {
    setInfoModal({ visible: true, title, message });
  };

  const handleLogout = () => {
    setLogoutModalVisible(true);
  };

  const openEditProfile = () => {
    setEditName(user?.name || '');
    setEditEmail(user?.email || '');
    setEditPhone(user?.phone || '');
    setEditModalVisible(true);
  };

  const saveProfile = () => {
    if (!editName.trim() || !editEmail.trim() || !editPhone.trim()) {
      showInfo('Validation', 'Please fill all profile fields.');
      return;
    }
    updateProfile({
      name: editName.trim(),
      email: editEmail.trim().toLowerCase(),
      phone: editPhone.trim(),
    });
    setEditModalVisible(false);
    showInfo('Profile Updated', 'Your profile details have been updated successfully.');
  };

  // Profile menu item component
  const MenuItem = ({ icon, title, onPress, showArrow = true, textColor }) => (
    <TouchableOpacity 
      className="p-4 flex-row items-center rounded-2xl mb-3"
      style={{ backgroundColor: colors.SECONDARY }}
      onPress={onPress}
    >
      <View className="w-10 h-10 rounded-xl items-center justify-center" style={{ backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}>
        <Ionicons name={icon} size={22} color={colors.PRIMARY} />
      </View>
      <Text 
        className="text-base font-medium ml-4 flex-1" 
        style={{ color: textColor || colors.TEXT_PRIMARY }}
      >
        {title}
      </Text>
      {showArrow && <Ionicons name="chevron-forward" size={18} color={colors.TEXT_MUTED} />}
    </TouchableOpacity>
  );

  // Not logged in view
  const NotLoggedInView = () => (
    <View className="flex-1 justify-center items-center px-6">
      <Ionicons name="person-circle-outline" size={100} color={colors.TEXT_MUTED} />
      <Text className="text-2xl font-bold mt-4 mb-2" style={{ color: colors.TEXT_PRIMARY }}>Welcome to Dine Time</Text>
      <Text className="text-center mb-8" style={{ color: colors.TEXT_MUTED }}>
        Sign in to access your profile, view booking history, and manage your preferences
      </Text>
      
      <View className="w-full space-y-3">
        <AppButton
          title="Sign In"
          onPress={() => router.push('/signin')}
          textStyle={{ fontSize: 18, fontWeight: '700' }}
        />
        
        <AppButton
          title="Create Account"
          variant="outline"
          onPress={() => router.push('/signup')}
          style={{ marginTop: 12 }}
          textStyle={{ fontSize: 18, fontWeight: '700' }}
        />
      </View>
    </View>
  );

  // Logged in profile view
  const LoggedInView = () => {
    const upcomingBookings = bookings.filter(b => b.status === 'confirmed').length;

    return (
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Profile Header Section */}
        <View className="items-center pb-10 pt-4">
          <View className="relative">
            <Image
              source={{ uri: user?.avatar || 'https://www.w3schools.com/howto/img_avatar.png' }}
              className="w-28 h-28 rounded-full border-4"
              style={{ borderColor: colors.SURFACE }}
            />
            <TouchableOpacity 
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full items-center justify-center border-2"
              style={{ backgroundColor: colors.SURFACE, borderColor: colors.SECONDARY }}
              onPress={openEditProfile}
            >
              <Ionicons name="camera" size={16} color={colors.PRIMARY} />
            </TouchableOpacity>
          </View>
          
          <Text className="text-2xl font-bold mt-4 text-center px-4" style={{ color: colors.TEXT_PRIMARY }}>{user?.name}</Text>
          <Text className="text-base text-center px-4" style={{ color: colors.TEXT_MUTED }} numberOfLines={1}>{user?.email}</Text>
          
          <View className="flex-row mt-6">
            <View className="px-5 py-3 rounded-2xl items-center" style={{ backgroundColor: colors.SURFACE }}>
              <Text className="font-bold text-lg" style={{ color: colors.TEXT_PRIMARY }}>{upcomingBookings}</Text>
              <Text className="text-[10px] uppercase font-bold tracking-wider" style={{ color: colors.TEXT_MUTED }}>Upcoming</Text>
            </View>
            <View className="px-5 py-3 rounded-2xl items-center ml-3" style={{ backgroundColor: colors.SURFACE }}>
              <Text className="font-bold text-lg" style={{ color: colors.TEXT_PRIMARY }}>{bookings.length}</Text>
              <Text className="text-[10px] uppercase font-bold tracking-wider" style={{ color: colors.TEXT_MUTED }}>Bookings</Text>
            </View>
          </View>
        </View>

        {/* Bottom Card Section */}
        <View 
          className="flex-1 rounded-t-[40px] px-6 pt-10 pb-20"
          style={{ backgroundColor: colors.SURFACE, minHeight: 600 }}
        >
          {/* Appearance Section */}
          <Text className="text-sm font-bold mb-3 ml-2 uppercase tracking-widest" style={{ color: colors.TEXT_MUTED }}>Appearance</Text>
          <View className="flex-row mb-8">
            <TouchableOpacity 
              onPress={() => theme !== 'light' && toggleTheme()}
              className="flex-1 p-4 rounded-2xl flex-row items-center justify-center mr-2 border"
              style={{ 
                backgroundColor: theme === 'light' ? colors.PRIMARY : colors.SECONDARY,
                borderColor: theme === 'light' ? colors.PRIMARY : colors.BORDER
              }}
            >
              <Ionicons name="sunny" size={20} color={theme === 'light' ? 'white' : colors.TEXT_MUTED} />
              <Text className="ml-2 font-bold" style={{ color: theme === 'light' ? 'white' : colors.TEXT_MUTED }}>Light</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => theme !== 'dark' && toggleTheme()}
              className="flex-1 p-4 rounded-2xl flex-row items-center justify-center ml-2 border"
              style={{ 
                backgroundColor: theme === 'dark' ? colors.PRIMARY : colors.SECONDARY,
                borderColor: theme === 'dark' ? colors.PRIMARY : colors.BORDER
              }}
            >
              <Ionicons name="moon" size={20} color={theme === 'dark' ? 'white' : colors.TEXT_MUTED} />
              <Text className="ml-2 font-bold" style={{ color: theme === 'dark' ? 'white' : colors.TEXT_MUTED }}>Dark</Text>
            </TouchableOpacity>
          </View>

          {/* Menu Items */}
          <Text className="text-sm font-bold mb-3 ml-2 uppercase tracking-widest" style={{ color: colors.TEXT_MUTED }}>Account</Text>
          {isSuperAdmin ? (
            <MenuItem
              icon="shield-checkmark-outline"
              title="Super Admin Panel"
              onPress={() => router.push('/admin')}
            />
          ) : isRestaurantAdmin ? (
            <MenuItem
              icon="storefront-outline"
              title="Restaurant Admin Panel"
              onPress={() => router.push('/admin/restaurant-admin')}
            />
          ) : (
            <>
              <MenuItem
                icon="person-outline"
                title="Edit Profile"
                onPress={openEditProfile}
              />
              <MenuItem
                icon="heart-outline"
                title="Favorites"
                onPress={() => router.push('/(tabs)/favorites')}
              />
            </>
          )}

          <MenuItem
            icon="help-circle-outline"
            title="Help & Support"
            onPress={() => showInfo('Help & Support', 'For support, contact: support@dinetime.app')}
          />
          <MenuItem
            icon="information-circle-outline"
            title="About Us"
            onPress={() => showInfo('About Dine Time', 'Dine Time helps users discover and reserve tables at top restaurants.')}
          />

          <MenuItem
            icon="log-out-outline"
            title="Logout"
            onPress={handleLogout}
            textColor={colors.DANGER}
          />
        </View>
      </ScrollView>
    );
  };

  return (
    <View className="flex-1" style={{ backgroundColor: colors.SECONDARY, paddingTop: insets.top }}>
      {/* Header */}
      <View className="px-6 py-8 border-b" style={{ borderColor: `${colors.BORDER}55` }}>
        <Text className="text-3xl font-bold" style={{ color: colors.TEXT_PRIMARY }}>Profile</Text>
        <Text className="text-sm mt-1" style={{ color: colors.TEXT_MUTED }}>Manage your account and preferences</Text>
      </View>

      {/* Content */}
      {isLoggedIn ? <LoggedInView /> : <NotLoggedInView />}

      {/* Info Modal */}
      <Modal visible={infoModal.visible} transparent animationType="fade" onRequestClose={() => setInfoModal({ ...infoModal, visible: false })}>
        <View className="flex-1 bg-black/60 justify-center px-6">
          <View className="rounded-3xl p-6 items-center" style={{ backgroundColor: colors.SURFACE }}>
            <Ionicons name="information-circle-outline" size={60} color={colors.PRIMARY} />
            <Text className="text-xl font-bold mt-4" style={{ color: colors.TEXT_PRIMARY }}>{infoModal.title}</Text>
            <Text className="text-center mt-2" style={{ color: colors.TEXT_MUTED }}>{infoModal.message}</Text>
            <TouchableOpacity 
              className="mt-6 w-full py-3 rounded-xl items-center" 
              style={{ backgroundColor: colors.PRIMARY }}
              onPress={() => setInfoModal({ ...infoModal, visible: false })}
            >
              <Text className="text-white font-bold">Got it</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Logout Confirmation Modal */}
      <Modal visible={logoutModalVisible} transparent animationType="slide" onRequestClose={() => setLogoutModalVisible(false)}>
        <View className="flex-1 bg-black/60 justify-end">
          <View className="rounded-t-[40px] p-8" style={{ backgroundColor: colors.SURFACE }}>
            <View className="items-center mb-6">
              <View className="w-12 h-1.5 bg-gray-600 rounded-full mb-6" />
              <Ionicons name="log-out-outline" size={60} color={colors.DANGER} />
              <Text className="text-2xl font-bold mt-4" style={{ color: colors.TEXT_PRIMARY }}>Logout</Text>
              <Text className="text-center mt-2" style={{ color: colors.TEXT_MUTED }}>Are you sure you want to log out?</Text>
            </View>
            <View className="flex-row space-x-3">
              <TouchableOpacity 
                className="flex-1 py-4 rounded-2xl items-center border"
                style={{ borderColor: colors.BORDER, backgroundColor: colors.SECONDARY }}
                onPress={() => setLogoutModalVisible(false)}
              >
                <Text className="font-bold" style={{ color: colors.TEXT_PRIMARY }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                className="flex-1 py-4 rounded-2xl items-center" 
                style={{ backgroundColor: colors.DANGER }}
                onPress={() => {
                  setLogoutModalVisible(false);
                  logout();
                }}
              >
                <Text className="text-white font-bold">Logout</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Edit Profile Modal */}
      <Modal visible={editModalVisible} transparent animationType="slide" onRequestClose={() => setEditModalVisible(false)}>
        <View className="flex-1 bg-black/60 justify-end">
          <View className="rounded-t-[40px] p-8" style={{ backgroundColor: colors.SURFACE }}>
            <View className="flex-row justify-between items-center mb-6">
              <Text className="text-2xl font-bold" style={{ color: colors.TEXT_PRIMARY }}>Edit Profile</Text>
              <TouchableOpacity onPress={() => setEditModalVisible(false)}>
                <Ionicons name="close" size={28} color={colors.TEXT_MUTED} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} className="space-y-4">
              <View>
                <Text className="text-xs font-bold mb-2 uppercase" style={{ color: colors.TEXT_MUTED }}>Full Name</Text>
                <TextInput
                  className="p-4 rounded-xl text-base"
                  style={{ backgroundColor: colors.SECONDARY, color: colors.TEXT_PRIMARY }}
                  value={editName}
                  onChangeText={setEditName}
                  placeholder="Enter name"
                  placeholderTextColor="#666"
                />
              </View>
              <View className="mt-4">
                <Text className="text-xs font-bold mb-2 uppercase" style={{ color: colors.TEXT_MUTED }}>Email</Text>
                <TextInput
                  className="p-4 rounded-xl text-base"
                  style={{ backgroundColor: colors.SECONDARY, color: colors.TEXT_PRIMARY }}
                  value={editEmail}
                  onChangeText={setEditEmail}
                  keyboardType="email-address"
                  placeholder="Enter email"
                  placeholderTextColor="#666"
                />
              </View>
              <View className="mt-4">
                <Text className="text-xs font-bold mb-2 uppercase" style={{ color: colors.TEXT_MUTED }}>Phone</Text>
                <TextInput
                  className="p-4 rounded-xl text-base"
                  style={{ backgroundColor: colors.SECONDARY, color: colors.TEXT_PRIMARY }}
                  value={editPhone}
                  onChangeText={setEditPhone}
                  keyboardType="phone-pad"
                  placeholder="Enter phone"
                  placeholderTextColor="#666"
                />
              </View>
            </ScrollView>

            <TouchableOpacity 
              className="mt-8 py-4 rounded-2xl items-center" 
              style={{ backgroundColor: colors.PRIMARY }}
              onPress={saveProfile}
            >
              <Text className="text-white font-bold text-lg">Save Changes</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Profile;