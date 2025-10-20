import React from 'react';
import { TextInput, View, TextInputProps } from 'react-native';
import { Text } from './Text';
import { colors, spacing, radius, typography, shadows } from '../../theme/tokens';

type Props = TextInputProps & {
  label: string;
  errorMessage?: string;
};

export const Input: React.FC<Props> = ({ label, errorMessage, style, ...rest }) => {
  const inputA11yLabel = errorMessage ? `${label}. ${errorMessage}` : label;
  return (
    <View style={{ gap: spacing.xs + spacing.xs }}>
      <Text style={{ ...typography.small, color: colors.textMuted }}>{label}</Text>
      <TextInput
        accessible
        accessibilityLabel={inputA11yLabel}
        style={[
          {
            paddingVertical: spacing.sm + 2,
            paddingHorizontal: spacing.md,
            borderRadius: radius.lg,
            borderWidth: 1,
            borderColor: errorMessage ? colors.danger : colors.border,
            backgroundColor: colors.surface,
            color: colors.text,
            ...(shadows.sm as any),
          },
          style,
        ]}
        {...rest}
      />
      {errorMessage ? (
        <Text style={{ color: colors.danger, fontSize: 12 }}>{errorMessage}</Text>
      ) : null}
    </View>
  );
};


