import { Press as Pressable, Alive, Enter, useStill } from '../ui/motion';
import { useState } from 'react';
import { ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { isForeign, Text } from '../ui/Text';
import { CASES } from '../cases';
import type { Saved } from '../game/save';
import { LANGS, t, type Lang } from '../i18n';
import { Languages } from '../ui/Languages';
import { More as OurGames } from '../ui/OurGames';
import { play } from '../ui/sound';
import { moreEndings, Pieces } from '../ui/More';
import { Facade, SirenWash, Skyline, Street, useSiren } from '../ui/Street';
import { CARD } from '../ui/daily';
import { tagOf, useShop } from '../ui/shop';
import { caseSku } from '../ui/store';
import { useWorn } from '../ui/looks';
import { RankLine } from '../ui/Rank';
import type { Rank } from '../ui/ranks';
import { NightSky } from '../ui/Skies';
import { CaseWindow } from '../ui/Windows';
import { F, U } from '../ui/theme';

type Props = { rank: Rank; stamps: number; played: boolean; onDaily: () => void; locked: string[]; half: Saved | null; onResume: () => void; seen: Record<string, string[]>; onCase: (id: string) => void; onDuel: () => void; onWardrobe: () => void; lang: Lang; onLang: (l: Lang) => void; sound: boolean; onSound: (on: boolean) => void };

export function Menu({ rank, stamps, played, onDaily, locked, half, onResume, seen, onCase, onDuel, onWardrobe, lang, onLang, sound, onSound }: Props) {
  const still = useStill();
  const { tags } = useShop();
  const siren = useSiren(still);
  const { width, height } = useWindowDimensions();
  const narrow = width < 360;
  const short = height < 700;
  const [asking, setAsking] = useState(false);
  const spoken = LANGS.find((l) => l.id === lang)!.name;
  const paused = half && CASES.find((c) => c.id === half.caseId);
  return (
    <View style={s.fill}>
    <ScrollView style={s.fill} contentContainerStyle={s.page} bounces={false} showsVerticalScrollIndicator={false}>
      <View>
      <NightSky look={useWorn().sky} still={still} />
      <View style={s.bar}>
        <Pressable accessibilityRole="switch" accessibilityState={{ checked: sound }} onPress={() => onSound(!sound)} style={[s.item, s.gives, narrow && s.slim]}>
          <Text maxFontSizeMultiplier={1.3} numberOfLines={1} adjustsFontSizeToFit style={s.itemText}>{sound ? t('Sound on') : t('Sound off')}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onWardrobe} style={({ pressed }) => [s.item, narrow && s.slim, pressed && s.dim]}>
          <View style={s.pill}><Text maxFontSizeMultiplier={1.2} style={s.pillText}>{t('Shop')}</Text></View>
        </Pressable>
        <OurGames look={s.more} onTap={() => play('tap')} />
        <Pressable accessibilityRole="button" accessibilityLabel={t('Language') + ': ' + spoken} onPress={() => setAsking(true)} style={[s.item, s.langs, narrow && s.slim]}>
          <Text maxFontSizeMultiplier={1.3} style={[s.itemText, s.on]}>{spoken} ▾</Text>
        </Pressable>
      </View>
      <Enter from="left" style={s.head}>
        <Alive kind="knock" every={5200} delay={1500}><Text maxFontSizeMultiplier={1.1} adjustsFontSizeToFit numberOfLines={1} accessibilityRole="header" style={[s.title, t('Police at the door').length > 14 && s.long, short && s.low]}>{t('Police at the door')}</Text></Alive>
        {height >= 600 && (rank.have > 0 ? <RankLine rank={rank} /> : <Text maxFontSizeMultiplier={1.3} style={s.lead}>{t('Whose phone are you wiping?')}</Text>)}
      </Enter>
      <Skyline />
      </View>
      <View style={s.building}>
        <Facade />
        <SirenWash {...siren} />
        <View style={s.grid}>
          {[0, 2].map((from) => (
            <View key={from} style={s.row}>
              {CASES.slice(from, from + 2).map((c, at) => {
            const i = from + at;
            if (!c.file) return null;
            const all = Object.keys(c.file.endings).length;
            const n = seen[c.id]?.length ?? 0;
            const note = locked.includes(c.id) ? tagOf(tags, caseSku(c.id), t(c.price!)) : n === 0 ? t('{n} different endings', { n: all }) : n < all ? moreEndings(all - n) : t('All found');
            return (
              <Enter key={c.id} from="pop" delay={80 + i * 90} style={s.flat}><Pressable accessibilityRole="button" accessibilityLabel={[t(c.title), t(c.teaser), note].join('. ')} onPress={() => onCase(c.id)} style={({ pressed }) => [s.open, pressed && s.dim]}>
                <View style={s.window}><View style={StyleSheet.absoluteFill}><CaseWindow id={c.id} order={i} still={still} /></View></View>
                <View style={s.sill} />
                <Alive kind="swing" every={6400} delay={2600 + i * 700} style={s.tagAt}><View style={[s.tag, n === all && s.done]}><Text maxFontSizeMultiplier={1.1} numberOfLines={1} adjustsFontSizeToFit style={[s.tagText, narrow && s.small]}>{note}</Text></View></Alive>
                <Text maxFontSizeMultiplier={1.1} numberOfLines={1} adjustsFontSizeToFit style={[s.name, (narrow || t(c.title).length > 18) && s.small, t(c.title).length > (isForeign(t(c.title)) ? 15 : 23) && s.tiny]}>{t(c.title)}</Text>
                <Pieces all={all} found={n} />
              </Pressable></Enter>
            );
          })}
            </View>
          ))}
        </View>
      </View>
      <Street {...siren} still={still} />
      <Enter delay={300} style={s.strip}>
        <Pressable accessibilityRole="button" accessibilityLabel={`${t('Spot the lie')}. ${played ? t('New lies tomorrow') : t('Five new lies today')}`} onPress={onDaily} style={({ pressed }) => [s.daily, pressed && s.dim]}>
          <View style={s.fill}>
            <Text maxFontSizeMultiplier={1.2} numberOfLines={1} adjustsFontSizeToFit style={[s.actionText, s.half, s.dark]}>{t('Spot the lie')}</Text>
            <Text maxFontSizeMultiplier={1.2} numberOfLines={1} adjustsFontSizeToFit style={[s.actionSub, s.halfSub, s.dark]}>{played ? t('New lies tomorrow') : t('Five new lies today')}</Text>
          </View>
          <View style={s.dots}>{Array.from({ length: CARD }, (_, i) => <View key={i} style={[s.dot, i < stamps % CARD && s.dotOn]} />)}</View>
        </Pressable>
      </Enter>
      <Enter delay={350} style={s.foot}>
        {paused && (
          <Pressable accessibilityRole="button" accessibilityLabel={`${t('Pick up where you left off')}. ${t(paused.title)}. ${half.index === null ? t('You were busy deleting things.') : t('You were at the door, explaining yourself.')}`} onPress={onResume} style={({ pressed }) => [s.action, s.resume, pressed && s.dim]}>
            <Text maxFontSizeMultiplier={1.2} numberOfLines={1} adjustsFontSizeToFit style={[s.actionText, s.half, s.dark]}>{t('Keep playing')}</Text>
            <Text maxFontSizeMultiplier={1.2} numberOfLines={1} adjustsFontSizeToFit style={[s.actionSub, s.dark]}>{t(paused.title)}</Text>
          </Pressable>
        )}
        <Pressable accessibilityRole="button" onPress={onDuel} style={({ pressed }) => [s.action, s.duel, paused && s.wide, pressed && s.dim]}>
          <Text maxFontSizeMultiplier={1.2} numberOfLines={1} adjustsFontSizeToFit style={[s.actionText, paused && s.half, paused && t('Lie to a friend').length > 16 && s.small]}>{t('Lie to a friend')}</Text>
          <Text maxFontSizeMultiplier={1.2} numberOfLines={1} adjustsFontSizeToFit style={[s.actionSub, paused && s.halfSub]}>{t('Two players, one phone')}</Text>
        </Pressable>
      </Enter>
    </ScrollView>
    {asking && <Languages lang={lang} onPick={(l) => { onLang(l); setAsking(false); }} onClose={() => setAsking(false)} />}
    </View>
  );
}

const s = StyleSheet.create({
  fill: { flex: 1 },
  dim: { opacity: 0.75 },
  page: { flexGrow: 1, maxWidth: 520, width: '100%', alignSelf: 'center', paddingBottom: 10 },
  bar: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10 },
  langs: { backgroundColor: 'rgba(10,12,50,0.55)', borderRadius: 14 },
  item: { minHeight: 44, paddingHorizontal: 10, justifyContent: 'center' },
  more: { width: 44, height: 44 },
  gives: { flexShrink: 1 },
  slim: { paddingHorizontal: 6 },
  itemText: { fontSize: 15, color: U.haze },
  pill: { backgroundColor: U.lamp, borderRadius: 6, paddingHorizontal: 10, paddingVertical: 3 },
  pillText: { fontFamily: F.head, fontSize: 18, lineHeight: 22, color: U.ink },
  on: { color: U.lamp, fontWeight: '700' },
  head: { paddingHorizontal: 20 },
  title: { fontFamily: F.title, fontSize: 62, lineHeight: 64, color: U.paper },
  long: { fontSize: 50, lineHeight: 56 },
  low: { fontSize: 44, lineHeight: 47 },
  lead: { fontSize: 17, lineHeight: 23, color: U.soft, textShadowColor: 'rgba(8,10,46,0.6)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 5 },
  building: { flexGrow: 1 },
  grid: { flexGrow: 1, justifyContent: 'space-evenly', paddingHorizontal: 20, paddingTop: 12, paddingBottom: 4, rowGap: 12 },
  row: { flexGrow: 1, flexDirection: 'row', justifyContent: 'space-between' },
  flat: { width: '47%' },
  open: { flexGrow: 1 },
  tagAt: { position: 'absolute', top: -7, right: -9 },
  // The windows take whatever height the phone has left, so the menu never needs scrolling.
  window: { flexGrow: 1, minHeight: 60, maxHeight: 250, borderWidth: 5, borderBottomWidth: 0, borderColor: U.ink, overflow: 'hidden' },
  sill: { height: 7, backgroundColor: U.paper, marginHorizontal: -5 },
  name: { fontFamily: F.head, fontSize: 20, lineHeight: 23, color: U.paper, marginTop: 4, marginBottom: 3 },
  tag: { backgroundColor: U.lamp, borderRadius: 4, paddingHorizontal: 9, paddingVertical: 3, transform: [{ rotate: '4deg' }] },
  tagText: { fontFamily: F.title, fontSize: 21, lineHeight: 24, color: U.ink },
  done: { backgroundColor: U.paper },
  small: { fontSize: 17, lineHeight: 21 },
  tiny: { fontSize: 14.5, lineHeight: 21 },
  strip: { paddingHorizontal: 20, paddingTop: 8 },
  daily: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8, backgroundColor: '#5fe3c4' },
  dots: { flexDirection: 'row', gap: 4 },
  dot: { width: 13, height: 13, borderRadius: 7, borderWidth: 2, borderColor: U.ink },
  dotOn: { backgroundColor: U.ink },
  foot: { flexDirection: 'row', gap: 10, paddingHorizontal: 20, paddingTop: 8 },
  action: { flex: 1, minHeight: 60, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 8, justifyContent: 'center' },
  resume: { backgroundColor: U.lamp },
  duel: { backgroundColor: U.siren },
  actionText: { fontFamily: F.head, fontSize: 23, lineHeight: 26, color: U.paper },
  halfSub: { fontSize: 13 },
  wide: { flex: 1.25 },
  half: { fontSize: 20, lineHeight: 24 },
  actionSub: { fontSize: 14, lineHeight: 19, color: U.paper },
  dark: { color: U.ink },
});
