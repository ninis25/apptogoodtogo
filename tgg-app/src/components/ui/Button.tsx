import React from 'react';
import { Pressable, Animated, StyleSheet, Text, ViewStyle, StyleProp, ActivityIndicator, Platform } from 'react-native';
import { useColorScheme } from 'react-native';
import { tokens } from '../../theme/tokens';

type ButtonProps = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  testID?: string;
};

export function Button({ title, onPress, disabled, loading, variant = 'primary', style, accessibilityLabel, testID }: ButtonProps) {
  const scheme = useColorScheme();
  const t = scheme === 'dark' ? tokens.dark : tokens.light;
  const scale = React.useRef(new Animated.Value(1)).current;

  const base = [
    styles.base,
    Platform.select({ ios: t.shadows.sm, android: { elevation: 2 } }),
    variant === 'primary' && { backgroundColor: t.colors.brand },
    variant === 'secondary' && { backgroundColor: t.colors.surfaceMuted, borderWidth: 1, borderColor: t.colors.border },
    variant === 'ghost' && { backgroundColor: 'transparent' },
    disabled && { opacity: 0.6 },
    style,
  ];

  const textStyle = [styles.text, { color: variant === 'secondary' || variant === 'ghost' ? t.colors.text : t.colors.onBrand }];

  const animateTo = (to: number) => {
    Animated.timing(scale, { toValue: to, duration: tokens.light.motion.duration.fast, useNativeDriver: true }).start();
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      onPress={onPress}
      disabled={disabled || loading}
      hitSlop={8}
      testID={testID}
      style={base}
      onPressIn={() => animateTo(0.98)}
      onPressOut={() => animateTo(1)}
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        {loading ? <ActivityIndicator color={t.colors.onBrand} /> : <Text style={textStyle}>{title}</Text>}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});



