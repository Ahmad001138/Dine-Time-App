import { Ionicons } from '@expo/vector-icons';
import { Redirect, useRouter } from 'expo-router';
import { Modal, ScrollView, Share, Text, TouchableOpacity, View } from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../assets/Colors';
import AppButton from '../../components/AppButton';
import { useAuth } from '../../context/AuthContext';

export default function AdminReports() {
  const router = useRouter();
  const { isLoggedIn, isSuperAdmin, bookings, colors } = useAuth();
  const [reportModalVisible, setReportModalVisible] = useState(false);

  if (!isLoggedIn) return <Redirect href="/signin" />;
  if (!isSuperAdmin) return <Redirect href="/(tabs)/home" />;

  const total = bookings.length;
  const confirmed = bookings.filter((item) => item.status === 'confirmed').length;
  const completed = bookings.filter((item) => item.status === 'completed').length;
  const cancelled = bookings.filter((item) => item.status === 'cancelled').length;
  const totalGuests = bookings.reduce((sum, item) => sum + (item.guests || 0), 0);
  const totalRevenue = bookings
    .filter((item) => item.status !== 'cancelled')
    .reduce((sum, item) => sum + (item.totalPrice || (item.guests || 0) * (item.pricePerPerson || 0)), 0);

  const handleExport = async () => {
    const reportText = [
      'Dine Time Booking Report',
      `Total Bookings: ${total}`,
      `Confirmed: ${confirmed}`,
      `Completed: ${completed}`,
      `Cancelled: ${cancelled}`,
      `Total Guests: ${totalGuests}`,
      `Estimated Revenue: PKR ${totalRevenue}`,
    ].join('\n');
    await Share.share({ message: reportText });
    setReportModalVisible(true);
  };

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.SECONDARY }}>
      <View className="flex-row items-center justify-between p-5 border-b" style={{ borderColor: `${colors.BORDER}55` }}>
        <View className="flex-row items-center">
          <Ionicons name="document-text-outline" size={22} color={colors.PRIMARY} />
          <Text className="text-xl font-bold ml-2" style={{ color: colors.TEXT_PRIMARY }}>Reports</Text>
        </View>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.TEXT_PRIMARY} />
        </TouchableOpacity>
      </View>

      <ScrollView className="p-4" contentContainerStyle={{ paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
        <View className="rounded-xl p-4 mb-3" style={{ backgroundColor: colors.SURFACE }}>
          <Text className="text-lg font-bold mb-2" style={{ color: colors.TEXT_PRIMARY }}>Booking Summary</Text>
          <Text style={{ color: colors.TEXT_MUTED }}>Total Bookings: {total}</Text>
          <Text style={{ color: colors.TEXT_MUTED }}>Confirmed: {confirmed}</Text>
          <Text style={{ color: colors.TEXT_MUTED }}>Completed: {completed}</Text>
          <Text style={{ color: colors.TEXT_MUTED }}>Cancelled: {cancelled}</Text>
          <Text style={{ color: colors.TEXT_MUTED }}>Total Guests: {totalGuests}</Text>
          <Text className="mt-1 font-semibold" style={{ color: colors.PRIMARY }}>Estimated Revenue: PKR {totalRevenue}</Text>
        </View>

        <AppButton title="Generate Report Summary" onPress={handleExport} />
      </ScrollView>

      <Modal visible={reportModalVisible} transparent animationType="fade" onRequestClose={() => setReportModalVisible(false)}>
        <View className="flex-1 bg-black/60 justify-center px-6">
          <View className="rounded-3xl p-6" style={{ backgroundColor: colors.SURFACE }}>
            <Text className="text-xl font-bold mb-4" style={{ color: colors.TEXT_PRIMARY }}>Booking Report</Text>
            <Text style={{ color: colors.TEXT_MUTED }}>Total: {total}</Text>
            <Text style={{ color: colors.TEXT_MUTED }}>Confirmed: {confirmed}</Text>
            <Text style={{ color: colors.TEXT_MUTED }}>Completed: {completed}</Text>
            <Text style={{ color: colors.TEXT_MUTED }}>Cancelled: {cancelled}</Text>
            <Text style={{ color: colors.TEXT_MUTED }}>Guests: {totalGuests}</Text>
            <Text className="mt-1 font-semibold" style={{ color: colors.PRIMARY }}>Estimated Revenue: PKR {totalRevenue}</Text>
            <AppButton title="Close" style={{ marginTop: 24 }} onPress={() => setReportModalVisible(false)} />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
