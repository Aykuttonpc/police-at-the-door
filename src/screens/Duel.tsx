import { Press as Pressable, Enter, Fill } from '../ui/motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, ScrollView, Share, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useBack } from '../ui/back';
import { Text } from '../ui/Text';
import { CASES } from '../cases';
import { BANK, DUEL, duelOptions, itemOf, otherCase, pickQuestions, resolve, suspicion, winner, type Call, type Round } from '../game/duel';
import { has, newPhone, newTalk, openQuestion } from '../game/engine';
import type { CaseFile, Option, PhoneState, Question } from '../game/types';
import { setCase, t } from '../i18n';
import { CaseArt } from '../ui/Windows';
import { buzz } from '../ui/buzz';
import { Button } from '../ui/Button';
import { LeaveAsk, LeaveButton } from '../ui/Leave';
import { tagOf, useShop } from '../ui/shop';
import { caseSku } from '../ui/store';
import { F, U } from '../ui/theme';
import { DuelPhone } from './DuelPhone';

const SECONDS = 120;
const PLAYABLE = CASES.filter((c) => c.file);
// The next screen must not take the tap that was meant for this one.
const SETTLE_MS = 350;

type Phase = 'setup' | 'toSuspect' | 'wipe' | 'toDetective' | 'search' | 'table' | 'report' | 'result';
const player = (n: number) => (n === 0 ? t('Player 1') : t('Player 2'));

/** A locked story isn't dealt here either: tapping it opens the page where it can be bought. */
export function Duel({ locked, onCase, onHome }: { locked: string[]; onCase: (id: string) => void; onHome: () => void }) {
  const [phase, setPhase] = useState<Phase>('setup');
  const [ids, setIds] = useState<string[]>([]);
  const [turn, setTurn] = useState(0);
  const [phone, setPhone] = useState<PhoneState>(newPhone);
  const [dossier, setDossier] = useState<string[]>([]);
  const [asked, setAsked] = useState<Question[]>([]);
  const [rounds, setRounds] = useState<Round[][]>([[], []]);
  const [asking, setAsking] = useState(false);
  const changed = useRef(0);

  const entry = PLAYABLE.find((c) => c.id === ids[turn]) ?? PLAYABLE[0];
  const file = entry.file as CaseFile;
  setCase(entry.tr);
  const suspect = turn;
  const detective = 1 - turn;

  const settled = () => { const ok = Date.now() - changed.current >= SETTLE_MS; if (ok) changed.current = Date.now(); return ok; };
  const go = (to: Phase) => { changed.current = Date.now(); setPhase(to); };
  const tap = (to: Phase) => { if (settled()) { buzz('tap'); go(to); } };
  const deal = (n: number, id: string) => {
    setTurn(n);
    setPhone(newPhone());
    setDossier([]);
    setAsked(pickQuestions(PLAYABLE.find((c) => c.id === id)!.file!, Math.random));
    go('toSuspect');
  };
  const begin = (id: string) => {
    if (!settled()) return;
    buzz('tap');
    if (locked.includes(id)) return onCase(id);
    setIds([id, otherCase(PLAYABLE.map((c) => c.id).filter((x) => !locked.includes(x)), id)]);
    setRounds([[], []]);
    deal(0, id);
  };
  const wipe = (id: string) => setPhone((p) => (id === BANK ? { ...p, bankRemoved: true } : { ...p, deleted: [...p.deleted, id] }));
  const collect = (id: string) => setDossier((d) => (d.includes(id) ? d.filter((x) => x !== id) : d.length < DUEL.dossier ? [...d, id] : d));
  const leave = () => { buzz('tap'); setAsking(true); };
  useBack(() => { if (phase === 'setup' || phase === 'result') onHome(); else leave(); });

  return (
    <View style={s.fill}>
      <Enter key={`${phase}${turn}`} from="right" style={s.fill}>
      {phase === 'setup' && <Setup locked={locked} onPick={begin} onBack={onHome} />}
      {phase === 'toSuspect' && (
        <Handover key={`h${turn}`} title={t('{name} takes the phone', { name: player(suspect) })} onLeave={leave} onReady={() => tap('wipe')} button={t('Unlock the phone')}
          lines={[t('You’re the suspect. The other player has to look away.'), ...file.intro.map((x) => t(x)), t('You can delete {n} things. Then your phone gets searched and you get questioned.', { n: DUEL.wipes })]} />
      )}
      {phase === 'wipe' && <DuelPhone key={`w${turn}`} file={file} phone={phone} seconds={SECONDS} paused={asking} onAct={wipe} onLeave={leave} onDone={() => go('toDetective')} />}
      {phase === 'toDetective' && (
        <Handover key={`d${turn}`} title={t('{name} takes the phone', { name: player(detective) })} onLeave={leave} onReady={() => tap('search')} button={t('Start searching')}
          lines={[t('You’re the detective. The suspect can’t look at the screen. You can look at the suspect.'), t('Search the phone and put up to {n} things in your file. Only what’s in the file can prove a lie.', { n: DUEL.dossier })]} />
      )}
      {phase === 'search' && <DuelPhone key={`s${turn}`} file={file} phone={phone} dossier={dossier} seconds={SECONDS} paused={asking} onAct={collect} onLeave={leave} onDone={() => go('table')} />}
      {phase === 'table' && (
        <Table key={turn} file={file} phone={phone} dossier={dossier} questions={asked} suspect={suspect} detective={detective} onLeave={leave}
          onEnd={(r) => { setRounds((all) => all.map((x, i) => (i === turn ? r : x))); go('report'); }} />
      )}
      {phase === 'report' && (
        <Report file={file} phone={phone} rounds={rounds[turn]} suspect={suspect} detective={detective}
          button={turn === 0 ? t('Switch roles') : t('So who won?')}
          onNext={() => { if (!settled()) return; buzz('tap'); if (turn === 0) deal(1, ids[1]); else go('result'); }} />
      )}
      {phase === 'result' && <Result rounds={rounds} onAgain={() => tap('setup')} onHome={onHome} />}
      </Enter>
      {asking && <LeaveAsk note={t('Games with a friend aren’t saved. You’d have to start over.')} onStay={() => setAsking(false)} onLeave={onHome} />}
    </View>
  );
}

function Setup({ locked, onPick, onBack }: { locked: string[]; onPick: (id: string) => void; onBack: () => void }) {
  const { tags } = useShop();
  const short = useWindowDimensions().height < 760;
  return (
    <ScrollView contentContainerStyle={[s.page, short && s.tight]}>
      <Pressable accessibilityRole="button" onPress={onBack} style={s.back}><Text maxFontSizeMultiplier={1.3} style={s.backText}>{t('All cases')}</Text></Pressable>
      <Text maxFontSizeMultiplier={1.2} accessibilityRole="header" style={s.title}>{t('Lie to a friend')}</Text>
      <Text maxFontSizeMultiplier={1.4} style={s.body}>{t('Two players, one phone. One of you deletes the evidence. The other searches the phone and asks the questions. Then you switch.')}</Text>
      <Text maxFontSizeMultiplier={1.4} style={s.body}>{t('Whoever looks less guilty at the end wins. If it’s a tie, the better liar takes it.')}</Text>
      <Text maxFontSizeMultiplier={1.3} style={s.head}>{t('Which story first?')}</Text>
      {PLAYABLE.map((c) => (
        <Pressable key={c.id} accessibilityRole="button" onPress={() => onPick(c.id)} style={({ pressed }) => [s.case, short && s.low, pressed && s.dim]}>
          <CaseArt id={c.id} size={short ? 42 : 64} />
          <Text maxFontSizeMultiplier={1.3} style={s.caseName}>{t(c.title)}</Text>
          {locked.includes(c.id) && <Text maxFontSizeMultiplier={1.2} style={s.price}>{tagOf(tags, caseSku(c.id), t(c.price!))}</Text>}
        </Pressable>
      ))}
      {PLAYABLE.length - locked.length > 1 && <Text maxFontSizeMultiplier={1.4} style={s.small}>{t('Round two uses a different story.')}</Text>}
    </ScrollView>
  );
}

function Handover({ title, lines, button, onReady, onLeave }: { title: string; lines: string[]; button: string; onReady: () => void; onLeave: () => void }) {
  return (
    <View style={s.fill}>
      <View style={s.corner}><LeaveButton onPress={onLeave} /></View>
      <ScrollView contentContainerStyle={[s.page, s.middle]}>
        <Text maxFontSizeMultiplier={1.2} accessibilityRole="header" style={s.title}>{title}</Text>
        {lines.map((x) => <Text key={x} maxFontSizeMultiplier={1.4} style={s.body}>{x}</Text>)}
        <Button style={s.gap} onPress={onReady}>{button}</Button>
      </ScrollView>
    </View>
  );
}

type TableProps = { file: CaseFile; phone: PhoneState; dossier: string[]; questions: Question[]; suspect: number; detective: number; onLeave: () => void; onEnd: (r: Round[]) => void };

/** The phone lies between the two players; both read the same screen. */
function Table({ file, phone, dossier, questions, suspect, detective, onLeave, onEnd }: TableProps) {
  const [rounds, setRounds] = useState<Round[]>([]);
  const [index, setIndex] = useState(0);
  const [given, setGiven] = useState<Option | null>(null);
  const [objecting, setObjecting] = useState(false);
  const scroll = useRef<ScrollView>(null);
  const changed = useRef(Date.now());
  const question = questions[index];
  const opened = useMemo(() => openQuestion(question, phone, newTalk()), [question, phone]);
  const options = useMemo(() => duelOptions(question), [question]);
  const round = rounds[index];
  const settled = () => { const ok = Date.now() - changed.current >= SETTLE_MS; if (ok) changed.current = Date.now(); return ok; };
  const up = () => scroll.current?.scrollTo({ y: 0, animated: true });
  const call = (c: Call) => {
    if (!settled() || !given) return;
    const r = resolve(question, given.id, c, phone);
    buzz(r.outcome === 'caught' ? 'bad' : 'tap');
    setRounds([...rounds, r]);
    AccessibilityInfo.announceForAccessibility(verdict(r));
    up();
  };
  const next = () => {
    if (!settled()) return;
    buzz('tap');
    if (index + 1 >= questions.length) return onEnd(rounds);
    setGiven(null);
    setObjecting(false);
    setIndex(index + 1);
    scroll.current?.scrollTo({ y: 0, animated: false });
  };

  return (
    <View style={s.fill}>
      <View style={s.top}>
        <Text maxFontSizeMultiplier={1.2} style={s.count}>{t('Question {n} of {all}', { n: index + 1, all: questions.length })}</Text>
        <LeaveButton onPress={onLeave} />
      </View>
      <ScrollView ref={scroll} contentContainerStyle={s.page}>
        <Enter key={index} style={s.paper}>
          <Text maxFontSizeMultiplier={1.2} style={s.who}>{t('Detective: {name}', { name: player(detective) })}</Text>
          <Text maxFontSizeMultiplier={1.4} style={s.speech}>{t(opened.text, { n: opened.n ?? 0 })}</Text>
        </Enter>
        {given && (
          <Enter from="pop" style={[s.paper, s.reply]}>
            <Text maxFontSizeMultiplier={1.2} style={s.who}>{t('Suspect: {name}', { name: player(suspect) })}</Text>
            <Text maxFontSizeMultiplier={1.4} style={s.speech}>{t(given.text)}</Text>
          </Enter>
        )}
        {!given && (
          <>
            <Text maxFontSizeMultiplier={1.3} style={s.turn}>{t('{name}, pick your answer and say it out loud.', { name: player(suspect) })}</Text>
            {options.map((o, i) => (
              <Enter key={`${index}-${o.id}`} delay={80 + i * 60}><Pressable accessibilityRole="button" onPress={() => { if (settled()) { buzz('tap'); setGiven(o); up(); } }} style={({ pressed }) => [s.option, pressed && s.dim]}>
                <Text maxFontSizeMultiplier={1.4} style={s.optionText}>{t(o.text)}</Text>
              </Pressable></Enter>
            ))}
          </>
        )}
        {given && !round && !objecting && (
          <>
            <Text maxFontSizeMultiplier={1.3} style={s.turn}>{t('{name}, look them in the eye. Do you believe it?', { name: player(detective) })}</Text>
            <Button onPress={() => call({ believed: true })}>{t('I believe it')}</Button>
            {dossier.length > 0
              ? <Button kind="danger" onPress={() => { if (settled()) { buzz('tap'); setObjecting(true); } }}>{t('That’s a lie!')}</Button>
              : <Text maxFontSizeMultiplier={1.4} style={s.small}>{t('Your file is empty. You have to believe it.')}</Text>}
          </>
        )}
        {given && !round && objecting && (
          <>
            <Text maxFontSizeMultiplier={1.3} style={s.turn}>{t('What proves it’s a lie?')}</Text>
            {dossier.map((id) => (
              <Pressable key={id} accessibilityRole="button" onPress={() => call({ believed: false, evidence: id })} style={({ pressed }) => [s.proof, pressed && s.dim]}><Item file={file} id={id} /></Pressable>
            ))}
            <Button kind="plain" onPress={() => { if (settled()) setObjecting(false); }}>{t('Never mind')}</Button>
          </>
        )}
        {round && (
          <>
            {round.outcome === 'caught' && round.proof && <View style={s.proof}><Item file={file} id={round.proof} /></View>}
            <Enter from="stamp"><Text maxFontSizeMultiplier={1.3} style={s.verdict}>{verdict(round)}</Text></Enter>
            <Button onPress={next}>{index + 1 < questions.length ? t('Next question') : t('End questioning')}</Button>
          </>
        )}
      </ScrollView>
    </View>
  );
}

// A believed answer stays a secret until the report.
const verdict = (r: Round) => (r.outcome === 'caught' ? t('Caught! Suspicion +{n}', { n: DUEL.caught })
  : r.outcome === 'wrong' ? t('That doesn’t prove it. Suspicion {n}', { n: DUEL.wrongCall })
  : t('You believed it. You’ll find out if it was true when the questions are over.'));

function Item({ file, id }: { file: CaseFile; id: string }) {
  const known = file.evidence[id];
  const x = known ? { title: known.where, text: known.text } : itemOf(file, id);
  return (
    <>
      <Text maxFontSizeMultiplier={1.3} style={s.where}>{t(x.title)}</Text>
      <Text maxFontSizeMultiplier={1.4} numberOfLines={5} style={s.quote}>{t(x.text)}</Text>
    </>
  );
}

type ReportProps = { file: CaseFile; phone: PhoneState; rounds: Round[]; suspect: number; detective: number; button: string; onNext: () => void };

function Report({ file, phone, rounds, suspect, detective, button, onNext }: ReportProps) {
  const fooled = rounds.filter((r) => r.outcome === 'fooled');
  const said = (r: Round) => duelOptions(file.questions.find((q) => q.id === r.questionId)!).find((o) => o.id === r.optionId)!.text;
  return (
    <ScrollView contentContainerStyle={[s.page, s.middle]}>
      <Text maxFontSizeMultiplier={1.2} accessibilityRole="header" style={s.title}>
        {fooled.length === 0 ? t('{name} didn’t fall for a single lie', { name: player(detective) }) : t('Lies {name} fell for: {n}', { name: player(detective), n: fooled.length })}
      </Text>
      <Text maxFontSizeMultiplier={1.4} style={s.body}>{t('Suspicion on {name}: {n}%', { name: player(suspect), n: suspicion(rounds) })}</Text>
      {fooled.map((r) => (
        <View key={r.questionId} style={s.paper}>
          <Text maxFontSizeMultiplier={1.4} style={s.speech}>{t(said(r))}</Text>
          {r.proof && (
            <>
              <Text maxFontSizeMultiplier={1.3} style={s.fate}>{(r.proof.startsWith(BANK) ? !phone.bankRemoved : has(phone, r.proof)) ? t('The proof was still on the phone:') : t('The suspect had deleted this:')}</Text>
              <View style={s.proof}><Item file={file} id={r.proof} /></View>
            </>
          )}
        </View>
      ))}
      <Button style={s.gap} onPress={onNext}>{button}</Button>
    </ScrollView>
  );
}

function Result({ rounds, onAgain, onHome }: { rounds: Round[][]; onAgain: () => void; onHome: () => void }) {
  const won = winner(rounds[0], rounds[1]);
  const title = won === null ? t('It’s a tie. Nobody should trust either of you.') : t('{name} wins', { name: player(won) });
  useEffect(() => { buzz('good'); AccessibilityInfo.announceForAccessibility(title); }, []);
  const count = (n: number, outcome: Round['outcome']) => rounds[n].filter((r) => r.outcome === outcome).length;
  const line = (n: number) => `${t('Suspicion {n}%', { n: suspicion(rounds[n]) })}. ${t('Lies that worked: {n}. Lies that didn’t: {k}.', { n: count(n, 'fooled'), k: count(n, 'caught') })}`;
  const share = () => {
    Share.share({ message: [t('Police at the door'), title, ...[0, 1].map((n) => `${player(n)}: ${line(n)}`)].join('\n') }).catch(() => {});
  };
  return (
    <ScrollView contentContainerStyle={[s.page, s.middle]}>
      <Text maxFontSizeMultiplier={1.2} accessibilityRole="header" style={s.title}>{title}</Text>
      {[0, 1].map((n) => (
        <View key={n} style={s.paper}>
          <Text maxFontSizeMultiplier={1.3} style={s.resultName}>{player(n)}</Text>
          <View style={s.track}><Fill part={suspicion(rounds[n]) / 100} style={s.level} /></View>
          <Text maxFontSizeMultiplier={1.4} style={s.fate}>{line(n)}</Text>
        </View>
      ))}
      <Button style={s.gap} onPress={onAgain}>{t('Rematch')}</Button>
      <Button kind="plain" onPress={share}>{t('Share')}</Button>
      <Button kind="plain" onPress={onHome}>{t('All cases')}</Button>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  fill: { flex: 1 },
  dim: { opacity: 0.75 },
  page: { flexGrow: 1, padding: 22, paddingTop: 8, paddingBottom: 32, gap: 12, maxWidth: 520, width: '100%', alignSelf: 'center' },
  middle: { justifyContent: 'center' },
  corner: { alignItems: 'flex-end', paddingHorizontal: 18, paddingVertical: 12 },
  top: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 12 },
  count: { flex: 1, fontFamily: F.head, fontSize: 20, color: U.paper },
  back: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  backText: { fontSize: 16, color: U.haze, textDecorationLine: 'underline' },
  title: { fontFamily: F.title, fontSize: 41, lineHeight: 45, color: U.paper },
  tight: { paddingTop: 0, paddingBottom: 10, gap: 8 },
  low: { padding: 6 },
  body: { fontSize: 17, lineHeight: 25, color: U.soft },
  small: { fontSize: 15, lineHeight: 21, color: U.haze },
  head: { fontFamily: F.head, fontSize: 24, color: U.paper, marginTop: 10 },
  gap: { marginTop: 10 },
  case: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 10, backgroundColor: U.paper, borderRadius: 8 },
  caseName: { flex: 1, fontFamily: F.head, fontSize: 22, color: U.ink },
  price: { fontSize: 15, fontWeight: '700', color: U.siren },
  resultName: { fontFamily: F.head, fontSize: 22, color: U.ink },
  paper: { backgroundColor: U.paper, borderRadius: 8, padding: 16, gap: 8 },
  reply: { backgroundColor: U.mine },
  who: { fontFamily: F.head, fontSize: 18, color: U.wall },
  speech: { fontSize: 18, lineHeight: 26, color: U.ink },
  turn: { fontFamily: F.head, fontSize: 22, lineHeight: 28, color: U.lamp, marginTop: 6 },
  option: { backgroundColor: U.deep, borderWidth: 1.5, borderColor: U.edge, borderRadius: 8, minHeight: 56, paddingHorizontal: 16, paddingVertical: 14, justifyContent: 'center' },
  optionText: { color: U.paper, fontSize: 17, lineHeight: 23 },
  proof: { backgroundColor: U.proof, borderRadius: 8, padding: 14 },
  where: { fontSize: 14, color: U.proofInk, fontWeight: '600' },
  quote: { fontSize: 16, lineHeight: 23, color: U.ink, marginTop: 3 },
  verdict: { fontFamily: F.head, fontSize: 24, lineHeight: 30, color: U.paper, textAlign: 'center', marginVertical: 6 },
  fate: { fontSize: 15, lineHeight: 21, color: U.inkSoft },
  track: { height: 12, borderRadius: 6, backgroundColor: U.line, overflow: 'hidden' },
  level: { height: 12, backgroundColor: U.siren },
});
