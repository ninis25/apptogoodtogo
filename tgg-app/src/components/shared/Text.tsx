import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';
import { useColorScheme } from 'react-native';
import { tokens, typography } from '../../theme/tokens';

type Props = RNTextProps & {
  weight?: 'regular' | 'semibold' | 'bold';
};

export const Text: React.FC<Props> = ({ weight = 'regular', style, children, ...rest }) => {
  const scheme = useColorScheme();
  const t = scheme === 'dark' ? tokens.dark : tokens.light;
  return (
    <RNText
      {...rest}
      style={[
        { ...typography.body, color: t.colors.text },
        weight === 'semibold' && { fontWeight: '600' },
        weight === 'bold' && { fontWeight: '700' },
        style,
      ]}
      maxFontSizeMultiplier={1.4}
    >
      {children}
    </RNText>
  );
};


