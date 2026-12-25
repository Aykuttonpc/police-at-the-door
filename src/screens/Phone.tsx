import { Press as Pressable, Alive, Enter, Fill, Fold, Pulse, Typing, useJolt, useStill } from '../ui/motion';
import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, AppState, Platform, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useBack } from '../ui/back';
import { Text } from '../ui/Text';
import Svg from 'react-native-svg';
import { ANSWER_SECONDS, CLIMB_SECONDS, has, liveDue } from '../game/engine';
import { withoutLace, type Lifeline, type LifelineKind } from '../game/lifelines';
import type { Saved, Waiting } from '../game/save';
import type { AppId, CaseFile, Live, PhoneState } from '../game/types';
import { span, t, when } from '../i18n';
import { AppIcon, PhotoArt } from '../ui/Art';
import { buzz } from '../ui/buzz';
import { play } from '../ui/sound';
import { Button } from '../ui/Button';
import { LeaveAsk, LeaveButton } from '../ui/Leave';
import { LifelineButton, LifelineSheet } from '../ui/Lifelines';
import { useWorn } from '../ui/looks';
import { PHONES } from '../ui/Phones';
import { F, U } from '../ui/theme';

export const NAMES: Record<AppId, string> = { messages: 'Messages', photos: 'Photos', notes: 'Notes', voices: 'Voice', bank: 'Bank' };
export const ORDER: AppId[] = ['messages', 'photos', 'notes', 'voices', 'bank'];
const TEA_AT = 120;
const TEA_SECONDS = 15;
const HURRY_AT = 40;
const BAR = 58;
const REPLY = 'reply';
const QUIET_SECONDS = 10;
const SAVE_EVERY = 5;
// A tap already on its way to the screen must not answer a message that has just dropped in.
const SETTLE_MS = 500;

type Progress = Pick<Saved, 'elapsed' | 'replied' | 'waiting'>;
type Props = {
  file: CaseFile; timed: boolean; novice: boolean; onLeave: () => void; phone: PhoneState; onChange: (p: PhoneState) => void; onDone: () => void;
  from: Progress; onProgress: (p: Progress) => void;
  line: Lifeline | null; left: number; onLine: (l: Lifeline) => void; onMore: (sku: string) => void;
};

export function Phone({ file, timed, novice, onLeave, phone, onChange, onDone, from, onProgress, line: usedLine, left: lifelines, onLine, onMore }: Props) {
  const look = PHONES[useWorn().phone];
  const [app, setApp] = useState<AppId | null>(null);
  const [thread, setThread] = useState<string | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [elapsed, setElapsed] = useState(from.elapsed);
  const [replied, setReplied] = useState(from.replied);
  const [waiting, setWaiting] = useState<Waiting | null>(from.waiting);
  const [quietUntil, setQuietUntil] = useState(from.elapsed ? from.elapsed + 3 : 0);
  const [leaving, setAsking] = useState(false);
  const [helping, setHelping] = useState(false);
  const [line, setLine] = useState(usedLine);
  const asking = leaving || helping;
  const buzzing = useJolt();
  const active = useRef(true);
  const list = useRef<ScrollView>(null);

  const save = useRef(() => {});
  save.current = () => onProgress({ elapsed, replied, waiting });

  useEffect(() => {
    const sub = AppState.addEventListener('change', (st) => { active.current = st === 'active'; if (!active.current) save.current(); });
    return () => sub.remove();
  }, []);

  // Something in every case (tea, a dance, a courier) holds the officers for a moment halfway.
  const walked = withoutLace(elapsed, line);
  const lace = timed && walked === line?.at && walked < elapsed;
  const tea = timed && walked >= TEA_AT && walked < TEA_AT + TEA_SECONDS;
  const climbed = walked < TEA_AT ? walked : Math.max(TEA_AT, walked - TEA_SECONDS);
  const left = CLIMB_SECONDS - climbed;
  const arrived = timed && left <= 0;

  const hurry = timed && left <= HURRY_AT && !arrived;

  useEffect(() => {
    if (arrived || asking) return;
    const timer = setInterval(() => {
      if (!active.current) return;
      setElapsed((e) => e + 1);
      if (timed) setWaiting((w) => w && { ...w, left: w.left - 1 });
    }, 1000);
    return () => clearInterval(timer);
  }, [timed, arrived, asking]);

  const hush = () => { setWaiting(null); setQuietUntil(elapsed + QUIET_SECONDS); };
  useEffect(() => { if (waiting && waiting.left <= 0) hush(); }, [waiting]);

  useEffect(() => {
    if (waiting || arrived || asking || elapsed < quietUntil) return;
    const due = liveDue(file, phone, elapsed);
    if (!due) return;
    onChange({ ...phone, live: { ...phone.live, [due.id]: null } });
    setWaiting({ id: due.id, left: ANSWER_SECONDS });
    buzzing.hit();
    buzz('message');
    AccessibilityInfo.announceForAccessibility(`${t(due.from)}: ${t(due.text)}`);
  }, [file, phone, elapsed, waiting, quietUntil, arrived, asking]);

  const beat = Math.floor(elapsed / SAVE_EVERY);
  useEffect(() => { save.current(); }, [beat, replied, waiting?.id, arrived]);

  useEffect(() => { if (arrived) { buzz('door'); AccessibilityInfo.announceForAccessibility(t('Police at the door')); } }, [arrived]);
  useEffect(() => { if (hurry) { buzz('hurry'); AccessibilityInfo.announceForAccessibility(t('{n} seconds left', { n: HURRY_AT })); } }, [hurry]);

  useEffect(() => {
    if (!phone.favor || replied) return;
    const timer = setTimeout(() => { setReplied(true); buzz('message'); }, 1400);
    return () => clearTimeout(timer);
  }, [phone.favor, replied]);

  const remove = (id: string) => {
    if (phone.deleted.includes(id)) return;
    buzz('delete');
    setPicked(null);
    if (waiting?.id === id) hush();
    onChange({ ...phone, deleted: [...phone.deleted, id] });
  };
  const lastGone = phone.deleted[phone.deleted.length - 1];
  const useLine = (kind: LifelineKind) => {
    const used = { kind, at: elapsed };
    buzz('good');
    setLine(used);
    onLine(used);
    setHelping(false);
    if (kind !== 'undo') return;
    onChange({ ...phone, deleted: phone.deleted.slice(0, -1) });
    // Opens the place it came back to, so the player sees what it was.
    const place = placeOf(file, lastGone);
    setApp(place.app);
    setThread(place.thread);
    setPicked(lastGone);
  };
  const back = () => { setPicked(null); if (thread) setThread(null); else setApp(null); };
  useBack(() => { if (arrived) return; if (app) back(); else setAsking(true); });
  const pick = (id: string) => { buzz('tap'); setPicked(picked === id ? null : id); };
  // An opened photo moves to the top of the list, out of sight of a player who has scrolled down.
  const pickPhoto = (id: string) => { pick(id); list.current?.scrollTo({ y: 0, animated: true }); };

  const floor = Math.min(file.arrival.steps, Math.floor((climbed / CLIMB_SECONDS) * file.arrival.steps) + 1);
  useEffect(() => { if (timed && floor > 1) play('step'); }, [timed, floor]);

  const incoming = waiting && file.live.find((x) => x.id === waiting.id);
  const reply = (id: string) => {
    if (!waiting) return;
    buzz('tap');
    onChange({ ...phone, live: { ...phone.live, [waiting.id]: id } });
    hush();
  };

  const current = file.threads.find((x) => x.id === thread);

  return (
    <View style={s.fill}>
      <View style={[s.clock, { backgroundColor: look.top }, left <= HURRY_AT && timed && s.clockHot]}>
        <View style={s.clockRow}>
          <Text maxFontSizeMultiplier={1.2} style={s.clockText}>
            {!timed ? t(file.arrival.waiting) : lace ? t('Hold on. Shoelace.') : tea ? t(file.arrival.delay) : t(file.arrival.at, { n: floor })}
          </Text>
          {timed && <Pulse beat={left} on={hurry}><Text maxFontSizeMultiplier={1.2} style={[s.clockTime, { color: look.accent }, left <= HURRY_AT && s.timeHot]}>{span(`${Math.floor(Math.max(0, left) / 60)}:${String(Math.max(0, left) % 60).padStart(2, '0')}`)}</Text></Pulse>}
          {!line && !arrived && <LifelineButton left={lifelines} onPress={() => { buzz('tap'); setHelping(true); }} />}
          <LeaveButton onPress={() => { buzz('tap'); setAsking(true); }} />
        </View>
        {timed && (
          <View style={s.steps}>
            {Array.from({ length: file.arrival.steps }, (_, i) => {
              const part = Math.max(0, Math.min(1, (climbed / CLIMB_SECONDS) * file.arrival.steps - i));
              return <View key={i} style={s.step}><Fill part={part} time={1000} style={s.stepFill} /></View>;
            })}
          </View>
        )}
      </View>

      <Animated.View style={[s.fill, buzzing.shake]}>
      {app === null ? (
        <Home file={file} novice={novice} phone={phone} onOpen={(a) => { buzz('tap'); setApp(a); }} onDoor={onDone} />
      ) : (
        <Enter key={`${app}-${thread}`} from={thread ? 'right' : 'pop'} style={s.app}>
          <View style={s.bar}>
            <Pressable accessibilityRole="button" accessibilityLabel={t('Back')} onPress={back} style={s.back}><Text allowFontScaling={false} style={s.backText}>‹</Text></Pressable>
            <View style={s.fill}>
              <Text maxFontSizeMultiplier={1.2} accessibilityRole="header" numberOfLines={1} style={s.barTitle}>{t(current ? current.name : NAMES[app])}</Text>
              {current && <Text maxFontSizeMultiplier={1.2} numberOfLines={1} style={s.barSub}>{t(current.sub)}</Text>}
            </View>
          </View>
          {current ? (
            <Chat file={file} key={current.id} id={current.id} phone={phone} picked={picked} replied={replied} waiting={waiting?.id} onPick={pick} onRemove={remove}
              onSend={(f) => { buzz('tap'); onChange({ ...phone, favor: f }); }} />
          ) : (
            <ScrollView ref={list} contentContainerStyle={s.list}>
              {app === 'messages' && file.threads.map((th) => {
                const last = [...th.messages, ...liveIn(file, phone, th.id)].reverse().find((m) => has(phone, m.id));
                return (
                  <Pressable key={th.id} accessibilityRole="button" onPress={() => setThread(th.id)} style={s.row}>
                    <View style={[s.avatar, { backgroundColor: th.color }]}><Text allowFontScaling={false} style={s.avatarText}>{t(th.name)[0]}</Text></View>
                    <View style={s.fill}>
                      <Text maxFontSizeMultiplier={1.3} style={s.rowTitle}>{t(th.name)}</Text>
                      <Text maxFontSizeMultiplier={1.3} numberOfLines={1} style={s.rowSub}>{last ? t(last.text) : t('No messages')}</Text>
                    </View>
                  </Pressable>
                );
              })}
              {app === 'photos' && <Photos file={file} phone={phone} picked={picked} onPick={pickPhoto} onRemove={remove} />}
              {app === 'notes' && <Cards empty={t('No notes')} picked={picked} onPick={pick} onRemove={remove}
                items={file.notes.map((n) => ({ id: n.id, gone: !has(phone, n.id), title: t(n.title), body: t(n.body) }))} />}
              {app === 'voices' && <Cards empty={t('No voice messages')} picked={picked} onPick={pick} onRemove={remove}
                items={file.voices.map((v) => ({ id: v.id, gone: !has(phone, v.id), title: `${t(v.from)}, ${span(v.length)}`, body: t(v.text) }))} />}
              {app === 'bank' && (
                <>
                  <Text maxFontSizeMultiplier={1.3} style={s.balance}>{t(file.balance)}</Text>
                  {file.bank.map((b) => (
                    <View key={b.id} style={s.bank}>
                      <View style={s.fill}><Text maxFontSizeMultiplier={1.3} style={s.rowTitle}>{t(b.title)}</Text><Text maxFontSizeMultiplier={1.3} style={s.rowSub}>{when(b.date)}. {t(b.note)}</Text></View>
                      <Text maxFontSizeMultiplier={1.2} style={s.amount}>{t(b.amount)}</Text>
                    </View>
                  ))}
                  <Text maxFontSizeMultiplier={1.4} style={s.hint}>{t('Bank records can’t be deleted. You can remove the app from the phone.')}</Text>
                  <Button kind="danger" onPress={() => { buzz('delete'); onChange({ ...phone, bankRemoved: true }); setApp(null); }}>{t('Remove the app')}</Button>
                </>
              )}
            </ScrollView>
          )}
        </Enter>
      )}

      {incoming && !arrived && (
        <Incoming key={incoming.id} message={incoming} left={timed ? waiting.left : null} below={app === null ? 0 : BAR} onReply={reply} onIgnore={() => { buzz('tap'); hush(); }} />
      )}
      </Animated.View>

      {arrived && (
        <View style={s.veil} accessibilityViewIsModal>
          <Enter from="stamp"><Alive kind="knock" every={1300} delay={500} style={s.bell}>
            <Text maxFontSizeMultiplier={1.2} style={s.bellTitle}>{t('Police at the door')}</Text>
            <Text maxFontSizeMultiplier={1.3} style={s.bellBody}>{t(file.arrival.late)}</Text>
            <Button onPress={onDone}>{t('Open the door')}</Button>
          </Alive></Enter>
        </View>
      )}
      {helping && !arrived && (
        <LifelineSheet choices={[...(timed ? [{ kind: 'lace' as const, ready: true }] : []), { kind: 'undo', ready: !!lastGone }]} left={lifelines} onUse={useLine} onMore={onMore} onClose={() => setHelping(false)} />
      )}
      {leaving && !arrived && <LeaveAsk onStay={() => setAsking(false)} onLeave={() => { save.current(); onLeave(); }} />}
    </View>
  );
}

/** Where something on the phone is kept. */
function placeOf(file: CaseFile, id: string): { app: AppId; thread: string | null } {
  if (file.photos.some((x) => x.id === id)) return { app: 'photos', thread: null };
  if (file.notes.some((x) => x.id === id)) return { app: 'notes', thread: null };
  if (file.voices.some((x) => x.id === id)) return { app: 'voices', thread: null };
  const live = file.live.find((x) => x.id === id || x.answers.some((a) => a.id === id));
  return { app: 'messages', thread: id.startsWith('fav_') ? id.slice(4) : live?.thread ?? file.threads.find((x) => x.messages.some((m) => m.id === id))?.id ?? null };
}

/** Live messages of one chat with the player's answers, whether or not they were deleted since. */
const liveIn = (file: CaseFile, phone: PhoneState, thread: string) => file.live
  .filter((x) => x.thread === thread && phone.live && x.id in phone.live)
  .flatMap((x) => {
    const given = x.answers.find((a) => a.id === phone.live![x.id]);
    return [{ id: x.id, from: x.from, text: x.text, time: 'Now' }, ...(given ? [{ id: given.id, from: 'me', text: given.text, time: 'Now' }] : [])];
  });

function Incoming({ message, left, below, onReply, onIgnore }: { message: Live; left: number | null; below: number; onReply: (id: string) => void; onIgnore: () => void }) {
  const still = useStill();
  const drop = useRef(new Animated.Value(0)).current;
  const shown = useRef(Date.now());
  useEffect(() => { Animated.timing(drop, { toValue: 1, duration: still ? 0 : 220, useNativeDriver: Platform.OS !== 'web' }).start(); }, []);
  const settled = () => Date.now() - shown.current >= SETTLE_MS;
  return (
    <Animated.View style={[s.incoming, { top: below + 8, opacity: drop, transform: [{ translateY: drop.interpolate({ inputRange: [0, 1], outputRange: [-60, 0] }) }] }]}>
      <View style={s.incomingTop}>
        <View style={s.fill} accessible accessibilityLiveRegion="polite">
          <Text maxFontSizeMultiplier={1.3} style={s.who}>{t(message.from)}</Text>
          <Text maxFontSizeMultiplier={1.3} style={s.msg}>{t(message.text)}</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel={t('Ignore')} onPress={() => settled() && onIgnore()} style={({ pressed }) => [s.ignore, pressed && s.dim]}>
          <Text allowFontScaling={false} style={s.ignoreText}>✕</Text>
        </Pressable>
      </View>
      {message.answers.map((a) => (
        <Pressable key={a.id} accessibilityRole="button" onPress={() => settled() && onReply(a.id)} style={({ pressed }) => [s.quick, pressed && s.dim]}>
          <Text maxFontSizeMultiplier={1.3} style={s.quickText}>{t(a.text)}</Text>
        </Pressable>
      ))}
      {left !== null && <View style={s.fuse}><Fill part={Math.max(0, left / ANSWER_SECONDS)} time={1000} style={s.fuseFill} /></View>}
    </Animated.View>
  );
}

function Home({ file, novice, phone, onOpen, onDoor }: { file: CaseFile; novice: boolean; phone: PhoneState; onOpen: (a: AppId) => void; onDoor: () => void }) {
  const { wall, art } = PHONES[useWorn().phone];
  return (
    <ScrollView contentContainerStyle={[s.home, { backgroundColor: wall }]}>
      {art && <View style={s.wallpaper}><Svg width="100%" height="100%" viewBox="0 0 180 320" preserveAspectRatio="xMidYMid slice">{art}</Svg></View>}
      <View>
        <Text maxFontSizeMultiplier={1.1} style={s.time}>{when(file.clock).replace(/ [AP]M$/, '')}</Text>
        <Text maxFontSizeMultiplier={1.2} style={s.date}>{t(file.owner)}</Text>
        <View style={s.grid}>
          {ORDER.filter((a) => a !== 'bank' || !phone.bankRemoved).map((a, i) => (
            <Enter key={a} from="pop" delay={60 + i * 45}><Pressable accessibilityRole="button" accessibilityLabel={t(NAMES[a])} onPress={() => onOpen(a)} style={({ pressed }) => [s.icon, pressed && s.dim]}>
              <Alive kind="hop" every={4200} delay={1600 + i * 130}><AppIcon id={a} /></Alive>
              <Text maxFontSizeMultiplier={1.2} numberOfLines={1} adjustsFontSizeToFit style={s.iconText}>{t(NAMES[a])}</Text>
            </Pressable></Enter>
          ))}
        </View>
      </View>
      <View style={s.homeFoot}>
        {novice && <Text maxFontSizeMultiplier={1.3} style={s.homeHint}>{t('Not everything here hurts you. Keep what could help.')}</Text>}
        <Pulse beat={phone.deleted.length} on={phone.deleted.length > 0}><Text maxFontSizeMultiplier={1.3} style={s.homeHint}>
          {phone.deleted.length === 0 ? t('Tap what you want gone, then tap Delete.') : t('Items deleted tonight: {n}', { n: phone.deleted.length })}
        </Text></Pulse>
        <Button onPress={onDoor}>{t('I’m ready, open the door')}</Button>
      </View>
    </ScrollView>
  );
}

type PickProps = { picked: string | null; onPick: (id: string) => void; onRemove: (id: string) => void };

function DeletePill({ id, onRemove }: { id: string; onRemove: (id: string) => void }) {
  return (
    <Enter from="pop"><Pressable accessibilityRole="button" onPress={() => onRemove(id)} style={({ pressed }) => [s.del, pressed && s.dim]}>
      <Text maxFontSizeMultiplier={1.2} style={s.delText}>{t('Delete')}</Text>
    </Pressable></Enter>
  );
}

function Chat({ file, id, phone, replied, waiting, onSend, picked, onPick, onRemove }: PickProps & { file: CaseFile; id: string; phone: PhoneState; replied: boolean; waiting?: string; onSend: (f: string) => void }) {
  const scroll = useRef<ScrollView>(null);
  const skin = PHONES[useWorn().phone].mine;
  const chat = file.threads.find((x) => x.id === id)!;
  const fav = id in file.favors ? id : null;
  const sentHere = fav !== null && phone.favor === fav;
  const arrivals = liveIn(file, phone, id);
  const shownArrivals = useRef(0);
  const all: { id: string; from: string; text: string; time?: string }[] = [
    ...chat.messages,
    ...(sentHere ? [{ id: `fav_${fav}`, from: 'me', text: file.favors[fav].sent, time: 'Now' }] : []),
    ...(sentHere && replied ? [{ id: REPLY, from: file.favors[fav].replyFrom, text: file.favors[fav].reply }] : []),
    ...arrivals,
  ];
  const opened = useRef(false);
  useEffect(() => { opened.current = true; }, []);
  // Deleting a bubble also changes the height, and must not throw the player to the bottom.
  const follow = () => {
    if (sentHere || arrivals.length > shownArrivals.current) scroll.current?.scrollToEnd({ animated: true });
    shownArrivals.current = arrivals.length;
  };
  return (
    <>
      <ScrollView ref={scroll} contentContainerStyle={s.chat} onContentSizeChange={follow}>
        {all.every((m) => !has(phone, m.id)) && <Text maxFontSizeMultiplier={1.4} style={s.empty}>{t('No messages')}</Text>}
        {all.map((m) => {
          const mine = m.from === 'me';
          return (
            <Fold key={m.id} gone={!has(phone, m.id)} fresh={opened.current} gap={8} style={mine ? s.mineWrap : s.theirWrap}>
              <Pressable disabled={m.id === REPLY} accessibilityRole={m.id === REPLY ? 'text' : 'button'} accessibilityHint={m.id === REPLY ? undefined : t('Selects this so you can delete it')} accessibilityState={{ selected: picked === m.id }} onPress={() => onPick(m.id)}
                style={[s.bubble, mine ? [s.mine, { backgroundColor: skin }] : s.their, picked === m.id && s.pickedItem]}>
                {!mine && chat.group && <Text maxFontSizeMultiplier={1.3} style={s.who}>{t(m.from)}</Text>}
                <Text maxFontSizeMultiplier={1.4} style={s.msg}>{t(m.text)}</Text>
                {m.time && <Text maxFontSizeMultiplier={1.2} style={s.when}>{when(m.time)}{phone.live?.[m.id] === null && waiting !== m.id ? `. ${t('Left on read')}` : ''}</Text>}
              </Pressable>
              {picked === m.id && <DeletePill id={m.id} onRemove={onRemove} />}
            </Fold>
          );
        })}
        {sentHere && !replied && <Enter from="pop" style={s.theirWrap}><View style={[s.bubble, s.their]}><Typing color={U.inkSoft} /></View></Enter>}
      </ScrollView>
      {fav && !phone.favor && (
        <View style={s.compose}>
          <Text maxFontSizeMultiplier={1.3} style={s.composeHint}>{t('You only have time to text one person.')}</Text>
          <Pressable accessibilityRole="button" onPress={() => onSend(fav)} style={({ pressed }) => [s.draft, pressed && s.dim]}>
            <Text maxFontSizeMultiplier={1.3} style={s.draftText}>{t(file.favors[fav].sent)}</Text>
            <Text maxFontSizeMultiplier={1.2} style={s.send}>{t('Send')}</Text>
          </Pressable>
        </View>
      )}
    </>
  );
}

function Photos({ file, phone, picked, onPick, onRemove }: PickProps & { file: CaseFile; phone: PhoneState }) {
  const { width } = useWindowDimensions();
  const size = Math.min(230, (Math.min(width, 560) - 44) / 2);
  const left = file.photos.filter((p) => has(phone, p.id));
  if (left.length === 0) return <Text maxFontSizeMultiplier={1.4} style={s.empty}>{t('No photos')}</Text>;
  const open = left.find((p) => p.id === picked);
  return (
    <>
      {open && (
        <Enter key={open.id} from="pop" style={s.photoOpen}>
          <Pressable accessibilityRole="button" accessibilityLabel={t('Close the photo')} onPress={() => onPick(open.id)}>
            <PhotoArt of={file.id} id={open.id} size={Math.min(width - 60, 260)} />
          </Pressable>
          <Text maxFontSizeMultiplier={1.3} style={s.photoTitle}>{t(open.title)}</Text>
          <Text maxFontSizeMultiplier={1.4} style={s.cardBody}>{t(open.detail)}</Text>
          <DeletePill id={open.id} onRemove={onRemove} />
        </Enter>
      )}
      <View style={s.photos}>
        {left.filter((p) => p.id !== picked).map((p) => (
          <Pressable key={p.id} accessibilityRole="button" accessibilityLabel={t(p.title)} onPress={() => onPick(p.id)} style={({ pressed }) => pressed && s.dim}>
            <PhotoArt of={file.id} id={p.id} size={size} />
          </Pressable>
        ))}
      </View>
    </>
  );
}

function Cards({ items, empty, picked, onPick, onRemove }: PickProps & { empty: string; items: { id: string; gone: boolean; title: string; body: string }[] }) {
  if (items.every((n) => n.gone)) return <Text maxFontSizeMultiplier={1.4} style={s.empty}>{empty}</Text>;
  return (
    <>
      {items.map((n) => (
        // Delete sits beside the text: a screen reader can't reach a button inside another button.
        <Fold key={n.id} gone={n.gone} gap={10} style={[s.card, picked === n.id && s.pickedItem]}>
          <Pressable accessibilityRole="button" accessibilityHint={t('Selects this so you can delete it')} accessibilityState={{ selected: picked === n.id }} onPress={() => onPick(n.id)} style={s.cardText}>
            <Text maxFontSizeMultiplier={1.3} style={s.rowTitle}>{n.title}</Text>
            <Text maxFontSizeMultiplier={1.4} style={s.cardBody}>{n.body}</Text>
          </Pressable>
          {picked === n.id && <View style={s.cardDelete}><DeletePill id={n.id} onRemove={onRemove} /></View>}
        </Fold>
      ))}
    </>
  );
}

const s = StyleSheet.create({
  incoming: { position: 'absolute', left: 10, right: 10, maxWidth: 540, marginHorizontal: 'auto', backgroundColor: U.paper, borderRadius: 16, borderWidth: 2, borderColor: U.lamp, padding: 12, gap: 8, overflow: 'hidden', boxShadow: '0 6px 18px rgba(8,10,46,0.35)' },
  incomingTop: { flexDirection: 'row', gap: 6 },
  ignore: { width: 44, height: 44, marginTop: -8, marginRight: -8, alignItems: 'center', justifyContent: 'center' },
  ignoreText: { fontSize: 17, color: U.inkSoft },
  quick: { backgroundColor: U.mine, borderRadius: 12, minHeight: 44, paddingHorizontal: 13, paddingVertical: 9, justifyContent: 'center' },
  quickText: { fontSize: 16, lineHeight: 21, color: U.ink },
  fuse: { height: 4, borderRadius: 2, backgroundColor: U.line, overflow: 'hidden' },
  fuseFill: { height: 4, backgroundColor: U.siren },
  fill: { flex: 1 },
  dim: { opacity: 0.7 },
  clock: { backgroundColor: U.deep, paddingHorizontal: 18, paddingVertical: 12, gap: 8 },
  clockHot: { backgroundColor: U.siren },
  clockRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 },
  clockText: { fontFamily: F.head, fontSize: 20, color: U.paper, flex: 1 },
  clockTime: { fontFamily: F.title, fontSize: 26, color: U.lamp, fontVariant: ['tabular-nums'] },
  timeHot: { color: U.paper },
  steps: { flexDirection: 'row', gap: 4 },
  step: { flex: 1, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.18)', overflow: 'hidden' },
  stepFill: { height: 6, backgroundColor: U.lamp },
  home: { flexGrow: 1, justifyContent: 'space-between', padding: 22, paddingTop: 12, paddingBottom: 14 },
  wallpaper: { ...StyleSheet.absoluteFill, overflow: 'hidden', pointerEvents: 'none' },
  time: { fontFamily: F.title, fontSize: 82, lineHeight: 85, color: U.paper, textAlign: 'center', marginTop: 14, textShadowColor: 'rgba(8,10,46,0.45)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 8 },
  date: { fontSize: 17, color: U.paper, textAlign: 'center', textShadowColor: 'rgba(8,10,46,0.45)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', rowGap: 16, columnGap: 14, marginTop: 26 },
  icon: { alignItems: 'center', width: 96, gap: 6 },
  iconText: { fontSize: 14, color: '#fff' },
  homeFoot: { gap: 9, marginTop: 20 },
  homeHint: { color: U.ink, backgroundColor: U.haze, borderRadius: 12, padding: 12, fontSize: 15, lineHeight: 21, textAlign: 'center', overflow: 'hidden' },
  app: { flex: 1, backgroundColor: U.paper },
  bar: { flexDirection: 'row', alignItems: 'center', paddingRight: 16, borderBottomWidth: 1, borderColor: U.line, minHeight: BAR },
  back: { width: 48, height: 56, alignItems: 'center', justifyContent: 'center' },
  backText: { fontSize: 38, lineHeight: 42, color: U.wall },
  barTitle: { fontFamily: F.head, fontSize: 24, color: U.ink },
  barSub: { fontSize: 13, color: U.inkSoft },
  list: { padding: 16, gap: 12, paddingBottom: 32, maxWidth: 560, width: '100%', alignSelf: 'center' },
  row: { flexDirection: 'row', gap: 12, alignItems: 'center', minHeight: 60 },
  avatar: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontFamily: F.head, fontSize: 24 },
  rowTitle: { fontSize: 16, fontWeight: '700', color: U.ink },
  rowSub: { fontSize: 15, color: U.inkSoft, marginTop: 2 },
  chat: { padding: 14, gap: 10, paddingBottom: 24, maxWidth: 560, width: '100%', alignSelf: 'center' },
  mineWrap: { alignItems: 'flex-end', gap: 6 },
  theirWrap: { alignItems: 'flex-start', gap: 6 },
  bubble: { maxWidth: '84%', borderRadius: 16, paddingHorizontal: 13, paddingVertical: 9, borderWidth: 2, borderColor: 'transparent' },
  mine: { backgroundColor: U.mine, borderBottomRightRadius: 4 },
  their: { backgroundColor: U.their, borderBottomLeftRadius: 4 },
  pickedItem: { borderColor: U.siren },
  who: { fontSize: 13, fontWeight: '700', color: U.wall, marginBottom: 2 },
  msg: { fontSize: 16, lineHeight: 22, color: U.ink },
  when: { fontSize: 13, color: U.inkSoft, marginTop: 3, textAlign: 'right' },
  del: { backgroundColor: U.siren, borderRadius: 12, minHeight: 44, minWidth: 88, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  delText: { color: '#fff', fontFamily: F.head, fontSize: 19 },
  empty: { textAlign: 'center', color: U.inkSoft, fontSize: 16, marginTop: 40 },
  compose: { borderTopWidth: 1, borderColor: U.line, padding: 12, gap: 8 },
  composeHint: { fontSize: 14, color: U.inkSoft },
  draft: { flexDirection: 'row', gap: 10, alignItems: 'center', backgroundColor: '#fff', borderWidth: 1, borderColor: U.line, borderRadius: 16, padding: 12, minHeight: 52 },
  draftText: { flex: 1, fontSize: 16, lineHeight: 21, color: U.ink },
  send: { fontFamily: F.head, fontSize: 19, color: U.wall },
  photos: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  photoOpen: { alignItems: 'center', gap: 8, paddingBottom: 8 },
  photoTitle: { fontFamily: F.head, fontSize: 23, color: U.ink },
  card: { backgroundColor: '#fff', borderRadius: 12, borderWidth: 2, borderColor: U.line },
  cardText: { padding: 14, gap: 8 },
  cardDelete: { paddingHorizontal: 14, paddingBottom: 14 },
  cardBody: { fontSize: 16, lineHeight: 23, color: U.ink },
  balance: { fontFamily: F.title, fontSize: 48, color: U.ink },
  bank: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, borderBottomWidth: 1, borderColor: U.line },
  amount: { fontSize: 17, fontWeight: '700', color: U.ink, fontVariant: ['tabular-nums'] },
  hint: { fontSize: 15, lineHeight: 21, color: U.inkSoft },
  veil: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(8,10,46,0.82)', justifyContent: 'center', padding: 24 },
  bell: { backgroundColor: U.paper, borderRadius: 8, padding: 22, gap: 12, maxWidth: 420, width: '100%', alignSelf: 'center' },
  bellTitle: { fontFamily: F.title, fontSize: 38, color: U.ink },
  bellBody: { fontSize: 17, lineHeight: 24, color: U.ink },
});
