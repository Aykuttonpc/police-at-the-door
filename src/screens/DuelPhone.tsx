import { Press as Pressable, Enter, Fold, Pulse } from '../ui/motion';
import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useBack } from '../ui/back';
import { Text } from '../ui/Text';
import { BANK, DUEL, canWipe, wipesUsed } from '../game/duel';
import { has } from '../game/engine';
import type { AppId, CaseFile, PhoneState } from '../game/types';
import { span, t, when } from '../i18n';
import { AppIcon, PhotoArt } from '../ui/Art';
import { buzz } from '../ui/buzz';
import { Button } from '../ui/Button';
import { LeaveButton } from '../ui/Leave';
import { F, U } from '../ui/theme';
import { NAMES, ORDER } from './Phone';

const HURRY_AT = 20;

type Props = {
  file: CaseFile; phone: PhoneState; seconds: number; paused: boolean; onLeave: () => void; onDone: () => void;
  /** The detective's folder; without it the player is wiping. */
  dossier?: string[];
  onAct: (id: string) => void;
};

/** The same phone for both players: one deletes from it, the other collects from it. */
export function DuelPhone({ file, phone, seconds, paused, dossier, onAct, onDone, onLeave }: Props) {
  const { width } = useWindowDimensions();
  const [app, setApp] = useState<AppId | null>(null);
  const [thread, setThread] = useState<string | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [left, setLeft] = useState(seconds);
  const list = useRef<ScrollView>(null);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setLeft((n) => n - 1), 1000);
    return () => clearInterval(timer);
  }, [paused]);
  useEffect(() => {
    if (left === 0) { buzz('door'); onDone(); }
    else if (left === HURRY_AT) { buzz('hurry'); AccessibilityInfo.announceForAccessibility(t('{n} seconds left', { n: HURRY_AT })); }
  }, [left]);

  const pick = (id: string) => { buzz('tap'); setPicked(picked === id ? null : id); };
  const back = () => { setPicked(null); if (thread) setThread(null); else setApp(null); };
  useBack(() => { if (app) back(); else onLeave(); });
  const act = (id: string) => {
    buzz(dossier ? 'tap' : 'delete');
    setPicked(null);
    if (id === BANK && !dossier) setApp(null);
    onAct(id);
  };

  const gone = phone.deleted.length + (phone.bankRemoved ? 1 : 0);
  const status = dossier
    ? t('{n} of {all} in your file', { n: dossier.length, all: DUEL.dossier })
    : t('Deletes left: {n}', { n: DUEL.wipes - wipesUsed(phone) });

  const pill = (id: string) => {
    const kept = dossier?.includes(id);
    const full = dossier ? !kept && dossier.length >= DUEL.dossier : !canWipe(phone, id === BANK ? DUEL.bankCost : 1);
    if (full) return <Text maxFontSizeMultiplier={1.3} style={s.full}>{dossier ? t('Your file is full. Take something out first.') : t('You don’t have enough deletes left.')}</Text>;
    return (
      <Pressable accessibilityRole="button" onPress={() => act(id)} style={({ pressed }) => [s.pill, dossier && !kept && s.pillKeep, pressed && s.dim]}>
        <Text maxFontSizeMultiplier={1.2} style={[s.pillText, dossier && !kept && s.dark]}>{!dossier ? t('Delete') : kept ? t('Take it out') : t('Add to file')}</Text>
      </Pressable>
    );
  };
  const mark = (id: string) => [dossier?.includes(id) && s.kept, picked === id && s.picked];
  const card = (id: string, title: string, body: string) => (
    <Fold key={id} gone={!has(phone, id)} gap={10} style={[s.card, mark(id)]}>
      <Pressable accessibilityRole="button" accessibilityState={{ selected: picked === id }} onPress={() => pick(id)} style={s.cardText}>
        <Text maxFontSizeMultiplier={1.3} style={s.rowTitle}>{title}</Text>
        <Text maxFontSizeMultiplier={1.4} style={s.msg}>{body}</Text>
      </Pressable>
      {picked === id && <View style={s.cardPill}>{pill(id)}</View>}
    </Fold>
  );

  const chat = file.threads.find((x) => x.id === thread);
  const here = <T extends { id: string }>(all: T[]) => all.filter((x) => has(phone, x.id));
  const photos = here(file.photos);
  const notes = here(file.notes);
  const voices = here(file.voices);
  const open = photos.find((x) => x.id === picked);
  const size = Math.min(230, (Math.min(width, 560) - 44) / 2);
  const none = (text: string) => <Text maxFontSizeMultiplier={1.4} style={s.empty}>{text}</Text>;

  return (
    <View style={s.fill}>
      <View style={[s.top, left <= HURRY_AT && s.hot]}>
        <Text maxFontSizeMultiplier={1.2} style={s.status}>{status}</Text>
        <Pulse beat={left} on={left <= HURRY_AT}><Text maxFontSizeMultiplier={1.2} style={[s.time, left <= HURRY_AT && s.timeHot]}>{span(`${Math.floor(Math.max(0, left) / 60)}:${String(Math.max(0, left) % 60).padStart(2, '0')}`)}</Text></Pulse>
        <LeaveButton onPress={onLeave} />
      </View>
      {app === null ? (
        <ScrollView contentContainerStyle={s.home}>
          <View style={s.grid}>
            {ORDER.filter((a) => a !== 'bank' || !phone.bankRemoved).map((a) => (
              <Pressable key={a} accessibilityRole="button" accessibilityLabel={t(NAMES[a])} onPress={() => { buzz('tap'); setApp(a); }} style={({ pressed }) => [s.icon, pressed && s.dim]}>
                <AppIcon id={a} />
                <Text maxFontSizeMultiplier={1.2} numberOfLines={1} adjustsFontSizeToFit style={s.iconText}>{t(NAMES[a])}</Text>
              </Pressable>
            ))}
          </View>
          <View style={s.foot}>
            <Text maxFontSizeMultiplier={1.3} style={s.tip}>
              {!dossier ? t('You can’t delete it all. Pick your lies, then delete what gives them away.')
                : gone ? t('Things deleted from this phone: {n}. The suspect knows what. You don’t.', { n: gone })
                : t('Nothing was deleted from this phone. Very honest, or very relaxed.')}
            </Text>
            <Button onPress={onDone}>{dossier ? t('Start questioning') : t('The phone is ready')}</Button>
          </View>
        </ScrollView>
      ) : (
        <Enter key={`${app}-${thread}`} from={thread ? 'right' : 'pop'} style={s.app}>
          <View style={s.bar}>
            <Pressable accessibilityRole="button" accessibilityLabel={t('Back')} onPress={back} style={s.back}><Text allowFontScaling={false} style={s.backText}>‹</Text></Pressable>
            <Text maxFontSizeMultiplier={1.2} accessibilityRole="header" numberOfLines={1} style={s.barTitle}>{t(chat ? chat.name : NAMES[app])}</Text>
          </View>
          <ScrollView key={thread ?? app} ref={list} contentContainerStyle={s.list}>
            {chat && chat.messages.map((m) => (
              <Fold key={m.id} gone={!has(phone, m.id)} gap={10} style={m.from === 'me' ? s.mineWrap : s.theirWrap}>
                <Pressable accessibilityRole="button" accessibilityState={{ selected: picked === m.id }} onPress={() => pick(m.id)} style={[s.bubble, m.from === 'me' ? s.mine : s.their, mark(m.id)]}>
                  {m.from !== 'me' && chat.group && <Text maxFontSizeMultiplier={1.3} style={s.who}>{t(m.from)}</Text>}
                  <Text maxFontSizeMultiplier={1.4} style={s.msg}>{t(m.text)}</Text>
                  <Text maxFontSizeMultiplier={1.2} style={s.when}>{when(m.time)}</Text>
                </Pressable>
                {picked === m.id && pill(m.id)}
              </Fold>
            ))}
            {chat && here(chat.messages).length === 0 && none(t('No messages'))}
            {!chat && app === 'messages' && file.threads.map((x) => {
              const last = here(x.messages).at(-1);
              return (
                <Pressable key={x.id} accessibilityRole="button" onPress={() => { setPicked(null); setThread(x.id); }} style={s.row}>
                  <View style={[s.avatar, { backgroundColor: x.color }]}><Text allowFontScaling={false} style={s.avatarText}>{t(x.name)[0]}</Text></View>
                  <View style={s.fill}>
                    <Text maxFontSizeMultiplier={1.3} style={s.rowTitle}>{t(x.name)}</Text>
                    <Text maxFontSizeMultiplier={1.3} numberOfLines={1} style={s.rowSub}>{last ? t(last.text) : t('No messages')}</Text>
                  </View>
                </Pressable>
              );
            })}
            {app === 'photos' && (
              <>
                {photos.length === 0 && none(t('No photos'))}
                {open && (
                  <Enter key={open.id} from="pop" style={s.photoOpen}>
                    <Pressable accessibilityRole="button" accessibilityLabel={t('Close the photo')} onPress={() => pick(open.id)}><PhotoArt of={file.id} id={open.id} size={Math.min(width - 60, 260)} /></Pressable>
                    <Text maxFontSizeMultiplier={1.3} style={s.rowTitle}>{t(open.title)}</Text>
                    <Text maxFontSizeMultiplier={1.4} style={s.msg}>{t(open.detail)}</Text>
                    {pill(open.id)}
                  </Enter>
                )}
                <View style={s.photos}>
                  {photos.filter((x) => x.id !== picked).map((x) => (
                    <Pressable key={x.id} accessibilityRole="button" accessibilityLabel={t(x.title)} onPress={() => { pick(x.id); list.current?.scrollTo({ y: 0, animated: true }); }} style={[s.photo, mark(x.id)]}>
                      <PhotoArt of={file.id} id={x.id} size={size - 6} />
                    </Pressable>
                  ))}
                </View>
              </>
            )}
            {app === 'notes' && (notes.length ? file.notes.map((x) => card(x.id, t(x.title), t(x.body))) : none(t('No notes')))}
            {app === 'voices' && (voices.length ? file.voices.map((x) => card(x.id, `${t(x.from)}, ${span(x.length)}`, t(x.text))) : none(t('No voice messages')))}
            {app === 'bank' && (
              <>
                <Text maxFontSizeMultiplier={1.3} style={s.balance}>{t(file.balance)}</Text>
                {file.bank.map((b) => (
                  <View key={b.id} style={s.bank}>
                    <View style={s.fill}><Text maxFontSizeMultiplier={1.3} style={s.rowTitle}>{t(b.title)}</Text><Text maxFontSizeMultiplier={1.3} style={s.rowSub}>{when(b.date)}. {t(b.note)}</Text></View>
                    <Text maxFontSizeMultiplier={1.2} style={s.amount}>{t(b.amount)}</Text>
                  </View>
                ))}
                <Text maxFontSizeMultiplier={1.4} style={s.rowSub}>{dossier ? t('The whole account goes in your file as one thing.') : t('Removing the bank app uses up {n} deletes.', { n: DUEL.bankCost })}</Text>
                {pill(BANK)}
              </>
            )}
          </ScrollView>
        </Enter>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  fill: { flex: 1 },
  dim: { opacity: 0.7 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: U.deep, paddingHorizontal: 18, paddingVertical: 12 },
  hot: { backgroundColor: U.siren },
  status: { flex: 1, fontFamily: F.head, fontSize: 20, color: U.paper },
  time: { fontFamily: F.title, fontSize: 26, color: U.lamp, fontVariant: ['tabular-nums'] },
  timeHot: { color: U.paper },
  home: { flexGrow: 1, justifyContent: 'space-between', backgroundColor: U.wall, padding: 22 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', rowGap: 22, columnGap: 14, marginTop: 34 },
  icon: { alignItems: 'center', width: 96, gap: 6 },
  iconText: { fontSize: 14, color: '#fff' },
  foot: { gap: 12, marginTop: 30 },
  tip: { color: U.ink, backgroundColor: U.haze, borderRadius: 12, padding: 12, fontSize: 16, lineHeight: 22, textAlign: 'center', overflow: 'hidden' },
  app: { flex: 1, backgroundColor: U.paper },
  bar: { flexDirection: 'row', alignItems: 'center', paddingRight: 16, borderBottomWidth: 1, borderColor: U.line, minHeight: 58 },
  back: { width: 48, height: 56, alignItems: 'center', justifyContent: 'center' },
  backText: { fontSize: 38, lineHeight: 42, color: U.wall },
  barTitle: { flex: 1, fontFamily: F.head, fontSize: 24, color: U.ink },
  list: { padding: 16, gap: 12, paddingBottom: 32, maxWidth: 560, width: '100%', alignSelf: 'center' },
  row: { flexDirection: 'row', gap: 12, alignItems: 'center', minHeight: 60 },
  avatar: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontFamily: F.head, fontSize: 24 },
  rowTitle: { fontSize: 16, fontWeight: '700', color: U.ink },
  rowSub: { fontSize: 15, lineHeight: 21, color: U.inkSoft, marginTop: 2 },
  mineWrap: { alignItems: 'flex-end', gap: 6 },
  theirWrap: { alignItems: 'flex-start', gap: 6 },
  bubble: { maxWidth: '84%', borderRadius: 16, paddingHorizontal: 13, paddingVertical: 9, borderWidth: 2, borderColor: 'transparent' },
  mine: { backgroundColor: U.mine, borderBottomRightRadius: 4 },
  their: { backgroundColor: U.their, borderBottomLeftRadius: 4 },
  who: { fontSize: 13, fontWeight: '700', color: U.wall, marginBottom: 2 },
  msg: { fontSize: 16, lineHeight: 22, color: U.ink },
  when: { fontSize: 13, color: U.inkSoft, marginTop: 3, textAlign: 'right' },
  picked: { borderColor: U.siren },
  kept: { borderColor: U.lamp },
  card: { backgroundColor: '#fff', borderRadius: 12, borderWidth: 2, borderColor: U.line },
  cardText: { padding: 14, gap: 8 },
  cardPill: { paddingHorizontal: 14, paddingBottom: 14 },
  pill: { backgroundColor: U.siren, borderRadius: 12, minHeight: 44, minWidth: 88, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  pillKeep: { backgroundColor: U.lamp },
  pillText: { color: '#fff', fontFamily: F.head, fontSize: 19 },
  dark: { color: U.ink },
  full: { fontSize: 15, lineHeight: 21, color: U.siren, fontWeight: '600' },
  empty: { textAlign: 'center', color: U.inkSoft, fontSize: 16, marginTop: 40 },
  photos: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  photo: { borderWidth: 3, borderColor: 'transparent', borderRadius: 8 },
  photoOpen: { alignItems: 'center', gap: 8, paddingBottom: 8 },
  balance: { fontFamily: F.title, fontSize: 48, color: U.ink },
  bank: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, borderBottomWidth: 1, borderColor: U.line },
  amount: { fontSize: 17, fontWeight: '700', color: U.ink, fontVariant: ['tabular-nums'] },
});
