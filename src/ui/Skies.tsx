import { useEffect, useRef, type ReactNode } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import type { SkyLook } from './looks';
import { NATIVE } from './motion';
import { U } from './theme';

/** Drawn on 360 by 200, dark on the left where the title stands. `fall` drifts down in front of `back`. */
type Sky = { base: string; back: ReactNode; fall?: ReactNode; seconds?: number };

const dots = (list: number[][], fill = '#fff') => list.map(([x, y, r]) => <Circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={fill} />);
const STARS = [[24, 20, 1.2], [70, 60, 1], [118, 14, 1.4], [172, 40, 1], [214, 18, 1.3], [262, 58, 1.1], [310, 22, 1.5], [342, 84, 1], [238, 96, 1.2], [188, 120, 1], [40, 130, 1.1], [96, 160, 1], [322, 140, 1.3], [276, 170, 1]];
const FLAKES = [[18, 12, 3], [62, 52, 2], [104, 90, 3], [146, 24, 2.4], [190, 70, 3.2], [232, 30, 2], [270, 108, 3], [312, 60, 2.6], [344, 16, 3], [36, 150, 2.6], [84, 186, 3], [160, 146, 2], [214, 170, 3], [292, 182, 2.4], [336, 134, 2]];
const palm = (x: number, y: number, k: number) => (
  <G key={x} transform={`translate(${x} ${y}) scale(${k})`} >
    <Path d="M0 0 Q-8 -50 6 -88 L12 -86 Q2 -50 10 0 Z" fill="#1B0B33" />
    <Path d="M9 -86 Q-16 -112 -40 -84 Q-16 -96 9 -86 Q-22 -86 -30 -58 Q-14 -78 9 -86 Q34 -112 56 -84 Q34 -96 9 -86 Q40 -86 46 -58 Q32 -78 9 -86 Q4 -116 28 -122 Q14 -106 9 -86 Z" fill="#1B0B33" />
  </G>
);
const bat = (x: number, y: number, k: number) => <Path key={x} transform={`translate(${x} ${y}) scale(${k})`} d="M-22 0 q10 -12 16 -3 l2 -6 l4 4 l4 -4 l2 6 q6 -9 16 3 q-9 -2 -11 6 q-6 -5 -11 2 q-5 -7 -11 -2 q-2 -8 -11 -6 Z" fill="#0B0620" />;
const burst = (x: number, y: number, r: number, color: string) => (
  <G key={x}>{Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; const p = (q: number) => `${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; return <Path key={i} d={`M${p(r * 0.35)} L${p(r)}`} stroke={i % 2 ? color : '#fff'} strokeWidth={2.6} strokeLinecap="round" />; })}</G>
);
const bill = (x: number, y: number, a: number) => <G key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${a})`}><Rect x={-13} y={-7} width={26} height={14} rx={1.5} fill="#4FB36A" /><Rect x={-10.5} y={-4.5} width={21} height={9} fill="none" stroke="#D8F5DE" strokeWidth={1.2} /><Circle r={3} fill="#D8F5DE" /></G>;
const cat = (x: number, y: number, k: number) => (
  <G key={x} transform={`translate(${x} ${y}) scale(${k})`}>
    <Path d="M-12 0 Q-16 -22 -4 -28 L-10 -34 L-9 -48 L-2 -42 H8 L15 -48 L16 -34 Q16 -28 11 -27 Q18 -14 14 0 Z" fill="#070A2C" /><Path d="M13 -2 Q34 0 30 -20 Q28 -28 34 -30" stroke="#070A2C" strokeWidth={5} fill="none" strokeLinecap="round" />
    <Circle cx={-1} cy={-35} r={2.6} fill={U.lamp} /><Circle cx={9} cy={-35} r={2.6} fill={U.lamp} />
  </G>
);

export const SKIES: Record<SkyLook, Sky> = {
  clear: { base: U.night, back: null },
  snow: { base: '#142463', back: <><Circle cx={306} cy={52} r={24} fill="#E8F0FF" /><Path d="M0 200 V178 Q60 160 120 176 T250 174 T360 168 V200 Z" fill="#8FA6E8" /></>, fall: dots(FLAKES), seconds: 9 },
  planets: {
    base: '#1A0A40',
    back: (
      <>
        {dots(STARS)}<Circle cx={296} cy={74} r={36} fill="#FF7A59" /><Path d="M262 64 Q296 78 331 62 M264 86 Q296 98 329 84" stroke="#D9503A" strokeWidth={6} fill="none" /><Ellipse cx={296} cy={74} rx={62} ry={11} fill="none" stroke="#FFD23F" strokeWidth={5} transform="rotate(-18 296 74)" />
        <Circle cx={204} cy={36} r={12} fill="#7DF0C8" /><Circle cx={344} cy={150} r={20} fill="#5A8CFF" /><Circle cx={338} cy={144} r={5} fill="#3A66D0" />
      </>
    ),
  },
  bats: { base: '#241044', back: <><Circle cx={290} cy={80} r={50} fill="#FFE2A0" /><Circle cx={274} cy={64} r={8} fill="#F2CB7A" /><Circle cx={306} cy={98} r={11} fill="#F2CB7A" /><Circle cx={300} cy={56} r={5} fill="#F2CB7A" />{bat(284, 86, 1.3)}{bat(326, 48, 0.8)}{bat(222, 48, 0.9)}{bat(238, 118, 0.6)}</> },
  sunset: {
    base: '#3A1259',
    back: <><Path d="M0 90 H360 V200 H0 Z" fill="#7A1F66" /><Path d="M0 130 H360 V200 H0 Z" fill="#B5305E" /><Path d="M0 164 H360 V200 H0 Z" fill="#E0523F" /><Circle cx={262} cy={150} r={44} fill="#FFC72E" /><Path d="M214 146 H310 V152 H214 Z M214 164 H310 V172 H214 Z" fill="#E0523F" />{palm(322, 204, 1.25)}{palm(206, 204, 0.8)}</>,
  },
  rain: {
    base: '#101830',
    back: <><Path d="M184 44 Q186 24 210 26 Q222 8 246 16 Q266 6 282 22 Q312 16 316 40 Q340 42 336 60 H190 Q176 58 184 44 Z" fill="#3A4670" /><Path d="M272 60 L250 104 H266 L254 144 L294 90 H276 L290 60 Z" fill={U.lamp} /></>,
    fall: FLAKES.map(([x, y]) => <Path key={`${x}-${y}`} d={`M${x} ${y} l-5 18 M${(x + 24) % 360} ${(y + 60) % 180} l-5 18`} stroke="#8FB4FF" strokeWidth={2} strokeLinecap="round" />), seconds: 1.3,
  },
  fireworks: { base: '#12093A', back: <>{dots(STARS.slice(0, 6))}{burst(290, 62, 42, '#FF5D8F')}{burst(206, 40, 26, U.lamp)}{burst(332, 142, 26, '#7DF0FF')}{burst(222, 128, 20, '#8CFF9E')}</> },
  aurora: {
    base: '#071C3A',
    back: <>{dots(STARS)}<Path d="M120 200 Q150 120 220 110 Q300 100 360 20 V84 Q310 140 236 150 Q176 160 160 200 Z" fill="#2FE0A0" opacity={0.55} /><Path d="M180 200 Q206 150 262 142 Q320 132 360 84 V120 Q330 160 276 168 Q226 176 214 200 Z" fill="#7A7CFF" opacity={0.6} /><Path d="M100 160 Q160 90 230 84 Q300 74 344 0 H360 V20 Q300 100 220 110 Q150 120 110 190 Z" fill="#B6FFD0" opacity={0.35} /></>,
  },
  cash: { base: '#0C2A38', back: <>{dots(STARS.slice(0, 8))}</>, fall: FLAKES.map(([x, y], i) => bill(x, y, (i * 47) % 180 - 90)), seconds: 7 },
  cats: { base: '#1B2270', back: <><Circle cx={300} cy={60} r={36} fill="#FFF0B8" />{dots(STARS.slice(0, 9))}{cat(206, 200, 1)}{cat(262, 200, 1.35)}{cat(330, 200, 0.9)}</> },
};

function Falling({ children, seconds }: { children: ReactNode; seconds: number }) {
  const y = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.timing(y, { toValue: 1, duration: seconds * 1000, easing: Easing.linear, useNativeDriver: NATIVE }));
    loop.start();
    return () => loop.stop();
  }, [seconds]);
  // Two copies follow each other, so the seam never shows.
  return (
    <Animated.View style={[s.double, { transform: [{ translateY: y.interpolate({ inputRange: [0, 1], outputRange: ['-50%', '0%'] }) }] }]}>
      {[0, 1].map((i) => <Svg key={i} width="100%" height="50%" viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice">{children}</Svg>)}
    </Animated.View>
  );
}

/** Fills whatever holds it, behind the title of the menu. */
export function NightSky({ look, still }: { look: SkyLook; still: boolean }) {
  const sky = SKIES[look];
  return (
    <View style={[StyleSheet.absoluteFill, s.sky, { backgroundColor: sky.base }]}>
      <Svg width="100%" height="100%" viewBox="0 0 360 200" preserveAspectRatio="xMaxYMax slice">{sky.back}{still && sky.fall}</Svg>
      {sky.fall && !still && <View style={StyleSheet.absoluteFill}><Falling seconds={sky.seconds ?? 8}>{sky.fall}</Falling></View>}
    </View>
  );
}

const s = StyleSheet.create({ sky: { overflow: 'hidden', pointerEvents: 'none' }, double: { width: '100%', height: '200%' } });
