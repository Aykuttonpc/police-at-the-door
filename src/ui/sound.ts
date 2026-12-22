import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import { AppState } from 'react-native';
import adim from '../../assets/sounds/adim.m4a';
import dokun from '../../assets/sounds/dokun.m4a';
import giris from '../../assets/sounds/muzik_giris.wav';
import ikna from '../../assets/sounds/ikna.m4a';
import mesaj from '../../assets/sounds/mesaj.m4a';
import sil from '../../assets/sounds/sil.m4a';
import son_iyi from '../../assets/sounds/son_iyi.m4a';
import son_kotu from '../../assets/sounds/son_kotu.m4a';
import sorgu from '../../assets/sounds/muzik_sorgu.wav';
import supheli from '../../assets/sounds/supheli.m4a';
import telefon from '../../assets/sounds/muzik_telefon.wav';
import zil from '../../assets/sounds/zil.m4a';

const EFFECTS = { adim, dokun, ikna, mesaj, sil, son_iyi, son_kotu, supheli, zil };
const MUSIC = { giris, telefon, sorgu };
export type Effect = keyof typeof EFFECTS;
export type Track = keyof typeof MUSIC;

const players = new Map<number, AudioPlayer>();
let on = true;
let track: Track | null = null;

let started = false;

export function startSound() {
  // Most iPhones stay on silent, so the game's own switch decides; the player's own music keeps running.
  setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'mixWithOthers', shouldPlayInBackground: false })
    .catch(() => {})
    .then(() => { started = true; refresh(); });
}

/** A phone that refuses to play a sound must not stop the game. */
const quietly = (run: () => void) => { try { run(); } catch {} };

function player(source: number) {
  let p = players.get(source);
  if (!p) players.set(source, (p = createAudioPlayer(source)));
  return p;
}

export function play(name: Effect) {
  if (!on || !started) return;
  quietly(() => {
    const p = player(EFFECTS[name]);
    p.volume = name === 'adim' ? 0.7 : 1;
    if (!p.currentTime) { p.play(); return; }
    // Rewinding is asynchronous; playing before it lands leaves a finished effect silent.
    p.seekTo(0).then(() => { if (on) p.play(); }).catch(() => {});
  });
}

// Settings can change or finish loading while the app is in the background; music must not start there.
function refresh(active = AppState.currentState !== 'background') {
  if (!started) return;
  for (const [name, source] of Object.entries(MUSIC)) {
    const wanted = on && active && name === track;
    quietly(() => {
      if (!wanted) { players.get(source)?.pause(); return; }
      const p = player(source);
      p.loop = true;
      p.volume = 0.75;
      p.play();
    });
  }
}

export function music(next: Track | null) {
  if (next !== track && next) quietly(() => { players.get(MUSIC[next])?.seekTo(0).catch(() => {}); });
  track = next;
  refresh();
}

export function setSound(value: boolean) {
  on = value;
  refresh();
}

AppState.addEventListener('change', (state) => refresh(state === 'active'));
