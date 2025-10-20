import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';
import { useColorScheme } from 'react-native';
import { tokens } from '../../theme/tokens';

type Props = { size?: number };

export const LogoTGTG: React.FC<Props> = ({ size = 40 }) => {
  const scheme = useColorScheme();
  const t = scheme === 'dark' ? tokens.dark : tokens.light;
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <Circle cx="32" cy="32" r="30" stroke={t.colors.brand} strokeWidth="6" />
      <Path d="M20 26l6-8h12l6 8v16H20V26z" stroke={t.colors.brand} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M32 42c6-4 6-10 0-12-6 2-6 8 0 12z" fill={t.colors.accent} />
    </Svg>
  );
};



