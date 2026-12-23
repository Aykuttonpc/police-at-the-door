import { ScrollView, StyleSheet, View } from 'react-native';
import { t, when } from '../i18n';
import { Button } from './Button';
import { SetCard } from './LookCard';
import { passPrice, SETS } from './looks';
import { Alive, Enter, Press as Pressable } from './motion';
import { tagOf, useShop } from './shop';
import { MONTH } from './store';
import { Text } from './Text';
import { F, U } from './theme';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const day = (end: number) => when(`${MONTHS[new Date(end).getMonth()]} ${new Date(end).getDate()}`);

export function PassTab({ open, on, onPress }: { open: boolean; on: boolean; onPress: () => void }) {
  const price = tagOf(useShop().tags, MONTH, passPrice());
  const text = `${t('Monthly pass')}  ${open ? '✓' : price}`;
  return (
    <Pressable accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={open ? `${t('Monthly pass')} ✓` : `${t('Monthly pass')}, ${price}`} onPress={onPress} style={[s.tab, on && s.tabOn]}>
      <Text maxFontSizeMultiplier={1.1} numberOfLines={1} adjustsFontSizeToFit style={[s.tabText, text.length > 22 && s.long, on && s.dark]}>{text}</Text>
    </Pressable>
  );
}

const WHAT: () => [string, string][] = () => [
  [t('All the cases'), t('Every door, every ending.')],
  [t('All the looks'), t('The cop, you, the car, the phone and the night.')],
  [t('Unlimited lifelines'), t('One in every game, every day.')],
];

/** `end` is when the running pass stops, or null when there is none. It is sold for one month and never renews itself. */
export function PassShelf({ end, caseId, short, onGet, onBack }: { end: number | null; caseId: string; short: boolean; onGet: () => void; onBack: () => void }) {
  const size = short ? 64 : 96;
  const { busy, tags } = useShop();
  return (
    <>
      <ScrollView style={s.shelf} contentContainerStyle={s.shelfIn} showsVerticalScrollIndicator={false}>
        <View style={s.fan} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
          {[SETS[1], SETS[0], SETS[2]].map((x, i) => (
            <Alive key={x.id} kind="swing" every={5200} delay={900 + i * 500}>
              <View style={[s.card, { transform: [{ rotate: `${(i - 1) * 8}deg` }, { translateY: i === 1 ? -5 : 3 }] }]}><SetCard outfit={x.outfit} caseId={caseId} size={size} /></View>
            </Alive>
          ))}
        </View>
        <Text maxFontSizeMultiplier={1.2} accessibilityLiveRegion="polite" style={s.head}>{end === null ? t('One month, everything open') : t('Everything is open until {date}', { date: day(end) })}</Text>
        {WHAT().map(([name, note], i) => (
          <Enter key={name} from="right" delay={i * 60} style={s.row}>
            <Text maxFontSizeMultiplier={1.2} style={s.tick}>✓</Text>
            <View style={s.fill}>
              <Text maxFontSizeMultiplier={1.2} style={s.name}>{name}</Text>
              <Text maxFontSizeMultiplier={1.2} style={s.note}>{note}</Text>
            </View>
          </Enter>
        ))}
        <Text maxFontSizeMultiplier={1.2} style={s.ends}>{t('It ends by itself after a month. Anything you bought one by one stays yours.')}</Text>
      </ScrollView>
      {end === null ? <Button onPress={onGet} disabled={!!busy}>{t('Get it for {price}', { price: tagOf(tags, MONTH, passPrice()) })}</Button> : <Button kind="plain" onPress={onBack}>{t('All set. Back to the menu')}</Button>}
    </>
  );
}

const s = StyleSheet.create({
  fill: { flex: 1 },
  tab: { flexShrink: 1, minHeight: 44, justifyContent: 'center', paddingHorizontal: 12, borderRadius: 7, backgroundColor: U.siren },
  tabOn: { backgroundColor: U.paper },
  tabText: { fontFamily: F.head, fontSize: 19, color: U.paper },
  long: { fontSize: 16 },
  dark: { color: U.ink },
  shelf: { flex: 1, marginVertical: 2 },
  shelfIn: { flexGrow: 1, justifyContent: 'center', gap: 6 },
  fan: { flexDirection: 'row', justifyContent: 'center', gap: 4, paddingTop: 10, paddingBottom: 8 },
  card: { borderWidth: 3, borderColor: U.paper, borderRadius: 11 },
  head: { fontFamily: F.title, fontSize: 28, lineHeight: 32, color: U.paper, textAlign: 'center' },
  row: { flexDirection: 'row', gap: 12, alignItems: 'center', backgroundColor: U.night, borderRadius: 8, borderWidth: 1.5, borderColor: U.edge, paddingHorizontal: 14, paddingVertical: 6 },
  tick: { fontFamily: F.title, fontSize: 24, lineHeight: 28, color: U.lamp },
  name: { fontFamily: F.head, fontSize: 22, lineHeight: 26, color: U.paper },
  note: { fontSize: 15, lineHeight: 20, color: U.paper },
  ends: { fontSize: 14, lineHeight: 19, color: U.soft, textAlign: 'center' },
});
