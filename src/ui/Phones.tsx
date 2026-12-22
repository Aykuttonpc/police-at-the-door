import type { ReactNode } from 'react';
import { Circle, ClipPath, Defs, Ellipse, G, Path, Rect } from 'react-native-svg';
import type { PhoneLook } from './looks';
import { U } from './theme';

/** `art` is drawn on 180 by 320. Its middle stays calm, because the clock and the icons sit there. */
type Theme = { wall: string; top: string; mine: string; accent: string; art: ReactNode };

const stars = (list: number[][], fill = '#fff') => list.map(([x, y, r]) => <Circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={fill} />);
const paw = (x: number, y: number, k: number) => (
  <G key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${k})`}><Ellipse cy={5} rx={8} ry={6.5} fill="#8E4FB8" /><Circle cx={-9} cy={-3} r={3.4} fill="#8E4FB8" /><Circle cx={-3} cy={-8} r={3.4} fill="#8E4FB8" /><Circle cx={4} cy={-8} r={3.4} fill="#8E4FB8" /><Circle cx={10} cy={-3} r={3.4} fill="#8E4FB8" /></G>
);
const pumpkin = (x: number, y: number, k: number, face: boolean) => (
  <G key={x} transform={`translate(${x} ${y}) scale(${k})`}>
    <Path d="M-3 -26 Q-4 -36 6 -38 L8 -33 Q3 -31 4 -25 Z" fill="#3F7A32" /><Ellipse cx={-15} rx={17} ry={24} fill="#E8730C" /><Ellipse cx={15} rx={17} ry={24} fill="#E8730C" /><Ellipse rx={15} ry={26} fill="#FF8A1F" />
    {face && <Path d="M-18 -6 L-11 -15 L-5 -6 Z M18 -6 L11 -15 L5 -6 Z M-19 6 L-11 9 L-6 5 L0 9 L6 5 L11 9 L19 6 Q12 20 0 20 Q-12 20 -19 6 Z" fill="#FFE14D" />}
  </G>
);

export const PHONES: Record<PhoneLook, Theme> = {
  plain: { wall: U.wall, top: U.deep, mine: U.mine, accent: U.lamp, art: null },
  candy: {
    wall: '#B3182B', top: '#7D0E1D', mine: '#FFD5DB', accent: '#FFFFFF',
    art: (
      <>
        {[-1, 0, 1, 2, 3, 4, 5].map((i) => <Path key={i} d={`M${i * 40 - 40} 0 h16 l-20 30 h-16 Z M${i * 40} 320 h16 l40 -60 h-16 Z`} fill="#fff" fillOpacity={0.9} />)}
        <Path d="M0 30 H180 V35 H0 Z M0 256 H180 V262 H0 Z" fill="#1E9E52" />
      </>
    ),
  },
  starship: {
    wall: '#150B3D', top: '#0A0524', mine: '#D9D0FF', accent: '#7DF0FF',
    art: (
      <>
        {stars([[20, 30, 1.6], [58, 14, 1], [150, 24, 1.8], [168, 90, 1.2], [10, 120, 1.4], [30, 210, 1], [160, 190, 1.6], [90, 20, 1.2], [14, 270, 1.6], [120, 250, 1]])}
        <Circle cx={150} cy={290} r={52} fill="#FF6FAE" /><Circle cx={134} cy={272} r={9} fill="#D94A8C" /><Circle cx={164} cy={296} r={6} fill="#D94A8C" /><Ellipse cx={150} cy={290} rx={80} ry={12} fill="none" stroke="#FFD23F" strokeWidth={5} transform="rotate(-16 150 290)" />
        <G transform="translate(30 262) rotate(28)"><Path d="M0 -34 Q13 -16 10 12 H-10 Q-13 -16 0 -34 Z" fill="#fff" /><Circle cy={-10} r={5} fill="#5A8CFF" /><Path d="M-10 0 L-19 16 H-9 Z M10 0 L19 16 H9 Z" fill={U.siren} /><Path d="M-7 14 L0 32 L7 14 Z" fill="#FF8A1F" /></G>
      </>
    ),
  },
  pumpkin: {
    wall: '#3B1D5E', top: '#241038', mine: '#FFDDB8', accent: '#FF9B3D',
    art: (
      <>
        <Circle cx={164} cy={13} r={24} fill="#FFE9B0" /><Path d="M20 30 q10 -10 14 0 q4 -10 14 0 q-8 -1 -9 6 q-5 -5 -10 0 q-1 -7 -9 -6 Z" fill="#160A26" /><Path d="M70 14 q7 -7 10 0 q3 -7 10 0 q-6 -1 -7 4 q-3 -3 -6 0 q-1 -5 -7 -4 Z" fill="#160A26" />
        <Path d="M0 296 Q90 276 180 296 V320 H0 Z" fill="#160A26" />{pumpkin(34, 284, 1, true)}{pumpkin(92, 296, 0.7, false)}{pumpkin(146, 282, 1.1, true)}
      </>
    ),
  },
  beach: {
    wall: '#0E7FA6', top: '#095A78', mine: '#C9F2F7', accent: '#FFE14D',
    art: (
      <>
        <Circle cx={164} cy={12} r={22} fill="#FFE14D" /><Path d="M0 238 q15 -10 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 V320 H0 Z" fill="#35B8D6" /><Path d="M0 272 Q90 250 180 272 V320 H0 Z" fill="#F5D48A" />
        <G transform="translate(42 284)"><Path d="M0 24 V-36" stroke="#8A5A2B" strokeWidth={4} /><Path d="M-34 -20 Q0 -56 34 -20 Z" fill={U.siren} /><Path d="M-12 -20 Q0 -50 12 -20 Z" fill="#fff" /></G>
        <Path d="M136 288 l5 10 11 1 -8 8 2 11 -10 -5 -10 5 2 -11 -8 -8 11 -1 Z" fill="#FF8A5C" />
      </>
    ),
  },
  film: {
    wall: '#5A3F2B', top: '#33231A', mine: '#F0DFC2', accent: '#FFD9A0',
    art: (
      <>
        <Path d="M30 34 L150 26 L104 292 L26 276 Z" stroke={U.siren} strokeWidth={2} fill="none" />
        <Path d="M10 14 h42 v34 h-42 Z" fill="#fff" transform="rotate(-6 30 30)" /><Path d="M15 19 h32 v20 h-32 Z" fill="#3B3F5C" transform="rotate(-6 30 30)" /><Path d="M128 10 h42 v34 h-42 Z" fill="#F5E27A" transform="rotate(5 150 26)" /><Path d="M134 20 h28 M134 28 h22" stroke="#5A3F2B" strokeWidth={2.5} transform="rotate(5 150 26)" />
        <Path d="M6 262 h42 v34 h-42 Z" fill="#fff" transform="rotate(5 26 278)" /><Circle cx={27} cy={278} r={9} fill="#8C6A4A" /><Path d="M82 276 h46 v32 h-46 Z" fill="#fff" transform="rotate(-4 104 292)" /><Path d="M96 284 q0 -5 7 -5 q8 0 7 6 q-1 4 -6 5 v4 M104 301 v1" stroke={U.siren} strokeWidth={4} fill="none" strokeLinecap="round" />
        {stars([[30, 34, 3.4], [150, 26, 3.4], [104, 282, 3.4], [26, 268, 3.4]], U.siren)}
      </>
    ),
  },
  gold: {
    wall: '#9A6A08', top: '#6B4703', mine: '#FFF0B8', accent: '#FFE68A',
    art: (
      <>
        <Path d="M0 0 H64 L0 110 Z M180 320 H110 L180 200 Z" fill="#D9A520" /><Path d="M64 0 H84 L0 144 V110 Z M110 320 H94 L180 172 V200 Z" fill="#FFE68A" />
        {[[150, 40, 1], [28, 250, 1.2], [52, 288, 0.8]].map(([x, y, k]) => <G key={x} transform={`translate(${x} ${y}) scale(${k})`}><Path d="M-16 -6 L-9 -15 H9 L16 -6 L0 16 Z" fill="#E8FBFF" /><Path d="M-16 -6 H16 L0 16 Z" fill="#A8E6F5" /><Path d="M-6 -6 L0 16 L6 -6 Z" fill="#D2F4FC" /></G>)}
      </>
    ),
  },
  cracked: {
    wall: '#2B3140', top: '#171B26', mine: '#DCE3F0', accent: '#FFFFFF',
    art: (
      <>
        <Path d="M180 0 H112 L128 34 L108 58 L142 66 L150 100 L180 92 Z" fill="#3A4256" />
        <Path d="M142 42 L112 0 M142 42 L180 14 M142 42 L180 74 M142 42 L150 112 L134 150 M142 42 L100 66 L70 60 M142 42 L98 28 L60 0 M118 21 L98 28 L108 60 L144 70 L164 58 L166 25 L128 21 M84 16 L74 60 M150 112 L180 128" stroke="#E6ECF8" strokeWidth={1.6} fill="none" strokeLinejoin="round" />
        <Path d="M0 300 L34 278 L60 320 M34 278 L22 240 L0 232 M34 278 L78 262" stroke="#E6ECF8" strokeWidth={1.4} fill="none" /><Circle cx={142} cy={42} r={5} fill="#fff" />
      </>
    ),
  },
  cat: {
    wall: '#6B2F94', top: '#4A1C69', mine: '#F3D9FF', accent: '#FFB8E0',
    art: (
      <>
        {paw(24, 36, 1)}{paw(150, 22, 0.8)}{paw(162, 112, 0.9)}{paw(14, 178, 0.8)}
        <Path d="M46 320 Q40 262 58 252 L56 226 L76 242 H104 L124 226 L122 252 Q140 262 134 320 Z" fill="#1D0F2B" /><Ellipse cx={76} cy={262} rx={8} ry={9} fill="#FFE14D" /><Ellipse cx={104} cy={262} rx={8} ry={9} fill="#FFE14D" /><Path d="M76 254 V270 M104 254 V270" stroke="#1D0F2B" strokeWidth={3.5} />
        <Path d="M86 274 H94 L90 279 Z" fill="#FFB8E0" /><Path d="M50 274 L68 276 M50 284 L68 281 M130 274 L112 276 M130 284 L112 281" stroke="#fff" strokeWidth={1.8} />
      </>
    ),
  },
  terminal: {
    wall: '#04200F', top: '#021208', mine: '#C8F7CF', accent: '#4BFF87',
    art: (
      <>
        {Array.from({ length: 12 }, (_, i) => { const x = 8 + i * 15; const n = 3 + ((i * 7) % 5); return <Path key={i} d={`M${x} ${4 + ((i * 13) % 20)} v${n * 9} M${x} ${318 - ((i * 11) % 24)} v${-((i * 5) % 6 + 2) * 9}`} stroke="#1FA855" strokeWidth={5} strokeDasharray="6 3" />; })}
        <Path d="M10 220 l8 6 l-8 6 M24 233 h12" stroke="#4BFF87" strokeWidth={2.6} fill="none" />
      </>
    ),
  },
};

const APPS = ['#33C46B', '#FF8A5C', '#FFD23F', '#D9203A', '#5AA0FF'];
/** A small phone with the theme on it, 78 wide and 138 high. */
export function MiniPhone({ look }: { look: PhoneLook }) {
  const { wall, top, accent, art } = PHONES[look];
  return (
    <>
      <Rect x={-3} y={-5} width={78} height={138} rx={11} fill={U.ink} />
      <Rect width={72} height={128} rx={7} fill={wall} />
      <Defs><ClipPath id="miniphone"><Rect width={72} height={128} rx={7} /></ClipPath></Defs>
      <G clipPath="url(#miniphone)"><G transform="scale(.4)">{art}</G></G>
      <Path d="M7 0 H65 Q72 0 72 7 V11 H0 V7 Q0 0 7 0 Z" fill={top} /><Rect x={18} y={24} width={36} height={13} rx={3} fill="#fff" /><Rect x={26} y={41} width={20} height={3} rx={1.5} fill={accent} />
      {APPS.map((fill, i) => <Rect key={fill} x={10 + (i % 3) * 19 + (i > 2 ? 9.5 : 0)} y={53 + (i > 2 ? 20 : 0)} width={14} height={14} rx={4} fill={fill} />)}
    </>
  );
}
