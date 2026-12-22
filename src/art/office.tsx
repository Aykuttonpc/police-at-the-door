import Svg, { Circle, Ellipse, G, Line, Path, Rect, Text as T } from 'react-native-svg';
import { t } from '../i18n';
import { C, F } from '../ui/theme';

const SKIN = '#E2B08C';
const HAIR = '#3B3029';
const PURPLE = '#6B4A9C';
const STEEL = '#93A5A0';
const ASPHALT = '#4A5257';

function Person({ x, y, fill, hair = HAIR, pen, sad }: { x: number; y: number; fill: string; hair?: string; pen?: boolean; sad?: boolean }) {
  return (
    <G transform={`translate(${x} ${y})`}>
      <Path d="M-26 0 Q-26 -44 0 -46 Q26 -44 26 0 Z" fill={fill} />
      <Circle cy={-62} r={18} fill={SKIN} />
      <Path d="M-18 -64 Q-18 -84 0 -83 Q18 -84 18 -64 Q8 -74 -18 -64 Z" fill={hair} />
      <Circle cx={-6} cy={-61} r={1.8} fill={C.ink} />
      <Circle cx={6} cy={-61} r={1.8} fill={C.ink} />
      <Path d={sad ? 'M-6 -50 Q0 -55 6 -50' : 'M-6 -53 Q0 -48 6 -53'} stroke={C.ink} strokeWidth={2} fill="none" strokeLinecap="round" />
      {pen && <Line x1={13} y1={-72} x2={27} y2={-62} stroke={PURPLE} strokeWidth={4} strokeLinecap="round" />}
    </G>
  );
}

function LawnChair({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <G transform={`translate(${x} ${y}) scale(${k})`}>
      <Path d="M-20 0 L16 -26 M20 0 L-16 -26" stroke={STEEL} strokeWidth={4} strokeLinecap="round" />
      <Rect x={-22} y={-31} width={44} height={8} rx={3} fill={C.brick} />
      <Path d="M-20 -31 L-16 -72 H16 L20 -31 Z" fill={C.paper} />
      <Path d="M-14 -31 L-11 -72 H-4 L-5 -31 Z M5 -31 L4 -72 H11 L14 -31 Z" fill={C.brick} />
      <Path d="M-26 -44 H-18 M18 -44 H26" stroke={STEEL} strokeWidth={5} strokeLinecap="round" />
    </G>
  );
}

function Printer({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <G transform={`translate(${x} ${y}) scale(${k})`}>
      <Rect x={-26} y={-66} width={52} height={24} fill={C.paper} />
      <Rect x={-42} y={-46} width={84} height={46} rx={6} fill="#D7DDE0" />
      <Rect x={-42} y={-20} width={84} height={20} rx={6} fill={STEEL} />
      <Rect x={-28} y={-26} width={56} height={6} rx={2} fill={C.ink} />
      <Rect x={12} y={-41} width={22} height={9} rx={2} fill={C.tileDeep} />
      <Circle cx={-30} cy={-36} r={3.5} fill={C.brick} />
    </G>
  );
}

function Mug({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <G transform={`translate(${x} ${y}) scale(${k})`}>
      <Path d="M22 -38 Q46 -40 42 -22 Q38 -8 22 -10" stroke={C.mustard} strokeWidth={7} fill="none" />
      <Rect x={-26} y={-50} width={50} height={50} rx={6} fill={C.mustard} />
      <Ellipse cx={-1} cy={-50} rx={25} ry={5} fill="#5D3B25" />
      <T x={-1} y={-19} fontSize={13} fontWeight="800" textAnchor="middle" fill={C.ink}>{t('TODD')}</T>
    </G>
  );
}

function Plant({ x, y }: { x: number; y: number }) {
  return (
    <G transform={`translate(${x} ${y})`}>
      <Path d="M0 -18 Q-22 -34 -26 -54 Q-6 -48 0 -18 Q-4 -46 4 -66 Q14 -44 0 -18 Q10 -42 28 -48 Q22 -28 0 -18 Z" fill={C.tileSoft} />
      <Path d="M-14 -20 H14 L10 2 H-10 Z" fill={C.brick} />
    </G>
  );
}

function ReservedSign({ x, y }: { x: number; y: number }) {
  return (
    <G transform={`translate(${x} ${y})`}>
      <Rect x={-2.5} y={-62} width={5} height={62} fill={STEEL} />
      <Rect x={-56} y={-104} width={112} height={44} rx={5} fill={C.paper} stroke={C.tileSoft} strokeWidth={3} />
      <T y={-85} fontSize={13} fontWeight="800" textAnchor="middle" fill={C.brick}>{t('RESERVED')}</T>
      <T y={-70} fontSize={7.5} fontWeight="700" textAnchor="middle" fill={C.ink}>{t('EMPLOYEE OF THE YEAR')}</T>
    </G>
  );
}

/** The parking lot behind the office; the lines make the empty spot readable. */
function Lot() {
  return (
    <>
      <Rect width={300} height={168} fill={C.sky} />
      <Rect y={104} width={300} height={64} fill={ASPHALT} />
      <Path d="M36 168 L64 108 M264 168 L236 108" stroke={C.paper} strokeWidth={5} />
    </>
  );
}

function Office({ wall = C.plaster }: { wall?: string }) {
  return (
    <>
      <Rect width={300} height={168} fill={wall} />
      <Rect y={132} width={300} height={36} fill={C.tile} />
    </>
  );
}

export function Ending({ id }: { id: string }) {
  if (id === 'got_away')
    return (
      <G>
        <Lot />
        <ReservedSign x={74} y={112} />
        <Person x={186} y={140} fill={C.tileSoft} pen />
        <Rect x={155} y={122} width={62} height={10} rx={3} fill={C.brick} />
        <Path d="M160 152 L210 130 M212 152 L162 130" stroke={STEEL} strokeWidth={4} strokeLinecap="round" />
        <Mug x={246} y={150} k={0.7} />
      </G>
    );
  if (id === 'shared')
    return (
      <G>
        <Lot />
        <Rect x={14} y={14} width={116} height={76} rx={3} fill={C.paper} />
        <T x={72} y={31} fontSize={9} fontWeight="800" textAnchor="middle" fill={C.ink}>{t('PARKING SCHEDULE')}</T>
        {[0, 1, 2].map((row) =>
          [0, 1, 2, 3, 4].map((col) => <Rect key={`${row}-${col}`} x={24 + col * 20} y={39 + row * 16} width={16} height={12} fill={row === 2 && col === 4 ? C.brick : C.line} />),
        )}
        <LawnChair x={186} y={148} k={0.95} />
        {[226, 252, 278].map((x, i) => (
          <G key={x}>
            <Path d={`M${x - 13} 144 Q${x - 13} 102 ${x} 100 Q${x + 13} 102 ${x + 13} 144 Z`} fill={[C.brick, C.mustard, C.tileSoft][i]} />
            <Circle cx={x} cy={90} r={11} fill={SKIN} />
          </G>
        ))}
      </G>
    );
  if (id === 'paige')
    return (
      <G>
        <Office wall={C.sky} />
        <Path d="M30 20 V132 M30 40 H270 M30 64 H270 M30 88 H270 M30 112 H270 M270 20 V132" stroke={C.paper} strokeWidth={2} />
        <Printer x={150} y={126} k={1.35} />
        <Rect x={108} y={102} width={84} height={26} rx={2} fill={C.ink} />
        <T x={150} y={119} fontSize={11} fontWeight="800" textAnchor="middle" fill={C.paper}>{t('PAIGE TONER')}</T>
        <Rect x={196} y={18} width={78} height={26} rx={2} fill={C.paper} />
        <T x={235} y={35} fontSize={9} fontWeight="800" textAnchor="middle" fill={C.brick}>{t('PAPER JAM')}</T>
      </G>
    );
  if (id === 'ghost')
    return (
      <G>
        <Office />
        <Rect x={22} y={16} width={74} height={62} fill={C.sky} stroke={C.paper} strokeWidth={4} />
        <Path d="M59 16 V78 M22 47 H96" stroke={C.paper} strokeWidth={3} />
        <Path d="M116 134 V52 Q116 28 150 28 Q184 28 184 52 V134 Z" fill={C.tileDeep} />
        <Rect x={146} y={78} width={8} height={30} fill={STEEL} />
        <Circle cx={150} cy={62} r={27} fill={C.paper} stroke={STEEL} strokeWidth={4} />
        <Path d="M150 62 Q138 42 150 40 Q164 44 150 62 Q172 56 172 68 Q164 80 150 62 Q144 84 132 76 Q126 64 150 62 Z" fill={C.tileSoft} />
        <Circle cx={150} cy={62} r={5} fill={C.ink} />
        <Rect x={134} y={102} width={32} height={8} rx={3} fill={STEEL} />
        <Path d="M176 60 H198 M178 70 H206 M174 50 H192" stroke={STEEL} strokeWidth={2} strokeLinecap="round" />
        <Rect x={50} y={110} width={200} height={12} rx={2} fill="#8A6040" />
        <Rect x={60} y={122} width={180} height={34} fill="#6F4B31" />
        <Rect x={102} y={126} width={96} height={22} rx={2} fill={C.ink} />
        <T x={150} y={141} fontSize={11} fontWeight="800" textAnchor="middle" fill={C.paper}>{t('TODD BAKER')}</T>
        <Mug x={222} y={110} k={0.8} />
      </G>
    );
  if (id === 'diane')
    return (
      <G>
        <Rect width={300} height={168} fill="#D9CFB7" />
        <Path d="M0 168 V146 H50 V126 H100 V106 H150 V86 H300 V168 Z" fill="#A99E84" />
        <Path d="M0 104 L150 44 H300" stroke={C.brick} strokeWidth={5} fill="none" />
        <Person x={222} y={88} fill="#A8506B" hair="#8A5A34" sad />
        <Plant x={222} y={80} />
        <Rect x={18} y={16} width={92} height={48} fill={C.paper} />
        <T x={64} y={31} fontSize={10} fontWeight="800" textAnchor="middle" fill={C.ink}>{t('PAYROLL')}</T>
        <Path d="M28 40 H100 M28 48 H100 M28 56 H80" stroke={C.inkSoft} strokeWidth={2} />
        <Path d="M24 58 L104 36" stroke={C.brick} strokeWidth={4} />
      </G>
    );
  if (id === 'both')
    return (
      <G>
        <Rect width={300} height={168} fill={ASPHALT} />
        <Path d="M150 0 V22" stroke={C.ink} strokeWidth={3} />
        <Path d="M96 132 L138 24 H162 L204 132 Z" fill="#F0D9A2" opacity={0.25} />
        <Circle cx={150} cy={26} r={8} fill="#F0D9A2" />
        {[10, 236].map((x) => (
          <G key={x}>
            {[34, 68, 102].map((y) => <Rect key={y} x={x} y={y} width={54} height={32} rx={2} fill="#B98B55" stroke="#8A6040" strokeWidth={2} />)}
            <T x={x + 27} y={88} fontSize={11} fontWeight="800" textAnchor="middle" fill={C.ink}>{t('FILES')}</T>
          </G>
        ))}
        <Person x={112} y={136} fill={C.tileSoft} pen sad />
        <Person x={188} y={136} fill="#A8506B" hair="#8A5A34" sad />
        <Rect x={72} y={128} width={156} height={10} rx={2} fill="#8A6040" />
        <Path d="M94 128 L98 118 H126 L122 128 Z M170 128 L174 118 H202 L198 128 Z" fill={C.paper} />
        <Rect y={138} width={300} height={30} fill={C.tileDeep} />
      </G>
    );
  if (id === 'confession')
    return (
      <G>
        <Office />
        <Path d="M0 18 Q75 44 150 18 Q225 44 300 18" stroke={C.mustard} strokeWidth={3} fill="none" />
        {[40, 110, 190, 260].map((x, i) => <Path key={x} d={`M${x - 8} 28 H${x + 8} L${x} 44 Z`} fill={[C.brick, C.tileSoft, C.mustard, C.brick][i]} />)}
        <Person x={120} y={134} fill={C.inkSoft} hair="#B9B4A8" />
        <Rect x={88} y={100} width={64} height={36} fill="#8A6040" />
        <Path d="M104 100 L110 86 H140 L136 100 Z" fill={C.paper} />
        <Mug x={214} y={134} k={1.15} />
      </G>
    );
  return (
    <G>
      <Lot />
      <Rect x={104} y={92} width={150} height={40} rx={9} fill={C.paper} />
      <Path d="M130 94 L146 68 H212 L230 94 Z" fill="#26395C" />
      <Path d="M150 90 L158 74 H176 V90 Z M182 90 V74 H206 L216 90 Z" fill={C.sky} />
      <Rect x={104} y={106} width={150} height={10} fill="#26395C" />
      <Rect x={162} y={59} width={16} height={9} rx={2} fill={C.brick} />
      <Rect x={178} y={59} width={16} height={9} rx={2} fill="#4F7FC2" />
      <Circle cx={136} cy={134} r={14} fill={C.ink} />
      <Circle cx={222} cy={134} r={14} fill={C.ink} />
      <G transform="translate(62 8)"><ReservedSign x={0} y={104} /></G>
      <G transform="rotate(-14 40 156)"><LawnChair x={40} y={158} k={0.6} /></G>
    </G>
  );
}

const FLOORS = 8;
const FLOOR_H = 41;
const GROUND = 344;

/** Doors stand open while the car waits at a floor, so the player sees why it takes so long. */
function lift(progress: number) {
  const f = Math.max(0, Math.min(1, progress)) * FLOORS;
  const floor = Math.min(FLOORS - 1, Math.floor(f));
  const part = f - floor;
  const moved = floor === FLOORS - 1 ? 0 : Math.max(0, (part - 0.6) / 0.4);
  return { y: GROUND - (floor + moved) * FLOOR_H, floor, open: moved === 0 };
}

export function Arrival({ progress, height }: { progress: number; height: number }) {
  const { y, floor, open } = lift(progress);
  return (
    <Svg
      width={height * (300 / 364)}
      height={height}
      viewBox="0 0 300 364"
      accessible
      accessibilityLabel={t('The detective is riding up, and the elevator stops at every floor')}
    >
      <Rect x={4} y={10} width={292} height={336} fill={C.plaster} />
      <Rect y={4} width={300} height={10} fill={C.tileSoft} />
      <Rect y={GROUND} width={300} height={20} fill={C.tileDeep} />
      <Rect x={12} y={16} width={54} height={GROUND - 16} fill="#59655F" />
      <Line x1={39} y1={16} x2={39} y2={y - 36} stroke="#2F3936" strokeWidth={2} />
      {Array.from({ length: FLOORS }, (_, i) => {
        const base = GROUND - i * FLOOR_H;
        const top = i === FLOORS - 1;
        return (
          <G key={i}>
            <Rect x={96} y={base - 36} width={196} height={33} fill={top ? '#F0D9A2' : C.sky} />
            <Line x1={66} y1={base} x2={296} y2={base} stroke="#A99E84" strokeWidth={4} />
            <Circle cx={81} cy={base - 20} r={9} fill={i === floor ? C.mustard : '#D9CFB7'} />
            <T x={81} y={base - 16} fontSize={11} fontWeight="800" textAnchor="middle" fill={C.ink}>{i + 1}</T>
            {!top && [112, 158, 204, 250].map((x) => (
              <G key={x}>
                <Rect x={x} y={base - 20} width={32} height={17} fill={i % 2 ? C.tileSoft : '#8FA39C'} />
                {(x / 2 + i) % 3 !== 0 && <Circle cx={x + 16} cy={base - 24} r={5} fill={SKIN} />}
              </G>
            ))}
          </G>
        );
      })}
      <G transform={`translate(0 ${GROUND - (FLOORS - 1) * FLOOR_H})`}>
        <Rect x={108} y={-14} width={42} height={11} fill="#8A6040" />
        <Circle cx={129} cy={-24} r={6} fill={SKIN} />
        <Path d="M120 -3 Q120 -18 129 -18 Q138 -18 138 -3 Z" fill={C.tile} />
        <Line x1={133} y1={-28} x2={140} y2={-24} stroke={PURPLE} strokeWidth={2.5} strokeLinecap="round" />
        <Rect x={143} y={-23} width={10} height={9} rx={2} fill={C.mustard} />
        <Line x1={166} y1={-36} x2={166} y2={-3} stroke={STEEL} strokeWidth={3} />
        {[182, 200, 262, 280].map((x) => <G key={x}><Circle cx={x} cy={-23} r={5} fill={SKIN} /><Path d={`M${x - 7} -3 Q${x - 7} -17 ${x} -17 Q${x + 7} -17 ${x + 7} -3 Z`} fill={C.chair} /></G>)}
        <Rect x={212} y={-10} width={38} height={7} fill="#8A6040" />
        <Rect x={219} y={-19} width={24} height={9} rx={2} fill={C.paper} />
        <Rect x={219} y={-16} width={24} height={3} fill={C.brick} />
      </G>
      <G transform={`translate(0 ${y})`}>
        <Rect x={16} y={-36} width={46} height={35} fill="#F0D9A2" />
        <G transform="translate(39 -2)">
          <Path d="M-7 0 V-13 Q-7 -19 0 -19 Q7 -19 7 -13 V0 Z" fill="#26395C" />
          <Circle cy={-23} r={5.5} fill="#E4B08B" />
          <Path d="M-7 -25 Q0 -34 7 -25 Z" fill="#162440" />
        </G>
        <Rect x={16} y={-36} width={open ? 7 : 22} height={35} fill={STEEL} opacity={open ? 1 : 0.85} />
        <Rect x={open ? 55 : 40} y={-36} width={open ? 7 : 22} height={35} fill={STEEL} opacity={open ? 1 : 0.85} />
      </G>
    </Svg>
  );
}

function Trophy({ x, y }: { x: number; y: number }) {
  return (
    <G transform={`translate(${x} ${y})`}>
      <Path d="M-15 -50 Q-29 -50 -25 -36 Q-22 -28 -11 -27 M15 -50 Q29 -50 25 -36 Q22 -28 11 -27" stroke="#D9981E" strokeWidth={4.5} fill="none" />
      <Path d="M-17 -56 H17 Q17 -24 4 -20 V-12 H11 V-9 H-11 V-12 H-4 V-20 Q-17 -24 -17 -56 Z" fill="#F0B429" />
      <Path d="M-11 -51 Q-11 -34 -5 -28" stroke="#FFDF85" strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <Rect x={-15} y={-10} width={30} height={10} rx={1} fill="#5D3B25" /><Rect x={-9} y={-7.5} width={18} height={5} fill={C.paper} />
    </G>
  );
}

function Cubicle({ x }: { x: number }) {
  return (
    <G>
      <Rect x={x} y={136} width={96} height={56} fill="#4F6C80" /><Path d={`M${x + 32} 141 V192 M${x + 64} 141 V192`} stroke="#5F7F95" strokeWidth={2} />
      <Rect x={x - 2} y={131} width={100} height={7} rx={2} fill="#C7D2D6" />
    </G>
  );
}

/** Behind the officer: the elevator she just rode up in. Drawn on the 300×192 door canvas. */
export function Outside() {
  return (
    <G>
      <Rect width={300} height={192} fill="#DCE6E6" /><Rect y={160} width={300} height={32} fill="#3F5663" />
      <Path d="M8 6 H76 L68 14 H0 Z M224 6 H292 L300 14 H232 Z" fill="#FFFFFF" />
      <Rect x={78} y={30} width={144} height={130} fill="#59655F" /><Rect x={84} y={36} width={132} height={124} fill="#F3DFAE" />
      <Rect x={84} y={36} width={25} height={124} fill="#9FB1B0" /><Rect x={191} y={36} width={25} height={124} fill="#9FB1B0" />
      <Rect x={132} y={9} width={36} height={18} rx={3} fill={C.ink} />
      <T x={150} y={23} fontSize={14} fontFamily={F.head} textAnchor="middle" fill={C.mustard}>8</T>
      <Rect x={227} y={92} width={8} height={15} rx={1} fill={C.paper} /><Circle cx={231} cy={99.5} r={2.2} fill={C.mustard} />
      <Rect x={246} y={56} width={26} height={34} rx={6} fill="#8CC4DC" /><Rect x={242} y={88} width={34} height={70} rx={2} fill={C.paper} />
      <G transform="translate(30 126)"><Plant x={0} y={0} /></G>
    </G>
  );
}

/** In front of the officer: the player's own cubicle, with the award on it. */
export function Inside() {
  return (
    <G>
      <Cubicle x={-6} /><Cubicle x={212} />
      <Trophy x={46} y={131} /><Printer x={256} y={131} k={0.72} />
      <Rect x={18} y={148} width={15} height={15} fill="#F8EE9A" transform="rotate(-5 25 155)" /><Rect x={264} y={150} width={15} height={15} fill="#F4B9A7" transform="rotate(6 271 157)" />
    </G>
  );
}
