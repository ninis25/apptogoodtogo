import React from 'react';
import { View, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { useColorScheme } from 'react-native';
import { tokens } from '../../theme/tokens';

type BadgeProps = { label: string; color?: 'default' | 'success' | 'warning' | 'danger' | 'info'; style?: StyleProp<ViewStyle>; testID?: string };

export function Badge({ label, color = 'default', style, testID }: BadgeProps) {
  const scheme = useColorScheme();
  const t = scheme === 'dark' ? tokens.dark : tokens.light;
  const bg =
    color === 'success' ? t.colors.success : color === 'warning' ? t.colors.warning : color === 'danger' ? t.colors.danger : color === 'info' ? t.colors.info : t.colors.surfaceMuted;
  const fg = color === 'default' ? t.colors.text : t.colors.onBrand;
  return (
    <View testID={testID} style={[styles.base, { backgroundColor: bg }, style]}>
      <Text style={[styles.text, { color: fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
  text: { fontSize: 12, fontWeight: '700' },
});



