import React from 'react';
import { TextInput, View, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { useColorScheme } from 'react-native';
import { tokens } from '../../theme/tokens';

type InputProps = {
  label?: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: any;
  autoCapitalize?: any;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

export function Input(props: InputProps) {
  const scheme = useColorScheme();
  const t = scheme === 'dark' ? tokens.dark : tokens.light;

  return (
    <View style={props.style}>
      {props.label ? <Text style={[styles.label, { color: t.colors.text }]}>{props.label}</Text> : null}
      <TextInput
        accessibilityRole="text"
        testID={props.testID}
        style={[
          styles.input,
          {
            backgroundColor: t.colors.surface,
            borderColor: t.colors.border,
            color: t.colors.text,
          },
        ]}
        placeholder={props.placeholder}
        placeholderTextColor={t.colors.textMuted}
        value={props.value}
        onChangeText={props.onChangeText}
        secureTextEntry={props.secureTextEntry}
        keyboardType={props.keyboardType}
        autoCapitalize={props.autoCapitalize}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: { marginBottom: 6, fontWeight: '600' },
  input: { borderWidth: 1, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16 },
});



