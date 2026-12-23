import { Press as Pressable } from './motion';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Share, StyleSheet, View } from 'react-native';
import { Text } from './Text';
import { CASES } from '../cases';
import type { CaseFile } from '../game/types';
import { t } from '../i18n';
import { CaseArt } from './Windows';
import { buzz } from './buzz';
import { Button } from './Button';
import { useWorn } from './looks';
import { F, U } from './theme';

const KEY = 'interest';
const ANSWERS = { buy: 'I’d buy it', pricey: 'Too expensive', pass: 'Not interested' } as const;
type Answer = keyof typeof ANSWERS;
type Interest = Record<string, { looks: number; answer?: Answer }>;

/** The other cases. Nothing is sold here: the answers stay on the phone until the player shares them. */
export function Cases({ file, seen, onOpen }: { file: CaseFile; seen: number; onOpen: (id: string) => void }) {
  const [interest, setInterest] = useState<Interest>({});
  const [open, setOpen] = useState<string | null>(null);
  const pass = !!useWorn().all;
  useEffect(() => {
    AsyncStorage.getItem(KEY).then((raw) => { if (raw) setInterest(JSON.parse(raw) ?? {}); }).catch(() => {});
  }, []);

  const note = (id: string, change: Partial<Interest[string]>) => {
    const next = { ...interest, [id]: { ...(interest[id] ?? { looks: 0 }), ...change } };
    setInterest(next);
    AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
  };
  const toggle = (id: string) => {
    buzz('tap');
    if (open !== id) note(id, { looks: (interest[id]?.looks ?? 0) + 1 });
    setOpen(open === id ? null : id);
  };
  const others = CASES.filter((c) => c.id !== file.id);
  const priced = CASES.filter((c) => c.price);
  const share = () => {
    const lines = priced.map((c) => {
      const i = interest[c.id];
      return `${t(c.title)}, ${t(c.price!)}: ${i?.answer ? t(ANSWERS[i.answer]) : t('No answer')} (${t('opened {n} times', { n: i?.looks ?? 0 })})`;
    });
    const message = [t('Police at the door'), t('You have seen {n} of {all} endings', { all: Object.keys(file.endings).length, n: seen }), ...lines].join('\n');
    Share.share({ message }).catch(() => {});
  };

  return (
    <View style={s.wrap}>
      <Text maxFontSizeMultiplier={1.2} accessibilityRole="header" style={s.head}>{t('Next cases')}</Text>
      {others.map((c) => {
        const answer = interest[c.id]?.answer;
        return (
          <View key={c.id} style={s.card}>
            <Pressable accessibilityRole="button" accessibilityState={{ expanded: open === c.id }} onPress={() => toggle(c.id)} style={({ pressed }) => [s.row, pressed && s.dim]}>
              <CaseArt id={c.id} size={84} />
              <View style={s.fill}>
                <Text maxFontSizeMultiplier={1.3} style={s.title}>{t(c.title)}</Text>
                <Text maxFontSizeMultiplier={1.3} style={s.teaser}>{t(c.teaser)}</Text>
                {c.price && <Text maxFontSizeMultiplier={1.3} style={s.price}>{pass ? t('Included in your pass') : c.file ? t('{price}, free for now', { price: t(c.price) }) : t('Coming soon, {price}', { price: t(c.price) })}</Text>}
              </View>
            </Pressable>
            {open === c.id && c.file && <View style={s.ask}><Button onPress={() => { buzz('tap'); onOpen(c.id); }}>{t('Open this case')}</Button></View>}
            {open === c.id && c.price && !pass && (
              <View style={s.ask}>
                <Text maxFontSizeMultiplier={1.4} style={s.question}>
                  {answer ? t('Your answer: {text}. Nothing is being charged.', { text: t(ANSWERS[answer]) }) : c.file ? t('Free for now. If it cost {price}, would you buy it?', { price: t(c.price) }) : t('This case isn’t ready yet. If it cost {price}, would you buy it?', { price: t(c.price) })}
                </Text>
                <View style={s.answers}>
                  {(Object.keys(ANSWERS) as Answer[]).map((a) => (
                    <Pressable key={a} accessibilityRole="button" accessibilityState={{ selected: a === answer }} onPress={() => { buzz('tap'); note(c.id, { answer: a }); }}
                      style={[s.answer, a === answer && s.chosen]}>
                      <Text maxFontSizeMultiplier={1.3} style={s.answerText}>{a === answer ? '✓ ' : ''}{t(ANSWERS[a])}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            )}
          </View>
        );
      })}
      {priced.some((c) => interest[c.id]?.answer) && <Button kind="plain" onPress={share}>{t('Share my answers')}</Button>}
    </View>
  );
}

const s = StyleSheet.create({
  fill: { flex: 1 },
  dim: { opacity: 0.75 },
  wrap: { marginTop: 28, gap: 12 },
  head: { fontFamily: F.head, fontSize: 26, color: U.paper },
  card: { backgroundColor: U.paper, borderRadius: 8, overflow: 'hidden' },
  row: { flexDirection: 'row', gap: 14, padding: 12, alignItems: 'center' },
  title: { fontFamily: F.head, fontSize: 22, color: U.ink },
  teaser: { fontSize: 15, lineHeight: 21, color: U.inkSoft, marginTop: 2 },
  price: { fontSize: 15, fontWeight: '700', color: U.siren, marginTop: 5 },
  ask: { borderTopWidth: 1, borderColor: U.line, padding: 14, gap: 12 },
  question: { fontSize: 16, lineHeight: 23, color: U.ink },
  answers: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  answer: { minHeight: 44, borderRadius: 12, borderWidth: 1.5, borderColor: U.edge, paddingHorizontal: 14, justifyContent: 'center' },
  chosen: { backgroundColor: U.lamp, borderColor: U.lamp },
  answerText: { fontSize: 16, fontWeight: '600', color: U.ink },
});
