import React from 'react';
import { View, StyleSheet, Animated, Easing, type DimensionValue } from 'react-native';
import { useColorScheme } from 'react-native';
import { tokens } from '../../theme/tokens';

type LoaderSkeletonProps = { height?: number; width?: DimensionValue; radius?: number };

export function LoaderSkeleton({ height = 16, width = '100%', radius = 8 }: LoaderSkeletonProps) {
  const scheme = useColorScheme();
  const t = scheme === 'dark' ? tokens.dark : tokens.light;
  const shimmer = React.useRef(new Animated.Value(0)).current;
  React.useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(shimmer, { toValue: 1, duration: 1300, useNativeDriver: true, easing: Easing.inOut(Easing.ease) })
    );
    loop.start();
    return () => loop.stop();
  }, [shimmer]);

  const translateX = shimmer.interpolate({ inputRange: [0, 1], outputRange: [-50, 200] });
  return (
    <View style={[styles.container, { height, width, borderRadius: radius, overflow: 'hidden', backgroundColor: t.colors.surfaceMuted }]}>
      <Animated.View
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          height: '100%',
          width: 100,
          transform: [{ translateX }],
          backgroundColor: 'rgba(255,255,255,0.25)',
          opacity: 0.6,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { },
});




