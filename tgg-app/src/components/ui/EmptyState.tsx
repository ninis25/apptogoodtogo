import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useColorScheme } from 'react-native';
import { tokens } from '../../theme/tokens';

type EmptyStateProps = { title: string; subtitle?: string; testID?: string };

export function EmptyState({ title, subtitle, testID }: EmptyStateProps) {
  const scheme = useColorScheme();
  const t = scheme === 'dark' ? tokens.dark : tokens.light;
  return (
    <View testID={testID} style={styles.base}>
      <Text style={[styles.title, { color: t.colors.text }]}>{title}</Text>
      {subtitle ? <Text style={[styles.subtitle, { color: t.colors.textMuted }]}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 18, fontWeight: '700', textAlign: 'center' },
  subtitle: { marginTop: 6, fontSize: 14, textAlign: 'center' },
});



