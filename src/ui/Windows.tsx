import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { ChairShape } from './Art';
import { Behind, Costume } from './Costumes';
import { useWorn, type YouLook } from './looks';
import { NATIVE } from './motion';
import { U } from './theme';

const SKIN = '#E2A884';
const HAIR = '#2B1B2E';

/** Someone caught in the light of their own phone. */
function Suspect({ body, hair, collar }: { body: string; hair: string; collar?: string }) {
  return (
    <G transform="translate(56 0)">
      <Path d="M-34 130 Q-34 86 0 82 Q34 86 34 130 Z" fill={body} />
      <Path d="M-8 70 H8 V86 Q0 94 -8 86 Z" fill="#C98C69" />
      {collar && <Path d="M-14 84 L0 100 L14 84 L10 80 L0 90 L-10 80 Z" fill={collar} />}
      <Ellipse cy={54} rx={20} ry={23} fill={SKIN} />
      <Path d={hair} fill={HAIR} />
      <Circle cx={-5} cy={52} r={4.6} fill="#fff" /><Circle cx={10} cy={52} r={4.6} fill="#fff" />
      <Circle cx={-3} cy={54} r={2.2} fill={U.ink} /><Circle cx={12} cy={54} r={2.2} fill={U.ink} />
      <Path d="M-11 43 L-2 41 M6 41 L15 43" stroke={HAIR} strokeWidth={2.6} strokeLinecap="round" />
      <Path d="M22 38 q5 8 0 11 q-5 -3 0 -11" fill="#7FC3FF" />
    </G>
  );
}

const PHONE = (
  <G transform="rotate(-8 78 104)">
    <Rect x={68} y={88} width={21} height={34} rx={4} fill={U.ink} /><Rect x={70.5} y={91} width={16} height={27} rx={2} fill="#BFF3FF" />
    <Path d="M62 108 Q70 102 78 107 L78 124 Q66 128 60 120 Z" fill={SKIN} />
  </G>
);

const ROOMS: Record<string, { wall: string; glow: string }> = {
  elevator: { wall: '#FFC72E', glow: '#FFE680' },
  wedding: { wall: '#FF8FA3', glow: '#FFC2CC' },
  car: { wall: '#5FD3E6', glow: '#B4F0F7' },
  office: { wall: '#FFA04D', glow: '#FFD0A1' },
};

function Person({ id, wear }: { id: string; wear?: YouLook }) {
  const worn = useWorn().you;
  const look = wear ?? worn;
  return (
    <>
      <Behind look={look} />
      {id === 'elevator' && (
        <>
          <Suspect body="#2D7F6B" hair="M-21 52 Q-24 36 -14 34 Q-16 46 -19 56 Z M21 52 Q24 36 14 34 Q16 46 19 56 Z" />
          <Path d="M44 66 Q58 58 72 66 Q58 71 44 66" fill={HAIR} />
        </>
      )}
      {id === 'wedding' && (
        <>
          <Suspect body={U.ink} collar="#fff" hair="M-21 50 Q-24 28 0 27 Q25 28 21 50 Q14 38 -2 40 Q-16 40 -21 50 Z" />
          <Path d="M46 90 L56 95 L66 90 V101 L56 96 L46 101 Z" fill={U.siren} />
        </>
      )}
      {id === 'car' && (
        <>
          <Suspect body="#FFFFFF" collar="#D9D8EE" hair="M-22 56 Q-27 26 2 26 Q26 28 21 50 L15 40 L9 48 L2 39 L-5 47 L-12 40 L-17 56 Z" />
        </>
      )}
      {id === 'office' && (
        <>
          <Suspect body="#F4F6FF" collar="#C9D2FF" hair="M-22 52 Q-22 24 6 26 Q24 28 21 50 Q18 40 4 38 Q-10 42 -22 52 Z" />
          <Path d="M52 94 H60 L63 126 L56 132 L49 126 Z" fill={U.siren} />
        </>
      )}
      <Costume look={look} />
      {PHONE}
    </>
  );
}

function Room({ id }: { id: string }) {
  const { wall, glow } = ROOMS[id] ?? ROOMS.elevator;
  return (
    <>
      <Rect width={160} height={130} fill={wall} />
      <Circle cx={80} cy={34} r={62} fill={glow} opacity={0.75} />
      {id === 'elevator' && (
        <>
          <ChairShape x={82} y={34} k={0.82} />
        </>
      )}
      {id === 'wedding' && (
        <>
          <Path d="M0 0 H160 V10 Q140 26 120 10 Q100 26 80 10 Q60 26 40 10 Q20 26 0 10 Z" fill="#fff" />
          <Path d="M104 78 Q90 128 106 130 H140 Q156 128 142 78 Z" fill="#8E1F3C" /><Path d="M101 78 Q123 68 145 78 L140 62 Q123 54 106 62 Z" fill="#6B142B" />
          <Path d="M102 79 Q123 89 144 79" stroke={U.lamp} strokeWidth={5} fill="none" />
          {[[123, 106, 12], [98, 122, 8], [147, 121, 8]].map(([x, y, r]) => <G key={x}><Circle cx={x} cy={y} r={r} fill={U.lamp} /><Circle cx={x} cy={y} r={r * 0.6} fill="none" stroke="#C98A00" strokeWidth={2} /></G>)}
        </>
      )}
      {id === 'car' && (
        <>
          <G transform="rotate(-20 118 74)">
            <Path d="M80 92 V74 L96 70 L107 52 H136 L147 70 L162 76 V92 Z" fill={U.siren} /><Path d="M103 70 L111 58 H120 V70 Z M125 58 H133 L140 70 H125 Z" fill="#DDF7FF" />
            <Circle cx={98} cy={92} r={8} fill={U.ink} />
          </G>
          <Path d="M66 100 Q78 90 90 100 T114 100 T138 100 T162 100 V130 H66 Z" fill="#1577B8" />
          <Path d="M100 114 q9 -7 18 0 M130 118 q8 -6 16 0" stroke="#9FE3FF" strokeWidth={3} fill="none" strokeLinecap="round" />
        </>
      )}
      {id === 'office' && (
        <>
          <Rect x={96} y={104} width={64} height={26} fill="#7A3B14" />
          <Path d="M108 46 H142 V66 Q142 88 125 88 Q108 88 108 66 Z" fill={U.lamp} /><Path d="M108 53 H97 Q97 72 110 73 M142 53 H153 Q153 72 140 73" stroke={U.lamp} strokeWidth={5} fill="none" />
          <Rect x={121} y={86} width={8} height={12} fill="#C98A00" /><Rect x={110} y={96} width={30} height={9} rx={2} fill={U.ink} />
          <Path d="M117 63 l6 7 l11 -14" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </>
  );
}

/** A lit window; its light comes on late, and the suspect behind it ducks now and then. */
export function CaseWindow({ id, order, still }: { id: string; order: number; still: boolean }) {
  const dark = useRef(new Animated.Value(still ? 0 : 1)).current;
  const duck = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (still) { dark.setValue(0); duck.setValue(0); return; }
    const to = (v: Animated.Value, toValue: number, duration: number) => Animated.timing(v, { toValue, duration, easing: Easing.inOut(Easing.quad), useNativeDriver: NATIVE });
    const light = Animated.sequence([Animated.delay(160 + order * 130), to(dark, 0.25, 60), to(dark, 0.8, 80), to(dark, 0, 160)]);
    const hide = Animated.loop(Animated.sequence([
      Animated.delay(2200 + order * 1300), to(duck, 0.12, 500), to(duck, 0, 500), Animated.delay(900),
      to(duck, 1, 170), Animated.delay(650), to(duck, 0.45, 260), Animated.delay(450), to(duck, 0, 220), Animated.delay(5200 - order * 900),
    ]));
    light.start();
    hide.start();
    return () => { light.stop(); hide.stop(); };
  }, [still]);
  const svg = { width: '100%', height: '100%', viewBox: '0 0 160 130', preserveAspectRatio: 'xMidYMin slice' } as const;
  return (
    <>
      <Svg {...svg}><Room id={id} /></Svg>
      <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ translateY: duck.interpolate({ inputRange: [0, 1], outputRange: [0, 74] }) }] }]}><Svg {...svg}><Person id={id} /></Svg></Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: U.night, opacity: dark }]} />
      <Svg {...svg} style={StyleSheet.absoluteFill}><Path d="M80 0 V22 M0 22 H160" stroke={U.ink} strokeWidth={4} /></Svg>
    </>
  );
}

/** The player at the door: the same face as in the window, sweating more as the officer grows surer. */
export function You({ id, size, nerves = 0, look }: { id: string; size: number; nerves?: 0 | 1 | 2; look?: YouLook }) {
  return (
    <Svg width={size} height={size} viewBox="8 2 98 98" style={{ borderRadius: 8 }}>
      <Room id={id} /><Person id={id} wear={look} />
      {nerves > 0 && <Path d="M36 44 q5 8 0 11 q-5 -3 0 -11 M84 58 q5 8 0 11 q-5 -3 0 -11" fill="#3E9BEA" />}
      {nerves > 1 && <Path d="M28 58 q6 9 0 13 q-6 -4 0 -13 M92 40 q6 9 0 13 q-6 -4 0 -13" fill="#3E9BEA" />}
    </Svg>
  );
}

export function CaseArt({ id, size }: { id: string; size: number }) {
  return <Svg width={size} height={size} viewBox="18 4 126 126" style={{ borderRadius: 6 }}><Room id={id} /><Person id={id} /></Svg>;
}
