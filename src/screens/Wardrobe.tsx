import { useEffect, useState } from 'react';
import { Linking, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '../ui/Text';
import { t } from '../i18n';
import { Button } from '../ui/Button';
import { buzz } from '../ui/buzz';
import { LifelineShelf, LifelineTab } from '../ui/Lifelines';
import { LookCard, SetCard } from '../ui/LookCard';
import { PassShelf, PassTab } from '../ui/Pass';
import { sumOf, tagOf, useShop } from '../ui/shop';
import { LIFELINES, lookSku, MONTH, setSku } from '../ui/store';
import { refresh } from '../ui/till';
import { apartPrice, bought, has, hasSet, KINDS, LOOKS, lookPrice, setPrice, SETS, wear, wearSet, wearsSet, type Closet, type Kind } from '../ui/looks';
import { Enter, Press as Pressable } from '../ui/motion';
import { F, U } from '../ui/theme';

type Props = { closet: Closet; caseId: string; left: number; pass: number | null; onChange: (c: Closet) => void; onBack: () => void };
type Tab = 'sets' | Kind;
const TABS: Tab[] = ['sets', ...KINDS];
const label = (tab: Tab) => ({ sets: t('Sets'), cop: t('Officer'), you: t('You'), car: t('Car'), phone: t('Phone'), sky: t('Night') })[tab];
const COLUMNS = 5;
const open = (page: string) => { Linking.openURL('https://aykuttonpc.github.io/police-at-the-door/' + page).catch(() => {}); };

/** Looks only change what is drawn, never the odds at the door. */
export function Wardrobe({ closet, caseId, left, pass, onChange, onBack }: Props) {
  const { width, height } = useWindowDimensions();
  const inset = useSafeAreaInsets();
  // Measured, not worked out: notches and large text take a different amount on every phone.
  const [room, setRoom] = useState(0);
  const [tab, setTab] = useState<Tab>('sets');
  const [aside, setAside] = useState<'jokers' | 'pass' | null>(null);
  const [tried, setTried] = useState<string>((SETS.find((x) => wearsSet(closet, x.outfit)) ?? SETS[0]).id);
  const set = tab === 'sets' ? SETS.find((x) => x.id === tried) ?? SETS[0] : null;
  const list: { id: string; name: () => string }[] = tab === 'sets' ? SETS : LOOKS[tab];
  const look = list.find((l) => l.id === tried) ?? list[0];
  const outfitOf = (id: string) => SETS.find((x) => x.id === id)!.outfit;
  const owns = (id: string) => (tab === 'sets' ? hasSet(closet, outfitOf(id)) : has(closet, id));
  const wears = (id: string) => (tab === 'sets' ? wearsSet(closet, outfitOf(id)) : closet[tab] === id);
  const { busy, tags, buy, restore } = useShop();
  useEffect(() => { refresh().catch(() => {}); }, []);
  const priceOf = (id: string) => (tab === 'sets' ? tagOf(tags, setSku(id), setPrice()) : tagOf(tags, lookSku(id), lookPrice()));
  const price = priceOf(look.id);
  const mine = owns(look.id);
  const lent = mine && !(set ? KINDS.every((k) => bought(closet, set.outfit[k])) : bought(closet, look.id));
  const inner = Math.min(width, 520) - 40;
  const rows = Math.ceil(list.length / COLUMNS);
  const small = Math.min(Math.floor((inner - (COLUMNS - 1) * 8) / COLUMNS) - 6, Math.floor((height - inset.top - inset.bottom - 420) / 3.2));
  const big = Math.floor(Math.min(inner, room - 16));
  const picture = (id: string, size: number) => (tab === 'sets' ? <SetCard outfit={outfitOf(id)} caseId={caseId} size={size} /> : <LookCard kind={tab} id={id} caseId={caseId} size={size} />);
  const turn = (to: Tab) => {
    buzz('tap');
    setAside(null);
    setTab(to);
    setTried(to === 'sets' ? (SETS.find((x) => wearsSet(closet, x.outfit)) ?? SETS[0]).id : closet[to]);
  };
  const put = () => {
    if (!mine) return buy(tab === 'sets' ? setSku(look.id) : lookSku(look.id));
    buzz('good');
    onChange(tab === 'sets' ? wearSet(closet, outfitOf(look.id)) : wear(closet, tab, look.id));
  };
  const note = lent ? t('Included in your pass') : mine
    ? tab !== 'sets' && look.id === LOOKS[tab][0].id ? t('Comes with the game') : t('Yours')
    : set ? t('Five looks. One by one they cost {price}.', { price: sumOf(tags, KINDS.map((k) => lookSku(set.outfit[k])), apartPrice()) }) : t('Changes how it looks, never how it plays.');
  return (
    <View style={s.page}>
      <View style={s.top}>
        <Pressable accessibilityRole="button" onPress={onBack} style={s.back}><Text maxFontSizeMultiplier={1.3} style={s.backText}>{t('Main menu')}</Text></Pressable>
        <PassTab open={pass !== null} on={aside === 'pass'} onPress={() => { buzz('tap'); setAside('pass'); }} />
      </View>
      <View style={s.top}>
        <Text maxFontSizeMultiplier={1.1} accessibilityRole="header" style={s.title}>{t('Shop')}</Text>
        <LifelineTab left={left} on={aside === 'jokers'} onPress={() => { buzz('tap'); setAside('jokers'); }} />
      </View>
      <View style={s.tabs}>
        {TABS.map((w) => (
          <Pressable key={w} accessibilityRole="tab" accessibilityState={{ selected: !aside && w === tab }} onPress={() => turn(w)} style={[s.tab, width < 360 && s.slim, !aside && w === tab && s.tabOn]}>
            <Text maxFontSizeMultiplier={1.1} numberOfLines={1} adjustsFontSizeToFit style={[s.tabText, TABS.map(label).join('').length > 30 && s.tight, !aside && w === tab && s.dark]}>{label(w)}</Text>
          </Pressable>
        ))}
      </View>
      {aside === 'pass' ? <PassShelf end={pass} caseId={caseId} short={height - inset.top - inset.bottom < 700} onGet={() => buy(MONTH)} onBack={onBack} />
        : aside === 'jokers' ? <LifelineShelf left={left} onMore={() => buy(LIFELINES)} /> : <>
      <View style={s.stage} onLayout={(e) => setRoom(e.nativeEvent.layout.height)}>
        {big > 0 && <Enter key={tab + look.id} from="pop" style={s.frame}>{picture(look.id, big)}</Enter>}
      </View>
      <Text maxFontSizeMultiplier={1.2} numberOfLines={1} adjustsFontSizeToFit style={s.name}>{look.name()}</Text>
      <Text maxFontSizeMultiplier={1.2} numberOfLines={1} adjustsFontSizeToFit style={s.note}>{note}</Text>
      <View style={[s.rack, { minHeight: rows * (small + 28) + 4 }]}>
        {list.map((l) => {
          const owned = owns(l.id);
          const on = wears(l.id);
          return (
            <Pressable key={l.id} accessibilityRole="button" accessibilityLabel={owned ? l.name() : `${l.name()}, ${priceOf(l.id)}`} accessibilityState={{ selected: l.id === look.id }} onPress={() => { buzz('tap'); setTried(l.id); }} style={s.peg}>
              <View style={[s.thumb, l.id === look.id && s.thumbOn]}>{picture(l.id, small)}</View>
              <Text maxFontSizeMultiplier={1.1} numberOfLines={1} style={[s.price, on && s.on]}>{on ? '✓' : owned ? ' ' : priceOf(l.id)}</Text>
            </Pressable>
          );
        })}
      </View>
      {wears(look.id)
        ? <Button kind="plain" onPress={onBack}>{t('All set. Back to the menu')}</Button>
        : <Button onPress={put} disabled={!mine && !!busy}>{mine ? t('Use it') : t('Get it for {price}', { price })}</Button>}
      </>}
      <View style={s.links}>
        {([[t('Restore purchases'), 'button', restore], [t('Privacy'), 'link', () => open('privacy.html')], [t('Support'), 'link', () => open('')]] as const).map(([name, role, run]) =>
          <Pressable key={name} accessibilityRole={role} disabled={!!busy} onPress={run} style={s.restore}><Text maxFontSizeMultiplier={1.2} style={s.restoreText}>{name}</Text></Pressable>)}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, width: '100%', maxWidth: 520, alignSelf: 'center', paddingHorizontal: 20, paddingBottom: 8 },
  back: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  backText: { fontSize: 16, color: U.haze },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 4 },
  title: { fontFamily: F.title, fontSize: 40, lineHeight: 43, color: U.paper },
  tabs: { flexDirection: 'row', gap: 5, marginTop: 6 },
  tab: { flexGrow: 1, flexShrink: 1, minHeight: 44, paddingHorizontal: 5, borderRadius: 7, borderWidth: 1.5, borderColor: U.edge, alignItems: 'center', justifyContent: 'center' },
  slim: { paddingHorizontal: 1 },
  tabOn: { backgroundColor: U.paper, borderColor: U.paper },
  tight: { fontSize: 15 },
  tabText: { fontFamily: F.head, fontSize: 17, color: U.soft },
  dark: { color: U.ink },
  stage: { flex: 1, minHeight: 0, alignItems: 'center', justifyContent: 'center' },
  frame: { borderWidth: 4, borderColor: U.paper, borderRadius: 12 },
  name: { fontFamily: F.title, fontSize: 28, lineHeight: 32, color: U.paper, textAlign: 'center' },
  note: { fontSize: 15, lineHeight: 20, color: U.soft, textAlign: 'center', marginBottom: 5 },
  rack: { flexDirection: 'row', flexWrap: 'wrap', alignContent: 'center', rowGap: 2, marginBottom: 4 },
  peg: { width: `${100 / COLUMNS}%`, alignItems: 'center' },
  thumb: { borderWidth: 3, borderColor: 'transparent', borderRadius: 11 },
  thumbOn: { borderColor: U.lamp },
  price: { fontFamily: F.head, fontSize: 16, lineHeight: 20, color: U.soft },
  on: { color: U.lamp },
  links: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  restore: { minHeight: 40, justifyContent: 'center', paddingHorizontal: 9 },
  restoreText: { fontSize: 14, color: U.haze, textDecorationLine: 'underline' },
});
