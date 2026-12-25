import AsyncStorage from '@react-native-async-storage/async-storage';
import { BarlowCondensed_700Bold } from '@expo-google-fonts/barlow-condensed/700Bold';
import { BarlowCondensed_800ExtraBold } from '@expo-google-fonts/barlow-condensed/800ExtraBold';
import { useFonts } from 'expo-font';
import { getLocales } from 'expo-localization';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AppState, Platform, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { CASES } from './src/cases';
import { isOver, newPhone, newTalk } from './src/game/engine';
import { NEW_PURSE, leftOf, openPurse, restock, spend, today, type Lifeline } from './src/game/lifelines';
import { NO_PASS, isOpen, openPass } from './src/game/pass';
import { pack, unpack, type Saved } from './src/game/save';
import type { CaseFile, Talk } from './src/game/types';
import { isLang, pickLang, setCase, setLang, type Lang } from './src/i18n';
import { Daily } from './src/screens/Daily';
import { Duel } from './src/screens/Duel';
import { Ending } from './src/screens/Ending';
import { Interrogation } from './src/screens/Interrogation';
import { Intro } from './src/screens/Intro';
import { Menu } from './src/screens/Menu';
import { Phone } from './src/screens/Phone';
import { Wardrobe } from './src/screens/Wardrobe';
import { PHONES } from './src/ui/Phones';
import { SKIES } from './src/ui/Skies';
import { KINDS, LOOKS, NEW_CLOSET, SETS, Worn, dressed, openCloset, own, wear, wearSet, type Closet } from './src/ui/looks';
import { isNear, openRank, pointsOf, rankOf } from './src/ui/ranks';
import { finishDay, giftFor, isPerfect, NEW_DAILY, openDaily, playedOn, wins } from './src/ui/daily';
import { plan } from './src/ui/nudge';
import { askNudges, setNudges } from './src/ui/remind';
import { say, ShopContext, type Shop } from './src/ui/shop';
import { canOpen, grant, lookSku, openCases, PAID_CASES, setSku, type Paid, type Stock } from './src/ui/store';
import { buy, openTill, restore } from './src/ui/till';
import { Enter } from './src/ui/motion';
import { useBack } from './src/ui/back';
import { buzz } from './src/ui/buzz';
import { Crash } from './src/ui/Crash';
import { goodMoment } from './src/ui/review';
import { music, play, setSound, startSound } from './src/ui/sound';
import { U } from './src/ui/theme';

const LANG_KEY = 'language';
const SOUND_KEY = 'sound';
const CLOSET_KEY = 'closet';
const PURSE_KEY = 'lifelines';
const PASS_KEY = 'pass';
const CASES_KEY = 'cases';
const DAILY_KEY = 'daily';
const NUDGE_KEY = 'nudge';
const RANK_KEY = 'rank';
const RUN_KEY = 'unfinished';
const MUSIC = { menu: 'menu', intro: 'menu', phone: 'phone', talk: 'interrogation', end: null, duel: 'phone', daily: 'interrogation', wardrobe: 'menu' } as const;
const PLAYABLE = CASES.filter((c) => c.file);
// The first case keeps the key it was released with.
const storeKey = (id: string) => (id === 'elevator' ? 'endings' : `endings_${id}`);
// Phones carry the fonts inside the app; only the browser has to fetch them.
const WEB_FONTS: Record<string, number> = Platform.OS === 'web' ? { BarlowCondensed_700Bold, BarlowCondensed_800ExtraBold } : {};

export default function App() {
  return <Crash><Game /></Crash>;
}

function Game() {
  useFonts(WEB_FONTS);
  const [screen, setScreen] = useState<'menu' | 'intro' | 'phone' | 'talk' | 'end' | 'duel' | 'wardrobe' | 'daily'>('menu');
  const [caseId, setCaseId] = useState('elevator');
  const [timed, setTimed] = useState(true);
  const [phone, setPhone] = useState(newPhone);
  const [talk, setTalk] = useState<Talk>(newTalk);
  const [seen, setSeen] = useState<Record<string, string[]>>({});
  // The game in progress. A ref, because it changes every few seconds and only the menu draws it.
  const run = useRef<Saved | null>(null);
  const [half, setHalf] = useState<Saved | null>(null);
  const [lang, choose] = useState<Lang>(() => pickLang(getLocales()[0]?.languageCode));
  // The ref is what counts, because a payment can arrive between two drawings of the screen.
  const [stock, setStock] = useState<Stock>({ closet: NEW_CLOSET, cases: [], purse: NEW_PURSE, pass: NO_PASS });
  const held = useRef(stock);
  const [busy, setBusy] = useState<string | null>(null);
  const wanted = useRef<string | null>(null);
  const [tags, setTags] = useState<Shop['tags']>({});
  const [daily, setDaily] = useState(NEW_DAILY);
  const [gift, setGift] = useState<string | null>(null);
  const paidRank = useRef(0);
  const [risen, setRisen] = useState<{ gift: string | null } | null>(null);
  const [nudge, setNudge] = useState(false);
  const { closet: hung, purse, pass } = stock;
  const [sound, setSoundOn] = useState(true);
  const covered = isOpen(pass, Date.now());
  const closet = useMemo(() => dressed(hung, covered), [hung, covered]);
  const locked = PAID_CASES.filter((id) => !canOpen(id, stock.cases, covered));
  const entry = PLAYABLE.find((c) => c.id === caseId) ?? PLAYABLE[0];
  const file = entry.file as CaseFile;
  const found = seen[entry.id] ?? [];
  const novice = Object.values(seen).every((e) => e.length === 0);
  const rank = rankOf(pointsOf(seen, daily.stamps)), near = isNear(rank);
  const goHome = () => { setHalf(run.current); setScreen('menu'); };
  useBack(() => { if (screen === 'menu') return false; goHome(); });
  setLang(lang);
  setCase(entry.tr);

  useEffect(() => {
    for (const c of PLAYABLE) {
      AsyncStorage.getItem(storeKey(c.id))
        .then((raw) => { if (raw) setSeen((s) => ({ ...s, [c.id]: Object.keys(c.file!.endings).filter((e) => raw.split(',').includes(e)) })); })
        .catch(() => {});
    }
    AsyncStorage.getItem(RUN_KEY).then((raw) => {
      // A game started before this arrived has already replaced the saved one.
      if (!raw || run.current) return;
      const kept = unpack(raw, PLAYABLE.map((c) => c.file!));
      if (!kept) return AsyncStorage.removeItem(RUN_KEY);
      run.current = kept;
      setHalf(kept);
    }).catch(() => {});
    AsyncStorage.getItem(LANG_KEY).then((l) => { if (isLang(l)) choose(l); }).catch(() => {});
    AsyncStorage.getItem(SOUND_KEY).then((v) => { if (v === 'off') { setSoundOn(false); setSound(false); } }).catch(() => {});
    // Sound waits until the first screen is up, so it can't hold the launch.
    const timer = setTimeout(startSound, 1200);
    return () => clearTimeout(timer);
  }, []);
  // The till opens after the shelves are read, or an old save would overwrite a new purchase.
  useEffect(() => {
    let gone = false;
    let close = () => {};
    Promise.all([CLOSET_KEY, CASES_KEY, PURSE_KEY, PASS_KEY].map((k) => AsyncStorage.getItem(k))).then(([closet, cases, purse, pass]) => {
      if (gone) return;
      held.current = { closet: openCloset(closet), cases: openCases(cases), purse: openPurse(purse), pass: openPass(pass) };
      setStock(held.current);
      close = openTill({ onPaid: receive, onTags: setTags, onStop: (why) => { settle(); if (why !== 'cancelled') say[why](); } });
    }).catch(() => {});
    return () => { gone = true; close(); };
  }, []);
  useEffect(() => {
    AsyncStorage.getItem(DAILY_KEY).then((raw) => setDaily(openDaily(raw))).catch(() => {});
    AsyncStorage.getItem(RANK_KEY).then((raw) => { paidRank.current = Math.max(paidRank.current, openRank(raw)); }).catch(() => {});
    AsyncStorage.getItem(NUDGE_KEY).then((v) => setNudge(v === 'on')).catch(() => {});
  }, []);
  // Counted from the last visit, so nobody is called back to a game they just closed.
  useEffect(() => {
    if (!nudge) return;
    const again = () => { setNudges(plan(new Date(), near)).catch(() => {}); };
    again();
    const away = AppState.addEventListener('change', (to) => { if (to === 'background') again(); });
    return () => away.remove();
  }, [nudge, lang, near]);
  useEffect(() => { music(MUSIC[screen]); }, [screen]);

  const changeLang = (l: Lang) => { choose(l); AsyncStorage.setItem(LANG_KEY, l).catch(() => {}); };
  const store = (next: Stock) => {
    const was = held.current;
    held.current = next;
    setStock(next);
    const jobs: Promise<void>[] = [];
    if (next.closet !== was.closet) jobs.push(AsyncStorage.setItem(CLOSET_KEY, JSON.stringify(next.closet)));
    if (next.cases !== was.cases) jobs.push(AsyncStorage.setItem(CASES_KEY, next.cases.join(',')));
    if (next.purse !== was.purse) jobs.push(AsyncStorage.setItem(PURSE_KEY, JSON.stringify(next.purse)));
    if (next.pass !== was.pass) jobs.push(AsyncStorage.setItem(PASS_KEY, String(next.pass)));
    return Promise.all(jobs);
  };
  const dress = (c: Closet) => { store({ ...held.current, closet: c }).catch(() => {}); };
  const settle = () => { wanted.current = null; setBusy(null); };
  const receive = async (paid: Paid) => {
    let next = grant(held.current, paid);
    if (wanted.current === paid.sku) {
      // What was just paid for goes on at once. Restored things only return to the shop.
      const set = SETS.find((x) => setSku(x.id) === paid.sku);
      const kind = KINDS.find((k) => LOOKS[k].some((l) => lookSku(l.id) === paid.sku));
      if (set) next = { ...next, closet: wearSet(next.closet, set.outfit) };
      if (kind) next = { ...next, closet: wear(next.closet, kind, LOOKS[kind].find((l) => lookSku(l.id) === paid.sku)!.id) };
      settle();
      buzz('good');
    }
    await store(next);
  };
  /** A new rank brings one free look. */
  const climb = (points: number) => {
    const { step } = rankOf(points);
    if (step <= paidRank.current) return setRisen(null);
    paidRank.current = step;
    AsyncStorage.setItem(RANK_KEY, String(step)).catch(() => {});
    const won = giftFor(held.current.closet);
    if (won) dress(wear(own(held.current.closet, [won.id]), won.kind, won.id));
    setRisen({ gift: won ? LOOKS[won.kind].find((l) => l.id === won.id)!.name() : null });
  };
  const endDay = (marks: boolean[]) => {
    const next = finishDay(daily, marks);
    setDaily(next);
    AsyncStorage.setItem(DAILY_KEY, JSON.stringify(next)).catch(() => {});
    let { closet, purse } = held.current;
    if (isPerfect(marks)) purse = { ...purse, extra: purse.extra + 1 };
    const won = wins(next) ? giftFor(closet) : null;
    if (won) closet = wear(own(closet, [won.id]), won.kind, won.id);
    else if (wins(next)) purse = restock(purse);
    setGift(won ? LOOKS[won.kind].find((l) => l.id === won.id)!.name() : null);
    store({ ...held.current, closet, purse }).catch(() => {});
  };
  const remindMe = async (on: boolean) => {
    const ok = on && (await askNudges().catch(() => false));
    setNudge(ok);
    AsyncStorage.setItem(NUDGE_KEY, ok ? 'on' : 'off').catch(() => {});
    setNudges(ok ? plan(new Date(), near) : []).catch(() => {});
    if (on && !ok) say.quiet();
  };
  const purchase = (sku: string) => {
    if (wanted.current) return;
    wanted.current = sku;
    setBusy(sku);
    buzz('tap');
    // The store reports some failures only here and others only to the listener.
    buy(sku).catch(() => { if (wanted.current === sku) { settle(); say.failed(); } });
  };
  const bringBack = () => {
    if (wanted.current) return;
    wanted.current = 'restore';
    setBusy('restore');
    restore().then((n) => { settle(); say.restored(n); }, () => { settle(); say.failed(); });
  };
  const changeSound = (on: boolean) => { setSoundOn(on); setSound(on); AsyncStorage.setItem(SOUND_KEY, on ? 'on' : 'off').catch(() => {}); };
  const keep = (part: Partial<Saved>) => {
    if (!run.current) return;
    run.current = { ...run.current, ...part };
    AsyncStorage.setItem(RUN_KEY, pack(file, run.current)).catch(() => {});
  };
  const lifelines = {
    left: covered ? Infinity : leftOf(purse, today()),
    onLine: (line: Lifeline) => { keep({ line }); if (!covered) store({ ...held.current, purse: spend(held.current.purse, today()) }).catch(() => {}); },
    onMore: (sku: string) => purchase(sku),
  };
  const start = (withTimer: boolean) => {
    const fresh = newPhone();
    run.current = { caseId: entry.id, timed: withTimer, phone: fresh, elapsed: 0, replied: false, waiting: null, line: null, index: null, talk: newTalk() };
    keep({});
    setTimed(withTimer);
    setPhone(fresh);
    setScreen('phone');
  };
  const resume = () => {
    const kept = run.current;
    const of = PLAYABLE.find((c) => c.id === kept?.caseId);
    if (!kept || !of) return;
    setCaseId(of.id);
    if (locked.includes(of.id)) return setScreen('intro');
    setTimed(kept.timed);
    setPhone(kept.phone);
    if (kept.index === null) setScreen('phone');
    else if (isOver(of.file!, kept.talk, kept.index)) finish(kept.talk, of);
    else setScreen('talk');
  };
  const openCase = (id: string) => { setCaseId(id); setScreen('intro'); };
  const finish = (result: Talk, of = entry) => {
    const ending = of.file!.endingOf(result);
    const next = [...new Set([...(seen[of.id] ?? []), ending])];
    run.current = null;
    AsyncStorage.removeItem(RUN_KEY).catch(() => {});
    setTalk(result);
    climb(pointsOf({ ...seen, [of.id]: next }, daily.stamps));
    setSeen({ ...seen, [of.id]: next });
    AsyncStorage.setItem(storeKey(of.id), next.join(',')).catch(() => {});
    play(of.file!.endings[ending].bad ? 'ending_bad' : 'ending_good');
    setScreen('end');
    if (!of.file!.endings[ending].bad) goodMoment(() => !run.current);
  };

  return (
    <SafeAreaProvider>
      <Worn.Provider value={closet}>
      <ShopContext.Provider value={{ busy, tags, buy: purchase, restore: bringBack }}>
      <StatusBar style="light" />
      <SafeAreaView style={[s.root, screen === 'menu' && { backgroundColor: SKIES[closet.sky].base }, screen === 'phone' && { backgroundColor: PHONES[closet.phone].top }]}>
        <Enter key={screen === 'intro' ? entry.id : screen} from={screen === 'menu' ? 'fade' : screen === 'talk' || screen === 'end' ? 'pop' : 'right'} style={s.fill}>
        {screen === 'menu' && <Menu rank={rank} stamps={daily.stamps} played={playedOn(daily)} onDaily={() => setScreen('daily')} locked={locked} half={half} onResume={resume} seen={seen} onCase={openCase} onDuel={() => setScreen('duel')} onWardrobe={() => setScreen('wardrobe')} lang={lang} onLang={changeLang} sound={sound} onSound={changeSound} />}
        {screen === 'daily' && <Daily daily={daily} played={playedOn(daily)} gift={gift} nudge={nudge} onNudge={remindMe} onDone={endDay} onHome={goHome} />}
        {screen === 'intro' && <Intro key={entry.id} file={file} locked={locked.includes(entry.id)} found={found} onStart={start} onBack={goHome} />}
        {screen === 'phone' && <Phone file={file} timed={timed} novice={novice} onLeave={goHome} phone={phone} onChange={(p) => { setPhone(p); keep({ phone: p }); }}
          {...lifelines} line={run.current!.line} from={run.current!} onProgress={keep} onDone={() => { keep({ index: 0 }); setScreen('talk'); }} />}
        {screen === 'talk' && <Interrogation file={file} phone={phone} novice={novice} from={{ index: run.current!.index ?? 0, talk: run.current!.talk }} {...lifelines} line={run.current!.line} onProgress={keep} onLeave={goHome} onEnd={(r) => finish(r)} />}
        {screen === 'end' && <Ending rank={rank} up={risen !== null} gift={risen?.gift ?? null} file={file} talk={talk} found={found} onAgain={() => start(timed)} onHome={goHome} locked={locked} onCase={openCase} />}
        {screen === 'wardrobe' && <Wardrobe closet={closet} caseId={entry.id} left={lifelines.left} pass={covered ? pass : null} onChange={dress} onBack={() => setScreen('menu')} />}
        {screen === 'duel' && <Duel locked={locked} onCase={openCase} onHome={goHome} />}
        </Enter>
      </SafeAreaView>
      </ShopContext.Provider>
      </Worn.Provider>
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({ fill: { flex: 1 }, root: { flex: 1, backgroundColor: U.wall }, night: { backgroundColor: U.night } });
