import React, { useEffect } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Text } from '../components/shared/Text';
import { LinearGradient } from 'expo-linear-gradient';
import { brandGradient, spacing, colors } from '../theme/tokens';
import { LogoTGTG } from '../components/icons/LogoTGTG';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.8);

  useEffect(() => {
    // Animation d'entrée
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();

    // Délai avant de passer à l'app
    const timer = setTimeout(() => {
      onFinish();
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient colors={brandGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.container}>
      <Animated.View
        style={{ alignItems: 'center', gap: spacing.md, opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}
      >
        <LogoTGTG size={112} />
        <Text weight="bold" style={{ color: colors.onBrand, fontSize: 28 }}>Makly</Text>
        <Text style={{ color: colors.onBrand, opacity: 0.9 }}>Sauvez la nourriture, sauvez la planète</Text>
      </Animated.View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 32 },
});
