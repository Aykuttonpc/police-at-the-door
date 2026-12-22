import { Children } from 'react';
import { Text as Plain, StyleSheet, type TextProps } from 'react-native';

const FOREIGN = /[\u0400-\u04ff\u1100-\u11ff\u2e80-\ud7ff\uf900-\uffef]/;
/** Scripts the title fonts don't have: Cyrillic, Japanese, Korean, Chinese. */
export const isForeign = (text: string) => FOREIGN.test(text);

/** In those scripts the phone's own font takes over, which is thin and wide unless told otherwise. */
export function Text({ style, ...rest }: TextProps) {
  const flat = StyleSheet.flatten(style);
  if (!flat?.fontFamily || !Children.toArray(rest.children).some((c) => typeof c === 'string' && isForeign(c))) return <Plain style={style} {...rest} />;
  return <Plain style={[flat, { fontFamily: 'System', fontWeight: '800', fontSize: Math.round((flat.fontSize ?? 16) * 0.78) }]} {...rest} />;
}
