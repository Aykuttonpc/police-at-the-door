import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import { AppState } from 'react-native';
import step from '../../assets/sounds/step.m4a';
import tap from '../../assets/sounds/tap.m4a';
import menu from '../../assets/sounds/music_menu.wav';
import convinced from '../../assets/sounds/convinced.m4a';
import message from '../../assets/sounds/message.m4a';
import erase from '../../assets/sounds/erase.m4a';
import ending_good from '../../assets/sounds/ending_good.m4a';
import ending_bad from '../../assets/sounds/ending_bad.m4a';
import interrogation from '../../assets/sounds/music_interrogation.wav';
import suspicious from '../../assets/sounds/suspicious.m4a';
import phone from '../../assets/sounds/music_phone.wav';
import doorbell from '../../assets/sounds/doorbell.m4a';

const EFFECTS = { step, tap, convinced, message, erase, ending_good, ending_bad, suspicious, doorbell };
const MUSIC = { menu, phone, interrogation };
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
    p.volume = name === 'step' ? 0.7 : 1;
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
