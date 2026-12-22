import { Press as Pressable, Enter, useStill } from '../ui/motion';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { CASES } from '../cases';
import type { Saved } from '../game/save';
import { LANGS, t, type Lang } from '../i18n';
import { Facade, SirenWash, Skyline, Street, useSiren } from '../ui/Street';
import { CaseWindow } from '../ui/Windows';
import { F, U } from '../ui/theme';

type Props = { half: Saved | null; onResume: () => void; seen: Record<string, string[]>; onCase: (id: string) => void; onDuel: () => void; lang: Lang; onLang: (l: Lang) => void; sound: boolean; onSound: (on: boolean) => void };

export function Menu({ half, onResume, seen, onCase, onDuel, lang, onLang, sound, onSound }: Props) {
  const still = useStill();
  const siren = useSiren(still);
  const paused = half && CASES.find((c) => c.id === half.caseId);
  return (
    <ScrollView style={s.fill} contentContainerStyle={s.page} bounces={false} showsVerticalScrollIndicator={false}>
      <View style={s.bar}>
        <Pressable accessibilityRole="switch" accessibilityState={{ checked: sound }} onPress={() => onSound(!sound)} style={s.item}>
          <Text maxFontSizeMultiplier={1.3} style={s.itemText}>{sound ? t('Sound on') : t('Sound off')}</Text>
        </Pressable>
        <View style={s.langs}>
          {LANGS.map((l) => (
            <Pressable key={l.id} accessibilityRole="button" accessibilityState={{ selected: l.id === lang }} onPress={() => onLang(l.id)} style={s.item}>
              <Text maxFontSizeMultiplier={1.3} style={[s.itemText, l.id === lang && s.on]}>{l.name}</Text>
            </Pressable>
          ))}
        </View>
      </View>
      <Enter from="left" style={s.head}>
        <Text maxFontSizeMultiplier={1.1} adjustsFontSizeToFit numberOfLines={1} accessibilityRole="header" style={[s.title, t('Police at the door').length > 14 && s.long]}>{t('Police at the door')}</Text>
        <Text maxFontSizeMultiplier={1.3} style={s.lead}>{t('Whose phone are you wiping?')}</Text>
      </Enter>
      <Skyline />
      <View>
        <Facade />
        <SirenWash {...siren} />
        <View style={s.grid}>
          {CASES.map((c, i) => {
            if (!c.file) return null;
            const all = Object.keys(c.file.endings).length;
            const n = seen[c.id]?.length ?? 0;
            const count = n > 0 ? t('You have seen {n} of {all} endings', { all, n }) : '';
            return (
              <Pressable key={c.id} accessibilityRole="button" accessibilityLabel={[t(c.title), t(c.teaser), count].filter(Boolean).join('. ')} onPress={() => onCase(c.id)} style={({ pressed }) => [s.flat, pressed && s.dim]}>
                <View style={s.window}><CaseWindow id={c.id} order={i} still={still} /></View>
                <View style={s.sill} />
                <Text maxFontSizeMultiplier={1.2} numberOfLines={2} style={s.name}>{t(c.title)}</Text>
                {n > 0 && <View style={s.dots}>{Array.from({ length: all }, (_, d) => <View key={d} style={[s.dot, d < n && s.lit]} />)}</View>}
              </Pressable>
            );
          })}
        </View>
      </View>
      <Street {...siren} still={still} />
      <Enter delay={350} style={s.foot}>
        {paused && (
          <Pressable accessibilityRole="button" onPress={onResume} style={({ pressed }) => [s.action, s.resume, pressed && s.dim]}>
            <Text maxFontSizeMultiplier={1.3} style={[s.actionText, s.dark]}>{t('Pick up where you left off')}</Text>
            <Text maxFontSizeMultiplier={1.3} style={[s.actionSub, s.dark]}>{`${t(paused.title)}. ${half.index === null ? t('You were busy deleting things.') : t('You were at the door, explaining yourself.')}`}</Text>
          </Pressable>
        )}
        <Pressable accessibilityRole="button" onPress={onDuel} style={({ pressed }) => [s.action, s.duel, pressed && s.dim]}>
          <Text maxFontSizeMultiplier={1.3} style={s.actionText}>{t('Lie to a friend')}</Text>
          <Text maxFontSizeMultiplier={1.3} style={s.actionSub}>{t('Two players, one phone')}</Text>
        </Pressable>
      </Enter>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  fill: { flex: 1 },
  dim: { opacity: 0.75 },
  page: { flexGrow: 1, maxWidth: 520, width: '100%', alignSelf: 'center', paddingBottom: 20 },
  bar: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 10 },
  langs: { flexDirection: 'row' },
  item: { minHeight: 44, paddingHorizontal: 10, justifyContent: 'center' },
  itemText: { fontSize: 15, color: U.haze },
  on: { color: U.lamp, fontWeight: '700' },
  head: { paddingHorizontal: 20 },
  title: { fontFamily: F.title, fontSize: 62, lineHeight: 64, color: U.paper },
  long: { fontSize: 50, lineHeight: 56 },
  lead: { fontSize: 17, lineHeight: 23, color: U.soft },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 20, paddingTop: 16, justifyContent: 'space-between', rowGap: 14 },
  flat: { width: '47%' },
  window: { aspectRatio: 160 / 122, borderWidth: 5, borderBottomWidth: 0, borderColor: U.ink, overflow: 'hidden' },
  sill: { height: 7, backgroundColor: U.paper, marginHorizontal: -5 },
  name: { fontFamily: F.head, fontSize: 21, lineHeight: 23, color: U.paper, marginTop: 7 },
  dots: { flexDirection: 'row', gap: 5, marginTop: 5 },
  dot: { width: 8, height: 8, borderRadius: 4, borderWidth: 1.5, borderColor: U.paper },
  lit: { backgroundColor: U.lamp, borderColor: U.lamp },
  foot: { gap: 10, paddingHorizontal: 20, paddingTop: 12 },
  action: { minHeight: 60, paddingHorizontal: 16, paddingVertical: 9, borderRadius: 8, justifyContent: 'center' },
  resume: { backgroundColor: U.lamp },
  duel: { backgroundColor: U.siren },
  actionText: { fontFamily: F.head, fontSize: 23, lineHeight: 26, color: U.paper },
  actionSub: { fontSize: 15, lineHeight: 20, color: U.paper },
  dark: { color: U.ink },
});
