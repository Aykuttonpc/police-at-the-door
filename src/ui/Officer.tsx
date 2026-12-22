import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { COP_PAINT, type CopLook } from './looks';
import { C } from './theme';

const FLOWERS = [[114, 164], [132, 180], [112, 186], [168, 178], [190, 178], [150, 170]];
const BUTTONS = [[140, 164], [160, 164], [140, 180], [160, 180]];
const ERMINE = [[116, 166], [122, 182], [184, 166], [178, 184], [129, 150], [171, 150]];

function Brim({ color, band }: { color: string; band: string }) {
  return (
    <>
      <Path d="M122 74 L128 38 Q150 46 172 38 L178 74 Z" fill={color} /><Path d="M123 64 H177 L178 74 H122 Z" fill={band} />
      <Path d="M98 76 Q150 62 202 76 Q150 88 98 76 Z" fill={color} />
    </>
  );
}

/** What each look adds to the plain body, before the head is drawn. */
const FRONT: Partial<Record<CopLook, ReactNode>> = {
  noir: <Path d="M134 136 L116 158 L136 192 M166 136 L184 158 L164 192" stroke="#8A6636" strokeWidth={4} fill="none" strokeLinejoin="round" />,
  vacation: <>{FLOWERS.map(([x, y]) => <G key={x}><Circle cx={x} cy={y} r={7} fill="#FFE14D" /><Circle cx={x} cy={y} r={2.8} fill="#fff" /></G>)}</>,
  santa: <Path d="M143 150 H157 V192 H143 Z" fill="#fff" />,
  space: <><Rect x={130} y={166} width={40} height={20} rx={4} fill="#33408F" /><Circle cx={139} cy={176} r={4} fill={C.brick} /><Circle cx={150} cy={176} r={4} fill={C.mustard} /><Circle cx={161} cy={176} r={4} fill="#6FD08C" /></>,
  witch: <Path d="M130 172 H170 V182 H130 Z M144 169 H156 V185 H144 Z" fill="#FF8A1F" />,
  chef: <>{BUTTONS.map(([x, y]) => <Circle key={`${x}-${y}`} cx={x} cy={y} r={3.4} fill={C.ink} />)}</>,
  sheriff: <Path d="M150 154 L138 178 L150 192 L162 178 Z" fill="#D9203A" />,
  queen: (
    <>
      <Path d="M104 192 Q104 148 132 137 L143 160 L128 192 Z M196 192 Q196 148 168 137 L157 160 L172 192 Z" fill="#fff" />
      {ERMINE.map(([x, y]) => <Path key={x} d={`M${x} ${y} l3 6 h-6 Z`} fill={C.ink} />)}
    </>
  ),
  hero: <><Path d="M96 192 Q90 150 128 134 L114 192 Z M204 192 Q210 150 172 134 L186 192 Z" fill="#D9203A" /><Path d="M132 160 H168 L150 188 Z" fill="#FFD23F" /></>,
};

const HAIR = '#30231D';
const HATS: Record<CopLook, ReactNode> = {
  uniform: (
    <>
      <Path d="M116 72 Q120 48 150 46 Q180 48 184 72 Z" fill="#26395C" />
      <Path d="M114 72 H186 L180 79 Q150 72 120 79 Z" fill="#162440" />
      <Circle cx={150} cy={60} r={6} fill={C.mustard} />
    </>
  ),
  noir: <Brim color="#4E3524" band="#1B120C" />,
  vacation: <Brim color="#F2CF74" band={C.brick} />,
  santa: <><Path d="M120 72 Q130 26 190 34 Q178 50 180 72 Z" fill="#D0202E" /><Rect x={112} y={66} width={76} height={14} rx={7} fill="#fff" /><Circle cx={190} cy={36} r={9} fill="#fff" /></>,
  witch: <><Path d="M120 74 L138 44 Q146 32 172 30 Q160 38 164 48 L180 74 Z" fill="#2A1546" /><Path d="M121 72 L128 61 H172 L179 72 Z" fill="#FF8A1F" /><Path d="M94 78 Q150 60 206 78 Q150 88 94 78 Z" fill="#2A1546" /></>,
  chef: <><Circle cx={130} cy={48} r={15} fill="#fff" /><Circle cx={170} cy={48} r={15} fill="#fff" /><Circle cx={150} cy={43} r={15} fill="#fff" /><Path d="M122 50 H178 V76 H122 Z" fill="#fff" /><Path d="M138 56 V72 M150 54 V72 M162 56 V72" stroke="#A9B6E8" strokeWidth={2.5} /></>,
  sheriff: <><Path d="M124 72 L128 42 Q140 32 150 42 Q160 32 172 42 L176 72 Z" fill="#D9A866" /><Path d="M124 64 H176 V72 H124 Z" fill="#7A4A22" /><Path d="M92 60 Q104 80 150 76 Q196 80 208 60 Q202 90 150 82 Q98 90 92 60 Z" fill="#C48F4A" /></>,
  queen: (
    <>
      <Path d="M120 74 L116 40 L134 58 L150 34 L166 58 L184 40 L180 74 Z" fill="#FFC72E" /><Path d="M120 66 H180 V76 H120 Z" fill="#E39A12" />
      <Circle cx={150} cy={71} r={4} fill="#D9203A" /><Circle cx={134} cy={71} r={3} fill="#2450D8" /><Circle cx={166} cy={71} r={3} fill="#2450D8" />
      <Circle cx={116} cy={39} r={3.5} fill="#fff" /><Circle cx={150} cy={33} r={3.5} fill="#fff" /><Circle cx={184} cy={39} r={3.5} fill="#fff" />
    </>
  ),
  hero: <Path d="M120 82 Q118 50 150 47 Q182 50 180 82 Q166 68 150 70 Q134 68 120 82 Z" fill={HAIR} />,
  space: <Path d="M120 80 Q122 52 150 50 Q178 52 180 80 Q150 64 120 80 Z" fill={HAIR} />,
};

/** What lies over the face. */
const OVER: Partial<Record<CopLook, ReactNode>> = {
  vacation: <Path d="M125 86 H147 V94 Q136 104 125 94 Z M153 86 H175 V94 Q164 104 153 94 Z M146 87 H154 V90 H146 Z" fill={C.ink} />,
  space: <><Circle cx={150} cy={90} r={50} fill="#BFE6FF" opacity={0.25} /><Circle cx={150} cy={90} r={50} fill="none" stroke="#fff" strokeWidth={3} /><Path d="M112 134 Q150 150 188 134" stroke="#FF8A1F" strokeWidth={9} fill="none" strokeLinecap="round" /></>,
  hero: (
    <>
      <Path d="M122 84 Q136 80 150 87 Q164 80 178 84 Q180 104 164 103 Q154 102 150 95 Q146 102 136 103 Q120 104 122 84 Z" fill="#D9203A" />
      <Ellipse cx={136} cy={92} rx={7} ry={5} fill="#fff" /><Ellipse cx={164} cy={92} rx={7} ry={5} fill="#fff" /><Circle cx={136} cy={92} r={3} fill={C.ink} /><Circle cx={164} cy={92} r={3} fill={C.ink} />
    </>
  ),
};

/** Detective Sloane from the chest up, inside a 300 by 192 drawing. */
export function Officer({ look, mood }: { look: CopLook; mood: 0 | 1 | 2 }) {
  const brow = mood === 0 ? 'M128 82 L142 81 M158 81 L172 82' : mood === 1 ? 'M128 83 L142 82 M158 78 L172 75' : 'M128 77 L143 84 M157 84 L172 77';
  const mouth = mood === 0 ? 'M141 112 Q150 116 159 112' : mood === 1 ? 'M142 113 L159 111' : 'M141 115 Q150 109 159 115';
  const paint = COP_PAINT[look];
  return (
    <>
      <Path d="M96 192 Q98 142 130 136 L170 136 Q202 142 204 192 Z" fill={paint.body} />
      {FRONT[look]}
      <Path d="M138 134 L150 152 L162 134 V122 H138 Z" fill="#D9A27C" />
      <Path d="M134 136 L150 154 L143 162 Z M166 136 L150 154 L157 162 Z" fill={paint.trim} />
      <Path d="M176 158 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 Z" fill={C.mustard} />
      <Path d="M118 76 Q116 124 128 128 Q124 100 128 78 Z M182 76 Q184 124 172 128 Q176 100 172 78 Z" fill={HAIR} />
      <Path d="M124 74 H176 V98 Q174 126 150 128 Q126 126 124 98 Z" fill="#E4B08B" />
      {HATS[look]}
      <Path d={brow} stroke={HAIR} strokeWidth={3.5} strokeLinecap="round" />
      <Circle cx={136} cy={92} r={3} fill={C.ink} /><Circle cx={164} cy={92} r={3} fill={C.ink} />
      <Path d="M150 94 L147 103 L152 104" stroke="#B77E5C" strokeWidth={2} fill="none" />
      {OVER[look]}
      <Path d={mouth} stroke="#8C4334" strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M178 84 q5 8 0 11 q-5 -3 0 -11 M119 96 q4 7 0 10 q-4 -3 0 -10" fill="#8FC4D6" />
    </>
  );
}

const EDGE = '#6F83FF';
const SMALL_HATS: Partial<Record<CopLook, ReactNode>> = {
  uniform: <><Path d="M-10 -57 Q-9 -69 2 -68 Q12 -67 11 -58 L15 -56 L-9 -56 Z" fill="#101A6B" stroke={EDGE} strokeWidth={1.2} /><Circle cx={5} cy={-62} r={2} fill="#FFD23F" /></>,
  santa: <><Path d="M-9 -58 Q-6 -74 -16 -76 Q8 -78 11 -58 Z" fill="#D0202E" /><Rect x={-11} y={-61} width={24} height={5} rx={2.5} fill="#fff" /><Circle cx={-16} cy={-75} r={3.5} fill="#fff" /></>,
  space: <><Path d="M-8 -56 Q-8 -66 1 -65 Q10 -65 9 -57 Z" fill="#2B1B2E" /><Circle cx={1} cy={-56} r={14} fill="#BFE6FF" fillOpacity={0.35} stroke="#fff" strokeWidth={1.5} /></>,
  witch: <><Path d="M-9 -60 L-5 -82 Q-1 -88 7 -86 Q3 -82 5 -77 L11 -60 Z M-19 -60 Q1 -66 21 -60 Q1 -53 -19 -60 Z" fill="#2A1546" stroke={EDGE} strokeWidth={1} /><Path d="M-8 -61 H10 L8 -66 H-7 Z" fill="#FF8A1F" /></>,
  chef: <><Circle cx={-5} cy={-69} r={5} fill="#fff" /><Circle cx={7} cy={-69} r={5} fill="#fff" /><Rect x={-8} y={-69} width={18} height={11} fill="#fff" /></>,
  queen: <Path d="M-8 -58 L-10 -72 L-3 -65 L1 -74 L5 -65 L12 -72 L10 -58 Z" fill="#FFC72E" />,
  hero: <><Path d="M-8 -56 Q-8 -66 1 -65 Q10 -65 9 -58 Z" fill="#2B1B2E" /><Path d="M-6 -58 H11 V-53 H-6 Z" fill="#D9203A" /></>,
};

/** The same officer from the side, standing on 0, 0. */
export function SmallOfficer({ look }: { look: CopLook }) {
  const body = look === 'uniform' ? '#101A6B' : COP_PAINT[look].body;
  return (
    <>
      {look === 'hero' && <Path d="M-6 -45 Q-26 -30 -24 -8 L-6 -18 Z" fill="#D9203A" />}
      <Path d="M-9 0 L-6 -24 H6 L10 0 H3 L0 -16 L-3 0 Z" fill="#12103A" />
      <Path d="M-11 -22 Q-12 -46 0 -47 Q12 -46 11 -22 Z" fill={body} stroke={EDGE} strokeWidth={1.5} />
      <Path d="M6 -40 L20 -34 L19 -29 L5 -32 Z" fill={body} stroke={EDGE} strokeWidth={1.5} />
      <Circle cx={1} cy={-55} r={8.5} fill="#E2A884" />
      <Path d="M-9 -55 Q-11 -46 -5 -46 L-4 -54 Z" fill="#2B1B2E" />
      {SMALL_HATS[look] ?? <Path d="M-15 -57 H17 V-60 H10 L8 -71 H-6 L-8 -60 H-15 Z" fill={COP_PAINT[look].cap} />}
    </>
  );
}
