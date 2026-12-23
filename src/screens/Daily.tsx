import { useMemo, useRef, useState } from 'react';
import { ScrollView, Share, StyleSheet, useWindowDimensions, View } from 'react-native';
import { CASES } from '../cases';
import { itemOf } from '../game/duel';
import { newPhone, newTalk, openQuestion } from '../game/engine';
import { setCase, t } from '../i18n';
import { useBack } from '../ui/back';
import { buzz } from '../ui/buzz';
import { DoorScene } from '../ui/Art';
import { Button } from '../ui/Button';
import { Confetti } from '../ui/Confetti';
import { CARD, isPerfect, LIES, liesOf, type Daily as Day } from '../ui/daily';
import { Alive, Enter, Press as Pressable } from '../ui/motion';
import { Text } from '../ui/Text';
import { F, U } from '../ui/theme';
import { CaseArt } from '../ui/Windows';

type Props = { daily: Day; played: boolean; gift: string | null; nudge: boolean; onNudge: (on: boolean) => void; onDone: (marks: boolean[]) => void; onHome: () => void };
// The next lie must not take the tap that was meant for this one.
const SETTLE_MS = 300;

export function Daily({ daily, played, gift, nudge, onNudge, onDone, onHome }: Props) {
  useBack(onHome);
  return played
    ? <Score daily={daily} gift={gift} nudge={nudge} onNudge={onNudge} onHome={onHome} />
    : <Round onDone={onDone} onHome={onHome} />;
}

function Round({ onDone, onHome }: { onDone: (marks: boolean[]) => void; onHome: () => void }) {
  const lies = useMemo(() => liesOf(new Date()), []);
  const small = useWindowDimensions().height < 740;
  const [marks, setMarks] = useState<boolean[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const changed = useRef(0);
  const lie = lies[index];
  const entry = CASES.find((c) => c.id === lie.caseId)!;
  const file = entry.file!;
  setCase(entry.tr);
  const question = file.questions.find((q) => q.id === lie.questionId)!;
  const opened = openQuestion(question, newPhone(), newTalk());
  const said = question.options(newPhone(), newTalk()).find((o) => o.id === lie.optionId)!;
  const settled = () => { const ok = Date.now() - changed.current >= SETTLE_MS; if (ok) changed.current = Date.now(); return ok; };
  const pick = (id: string) => {
    if (picked || !settled()) return;
    const ok = id === lie.proof;
    buzz(ok ? 'good' : 'bad');
    setPicked(id);
    setMarks([...marks, ok]);
  };
  const next = () => {
    if (!settled()) return;
    buzz('tap');
    if (index + 1 === lies.length) return onDone(marks);
    setPicked(null);
    setIndex(index + 1);
  };
  return (
    <View style={s.fill}>
      <View style={s.top}>
        <Pressable accessibilityRole="button" onPress={onHome} style={s.back}><Text maxFontSizeMultiplier={1.3} style={s.backText}>{t('Main menu')}</Text></Pressable>
        <Marks marks={marks} />
      </View>
      <ScrollView contentContainerStyle={[s.page, small && s.tight]} bounces={false}>
        <Enter key={`q${index}`} from="right" style={s.card}>
          <CaseArt id={entry.id} size={54} />
          <Text maxFontSizeMultiplier={1.3} style={[s.question, small && s.less]}>{t(opened.text, { n: opened.n ?? 0 })}</Text>
        </Enter>
        <Enter key={`a${index}`} from="pop" delay={160} style={s.said}><Text maxFontSizeMultiplier={1.3} style={[s.saidText, small && s.less]}>{t(said.text)}</Text></Enter>
        <Text maxFontSizeMultiplier={1.2} accessibilityRole="header" accessibilityLiveRegion="polite" style={[s.ask, picked && (picked === lie.proof ? s.good : s.bad)]}>
          {!picked ? t('Which one proves it’s a lie?') : picked === lie.proof ? t('Got them!') : t('Not that one. Look here.')}
        </Text>
        {lie.shown.map((id, i) => {
          const item = itemOf(file, id);
          const right = !!picked && id === lie.proof;
          return (
            <Enter key={`${index}${id}`} from="right" delay={260 + i * 80}>
              <Pressable accessibilityRole="button" disabled={!!picked} onPress={() => pick(id)} style={({ pressed }) => [s.clue, right && s.right, !!picked && picked === id && !right && s.wrong, !!picked && !right && picked !== id && s.faded, pressed && s.dim]}>
                <Text maxFontSizeMultiplier={1.3} style={s.where}>{t(item.title)}</Text>
                <Text maxFontSizeMultiplier={1.3} numberOfLines={4} style={[s.clueText, small && s.least]}>{t(item.text)}</Text>
              </Pressable>
            </Enter>
          );
        })}
      </ScrollView>
      <View style={s.actions}>{picked && <Enter from="pop"><Button onPress={next}>{index + 1 === lies.length ? t('See my score') : t('Next lie')}</Button></Enter>}</View>
    </View>
  );
}

function Score({ daily, gift, nudge, onNudge, onHome }: Omit<Props, 'played' | 'onDone'>) {
  const n = daily.marks.filter(Boolean).length;
  const at = daily.stamps % CARD || CARD;
  const { width, height } = useWindowDimensions();
  const share = () => {
    const line = daily.marks.map((x) => (x ? '🟩' : '🟥')).join('');
    Share.share({ message: `${t('Police at the door')}\n${line}\n${t('I caught {n} of {all} lies today. Can you do better?', { all: LIES, n })}` }).catch(() => {});
  };
  return (
    <View style={s.fill}>
      <View style={s.score}>
        <Enter from="pop" style={s.door}><DoorScene of={liesOf(new Date())[0].caseId} mood={n > 3 ? 0 : n > 1 ? 1 : 2} width={Math.min(width - 44, (height - 470) / 0.64, 420)} /></Enter>
        <Enter from="stamp"><Text maxFontSizeMultiplier={1.2} accessibilityRole="header" style={s.title}>{t('You caught {n} of {all}', { all: LIES, n })}</Text></Enter>
        <Enter from="pop" delay={160}><Marks marks={daily.marks} large /></Enter>
        {isPerfect(daily.marks) && <Enter delay={260}><Text maxFontSizeMultiplier={1.3} style={s.won}>{t('Perfect day: you win an extra lifeline.')}</Text></Enter>}
        <Enter delay={340} style={s.stamps}>
          <View style={s.row}>{Array.from({ length: CARD }, (_, i) => <View key={i} style={[s.stamp, i < at && s.stamped]}><Text maxFontSizeMultiplier={1} style={[s.stampText, i < at && s.dark]}>{i + 1 === CARD ? '★' : i + 1}</Text></View>)}</View>
          <Text maxFontSizeMultiplier={1.3} style={s.body}>{gift ? t('Seven days played. Your free look: {name}', { name: gift }) : at === CARD ? t('Seven days played. You win five lifelines.') : t('Play on seven days and win a free look. Skipped days don’t cost you anything.')}</Text>
        </Enter>
        <Text maxFontSizeMultiplier={1.3} style={s.body}>{t('New lies tomorrow')}</Text>
        <Pressable accessibilityRole="switch" accessibilityState={{ checked: nudge }} onPress={() => { buzz('tap'); onNudge(!nudge); }} style={s.back}><Text maxFontSizeMultiplier={1.3} style={s.backText}>{nudge ? t('Reminders are on') : t('Remind me tomorrow')}</Text></Pressable>
      </View>
      <View style={[s.actions, s.row]}>
        <Button kind="plain" onPress={onHome}>{t('Main menu')}</Button>
        <Alive kind="hop" every={3200} delay={1800} style={s.fill}><Button onPress={share}>{t('Challenge a friend')}</Button></Alive>
      </View>
      {(isPerfect(daily.marks) || gift) && <Confetti />}
    </View>
  );
}

const Marks = ({ marks, large }: { marks: boolean[]; large?: boolean }) => (
  <View accessible accessibilityLabel={`${marks.length} / ${LIES}`} style={s.row}>
    {Array.from({ length: LIES }, (_, i) => <View key={i} style={[s.mark, large && s.large, i < marks.length && (marks[i] ? s.hit : s.miss)]} />)}
  </View>
);

const s = StyleSheet.create({
  fill: { flex: 1 },
  less: { fontSize: 15, lineHeight: 19 },
  least: { fontSize: 14, lineHeight: 18 },
  tight: { gap: 6 },
  dim: { opacity: 0.75 },
  dark: { color: U.ink },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, maxWidth: 520, width: '100%', alignSelf: 'center' },
  back: { minHeight: 44, justifyContent: 'center' },
  backText: { fontSize: 16, color: U.haze, textDecorationLine: 'underline', textAlign: 'center' },
  page: { flexGrow: 1, paddingHorizontal: 20, paddingBottom: 6, gap: 8, justifyContent: 'center', maxWidth: 520, width: '100%', alignSelf: 'center' },
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: U.paper, borderRadius: 10, padding: 12 },
  question: { flex: 1, fontSize: 17, lineHeight: 22, color: U.ink },
  said: { alignSelf: 'flex-end', maxWidth: '88%', backgroundColor: U.siren, borderRadius: 14, borderBottomRightRadius: 3, paddingHorizontal: 14, paddingVertical: 10 },
  saidText: { fontSize: 17, lineHeight: 22, color: '#fff' },
  ask: { fontFamily: F.head, fontSize: 24, lineHeight: 28, color: U.lamp, textAlign: 'center', marginTop: 4 },
  good: { color: '#7dffb0' },
  bad: { color: '#ff9a9a' },
  clue: { borderWidth: 2, borderColor: U.edge, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9 },
  right: { borderColor: '#7dffb0', backgroundColor: 'rgba(80,255,150,0.16)' },
  wrong: { borderColor: '#ff9a9a', backgroundColor: 'rgba(255,80,80,0.16)' },
  faded: { opacity: 0.45 },
  where: { fontFamily: F.head, fontSize: 16, lineHeight: 20, color: U.lamp },
  clueText: { fontSize: 15.5, lineHeight: 20, color: U.paper },
  actions: { minHeight: 72, paddingHorizontal: 20, paddingVertical: 10, maxWidth: 520, width: '100%', alignSelf: 'center' },
  score: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12, paddingHorizontal: 22, maxWidth: 520, width: '100%', alignSelf: 'center' },
  door: { borderRadius: 14, overflow: 'hidden' },
  title: { fontFamily: F.title, fontSize: 46, lineHeight: 50, color: U.paper, textAlign: 'center' },
  won: { fontFamily: F.head, fontSize: 21, lineHeight: 26, color: U.lamp, textAlign: 'center' },
  body: { fontSize: 16, lineHeight: 21, color: U.soft, textAlign: 'center' },
  stamps: { gap: 10, alignItems: 'center' },
  row: { flexDirection: 'row', gap: 7 },
  stamp: { width: 38, height: 38, borderRadius: 19, borderWidth: 2, borderColor: U.edge, alignItems: 'center', justifyContent: 'center' },
  stamped: { backgroundColor: U.lamp, borderColor: U.lamp },
  stampText: { fontFamily: F.head, fontSize: 18, lineHeight: 22, color: U.haze },
  mark: { width: 16, height: 16, borderRadius: 4, borderWidth: 2, borderColor: U.edge },
  large: { width: 44, height: 44, borderRadius: 9 },
  hit: { backgroundColor: '#35d07f', borderColor: '#35d07f' },
  miss: { backgroundColor: U.siren, borderColor: U.siren },
});
