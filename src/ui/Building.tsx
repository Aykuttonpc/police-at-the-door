import Svg, { Circle, G, Line, Path, Rect, Text as T } from 'react-native-svg';
import { t } from '../i18n';
import { ChairShape } from './Art';
import { COP_PAINT, useWorn } from './looks';
import { C } from './theme';

const FLOOR_H = 64;
const BASE = 336;

/** Point on the zigzag stairs; the elevator is broken, so this path is the player's clock. */
function stairPoint(progress: number) {
  const f = Math.max(0, Math.min(0.9999, progress)) * 5;
  const floor = Math.floor(f);
  const part = f - floor;
  const y = BASE - floor * FLOOR_H - part * FLOOR_H;
  const x = floor % 2 === 0 ? 22 + part * 76 : 98 - part * 76;
  return { x, y };
}

function Officer({ x, y }: { x: number; y: number }) {
  const paint = COP_PAINT[useWorn().cop];
  return (
    <G transform={`translate(${x} ${y})`}>
      <Path d="M-7 0 V-15 Q-7 -21 0 -21 Q7 -21 7 -15 V0 Z" fill={paint.body} />
      <Circle cy={-26} r={6} fill="#E4B08B" />
      <Path d="M-8 -28 Q0 -38 8 -28 Z" fill={paint.cap} />
    </G>
  );
}

export function Building({ progress, height }: { progress: number; height: number }) {
  const lead = stairPoint(progress);
  const tail = stairPoint(progress - 0.045);
  return (
    <Svg width={height * (300 / 364)} height={height} viewBox="0 0 300 364" accessible accessibilityLabel={t('Two officers climbing the stairs of the building')}>
      <Rect x={4} y={10} width={292} height={330} fill="#F2C4BC" />
      <Rect x={0} y={4} width={300} height={10} fill={C.brick} />
      <Rect x={0} y={338} width={300} height={26} fill={C.tileDeep} />
      <Rect x={12} y={18} width={104} height={320} fill="#E3ABA6" />
      {[0, 1, 2, 3, 4].map((i) => {
        const y = BASE - i * FLOOR_H;
        const right = i % 2 === 0;
        return (
          <G key={i}>
            <Path
              d={right ? `M20 ${y} L104 ${y - FLOOR_H} V${y - FLOOR_H + 9} L20 ${y + 2} Z` : `M104 ${y} L20 ${y - FLOOR_H} V${y - FLOOR_H + 9} L104 ${y + 2} Z`}
              fill="#9A8FB5"
            />
            <Line x1={176} y1={y} x2={296} y2={y} stroke="#9A8FB5" strokeWidth={5} />
            {i < 4 && (
              <>
                <Rect x={190} y={y - 50} width={42} height={34} fill={i === 2 ? '#F0D9A2' : '#3A4BB8'} />
                <Rect x={246} y={y - 50} width={34} height={47} fill="#8A6040" />
                <Circle cx={274} cy={y - 26} r={2} fill={C.mustard} />
              </>
            )}
          </G>
        );
      })}
      <Rect x={176} y={18} width={120} height={60} fill="#F0D9A2" />
      <ChairShape x={208} y={22} k={0.5} lit />
      <Rect x={122} y={18} width={48} height={320} fill="#59655F" />
      <Line x1={146} y1={18} x2={146} y2={282} stroke="#2F3936" strokeWidth={2} />
      <Rect x={127} y={280} width={38} height={54} fill="#93A5A0" /><Line x1={146} y1={280} x2={146} y2={334} stroke="#59655F" strokeWidth={2} />
      <G transform="rotate(-6 146 304)">
        <Rect x={124} y={295} width={44} height={17} fill={C.paper} />
        <T x={146} y={307} fontSize={9.5} fontWeight="800" textAnchor="middle" fill={C.brick}>{t('BROKEN')}</T>
      </G>
      <Officer {...tail} />
      <Officer {...lead} />
    </Svg>
  );
}
