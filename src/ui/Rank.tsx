import { StyleSheet, View } from 'react-native';
import { t } from '../i18n';
import { Enter } from './motion';
import type { Rank } from './ranks';
import { Text } from './Text';
import { F, U } from './theme';

/** One line for the menu, in the place of the slogan. */
export function RankLine({ rank }: { rank: Rank }) {
  return (
    <View accessible accessibilityLabel={[rank.name, rank.next && `${t('Next: {rank}', { rank: rank.next })}, ${rank.have}/${rank.need}`].filter(Boolean).join('. ')} style={s.line}>
      <Text maxFontSizeMultiplier={1.1} numberOfLines={1} adjustsFontSizeToFit style={s.name}>{rank.name}</Text>
      <View style={s.bar}><View style={[s.fill, { width: `${rank.part * 100}%` }]} /></View>
      {rank.next && <Text maxFontSizeMultiplier={1.1} style={s.count}>{`${rank.have}/${rank.need}`}</Text>}
    </View>
  );
}

/** After an ending: the new rank and what it brought, or how far the next one is. */
export function RankCard({ rank, up, gift }: { rank: Rank; up: boolean; gift: string | null }) {
  return (
    <Enter from={up ? 'stamp' : 'pop'} delay={up ? 900 : 500} style={[s.card, up && s.up]}>
      {up && <Text maxFontSizeMultiplier={1.2} style={s.small}>{t('New rank!')}</Text>}
      <Text maxFontSizeMultiplier={1.1} numberOfLines={1} adjustsFontSizeToFit style={s.big}>{rank.name}</Text>
      {up && gift && <Text maxFontSizeMultiplier={1.3} style={s.text}>{t('Your free look: {name}', { name: gift })}</Text>}
      {rank.next && <>
        <View style={[s.bar, s.thick]}><View style={[s.fill, s.dark, { width: `${rank.part * 100}%` }]} /></View>
        <View style={s.row}><Text maxFontSizeMultiplier={1.2} numberOfLines={1} adjustsFontSizeToFit style={[s.text, s.flex]}>{t('Next: {rank}', { rank: rank.next })}</Text><Text maxFontSizeMultiplier={1.2} style={s.text}>{`${rank.have}/${rank.need}`}</Text></View>
        <Text maxFontSizeMultiplier={1.3} style={s.note}>{t('Every ending and every daily round counts.')}</Text>
      </>}
    </Enter>
  );
}

const s = StyleSheet.create({
  line: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 24 },
  name: { flexShrink: 1, fontFamily: F.head, fontSize: 20, lineHeight: 24, color: U.lamp },
  bar: { flex: 1, minWidth: 60, height: 10, borderRadius: 5, backgroundColor: 'rgba(10,12,50,0.6)', overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 5, backgroundColor: U.lamp },
  count: { fontFamily: F.head, fontSize: 18, lineHeight: 24, color: U.paper },
  card: { backgroundColor: '#5fe3c4', borderRadius: 8, padding: 16, gap: 6 },
  up: { backgroundColor: U.lamp },
  small: { fontFamily: F.head, fontSize: 20, lineHeight: 24, color: U.ink },
  big: { fontFamily: F.title, fontSize: 36, lineHeight: 40, color: U.ink },
  text: { fontSize: 16, lineHeight: 22, fontWeight: '700', color: U.ink },
  note: { fontSize: 15, lineHeight: 20, color: U.ink },
  thick: { flex: 0, height: 14, borderRadius: 7, backgroundColor: 'rgba(10,12,50,0.2)' },
  dark: { backgroundColor: U.ink, borderRadius: 7 },
  row: { flexDirection: 'row', gap: 10 },
  flex: { flex: 1 },
});
