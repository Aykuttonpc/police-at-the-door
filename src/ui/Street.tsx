import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { NATIVE } from './motion';
import { U } from './theme';

const BEAT = 900;

/** Two lamps taking turns, slow enough not to bother anyone sensitive to flashes. */
export function useSiren(still: boolean) {
  const beat = useRef(new Animated.Value(0.5)).current;
  useEffect(() => {
    if (still) { beat.setValue(0.5); return; }
    const to = (toValue: number) => Animated.timing(beat, { toValue, duration: BEAT, useNativeDriver: NATIVE });
    const loop = Animated.loop(Animated.sequence([to(1), to(0)]));
    loop.start();
    return () => loop.stop();
  }, [beat, still]);
  return { red: beat, blue: beat.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }) };
}
type Siren = ReturnType<typeof useSiren>;

function Wash({ color, id, d }: { color: string; id: string; d: string }) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
      <Defs><LinearGradient id={id} x1="0" y1="1" x2="0" y2="0"><Stop offset="0" stopColor={color} stopOpacity={0.95} /><Stop offset="1" stopColor={color} stopOpacity={0} /></LinearGradient></Defs>
      <Path d={d} fill={`url(#${id})`} />
    </Svg>
  );
}

/** The light the patrol car throws up the front of the building. */
export function SirenWash({ red, blue }: Siren) {
  return (
    <View style={[StyleSheet.absoluteFill, s.still]}>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: red }]}><Wash id="kirmizi" color={U.siren} d="M18 100 L0 62 V0 H52 L30 100 Z" /></Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: blue }]}><Wash id="mavi" color="#4FA3FF" d="M24 100 L46 0 H100 V72 L36 100 Z" /></Animated.View>
    </View>
  );
}

/** The bricks, the drainpipe and the ledge behind the windows. */
export function Facade() {
  const bricks = [[6, 40], [150, 14], [168, 22], [330, 60], [12, 150], [172, 168], [322, 176], [340, 184], [8, 262], [164, 280], [330, 300], [150, 344], [20, 356]];
  return (
    <View style={[StyleSheet.absoluteFill, s.still]}>
      <Svg width="100%" height="100%" viewBox="0 0 360 380" preserveAspectRatio="none">
        <Rect width={360} height={380} fill={U.wall} />
        {bricks.map(([x, y]) => <Path key={`${x}-${y}`} d={`M${x} ${y} h16 v7 h-16 Z M${x + 9} ${y + 10} h16 v7 h-16 Z`} fill="#3D51E3" />)}
      </Svg>
    </View>
  );
}

export function Skyline() {
  return (
    <Svg width="100%" height={34} viewBox="0 0 360 34" preserveAspectRatio="none">
      <Path d="M262 26 V4 M250 9 H274 M255 15 H269" stroke={U.edge} strokeWidth={2.5} />
      <Path d="M40 26 V12 H78 V26 Z" fill="#1B2A9E" /><Path d="M36 12 H82 V8 H36 Z" fill={U.edge} />
      <Rect y={24} width={360} height={10} fill={U.edge} />
    </Svg>
  );
}

function Lamp({ x, color }: { x: number; color: string }) {
  return <Svg width="100%" height="100%" viewBox="0 0 360 112"><Circle cx={x} cy={28} r={20} fill={color} opacity={0.35} /><Rect x={x - 11} y={22} width={22} height={11} rx={3} fill={color} /></Svg>;
}

/** The pavement: the front door, the officer on her way in, and the car she left running. */
export function Street({ red, blue, still }: Siren & { still: boolean }) {
  const drive = useRef(new Animated.Value(still ? 1 : 0)).current;
  useEffect(() => {
    if (still) { drive.setValue(1); return; }
    const run = Animated.timing(drive, { toValue: 1, duration: 1100, delay: 250, easing: Easing.out(Easing.cubic), useNativeDriver: NATIVE });
    run.start();
    return () => run.stop();
  }, [still]);
  return (
    <View style={s.street}>
      <Svg width="100%" height="100%" viewBox="0 0 360 112">
        <Rect width={360} height={92} fill={U.wall} /><Rect y={92} width={360} height={20} fill={U.night} /><Rect y={88} width={360} height={6} fill={U.edge} />
        <Path d="M262 88 V12 H334 V88 Z" fill={U.ink} /><Path d="M268 88 V18 H328 V88 Z" fill={U.lamp} /><Path d="M298 18 V88" stroke={U.ink} strokeWidth={4} />
        <Path d="M252 12 H344 V4 H252 Z" fill={U.siren} />
        <Path d="M268 88 H328 L300 96 H196 Z" fill={U.lamp} opacity={0.5} />
        <G transform="translate(236 90)">
          <Ellipse cy={1} rx={18} ry={3} fill={U.ink} opacity={0.5} />
          <Path d="M-9 0 L-6 -24 H6 L10 0 H3 L0 -16 L-3 0 Z" fill={U.ink} />
          <Path d="M-11 -22 Q-12 -46 0 -47 Q12 -46 11 -22 Z" fill="#101A6B" stroke={U.edge} strokeWidth={1.5} />
          <Path d="M6 -40 L20 -34 L19 -29 L5 -32 Z" fill="#101A6B" stroke={U.edge} strokeWidth={1.5} />
          <Circle cx={1} cy={-55} r={8.5} fill="#E2A884" /><Path d="M-10 -57 Q-9 -69 2 -68 Q12 -67 11 -58 L15 -56 L-9 -56 Z" fill="#101A6B" stroke={U.edge} strokeWidth={1.2} />
          <Circle cx={5} cy={-62} r={2} fill={U.lamp} /><Path d="M-9 -55 Q-11 -46 -5 -46 L-4 -54 Z" fill="#2B1B2E" />
        </G>
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ translateX: drive.interpolate({ inputRange: [0, 1], outputRange: [-320, 0] }) }] }]}>
        <Svg width="100%" height="100%" viewBox="0 0 360 112" style={StyleSheet.absoluteFill}>
        <Ellipse cx={104} cy={97} rx={92} ry={5} fill={U.ink} opacity={0.6} />
        <Path d="M16 84 V62 Q18 55 30 54 L52 52 L70 34 Q73 32 78 32 H124 Q130 32 134 36 L150 53 L182 58 Q192 60 192 70 V84 Z" fill="#fff" />
        <Path d="M16 66 H192 V84 H16 Z" fill="#101A6B" /><Path d="M16 66 H192 V70 H16 Z" fill={U.siren} />
        <Path d="M61 52 L76 38 H98 V52 Z M104 38 H123 Q127 38 129 41 L140 52 H104 Z" fill="#8FB4FF" />
        <Path d="M101 54 V84" stroke="#C9D2FF" strokeWidth={2} /><Rect x={184} y={62} width={8} height={7} rx={2} fill={U.lamp} /><Rect x={16} y={60} width={6} height={8} rx={2} fill={U.siren} />
        <Rect x={78} y={31} width={48} height={4} fill={U.ink} />
        {[52, 156].map((x) => <G key={x}><Circle cx={x} cy={85} r={14} fill={U.ink} /><Circle cx={x} cy={85} r={6} fill={U.haze} /></G>)}
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: red }]}><Lamp x={90} color="#FF4A5E" /></Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: blue }]}><Lamp x={114} color="#7CC0FF" /></Animated.View>
      </Animated.View>
    </View>
  );
}

const s = StyleSheet.create({ still: { pointerEvents: 'none' }, street: { overflow: 'hidden', width: '100%', aspectRatio: 360 / 112 } });
