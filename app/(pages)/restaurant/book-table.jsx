import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppButton from '../../../components/AppButton';
import { useAuth } from '../../../context/AuthContext';

export default function BookTable() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { addBooking, restaurants, colors } = useAuth();

  const restaurantId = parseInt(id, 10);
  const restaurant = (!Number.isNaN(restaurantId) && restaurants[restaurantId]) || restaurants[0];

  const [memberCount, setMemberCount] = useState(2);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [validationMsg, setValidationMsg] = useState('');

  const parseHour = (time) => Number((time || '0:00').split(':')[0]);
  const formatTwo = (v) => String(v).padStart(2, '0');

  const getUpcomingDates = () => {
    const days = [];
    for (let i = 0; i < 10; i += 1) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      const isoDate = date.toISOString().split('T')[0];
      const dayLabel = date.toLocaleDateString('en-US', { weekday: 'short' });
      const shortDate = date.toLocaleDateString('en-US', { day: '2-digit', month: 'short' });
      days.push({ value: isoDate, label: `${dayLabel}, ${shortDate}`, isAvailable: i % 4 !== 0 || i === 0 });
    }
    return days;
  };

  const generateTimeSlots = (opening, closing) => {
    const start = parseHour(opening);
    const end = parseHour(closing);
    const slots = [];
    if (end > start) {
      for (let h = start; h <= end; h++) slots.push(`${formatTwo(h)}:00`);
      return slots;
    }
    for (let h = start; h <= 23; h++) slots.push(`${formatTwo(h)}:00`);
    for (let h = 0; h <= end; h++) slots.push(`${formatTwo(h)}:00`);
    return slots;
  };

  const groupTimeSlots = (slots) => {
    const groups = { Morning: [], Afternoon: [], Evening: [] };
    slots.forEach((slot) => {
      const h = parseInt(slot, 10);
      if (h >= 5 && h < 12) groups.Morning.push(slot);
      else if (h >= 12 && h < 17) groups.Afternoon.push(slot);
      else groups.Evening.push(slot);
    });
    return Object.entries(groups).filter(([, v]) => v.length > 0);
  };

  const groupIcons = { Morning: 'sunny', Afternoon: 'partly-sunny', Evening: 'moon' };

  const availableDates = useMemo(getUpcomingDates, []);
  const availableTimeSlots = useMemo(
    () => generateTimeSlots(restaurant.opening, restaurant.closing),
    [restaurant.opening, restaurant.closing]
  );
  const groupedTimeSlots = useMemo(() => groupTimeSlots(availableTimeSlots), [availableTimeSlots]);

  const subtotal = memberCount * (restaurant.pricePerPerson || 0);
  const discountPercent = restaurant.discountPercent || 0;
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const estimatedTotal = Math.max(0, subtotal - discountAmount);

  // Step progress
  const step = !selectedDate ? 1 : !selectedTime ? 2 : 3;
  const steps = ['Date', 'Time', 'Guests'];

  const handleConfirm = () => {
    if (!selectedDate) { setValidationMsg('Please select a date to continue.'); return; }
    if (!selectedTime) { setValidationMsg('Please select a time slot to continue.'); return; }
    setValidationMsg('');
    addBooking({
      restaurantName: restaurant.name,
      date: selectedDate,
      time: selectedTime,
      guests: memberCount,
      pricePerPerson: restaurant.pricePerPerson,
      discountPercent,
      discountAmount,
      subtotalPrice: subtotal,
      totalPrice: estimatedTotal,
    });
    router.replace({
      pathname: '/(pages)/restaurant/booking-success',
      params: { restaurantName: restaurant.name, date: selectedDate, time: selectedTime, guests: memberCount, total: estimatedTotal },
    });
  };

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.SECONDARY }}>

      {/* Header — blends with page background */}
      <View className="flex-row items-center justify-between px-5 pt-2 pb-4">
        <TouchableOpacity
          className="w-10 h-10 rounded-full items-center justify-center"
          style={{ backgroundColor: colors.SURFACE }}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={20} color={colors.TEXT_PRIMARY} />
        </TouchableOpacity>
        <View className="items-center">
          <Text className="text-lg font-black" style={{ color: colors.TEXT_PRIMARY }}>Book a Table</Text>
          <Text className="text-xs" style={{ color: colors.TEXT_MUTED }}>{restaurant.name}</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      {/* Step Progress Indicator */}
      <View className="flex-row items-center px-5 mb-5">
        {steps.map((s, i) => {
          const done = i + 1 < step;
          const active = i + 1 === step;
          return (
            <View key={s} className="flex-row items-center flex-1">
              <View className="items-center flex-1">
                <View
                  className="w-7 h-7 rounded-full items-center justify-center mb-1"
                  style={{ backgroundColor: done || active ? colors.PRIMARY : colors.SURFACE }}
                >
                  {done
                    ? <Ionicons name="checkmark" size={14} color="white" />
                    : <Text style={{ color: active ? 'white' : colors.TEXT_MUTED, fontSize: 11, fontWeight: '800' }}>{i + 1}</Text>}
                </View>
                <Text style={{ color: active ? colors.PRIMARY : done ? colors.PRIMARY : colors.TEXT_MUTED, fontSize: 9, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  {s}
                </Text>
              </View>
              {i < steps.length - 1 && (
                <View style={{ height: 2, flex: 1, borderRadius: 2, backgroundColor: i + 1 < step ? colors.PRIMARY : `${colors.BORDER}40`, marginBottom: 16 }} />
              )}
            </View>
          );
        })}
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Date Selection */}
        <View className="mb-8">
          <Text className="text-lg font-black mb-4" style={{ color: colors.TEXT_PRIMARY }}>Select Date</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 8 }}>
            {availableDates.map((dateOption) => {
              const [dayLabel, shortDate] = dateOption.label.split(', ');
              const [dayNum, monthStr] = shortDate.split(' ');
              const isSelected = selectedDate === dateOption.value;
              return (
                <TouchableOpacity
                  key={dateOption.value}
                  style={{
                    marginRight: 10, width: 72, paddingVertical: 12,
                    borderRadius: 16, alignItems: 'center', borderWidth: 1.5,
                    opacity: !dateOption.isAvailable ? 0.4 : 1,
                    backgroundColor: isSelected ? colors.PRIMARY : colors.SURFACE,
                    borderColor: isSelected ? colors.PRIMARY : `${colors.BORDER}40`,
                    shadowColor: isSelected ? colors.PRIMARY : '#000',
                    shadowOffset: { width: 0, height: 4 }, shadowOpacity: isSelected ? 0.3 : 0.05, shadowRadius: 8, elevation: isSelected ? 6 : 2,
                  }}
                  onPress={() => { dateOption.isAvailable && setSelectedDate(dateOption.value); setValidationMsg(''); }}
                  disabled={!dateOption.isAvailable}
                >
                  <Text style={{ color: isSelected ? 'rgba(255,255,255,0.75)' : colors.TEXT_MUTED, fontSize: 10, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>
                    {dayLabel}
                  </Text>
                  <Text style={{ color: isSelected ? 'white' : colors.TEXT_PRIMARY, fontSize: 22, fontWeight: '900', lineHeight: 26 }}>
                    {dayNum}
                  </Text>
                  <Text style={{ color: isSelected ? 'rgba(255,255,255,0.8)' : colors.TEXT_MUTED, fontSize: 10, fontWeight: '600', marginTop: 2 }}>
                    {monthStr}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Time Selection — Grouped */}
        <View className="mb-8">
          <Text className="text-lg font-black mb-4" style={{ color: colors.TEXT_PRIMARY }}>Select Time</Text>
          {groupedTimeSlots.map(([groupName, slots]) => (
            <View key={groupName} className="mb-4">
              <View className="flex-row items-center mb-2">
                <Ionicons name={groupIcons[groupName]} size={13} color={colors.TEXT_MUTED} />
                <Text style={{ color: colors.TEXT_MUTED, fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.8, marginLeft: 5 }}>
                  {groupName}
                </Text>
              </View>
              <View className="flex-row flex-wrap">
                {slots.map((timeSlot) => {
                  const isSelected = selectedTime === timeSlot;
                  return (
                    <TouchableOpacity
                      key={timeSlot}
                      className="mr-2 mb-2 px-4 py-2.5 rounded-xl border"
                      style={{
                        backgroundColor: isSelected ? colors.PRIMARY : colors.SURFACE,
                        borderColor: isSelected ? colors.PRIMARY : `${colors.BORDER}40`,
                      }}
                      onPress={() => { setSelectedTime(timeSlot); setValidationMsg(''); }}
                    >
                      <Text style={{ color: isSelected ? 'white' : colors.TEXT_PRIMARY, fontSize: 13, fontWeight: '700' }}>
                        {timeSlot}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          ))}
        </View>

        {/* Guest Count */}
        <View className="mb-8 rounded-3xl p-5 border" style={{ backgroundColor: colors.SURFACE, borderColor: `${colors.BORDER}30` }}>
          <Text className="text-lg font-black mb-1" style={{ color: colors.TEXT_PRIMARY }}>Guests</Text>
          <Text className="text-xs mb-5" style={{ color: colors.TEXT_MUTED }}>Max {restaurant.capacity} allowed for this table</Text>
          <View className="flex-row items-center justify-between">
            <TouchableOpacity
              className="w-14 h-14 rounded-full items-center justify-center"
              style={{ backgroundColor: memberCount <= 1 ? `${colors.BORDER}40` : `${colors.PRIMARY}20`, opacity: memberCount <= 1 ? 0.5 : 1 }}
              onPress={() => setMemberCount((p) => Math.max(1, p - 1))}
              disabled={memberCount <= 1}
            >
              <Ionicons name="remove" size={26} color={memberCount <= 1 ? colors.TEXT_MUTED : colors.PRIMARY} />
            </TouchableOpacity>
            <View className="items-center">
              <Text className="text-5xl font-black" style={{ color: colors.PRIMARY }}>{memberCount}</Text>
              <Text className="text-[10px] font-bold uppercase tracking-widest mt-1" style={{ color: colors.TEXT_MUTED }}>People</Text>
            </View>
            <TouchableOpacity
              className="w-14 h-14 rounded-full items-center justify-center"
              style={{ backgroundColor: memberCount >= restaurant.capacity ? `${colors.BORDER}40` : `${colors.PRIMARY}20`, opacity: memberCount >= restaurant.capacity ? 0.5 : 1 }}
              onPress={() => setMemberCount((p) => Math.min(restaurant.capacity, p + 1))}
              disabled={memberCount >= restaurant.capacity}
            >
              <Ionicons name="add" size={26} color={memberCount >= restaurant.capacity ? colors.TEXT_MUTED : colors.PRIMARY} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Order Summary */}
        <View className="rounded-3xl p-6 border" style={{ backgroundColor: colors.SURFACE, borderColor: `${colors.BORDER}30` }}>
          <Text className="text-xs font-black uppercase tracking-widest text-center mb-5" style={{ color: colors.TEXT_MUTED }}>Order Summary</Text>
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-sm font-semibold" style={{ color: colors.TEXT_PRIMARY }}>{memberCount} × PKR {restaurant.pricePerPerson}</Text>
            <Text className="text-sm font-bold" style={{ color: colors.TEXT_PRIMARY }}>PKR {subtotal}</Text>
          </View>
          {discountPercent > 0 && (
            <View className="flex-row justify-between items-center mb-3">
              <Text className="text-sm font-bold text-green-500">Discount ({discountPercent}%)</Text>
              <Text className="text-sm font-bold text-green-500">-PKR {discountAmount}</Text>
            </View>
          )}
          <View className="flex-row overflow-hidden my-3">
            {Array.from({ length: 30 }).map((_, i) => (
              <View key={i} style={{ flex: 1, height: 1, marginRight: 4, backgroundColor: `${colors.BORDER}60` }} />
            ))}
          </View>
          <View className="flex-row justify-between items-center">
            <Text className="text-lg font-black" style={{ color: colors.TEXT_PRIMARY }}>Total</Text>
            <Text className="text-2xl font-black" style={{ color: colors.PRIMARY }}>PKR {estimatedTotal.toLocaleString()}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Validation Message */}
      {validationMsg !== '' && (
        <View
          style={{ position: 'absolute', bottom: 110, left: 20, right: 20, backgroundColor: '#EF444415', borderColor: '#EF444440', borderWidth: 1, borderRadius: 12, padding: 12, flexDirection: 'row', alignItems: 'center' }}
        >
          <Ionicons name="alert-circle" size={16} color="#EF4444" />
          <Text style={{ color: '#EF4444', fontSize: 13, fontWeight: '600', marginLeft: 8 }}>{validationMsg}</Text>
        </View>
      )}

      {/* Floating Confirm Button */}
      <View
        style={{
          position: 'absolute', bottom: 44, left: 20, right: 20,
          shadowColor: colors.PRIMARY, shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.3, shadowRadius: 16, elevation: 10,
        }}
      >
        <AppButton title="Confirm Booking" onPress={handleConfirm} />
      </View>
    </SafeAreaView>
  );
}
