import React from 'react';
import { View, Image, Pressable, Animated } from 'react-native';
import { Text } from './shared/Text';
import { colors, spacing, radius, shadows } from '../theme/tokens';
import { useColorScheme } from 'react-native';
import { BlurView } from 'expo-blur';
import { formatMoney } from '../lib/currency';
import { getCategoryIcon } from './icons/CategoryIcons';
import { getCategoryMeta } from '../data/demoData';

export type BasketCardProps = {
  id: string;
  title: string;
  dealPrice: number;
  originalPrice: number;
  imageUrl?: string;
  pickupWindow?: string;
  category?: string;
  merchant?: {
    name: string;
    rating?: number;
  };
  onPress: (id: string) => void;
  parallax?: any;
};

export const BasketCard: React.FC<BasketCardProps> = ({
  id,
  title,
  dealPrice,
  originalPrice,
  imageUrl,
  pickupWindow,
  category,
  merchant,
  onPress,
  parallax,
}) => {
  const scheme = useColorScheme();
  const optimized = imageUrl;
  const CategoryIcon = getCategoryIcon(category);
  const catMeta = getCategoryMeta(category);
  const scale = React.useRef(new Animated.Value(1)).current;
  const animateTo = (to: number) => Animated.timing(scale, { toValue: to, duration: 120, useNativeDriver: true }).start();
  
  return (
    <Pressable
      onPress={() => onPress(id)}
      accessible
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${formatMoney(dealPrice, 'MAD')}. Retrait ${pickupWindow ?? ''}`}
      style={{ 
        flexDirection: 'row', 
        gap: spacing.md, 
        padding: spacing.md,
        backgroundColor: (scheme === 'dark' ? '#15211F' : colors.surface),
        borderRadius: radius.xl,
        marginHorizontal: spacing.lg,
        marginVertical: spacing.md,
        ...(shadows.md as any),
      }}
      onPressIn={() => animateTo(0.98)}
      onPressOut={() => animateTo(1)}
    >
      <Animated.View style={{ position: 'relative', transform: [{ scale }] }}>
        {optimized ? (
          <Animated.Image
            source={{ uri: optimized }}
            style={{ width: 112, height: 112, borderRadius: radius.lg, backgroundColor: colors.borderMuted, transform: [{ scale }, parallax ? { translateY: Animated.multiply(parallax, -1) } : { translateY: 0 }] }}
            resizeMode="cover"
          />
        ) : (
          <View style={{ 
            width: 112, 
            height: 112, 
            borderRadius: radius.lg, 
            backgroundColor: colors.borderMuted,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <CategoryIcon size={32} color={colors.textMuted} />
          </View>
        )}
        {category && (
          <View style={{
            position: 'absolute',
            top: 8,
            right: 8,
            borderRadius: 999,
            paddingHorizontal: 10,
            paddingVertical: 6,
            overflow: 'hidden',
            backgroundColor: catMeta?.color || colors.brand,
          }}>
            <Text style={{ color: '#fff', fontSize: 11, fontWeight: '700' }}>
              {catMeta?.name?.toUpperCase() || category.toUpperCase()}
            </Text>
          </View>
        )}
      </Animated.View>
      
      <View style={{ flex: 1, gap: spacing.xs }}>
        <Text weight="semibold" numberOfLines={2} style={{ fontSize: 17 }}>
          {title}
        </Text>
        
        {merchant && (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
            <Text style={{ color: colors.textMuted, fontSize: 12 }}>
              {merchant.name}
            </Text>
            {merchant.rating && (
              <Text style={{ color: colors.accent, fontSize: 12, fontWeight: '600' }}>
                ⭐ {merchant.rating.toFixed(1)}
              </Text>
            )}
          </View>
        )}
        
        <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: spacing.sm }}>
          <Text weight="bold" style={{ fontSize: 20, color: colors.accent }}>
            {formatMoney(dealPrice, 'MAD')}
          </Text>
          {originalPrice > dealPrice && (
            <Text style={{ 
              textDecorationLine: 'line-through', 
              color: colors.textMuted,
              fontSize: 13,
            }}>
              {formatMoney(originalPrice, 'MAD')}
            </Text>
          )}
        </View>
        
        {pickupWindow ? (
          <Text style={{ color: colors.textMuted, fontSize: 12 }}>
            🕒 {pickupWindow}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
};


