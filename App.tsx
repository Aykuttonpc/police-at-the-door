import AsyncStorage from '@react-native-async-storage/async-storage';
import { BarlowCondensed_700Bold } from '@expo-google-fonts/barlow-condensed/700Bold';
import { BarlowCondensed_800ExtraBold } from '@expo-google-fonts/barlow-condensed/800ExtraBold';
import { useFonts } from 'expo-font';
import { getLocales } from 'expo-localization';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Platform, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { CASES } from './src/cases';
import { isOver, newPhone, newTalk } from './src/game/engine';
import { NEW_PURSE, leftOf, openPurse, restock, spend, today, type Lifeline, type Purse } from './src/game/lifelines';
import { NO_PASS, isOpen, monthFrom, openPass, type Pass } from './src/game/pass';
import { pack, unpack, type Saved } from './src/game/save';
import type { CaseFile, Talk } from './src/game/types';
import { isLang, pickLang, setCase, setLang, type Lang } from './src/i18n';
import { Duel } from './src/screens/Duel';
import { Ending } from './src/screens/Ending';
import { Interrogation } from './src/screens/Interrogation';
import { Intro } from './src/screens/Intro';
import { Menu } from './src/screens/Menu';
import { Phone } from './src/screens/Phone';
import { Wardrobe } from './src/screens/Wardrobe';
import { PHONES } from './src/ui/Phones';
import { SKIES } from './src/ui/Skies';
import { NEW_CLOSET, Worn, dressed, openCloset, type Closet } from './src/ui/looks';
import { Enter } from './src/ui/motion';
import { useBack } from './src/ui/back';
import { Crash } from './src/ui/Crash';
import { music, play, setSound, startSound } from './src/ui/sound';
import { U } from './src/ui/theme';

const LANG_KEY = 'language';
const SOUND_KEY = 'sound';
const CLOSET_KEY = 'closet';
const PURSE_KEY = 'lifelines';
const PASS_KEY = 'pass';
const RUN_KEY = 'unfinished';
const MUSIC = { menu: 'menu', intro: 'menu', phone: 'phone', talk: 'interrogation', end: null, duel: 'phone', wardrobe: 'menu' } as const;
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
  const [screen, setScreen] = useState<'menu' | 'intro' | 'phone' | 'talk' | 'end' | 'duel' | 'wardrobe'>('menu');
  const [caseId, setCaseId] = useState('elevator');
  const [timed, setTimed] = useState(true);
  const [phone, setPhone] = useState(newPhone);
  const [talk, setTalk] = useState<Talk>(newTalk);
  const [seen, setSeen] = useState<Record<string, string[]>>({});
  // The game in progress. A ref, because it changes every few seconds and only the menu draws it.
  const run = useRef<Saved | null>(null);
  const [half, setHalf] = useState<Saved | null>(null);
  const [lang, choose] = useState<Lang>(() => pickLang(getLocales()[0]?.languageCode));
  const [hung, setCloset] = useState<Closet>(NEW_CLOSET);
  const [pass, setPass] = useState<Pass>(NO_PASS);
  const [purse, setPurse] = useState<Purse>(NEW_PURSE);
  const [sound, setSoundOn] = useState(true);
  const covered = isOpen(pass, Date.now());
  const closet = useMemo(() => dressed(hung, covered), [hung, covered]);
  const entry = PLAYABLE.find((c) => c.id === caseId) ?? PLAYABLE[0];
  const file = entry.file as CaseFile;
  const found = seen[entry.id] ?? [];
  const novice = Object.values(seen).every((e) => e.length === 0);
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
    AsyncStorage.getItem(CLOSET_KEY).then((raw) => setCloset(openCloset(raw))).catch(() => {});
    AsyncStorage.getItem(PURSE_KEY).then((raw) => setPurse(openPurse(raw))).catch(() => {});
    AsyncStorage.getItem(PASS_KEY).then((raw) => setPass(openPass(raw))).catch(() => {});
    AsyncStorage.getItem(SOUND_KEY).then((v) => { if (v === 'off') { setSoundOn(false); setSound(false); } }).catch(() => {});
    // Sound waits until the first screen is up, so it can't hold the launch.
    const timer = setTimeout(startSound, 1200);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => { music(MUSIC[screen]); }, [screen]);

  const changeLang = (l: Lang) => { choose(l); AsyncStorage.setItem(LANG_KEY, l).catch(() => {}); };
  const dress = (c: Closet) => { setCloset(c); AsyncStorage.setItem(CLOSET_KEY, JSON.stringify(c)).catch(() => {}); };
  const changeSound = (on: boolean) => { setSoundOn(on); setSound(on); AsyncStorage.setItem(SOUND_KEY, on ? 'on' : 'off').catch(() => {}); };
  const keep = (part: Partial<Saved>) => {
    if (!run.current) return;
    run.current = { ...run.current, ...part };
    AsyncStorage.setItem(RUN_KEY, pack(file, run.current)).catch(() => {});
  };
  const fill = (p: Purse) => { setPurse(p); AsyncStorage.setItem(PURSE_KEY, JSON.stringify(p)).catch(() => {}); };
  const getPass = () => { const end = monthFrom(Date.now()); setPass(end); AsyncStorage.setItem(PASS_KEY, String(end)).catch(() => {}); };
  const lifelines = {
    left: covered ? Infinity : leftOf(purse, today()),
    onLine: (line: Lifeline) => { keep({ line }); if (!covered) fill(spend(purse, today())); },
    onMore: () => fill(restock(purse)),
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
    setSeen({ ...seen, [of.id]: next });
    AsyncStorage.setItem(storeKey(of.id), next.join(',')).catch(() => {});
    play(of.file!.endings[ending].bad ? 'ending_bad' : 'ending_good');
    setScreen('end');
  };

  return (
    <SafeAreaProvider>
      <Worn.Provider value={closet}>
      <StatusBar style="light" />
      <SafeAreaView style={[s.root, screen === 'menu' && { backgroundColor: SKIES[closet.sky].base }, screen === 'phone' && { backgroundColor: PHONES[closet.phone].top }]}>
        <Enter key={screen === 'intro' ? entry.id : screen} from={screen === 'menu' ? 'fade' : screen === 'talk' || screen === 'end' ? 'pop' : 'right'} style={s.fill}>
        {screen === 'menu' && <Menu half={half} onResume={resume} seen={seen} onCase={openCase} onDuel={() => setScreen('duel')} onWardrobe={() => setScreen('wardrobe')} lang={lang} onLang={changeLang} sound={sound} onSound={changeSound} />}
        {screen === 'intro' && <Intro key={entry.id} file={file} found={found} onStart={start} onBack={goHome} />}
        {screen === 'phone' && <Phone file={file} timed={timed} novice={novice} onLeave={goHome} phone={phone} onChange={(p) => { setPhone(p); keep({ phone: p }); }}
          {...lifelines} line={run.current!.line} from={run.current!} onProgress={keep} onDone={() => { keep({ index: 0 }); setScreen('talk'); }} />}
        {screen === 'talk' && <Interrogation file={file} phone={phone} novice={novice} from={{ index: run.current!.index ?? 0, talk: run.current!.talk }} {...lifelines} line={run.current!.line} onProgress={keep} onLeave={goHome} onEnd={(r) => finish(r)} />}
        {screen === 'end' && <Ending file={file} talk={talk} found={found} onAgain={() => start(timed)} onHome={goHome} onCase={openCase} />}
        {screen === 'wardrobe' && <Wardrobe closet={closet} caseId={entry.id} left={lifelines.left} onMore={lifelines.onMore} pass={covered ? pass : null} onPass={getPass} onChange={dress} onBack={() => setScreen('menu')} />}
        {screen === 'duel' && <Duel onHome={goHome} />}
        </Enter>
      </SafeAreaView>
      </Worn.Provider>
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({ fill: { flex: 1 }, root: { flex: 1, backgroundColor: U.wall }, night: { backgroundColor: U.night } });
