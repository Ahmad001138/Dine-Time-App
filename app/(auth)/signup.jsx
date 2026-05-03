import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Image,
    Modal,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../assets/Colors';
import AppButton from '../../components/AppButton';
import { useAuth } from '../../context/AuthContext';

export default function SignUp() {
  const router = useRouter();
  const { signup, colors, theme } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedbackModal, setFeedbackModal] = useState({ visible: false, title: '', message: '', onClose: null });

  const openFeedback = (title, message, onClose = null) => {
    setFeedbackModal({ visible: true, title, message, onClose });
  };

  const closeFeedback = () => {
    const callback = feedbackModal.onClose;
    setFeedbackModal({ visible: false, title: '', message: '', onClose: null });
    if (callback) callback();
  };

  const handleSignUp = async () => {
    if (!name || !email || !password) {
      openFeedback('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    
    const result = await signup(name, email, password);
    setLoading(false);
    
    if (result.success) {
      openFeedback('Success', 'Account created successfully!', () => router.replace('/(tabs)/home'));
    } else {
      openFeedback('Error', result.message || 'Failed to create account');
    }
  };

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: colors.SECONDARY }}>
      {/* Header */}
      <View className="flex-row items-center p-4">
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.TEXT_PRIMARY} />
        </TouchableOpacity>
        <Text className="text-xl font-bold ml-4" style={{ color: colors.TEXT_PRIMARY }}>Sign Up</Text>
      </View>

      <ScrollView className="flex-1 p-6" showsVerticalScrollIndicator={false}>
        {/* Logo */}
        <View className="items-center mb-8">
          <Image 
            source={require('../../assets/images/dinetimelogo.png')} 
            className="w-32 h-32" 
            style={{ tintColor: colors.PRIMARY }}
            resizeMode="contain"
          />
          <Text className="text-2xl font-bold mt-4" style={{ color: colors.TEXT_PRIMARY }}>Join Dine Time!</Text>
          <Text className="text-center mt-2" style={{ color: colors.TEXT_MUTED }}>
            Create an account to start booking amazing restaurants
          </Text>
        </View>

        {/* Form */}
        <View className="space-y-4">
          <View className="mb-4">
            <Text className="text-base font-medium mb-2" style={{ color: colors.TEXT_PRIMARY }}>Full Name</Text>
            <View className="rounded-xl flex-row items-center px-4 py-3" style={{ backgroundColor: colors.SURFACE }}>
              <Ionicons name="person-outline" size={20} color={colors.PRIMARY} />
              <TextInput
                className="flex-1 ml-3 text-base"
                style={{ color: colors.TEXT_PRIMARY }}
                placeholder="Enter your full name"
                placeholderTextColor={theme === 'dark' ? '#999' : '#666'}
                value={name}
                onChangeText={setName}
              />
            </View>
          </View>

          <View className="mb-4">
            <Text className="text-base font-medium mb-2" style={{ color: colors.TEXT_PRIMARY }}>Email</Text>
            <View className="rounded-xl flex-row items-center px-4 py-3" style={{ backgroundColor: colors.SURFACE }}>
              <Ionicons name="mail-outline" size={20} color={colors.PRIMARY} />
              <TextInput
                className="flex-1 ml-3 text-base"
                style={{ color: colors.TEXT_PRIMARY }}
                placeholder="Enter your email"
                placeholderTextColor={theme === 'dark' ? '#999' : '#666'}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          <View className="mb-6">
            <Text className="text-base font-medium mb-2" style={{ color: colors.TEXT_PRIMARY }}>Password</Text>
            <View className="rounded-xl flex-row items-center px-4 py-3" style={{ backgroundColor: colors.SURFACE }}>
              <Ionicons name="lock-closed-outline" size={20} color={colors.PRIMARY} />
              <TextInput
                className="flex-1 ml-3 text-base"
                style={{ color: colors.TEXT_PRIMARY }}
                placeholder="Create a password"
                placeholderTextColor={theme === 'dark' ? '#999' : '#666'}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword((prev) => !prev)}>
                <Ionicons 
                  name={showPassword ? "eye-off-outline" : "eye-outline"} 
                  size={20} 
                  color={colors.TEXT_MUTED} 
                />
              </TouchableOpacity>
            </View>
          </View>

          <AppButton 
            title={loading ? "Creating Account..." : "Sign Up"} 
            onPress={handleSignUp}
            disabled={loading}
          />
        </View>

        {/* Footer */}
        <TouchableOpacity 
          className="mt-8 mb-8" 
          onPress={() => router.push('/signin')}
        >
          <Text className="text-center text-base" style={{ color: colors.TEXT_MUTED }}>
            Already have an account? <Text className="font-bold" style={{ color: colors.PRIMARY }}>Sign In</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Feedback Modal */}
      <Modal visible={feedbackModal.visible} transparent animationType="fade" onRequestClose={closeFeedback}>
        <View className="flex-1 bg-black/60 justify-center px-6">
          <View className="rounded-3xl p-6 items-center" style={{ backgroundColor: colors.SURFACE }}>
            <View className={`w-16 h-16 rounded-full items-center justify-center mb-4 ${feedbackModal.title === 'Success' ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
              <Ionicons 
                name={feedbackModal.title === 'Success' ? 'checkmark-circle' : 'alert-circle'} 
                size={40} 
                color={feedbackModal.title === 'Success' ? '#10B981' : '#EF4444'} 
              />
            </View>
            <Text className="text-xl font-bold mb-2" style={{ color: colors.TEXT_PRIMARY }}>{feedbackModal.title}</Text>
            <Text className="text-center mb-6" style={{ color: colors.TEXT_MUTED }}>{feedbackModal.message}</Text>
            <AppButton title="OK" onPress={closeFeedback} style={{ width: '100%' }} />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}