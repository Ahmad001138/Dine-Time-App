import { Animated, Text, TouchableOpacity, View } from 'react-native';
import { useRef } from 'react';
import { useAuth } from '../context/AuthContext';

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  icon = null,
  style = {},
  textStyle = {},
}) {
  const { colors } = useAuth();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const VARIANT_STYLES = {
    primary: {
      backgroundColor: colors.PRIMARY,
      borderColor: colors.PRIMARY,
      textColor: '#ffffff',
    },
    danger: {
      backgroundColor: colors.DANGER,
      borderColor: colors.DANGER,
      textColor: '#ffffff',
    },
    secondary: {
      backgroundColor: colors.SURFACE_LIGHT,
      borderColor: colors.BORDER,
      textColor: colors.TEXT_PRIMARY,
    },
    outline: {
      backgroundColor: 'transparent',
      borderColor: colors.PRIMARY,
      textColor: colors.PRIMARY,
    },
  };

  const buttonTheme = VARIANT_STYLES[variant] || VARIANT_STYLES.primary;
  const isOutline = variant === 'outline';

  return (
    <AnimatedTouchableOpacity
      activeOpacity={0.9}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress}
      disabled={disabled}
      className="rounded-xl py-3 px-5 items-center justify-center"
      style={[
        {
          backgroundColor: buttonTheme.backgroundColor,
          borderWidth: 1,
          borderColor: buttonTheme.borderColor,
          minHeight: 48,
          opacity: disabled ? 0.55 : 1,
          shadowColor: buttonTheme.backgroundColor,
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: isOutline ? 0 : 0.25,
          shadowRadius: 8,
          elevation: isOutline ? 0 : 4,
          ...style,
        },
        { transform: [{ scale: scaleAnim }] }
      ]}
    >
      <View className="flex-row items-center justify-center">
        {icon}
        <Text
          className="font-bold text-center"
          style={{ color: buttonTheme.textColor, ...textStyle }}
        >
          {title}
        </Text>
      </View>
    </AnimatedTouchableOpacity>
  );
}
