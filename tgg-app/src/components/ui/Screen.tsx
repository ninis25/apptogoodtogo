import React from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { useColorScheme } from 'react-native';
import { tokens } from '../../theme/tokens';

type ScreenProps = { children: React.ReactNode; testID?: string };

export function Screen({ children, testID }: ScreenProps) {
  const scheme = useColorScheme();
  const t = scheme === 'dark' ? tokens.dark : tokens.light;
  return (
    <SafeAreaView testID={testID} style={[styles.base, { backgroundColor: t.colors.background }] }>
      <StatusBar barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'} />
      <View style={[styles.container]}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  base: { flex: 1 },
  container: { flex: 1, padding: 16 },
});



