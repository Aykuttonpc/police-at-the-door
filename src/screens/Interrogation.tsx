import { Press as Pressable, Enter, Fill, Pulse, Rise, useJolt, useStill } from '../ui/motion';
import { useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useBack } from '../ui/back';
import { Text } from '../ui/Text';
import { ARREST_AT, answer, isOver, nextIndex, openQuestion } from '../game/engine';
import { worst, type Lifeline } from '../game/lifelines';
import type { CaseFile, Option, PhoneState, Talk, Verdict } from '../game/types';
import { t } from '../i18n';
import { DoorScene3D } from '../three/DoorScene3D';
import { Scene } from '../three/Scene';
import { DoorScene } from '../ui/Art';
import { buzz } from '../ui/buzz';
import { Button } from '../ui/Button';
import { LeaveAsk, LeaveButton } from '../ui/Leave';
import { LifelineButton, LifelineSheet } from '../ui/Lifelines';
import { F, U } from '../ui/theme';
import { You } from '../ui/Windows';

// A double tap must not answer and skip the reply, or pick the option that appears under the finger.
const SETTLE_MS = 350;

type Progress = { index: number; talk: Talk };

type Props = {
  file: CaseFile; phone: PhoneState; novice: boolean; from: Progress; line: Lifeline | null; left: number; onLine: (l: Lifeline) => void; onMore: (sku: string) => void;
  onProgress: (p: Progress) => void; onLeave: () => void; onEnd: (talk: Talk) => void;
};

export function Interrogation({ file, phone, novice, from, line: usedLine, left, onLine, onMore, onProgress, onLeave, onEnd }: Props) {
  const { width, height } = useWindowDimensions();
  const [index, setIndex] = useState(from.index);
  const [before, setBefore] = useState<Talk>(from.talk);
  const [given, setGiven] = useState<{ option: Option; verdict: Verdict; talk: Talk } | null>(null);
  const [asking, setAsking] = useState(false);
  const [line, setLine] = useState(usedLine);
  const [helping, setHelping] = useState(false);
  useBack(() => setAsking(true));
  const changed = useRef(0);
  const still = useStill();
  const jolt = useJolt();
  const scroll = useRef<ScrollView>(null);

  const question = file.questions[index];
  const opened = useMemo(() => openQuestion(question, phone, before), [question, phone, before]);
  const talk = given ? given.talk : opened.talk;
  const collapsed = !given && isOver(file, opened.talk, index);
  const mood = talk.suspicion >= ARREST_AT ? 2 : talk.suspicion >= 35 ? 1 : 0;
  const change = given ? given.talk.suspicion - opened.talk.suspicion : 0;
  const evidence = given ? given.verdict.evidence : opened.evidence;

  const bad = useMemo(() => (question && !collapsed ? worst(question, phone, opened.talk) : undefined), [question, phone, opened, collapsed]);
  const struck = line?.kind === 'tongue' && line.at === index ? bad?.id : undefined;

  const settled = () => {
    const now = Date.now();
    if (now - changed.current < SETTLE_MS) return false;
    changed.current = now;
    return true;
  };
  const choose = (o: Option) => {
    if (!settled()) return;
    const r = answer(o, phone, opened.talk);
    if (r.verdict.delta > 8) jolt.hit();
    buzz(r.verdict.delta > 8 ? 'bad' : r.verdict.delta < 0 ? 'good' : 'tap');
    setGiven({ option: o, ...r });
    // Saved with the next question already chosen, so leaving can't take an answer back.
    onProgress({ index: nextIndex(file, index, phone, r.talk), talk: r.talk });
    AccessibilityInfo.announceForAccessibility(t(r.verdict.reply));
    scroll.current?.scrollTo({ y: 0, animated: true });
  };
  const next = () => {
    if (!settled()) return;
    const to = nextIndex(file, index, phone, talk);
    if (isOver(file, talk, to)) return onEnd(talk);
    setBefore(talk);
    setGiven(null);
    setIndex(to);
    scroll.current?.scrollTo({ y: 0, animated: false });
  };

  const sceneWidth = Math.min(width - 32, 488, height * 0.42);
  return (
    <View style={s.fill}>
      <View style={s.top}>
        <View style={s.meter} accessible accessibilityLabel={t('Suspicion {n} percent', { n: talk.suspicion })}>
          <Pulse beat={talk.suspicion} on={talk.suspicion > 0}><Text maxFontSizeMultiplier={1.2} style={s.meterText}>{t('Suspicion')}</Text></Pulse>
          <View style={s.fill}><View style={s.track}>
            <Fill part={talk.suspicion / 100} style={[s.level, { backgroundColor: talk.suspicion >= ARREST_AT ? U.siren : U.lamp }]} />
            <View style={[s.limit, { left: `${ARREST_AT}%` }]} />
          </View>
            {change !== 0 && <Rise key={index} style={[s.change, { left: `${Math.min(84, talk.suspicion)}%` }]}><Text maxFontSizeMultiplier={1.1} style={[s.changeText, change < 0 && s.less]}>{change > 0 ? `+${change}` : change}</Text></Rise>}
          </View>
        </View>
        {!line && !given && !collapsed && <LifelineButton left={left} onPress={() => { buzz('tap'); setHelping(true); }} />}
        <LeaveButton onPress={() => { buzz('tap'); setAsking(true); }} />
      </View>
      <ScrollView ref={scroll} style={s.fill} contentContainerStyle={s.page} indicatorStyle="white" onContentSizeChange={() => scroll.current?.flashScrollIndicators?.()}>
        <Animated.View style={[s.scene, jolt.shake]}><Scene flat={<DoorScene of={file.id} mood={mood} width={sceneWidth} />}>{(ready) => <DoorScene3D of={file.id} mood={mood} height={Math.max(110, height * 0.42 - 130)} still={still} onReady={ready} />}</Scene><View style={s.you}><You id={file.id} size={Math.min(78, height * 0.1)} nerves={mood} /><Text maxFontSizeMultiplier={1.1} style={s.youText}>{t('You')}</Text></View><Animated.View style={[StyleSheet.absoluteFill, s.glow, jolt.glow]} /></Animated.View>
        {novice && index === 0 && !given && (
          <Text maxFontSizeMultiplier={1.3} style={s.tip}>{t('If suspicion passes the white line, you’re going to the station. Keep your story in line with what’s still on the phone.')}</Text>
        )}
        <Enter key={`${index}-${given ? 1 : 0}`} from={given ? 'pop' : 'up'} style={s.say}>
          <Text maxFontSizeMultiplier={1.2} style={s.name}>{t('Detective Sloane')}</Text>
          {given && <Text maxFontSizeMultiplier={1.4} style={s.mine}>{t('You: {text}', { text: t(given.option.text) })}</Text>}
          <Text maxFontSizeMultiplier={1.4} style={s.speech}>{given ? t(given.verdict.reply) : t(opened.text, { n: opened.n ?? 0 })}</Text>
        </Enter>
        {evidence && (
          <Enter key={evidence} from="stamp" delay={140}><View style={s.proof}>
            <Text maxFontSizeMultiplier={1.3} style={s.where}>{t(file.evidence[evidence].where)}</Text>
            <Text maxFontSizeMultiplier={1.4} style={s.quote}>{t(file.evidence[evidence].text)}</Text>
          </View></Enter>
        )}
        {given || collapsed ? (
          <>
            {given && given.verdict.delta !== 0 && (
              <Text maxFontSizeMultiplier={1.3} style={given.verdict.delta > 0 ? s.worse : s.better}>
                {given.verdict.delta > 8 ? t('She trusts you less.') : given.verdict.delta > 0 ? t('She’s a little suspicious.') : t('She believes you a little more.')}
              </Text>
            )}
          </>
        ) : (
          question.options(phone, opened.talk).map((o, i) => (
            <Enter key={`${index}-${o.id}`} delay={90 + i * 60}><Pressable accessibilityRole="button" disabled={o.id === struck} accessibilityState={{ disabled: o.id === struck }} onPress={() => choose(o)} style={({ pressed }) => [s.option, pressed && s.pressed, o.id === struck && s.struck]}>
              <Text maxFontSizeMultiplier={1.4} style={[s.optionText, o.id === struck && s.struckText]}>{t(o.text)}</Text>
            </Pressable></Enter>
          ))
        )}
      </ScrollView>
      {(given || collapsed) && <View style={s.next}><Button onPress={collapsed ? () => onEnd(talk) : next}>{t('Continue')}</Button></View>}
      {helping && (
        <LifelineSheet choices={[{ kind: 'tongue', ready: !!bad }]} left={left} onMore={onMore} onClose={() => setHelping(false)}
          onUse={(kind) => { const used = { kind, at: index }; buzz('good'); changed.current = Date.now(); setLine(used); onLine(used); setHelping(false); }} />
      )}
      {asking && <LeaveAsk onStay={() => setAsking(false)} onLeave={onLeave} />}
    </View>
  );
}

const s = StyleSheet.create({
  glow: { backgroundColor: U.siren, pointerEvents: 'none' },
  you: { position: 'absolute', left: 8, bottom: 8, borderWidth: 3, borderColor: U.paper, borderRadius: 11, backgroundColor: U.paper, alignItems: 'center' },
  youText: { fontFamily: F.head, fontSize: 15, lineHeight: 18, color: U.ink },
  fill: { flex: 1 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 18, paddingVertical: 8 },
  meter: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  tip: { color: U.ink, backgroundColor: U.haze, borderRadius: 12, padding: 12, fontSize: 15, lineHeight: 21, overflow: 'hidden' },
  meterText: { fontFamily: F.head, color: U.paper, fontSize: 19 },
  change: { position: 'absolute', top: -9 },
  changeText: { fontFamily: F.title, fontSize: 28, lineHeight: 30, color: U.lamp, textShadowColor: U.ink, textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 0 },
  less: { color: '#8CFF9E' },
  track: { height: 12, borderRadius: 6, backgroundColor: 'rgba(255,255,255,0.18)', overflow: 'hidden' },
  level: { height: 12 },
  limit: { position: 'absolute', top: 0, bottom: 0, width: 2, backgroundColor: U.paper },
  page: { padding: 16, paddingTop: 2, gap: 8, paddingBottom: 8, maxWidth: 520, width: '100%', alignSelf: 'center' },
  next: { paddingHorizontal: 16, paddingVertical: 10, maxWidth: 520, width: '100%', alignSelf: 'center' },
  scene: { alignItems: 'center', borderRadius: 8, overflow: 'hidden', backgroundColor: U.edge },
  say: { backgroundColor: U.paper, borderRadius: 8, paddingHorizontal: 16, paddingVertical: 12, gap: 4 },
  name: { fontFamily: F.head, fontSize: 18, color: U.wall },
  mine: { fontSize: 15, lineHeight: 21, color: U.inkSoft },
  speech: { fontSize: 18, lineHeight: 24, color: U.ink },
  proof: { backgroundColor: U.proof, borderRadius: 6, paddingHorizontal: 14, paddingVertical: 10, transform: [{ rotate: '-0.8deg' }] },
  where: { fontSize: 14, color: U.proofInk, fontWeight: '600' },
  quote: { fontSize: 17, lineHeight: 24, color: U.ink, marginTop: 3 },
  worse: { color: '#FFC2B3', fontSize: 16, fontWeight: '600', textAlign: 'center' },
  better: { color: '#BFE8CB', fontSize: 16, fontWeight: '600', textAlign: 'center' },
  option: { backgroundColor: U.deep, borderWidth: 1.5, borderColor: U.edge, borderRadius: 8, minHeight: 52, paddingHorizontal: 16, paddingVertical: 10, justifyContent: 'center' },
  optionText: { color: U.paper, fontSize: 17, lineHeight: 23 },
  pressed: { backgroundColor: U.edge },
  struck: { opacity: 0.45, borderColor: U.siren },
  struckText: { textDecorationLine: 'line-through' },
});
