import React from 'react';
import { Pressable, View, Text, StyleSheet, Platform } from 'react-native';
import { useColorScheme } from 'react-native';
import { tokens } from '../../theme/tokens';

type ListItemProps = { title: string; subtitle?: string; right?: React.ReactNode; onPress?: () => void; testID?: string };

export function ListItem({ title, subtitle, right, onPress, testID }: ListItemProps) {
  const scheme = useColorScheme();
  const t = scheme === 'dark' ? tokens.dark : tokens.light;
  return (
    <Pressable accessibilityRole="button" hitSlop={8} onPress={onPress} testID={testID} style={[styles.base, { backgroundColor: t.colors.surface, borderColor: t.colors.border }, Platform.select({ ios: t.shadows.sm, android: { elevation: 1 } })]}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.title, { color: t.colors.text }]}>{title}</Text>
        {subtitle ? <Text style={[styles.subtitle, { color: t.colors.textMuted }]}>{subtitle}</Text> : null}
      </View>
      {right}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 12, borderWidth: 1, marginVertical: 6 },
  title: { fontSize: 16, fontWeight: '600' },
  subtitle: { marginTop: 2, fontSize: 12 },
});



