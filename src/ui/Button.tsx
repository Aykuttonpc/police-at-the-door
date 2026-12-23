import { Press as Pressable } from './motion';
import type { ReactNode } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { Text } from './Text';
import { F, U } from './theme';

type Props = {
  children: ReactNode;
  onPress: () => void;
  kind?: 'main' | 'plain' | 'danger';
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
};

export function Button({ children, onPress, kind = 'main', style, disabled }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      accessibilityState={{ disabled: !!disabled }}
      style={({ pressed }) => [s.base, s[kind], (pressed || disabled) && s.pressed, style]}
    >
      <Text maxFontSizeMultiplier={1.3} style={[s.text, kind === 'main' ? s.dark : kind === 'danger' ? s.light : s.plainText]}>
        {children}
      </Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  base: { minHeight: 52, borderRadius: 8, paddingHorizontal: 18, paddingVertical: 12, alignItems: 'center', justifyContent: 'center' },
  main: { backgroundColor: U.lamp },
  danger: { backgroundColor: U.siren },
  plain: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: U.edge },
  pressed: { opacity: 0.75 },
  text: { fontFamily: F.head, fontSize: 22, textAlign: 'center' },
  dark: { color: U.ink },
  light: { color: '#fff' },
  plainText: { color: U.soft },
});
