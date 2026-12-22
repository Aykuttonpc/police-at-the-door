import { StyleSheet, View } from 'react-native';
import { Text } from './Text';
import { HINTS } from '../cases/hints';
import type { CaseFile } from '../game/types';
import { t } from '../i18n';
import { Enter } from './motion';
import { F, U } from './theme';

export const moreEndings = (left: number) => (left === 1 ? t('1 other ending') : t('{n} other endings', { n: left }));

/** One piece per ending, filled for the ones found. */
export function Pieces({ all, found }: { all: number; found: number }) {
  return <View style={s.pieces}>{Array.from({ length: all }, (_, i) => <View key={i} style={[s.piece, i < found && s.lit]} />)}</View>;
}

/** Says how much of the case is still unseen, and points at one ending. */
export function More({ file, found }: { file: CaseFile; found: string[] }) {
  const order = Object.keys(file.endings);
  const next = order.find((id) => !found.includes(id));
  const left = order.length - found.length;
  return (
    <Enter from="stamp" delay={700} style={s.box}>
      <View style={s.row}>
        {next && <Text maxFontSizeMultiplier={1.1} style={s.number}>{left}</Text>}
        <Text maxFontSizeMultiplier={1.2} style={s.line}>{!next ? t('You found all {n} endings', { n: order.length }) : left === 1 ? t('different ending you haven’t seen') : t('different endings you haven’t seen')}</Text>
      </View>
      <Pieces all={order.length} found={found.length} />
      {next && <Text maxFontSizeMultiplier={1.4} style={s.hint}>{t(HINTS[file.id]?.[next] ?? '')}</Text>}
    </Enter>
  );
}

const s = StyleSheet.create({
  pieces: { flexDirection: 'row', gap: 4 },
  piece: { flex: 1, height: 9, borderRadius: 2, borderWidth: 1.5, borderColor: U.paper },
  lit: { backgroundColor: U.lamp, borderColor: U.lamp },
  box: { backgroundColor: U.siren, borderRadius: 8, padding: 16, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  number: { fontFamily: F.title, fontSize: 72, lineHeight: 72, color: U.paper },
  line: { flex: 1, fontFamily: F.head, fontSize: 27, lineHeight: 30, color: U.paper },
  hint: { fontSize: 16, lineHeight: 23, color: U.paper },
});
