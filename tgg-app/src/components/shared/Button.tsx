import React from 'react';
import { Pressable, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Text } from './Text';
import { colors, spacing, radius, typography, shadows } from '../../theme/tokens';

type ButtonProps = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
};

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  accessibilityLabel,
  style,
  textStyle,
}) => {
  const isDisabled = disabled || loading;
  return (
    <Pressable
      accessible
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        {
          borderRadius: radius.lg,
          opacity: pressed ? 0.92 : 1,
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          ...(shadows.md as ViewStyle),
        },
        style,
      ]}
    >
      <LinearGradient
        colors={isDisabled ? [colors.border, colors.borderMuted] : [colors.brand, colors.brandDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ paddingVertical: spacing.md, paddingHorizontal: spacing.xl, width: '100%', alignItems: 'center' }}
      >
        {loading ? (
          <ActivityIndicator color={colors.onBrand} />
        ) : (
          <Text
            style={[
              { color: colors.onBrand, ...typography.button },
              textStyle,
            ]}
            maxFontSizeMultiplier={1.4}
          >
            {title}
          </Text>
        )}
      </LinearGradient>
    </Pressable>
  );
};


