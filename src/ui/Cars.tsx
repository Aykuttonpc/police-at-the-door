import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import type { CarLook } from './looks';
import { U } from './theme';

const GLASS = '#8FB4FF';
const wheels = (xs: number[], r = 14, y = 85) => xs.map((x) => <G key={x}><Circle cx={x} cy={y} r={r} fill={U.ink} /><Circle cx={x} cy={y} r={r * 0.43} fill={U.haze} /></G>);

/** Every car drives in from the left, stands on y = 99 and stays between x = 8 and 200. */
const CARS: Record<CarLook, { lamps: [number, number, number]; body: ReactNode }> = {
  patrol: {
    lamps: [90, 114, 28],
    body: (
      <>
        <Path d="M16 84 V62 Q18 55 30 54 L52 52 L70 34 Q73 32 78 32 H124 Q130 32 134 36 L150 53 L182 58 Q192 60 192 70 V84 Z" fill="#fff" />
        <Path d="M16 66 H192 V84 H16 Z" fill="#101A6B" /><Path d="M16 66 H192 V70 H16 Z" fill={U.siren} />
        <Path d="M61 52 L76 38 H98 V52 Z M104 38 H123 Q127 38 129 41 L140 52 H104 Z" fill={GLASS} />
        <Path d="M101 54 V84" stroke="#C9D2FF" strokeWidth={2} /><Rect x={184} y={62} width={8} height={7} rx={2} fill={U.lamp} /><Rect x={16} y={60} width={6} height={8} rx={2} fill={U.siren} />
        <Rect x={78} y={31} width={48} height={4} fill={U.ink} />{wheels([52, 156])}
      </>
    ),
  },
  sleigh: {
    lamps: [150, 172, 32],
    body: (
      <>
        <Path d="M22 96 H176 Q198 96 196 78 Q194 70 186 74" stroke={U.lamp} strokeWidth={5} fill="none" strokeLinecap="round" /><Path d="M52 80 V96 M142 80 V96" stroke={U.lamp} strokeWidth={5} />
        <Circle cx={54} cy={34} r={20} fill="#8A5A2B" /><Path d="M44 18 Q54 6 64 18 Z" fill="#8A5A2B" /><Path d="M42 20 H66" stroke={U.lamp} strokeWidth={4} />
        <Rect x={76} y={26} width={26} height={24} fill="#1E9E52" /><Path d="M89 26 V50 M76 37 H102" stroke="#fff" strokeWidth={4} />
        <Path d="M14 40 Q8 30 20 28 Q32 30 34 46 Q60 54 100 50 Q132 46 138 36 H184 Q178 82 146 84 H52 Q20 82 14 40 Z" fill={U.siren} />
        <Path d="M30 60 Q80 72 170 58" stroke={U.lamp} strokeWidth={4} fill="none" /><Path d="M138 36 H184 V42 H136 Z" fill="#fff" />
        <Rect x={138} y={34} width={46} height={4} fill={U.ink} />
      </>
    ),
  },
  ufo: {
    lamps: [92, 116, 18],
    body: (
      <>
        <Path d="M74 74 H134 L162 100 H46 Z" fill="#B8FF9E" opacity={0.55} />
        <Path d="M66 52 Q68 20 104 20 Q140 20 142 52 Z" fill="#BFF3FF" /><Path d="M96 52 Q94 36 104 34 Q114 36 112 52 Z" fill="#7BDB62" /><Circle cx={100} cy={42} r={2.4} fill={U.ink} /><Circle cx={108} cy={42} r={2.4} fill={U.ink} />
        <Ellipse cx={104} cy={62} rx={94} ry={18} fill="#A9B6E8" /><Ellipse cx={104} cy={56} rx={94} ry={14} fill="#E6EBFF" /><Path d="M66 52 Q104 62 142 52 Q104 70 66 52 Z" fill="#6F83FF" />
        {[34, 62, 104, 146, 174].map((x, i) => <Circle key={x} cx={x} cy={i % 4 === 0 ? 62 : i === 2 ? 70 : 67} r={5} fill={i % 2 ? U.siren : U.lamp} />)}
      </>
    ),
  },
  hearse: {
    lamps: [134, 156, 24],
    body: (
      <>
        <Path d="M12 84 V38 Q14 28 26 28 H150 L168 52 L186 56 Q196 58 196 68 V84 Z" fill="#241638" /><Path d="M12 70 H196 V74 H12 Z" fill="#FF8A1F" />
        <Path d="M24 36 H108 V58 H24 Z" fill="#6A3FA0" /><Path d="M34 58 V50 L42 44 H84 L94 50 V58 Z" fill="#A9693A" /><Path d="M60 48 V56 M56 51 H64" stroke={U.lamp} strokeWidth={2.4} />
        <Path d="M24 36 Q34 50 24 58 Z M108 36 Q98 50 108 58 Z" fill={U.siren} /><Path d="M118 36 H146 L158 54 H118 Z" fill={GLASS} />
        <Rect x={122} y={26} width={44} height={4} fill="#FF8A1F" /><Rect x={188} y={60} width={8} height={7} rx={2} fill={U.lamp} />{wheels([46, 160])}
      </>
    ),
  },
  icecream: {
    lamps: [128, 150, 18],
    body: (
      <>
        <Path d="M14 84 V28 Q14 22 22 22 H156 L178 52 L192 56 Q198 58 198 66 V84 Z" fill="#FFF3F6" /><Path d="M14 70 H198 V84 H14 Z" fill="#FF8FA3" />
        <Path d="M34 34 H112 V58 H34 Z" fill="#5B4AA8" />{[0, 1, 2, 3, 4, 5].map((i) => <Path key={i} d={`M${30 + i * 14.4} 30 h14.4 v10 q-7.2 7 -14.4 0 Z`} fill={i % 2 ? '#fff' : '#22B8CF'} />)}
        <Path d="M124 32 H152 L168 54 H124 Z" fill={GLASS} /><Rect x={118} y={20} width={42} height={4} fill={U.ink} />
        <Path d="M50 22 L60 40 L70 22 Z" fill="#E0A458" transform="translate(0 -16) scale(1 .95)" /><Circle cx={60} cy={2} r={12} fill="#FF8FA3" /><Circle cx={60} cy={-8} r={4} fill={U.siren} />{wheels([48, 162])}
      </>
    ),
  },
  sedan: {
    lamps: [98, 98, 32],
    body: (
      <>
        <Path d="M10 84 Q8 60 30 58 L52 54 Q64 34 84 34 H112 Q130 34 142 54 H172 Q196 56 198 84 Z" fill="#3B3F5C" /><Path d="M12 70 H198 V74 H12 Z" fill="#A9B6E8" />
        <Path d="M62 54 Q70 41 84 41 H96 V54 Z M102 41 H112 Q124 41 132 54 H102 Z" fill="#C9D2FF" /><Path d="M74 54 Q74 44 82 44 Q90 44 90 54 Z" fill={U.ink} /><Path d="M70 46 H94" stroke={U.ink} strokeWidth={3} />
        <Path d="M20 84 Q20 62 46 64 Q68 66 72 84 Z M134 84 Q136 64 160 64 Q184 64 186 84 Z" fill="#2A2D45" /><Circle cx={190} cy={64} r={6} fill={U.lamp} /><Path d="M196 60 L240 50 V84 L196 70 Z" fill={U.lamp} opacity={0.35} />{wheels([48, 160], 15, 84)}
      </>
    ),
  },
  taxi: {
    lamps: [84, 124, 28],
    body: (
      <>
        <Path d="M14 84 V60 Q18 54 32 53 L54 51 L70 35 Q73 32 78 32 H126 Q132 32 136 36 L152 52 L184 58 Q194 60 194 70 V84 Z" fill="#FFC72E" />
        <Path d="M16 66 H192" stroke={U.ink} strokeWidth={6} strokeDasharray="8 8" /><Path d="M24 72 H192" stroke={U.ink} strokeWidth={6} strokeDasharray="8 8" />
        <Path d="M62 51 L77 38 H98 V51 Z M104 38 H125 Q129 38 131 41 L141 51 H104 Z" fill="#BFE0FF" /><Rect x={92} y={20} width={24} height={12} rx={3} fill="#fff" /><Path d="M97 26 H111" stroke={U.ink} strokeWidth={3} />{wheels([52, 158])}
      </>
    ),
  },
  hotdog: {
    lamps: [90, 116, 18],
    body: (
      <>
        <Path d="M30 84 Q8 82 12 62 Q14 48 34 48 H174 Q196 48 196 64 Q196 82 176 84 Z" fill="#E8A85A" /><Path d="M4 52 Q2 34 24 34 H184 Q206 36 202 54 Q198 64 184 62 H22 Q8 64 4 52 Z" fill="#D9412E" />
        <Path d="M18 46 q10 -12 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke={U.lamp} strokeWidth={6} fill="none" strokeLinecap="round" />
        <Path d="M78 36 Q80 20 104 20 Q128 20 130 36 Z" fill={GLASS} /><Path d="M16 66 Q100 78 194 66" stroke="#C98238" strokeWidth={4} fill="none" />{wheels([48, 162])}
      </>
    ),
  },
  cart: {
    lamps: [92, 116, 24],
    body: (
      <>
        <Path d="M16 26 H36 L56 80 H164" stroke="#E6EBFF" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Rect x={68} y={28} width={22} height={34} rx={3} fill="#1E9E52" /><Circle cx={110} cy={44} r={15} fill="#FF8A1F" /><Path d="M130 60 L142 20 L150 24 L144 60 Z" fill="#E0A458" /><Rect x={78} y={22} width={52} height={4} fill={U.ink} />
        <Path d="M42 40 H186 L172 72 H54 Z" fill="#A9B6E8" fillOpacity={0.35} stroke="#E6EBFF" strokeWidth={4} /><Path d="M66 40 L72 72 M90 40 L93 72 M114 40 V72 M138 40 L135 72 M162 40 L155 72 M47 56 H180" stroke="#E6EBFF" strokeWidth={2.5} />
        <Path d="M12 22 H30" stroke={U.siren} strokeWidth={8} strokeLinecap="round" />{wheels([70, 156], 9, 90)}
      </>
    ),
  },
  limo: {
    lamps: [52, 74, 32],
    body: (
      <>
        <Path d="M6 84 V62 Q8 56 20 55 L30 54 L42 38 Q44 36 50 36 H150 Q156 36 159 40 L170 54 L192 58 Q201 60 201 70 V84 Z" fill="#FF5DA8" /><Path d="M6 72 H201 V75 H6 Z" fill="#fff" />
        <Path d="M38 54 L48 42 H62 V54 Z M67 42 H88 V54 H67 Z M93 42 H114 V54 H93 Z M119 42 H140 V54 H119 Z M145 42 H150 L159 54 H145 Z" fill="#4A1238" /><Rect x={42} y={34} width={42} height={4} fill={U.ink} />
        <Path d="M100 60 q5 -7 9 0 q4 -7 9 0 q0 6 -9 11 q-9 -5 -9 -11 Z" fill="#fff" /><Rect x={193} y={62} width={8} height={7} rx={2} fill={U.lamp} />{wheels([36, 172])}
      </>
    ),
  },
};

export const lampsOf = (look: CarLook) => CARS[look].lamps;
export function Car({ look }: { look: CarLook }) {
  return (
    <>
      <Ellipse cx={104} cy={97} rx={92} ry={5} fill={U.ink} opacity={0.6} />
      {CARS[look].body}
    </>
  );
}
