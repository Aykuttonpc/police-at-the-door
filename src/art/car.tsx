import Svg, { Circle, Ellipse, G, Line, Path, Rect, Text as T } from 'react-native-svg';
import { t } from '../i18n';
import { C } from '../ui/theme';

const WATER = '#2F7E94';
const LAWN = '#7FA07A';
const ROAD = '#59655F';
const WHITE = '#F7F4EA';

function Doily({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <G transform={`translate(${x} ${y}) scale(${k})`}>
      {[-16, -8, 0, 8, 16].map((d) => (
        <Circle key={d} cx={d} cy={Math.abs(d) / -8 + 4} r={4.5} fill={C.paper} />
      ))}
      <Ellipse rx={18} ry={5} fill={C.paper} />
      <Ellipse rx={10} ry={2.6} fill="none" stroke={C.line} strokeWidth={1.2} />
    </G>
  );
}

/** Long white sedan facing right, wheels on y = 0. */
function Swan({ x, y, k = 1, turn = 0 }: { x: number; y: number; k?: number; turn?: number }) {
  return (
    <G transform={`translate(${x} ${y}) rotate(${turn}) scale(${k})`}>
      <Path d="M-60 -8 V-24 L-34 -28 L-20 -44 H18 L32 -28 L58 -23 Q62 -16 60 -8 Z" fill={WHITE} />
      <Path d="M-28 -28 L-17 -40 H-3 V-28 Z M2 -28 V-40 H16 L26 -28 Z" fill={C.sky} />
      <Path d="M-60 -16 H60" stroke={C.line} strokeWidth={2} />
      <Rect x={54} y={-22} width={6} height={5} rx={2} fill={C.mustard} />
      <Rect x={-61} y={-22} width={4} height={6} rx={1} fill={C.brick} />
      {[-36, 36].map((cx) => (
        <G key={cx}>
          <Circle cx={cx} cy={-7} r={9} fill={C.ink} />
          <Circle cx={cx} cy={-7} r={4} fill={C.line} />
        </G>
      ))}
    </G>
  );
}

function PoliceCar({ x, y, k = 1, turn = 0 }: { x: number; y: number; k?: number; turn?: number }) {
  return (
    <G transform={`translate(${x} ${y}) rotate(${turn}) scale(${k})`}>
      <Path d="M-46 -6 V-20 L-26 -23 L-15 -37 H15 L27 -23 L45 -19 V-6 Z" fill="#26395C" />
      <Path d="M-15 -6 V-23 H16 V-6 Z" fill={WHITE} />
      <Path d="M-20 -23 L-12 -33 H-1 V-23 Z M3 -23 V-33 H13 L21 -23 Z" fill={C.sky} />
      <Rect x={-8} y={-42} width={8} height={5} fill={C.brick} />
      <Rect x={0} y={-42} width={8} height={5} fill="#5E8FD0" />
      <T x={0.5} y={-11} fontSize={8} fontWeight="700" fill="#26395C" textAnchor="middle">{t('POLICE')}</T>
      {[-28, 28].map((cx) => (
        <G key={cx}>
          <Circle cx={cx} cy={-6} r={7} fill={C.ink} />
          <Circle cx={cx} cy={-6} r={3} fill={C.line} />
        </G>
      ))}
    </G>
  );
}

function Head({ x, y, k = 1, hair = '#3B3029', bun, cap, flat }: { x: number; y: number; k?: number; hair?: string; bun?: boolean; cap?: boolean; flat?: boolean }) {
  return (
    <G transform={`translate(${x} ${y}) scale(${k})`}>
      {bun && <Circle cy={-21} r={8} fill={hair} />}
      <Circle r={17} fill="#E2B08C" />
      <Path d="M-17 -4 Q-14 -19 0 -18 Q14 -19 17 -4 Q8 -11 0 -11 Q-8 -11 -17 -4" fill={hair} />
      {cap && <Path d="M-19 -9 Q0 -34 19 -9 Z" fill="#162440" />}
      <Circle cx={-6} cy={1} r={1.8} fill={C.ink} />
      <Circle cx={6} cy={1} r={1.8} fill={C.ink} />
      <Path d={flat ? 'M-5 9 H5' : 'M-6 8 Q0 12 6 8'} stroke={C.ink} strokeWidth={1.8} fill="none" />
    </G>
  );
}

function Body({ x, y, color, h = 44 }: { x: number; y: number; color: string; h?: number }) {
  return <Path d={`M${x - 21} ${y} V${y - h + 14} Q${x - 21} ${y - h} ${x} ${y - h} Q${x + 21} ${y - h} ${x + 21} ${y - h + 14} V${y} Z`} fill={color} />;
}

/** Clapboard house with a two-car garage. */
function House({ x, y, k = 1, wall = C.plaster, roof = C.tileSoft, open }: { x: number; y: number; k?: number; wall?: string; roof?: string; open?: boolean }) {
  return (
    <G transform={`translate(${x} ${y}) scale(${k})`}>
      <Rect x={-38} y={-34} width={76} height={34} fill={wall} />
      <Path d="M-44 -33 L-20 -56 H20 L44 -33 Z" fill={roof} />
      <Rect x={-31} y={-24} width={34} height={24} fill={open ? C.ink : WHITE} />
      {!open && <Path d="M-31 -16 H3 M-31 -8 H3" stroke={C.line} strokeWidth={1.4} />}
      <Rect x={12} y={-22} width={11} height={22} fill={C.brick} />
      <Rect x={27} y={-23} width={8} height={10} fill={C.sky} />
    </G>
  );
}

function Suburb({ sky = C.sky }: { sky?: string }) {
  return (
    <G>
      <Rect width={300} height={168} fill={sky} />
      <House x={42} y={92} k={0.7} wall={C.plaster} roof={C.tileSoft} />
      <House x={254} y={92} k={0.7} wall="#E3CFA9" roof="#8A6040" />
      <Rect y={92} width={300} height={76} fill={LAWN} />
      <Path d={Array.from({ length: 21 }, (_, i) => `M${i * 15} 100 V84 l3 -4 l3 4 V100 Z`).join(' ')} fill={WHITE} />
    </G>
  );
}

function Pool({ y = 126 }: { y?: number }) {
  return (
    <G>
      <Rect y={y - 8} width={300} height={8} fill={C.line} />
      <Rect y={y} width={300} height={168 - y} fill={WATER} />
      <Path d={`M12 ${y + 12} q8 -5 16 0 t16 0 M222 ${y + 22} q8 -5 16 0 t16 0 M60 ${y + 30} q8 -5 16 0 t16 0`} stroke={C.sky} strokeWidth={2} fill="none" />
    </G>
  );
}

export function Ending({ id }: { id: string }) {
  if (id === 'got_away')
    return (
      <G>
        <Rect width={300} height={168} fill={C.plaster} />
        <Rect x={196} y={18} width={76} height={62} fill={C.sky} />
        <Path d="M234 18 V80 M196 48 H272" stroke={WHITE} strokeWidth={4} />
        <Rect y={118} width={300} height={50} fill="#8A6040" />
        <Path d="M52 118 Q38 96 56 82 V72 H80 V82 Q98 96 84 118 Z" fill="#3F6FA0" />
        <Path d="M118 118 Q104 96 122 82 V72 H146 V82 Q164 96 150 118 Z" fill="#5E8F62" />
        <Path d="M70 60 Q100 30 130 54" stroke={C.inkSoft} strokeWidth={2.5} strokeDasharray="5 5" fill="none" />
        <Circle cx={132} cy={56} r={6} fill="none" stroke={C.mustard} strokeWidth={3.5} />
        <Path d="M132 62 V78 M132 70 H138 M132 76 H137" stroke={C.mustard} strokeWidth={3.5} />
        <Body x={234} y={168} color={C.tileSoft} h={64} />
        <Head x={234} y={90} />
        <Doily x={101} y={120} k={2.2} />
      </G>
    );
  if (id === 'travis')
    return (
      <G>
        <Suburb />
        <Rect y={132} width={300} height={36} fill={ROAD} />
        <Path d="M66 140 V112 L92 108 L106 88 H150 L164 108 L196 114 V140 Z" fill={C.brick} />
        <Path d="M98 108 L109 93 H126 V108 Z M131 108 V93 H147 L157 108 Z" fill={C.sky} />
        <Circle cx={92} cy={140} r={11} fill={C.ink} />
        <Circle cx={170} cy={140} r={11} fill={C.ink} />
        <Path d="M130 84 q-16 -20 -22 -6 q-2 8 22 8 q24 0 22 -8 q-6 -14 -22 6 Z" fill={C.mustard} />
        <Path d="M128 85 V138 M68 122 H194" stroke={C.mustard} strokeWidth={5} />
        <Body x={224} y={168} color="#C46A3B" h={56} />
        <Head x={224} y={100} hair="#A66C31" />
        <Body x={34} y={168} color={C.tileSoft} h={50} />
        <Head x={34} y={106} flat />
        <Path d="M54 168 V112" stroke="#8A6040" strokeWidth={4} />
        <Path d="M44 112 Q54 98 64 112 Z" fill="none" stroke={C.ink} strokeWidth={2} />
      </G>
    );
  if (id === 'artwork')
    return (
      <G>
        <Suburb />
        <Pool />
        <Swan x={128} y={136} k={1.05} turn={24} />
        <Rect y={138} width={300} height={30} fill={WATER} opacity={0.82} />
        <Doily x={196} y={146} k={0.9} />
        <Path d="M20 126 V96 M20 98 Q42 114 64 98 M64 126 V96" stroke={C.brick} strokeWidth={4} fill="none" />
        <Rect x={206} y={74} width={82} height={34} rx={3} fill={C.paper} stroke={C.mustard} strokeWidth={3} />
        <T x={247} y={90} fontSize={12} fontWeight="700" fill={C.ink} textAnchor="middle">{t('“THE SWAN”')}</T>
        <T x={247} y={102} fontSize={8} fill={C.inkSoft} textAnchor="middle">{t('Mixed media')}</T>
        <Rect x={244} y={108} width={6} height={16} fill={C.mustard} />
      </G>
    );
  if (id === 'president')
    return (
      <G>
        <Suburb />
        <Pool y={132} />
        <Swan x={44} y={142} k={0.8} turn={26} />
        <Rect y={144} width={300} height={24} fill={WATER} opacity={0.82} />
        <Path d="M222 132 V84 H284 V132 M222 98 H284 M222 114 H284 M238 84 V132 M253 84 V132 M268 84 V132" stroke={C.ink} strokeWidth={2.5} fill="none" />
        <Path d="M246 98 Q246 86 258 86 Q270 86 270 98 Z" fill="#C2473A" />
        <Path d="M258 98 V104" stroke={C.mustard} strokeWidth={3} />
        <Body x={148} y={132} color="#3F6FA0" h={58} />
        <Head x={148} y={62} flat />
        <Rect x={112} y={96} width={72} height={36} rx={2} fill="#8A6040" />
        <Rect x={106} y={91} width={84} height={7} rx={2} fill="#6F4B31" />
        <Rect x={118} y={105} width={60} height={17} rx={2} fill={C.mustard} />
        <T x={148} y={117} fontSize={8} fontWeight="700" fill={C.ink} textAnchor="middle">{t('PRESIDENT')}</T>
        <G transform="translate(182 82) rotate(-28)">
          <Rect x={-9} y={-12} width={18} height={10} rx={2} fill="#6F4B31" />
          <Rect x={-1.5} y={-3} width={3} height={18} fill="#8A6040" />
        </G>
      </G>
    );
  if (id === 'insurance')
    return (
      <G>
        <Suburb sky="#E9C48E" />
        <Rect y={126} width={300} height={42} fill={ROAD} />
        <PoliceCar x={92} y={150} k={1.5} />
        <Head x={106} y={106} k={0.42} hair="#B9B4AA" bun flat />
        <Path d="M190 150 Q206 138 222 150 Z" fill={C.mustard} />
        <G transform="translate(240 92) rotate(9)">
          <Rect width={46} height={34} fill={C.paper} />
          <Line x1={23} y1={0} x2={23} y2={34} stroke={C.line} strokeWidth={2} />
          <Path d="M27 22 V17 L31 12 H38 L42 17 V22 Z" fill={C.brick} />
          <Path d="M46 0 H38 L46 8 Z" fill={C.mustard} />
          <Path d="M4 8 H19 M4 14 H19 M4 20 H14" stroke={C.inkSoft} strokeWidth={2} />
        </G>
      </G>
    );
  if (id === 'family')
    return (
      <G>
        <Suburb />
        <Rect y={118} width={300} height={50} fill="#A8C9CC" />
        <Path d="M0 134 H300 M0 151 H300 M50 118 V168 M100 118 V168 M150 118 V168 M200 118 V168 M250 118 V168" stroke={WHITE} strokeWidth={1.5} />
        <Body x={104} y={160} color="#A8506B" h={56} />
        <Head x={104} y={92} hair="#B9B4AA" bun flat />
        <Path d="M122 124 L160 158" stroke="#8A6040" strokeWidth={5} />
        <Path d="M150 160 L166 148 L174 156 L158 168 Z" fill={C.mustard} />
        <Body x={214} y={160} color={C.tileSoft} h={56} />
        <Head x={214} y={92} flat />
        <Path d="M196 126 H232" stroke="#E2B08C" strokeWidth={7} strokeLinecap="round" />
        <Doily x={30} y={150} />
      </G>
    );
  if (id === 'confession')
    return (
      <G>
        <Suburb />
        <Rect y={132} width={300} height={36} fill={ROAD} />
        <Path d="M232 132 V22 H150 V50" stroke={C.mustard} strokeWidth={6} fill="none" />
        <Swan x={150} y={84} k={0.62} turn={-8} />
        <Circle cx={56} cy={138} r={17} fill="none" stroke={C.ink} strokeWidth={3} />
        <Circle cx={112} cy={138} r={17} fill="none" stroke={C.ink} strokeWidth={3} />
        <Path d="M56 138 L72 112 H102 L112 138 M72 112 L84 138 L102 112 M84 138 H56 M102 112 L99 102 H108" stroke={C.brick} strokeWidth={3.5} fill="none" />
        <Doily x={71} y={109} k={0.8} />
        <Path d="M72 106 Q70 82 84 78 L92 86 L102 102" stroke={C.tileSoft} strokeWidth={11} strokeLinecap="round" fill="none" />
        <Head x={88} y={64} k={0.8} />
      </G>
    );
  return (
    <G>
      <Suburb sky="#8FA9B5" />
      <Rect y={126} width={300} height={42} fill={ROAD} />
      <PoliceCar x={70} y={150} k={1.35} />
      <Head x={56} y={112} k={0.4} flat />
      <G transform="translate(236 150) scale(-1.35 1.35)">
        <Path d="M-46 -6 V-20 L-26 -23 L-15 -37 H15 L27 -23 L45 -19 V-6 Z" fill="#A8506B" />
        <Path d="M-20 -23 L-12 -33 H-1 V-23 Z M3 -23 V-33 H13 L21 -23 Z" fill={C.sky} />
        <Circle cx={-28} cy={-6} r={7} fill={C.ink} />
        <Circle cx={28} cy={-6} r={7} fill={C.ink} />
      </G>
      <Head x={224} y={112} k={0.4} hair="#B9B4AA" bun flat />
      <Path d="M138 150 Q153 138 168 150 Z" fill={C.mustard} />
    </G>
  );
}

const ROAD_POINTS = [[34, 316], [258, 316], [258, 230], [42, 230], [42, 144], [222, 144]] as const;
const LENGTHS = ROAD_POINTS.slice(1).map(([x, y], i) => Math.abs(x - ROAD_POINTS[i][0]) + Math.abs(y - ROAD_POINTS[i][1]));
const TOTAL = LENGTHS.reduce((a, b) => a + b, 0);
/** Speed bumps, as distance along the road; six of them, two on each straight. */
const BUMPS = [70, 185, 345, 480, 650, 750];

function roadPoint(distance: number) {
  let left = Math.max(0, Math.min(TOTAL, distance));
  let i = 0;
  while (i < LENGTHS.length - 1 && left > LENGTHS[i]) left -= LENGTHS[i++];
  const [x0, y0] = ROAD_POINTS[i];
  const [x1, y1] = ROAD_POINTS[i + 1];
  const f = left / LENGTHS[i];
  return { x: x0 + (x1 - x0) * f, y: y0 + (y1 - y0) * f, back: x1 < x0 };
}

export function Arrival({ progress, height }: { progress: number; height: number }) {
  const distance = Math.max(0, Math.min(1, progress)) * TOTAL;
  const { x, y, back } = roadPoint(distance);
  const near = Math.min(...BUMPS.map((b) => Math.abs(b - distance)));
  const hop = Math.max(0, 12 - near) * 0.6;
  const path = `M${ROAD_POINTS.map(([a, b]) => `${a} ${b}`).join(' L')}`;
  return (
    <Svg width={height * (300 / 364)} height={height} viewBox="0 0 300 364" accessibilityLabel={t('A police car takes the neighborhood’s six speed bumps one at a time')}>
      <Rect width={300} height={364} fill={LAWN} />
      <Rect width={300} height={34} fill={C.sky} />
      <Path d={path} stroke={C.line} strokeWidth={34} strokeLinejoin="round" strokeLinecap="round" fill="none" />
      <Path d={path} stroke={ROAD} strokeWidth={26} strokeLinejoin="round" strokeLinecap="round" fill="none" />
      <House x={92} y={289} k={0.62} roof="#8A6040" />
      <House x={176} y={289} k={0.62} wall="#E3CFA9" roof={C.tile} />
      <House x={112} y={203} k={0.62} wall="#D7DDE0" roof={C.brick} />
      <House x={200} y={203} k={0.62} roof={C.tileSoft} />
      <House x={70} y={116} k={0.62} wall="#E3CFA9" roof="#8A6040" />
      <Rect x={118} y={48} width={90} height={62} rx={10} fill={C.line} />
      <Rect x={124} y={54} width={78} height={50} rx={7} fill={WATER} />
      <Swan x={160} y={94} k={0.44} turn={26} />
      <Doily x={186} y={92} k={0.5} />
      <House x={254} y={130} k={0.95} roof={C.brick} open />
      {BUMPS.map((b) => {
        const p = roadPoint(b);
        return <Rect key={b} x={p.x - 4} y={p.y - 13} width={8} height={26} rx={3} fill={distance > b ? '#A98E4E' : C.mustard} />;
      })}
      <Rect x={2} y={326} width={26} height={34} fill={C.plaster} />
      <Path d="M-2 328 L15 316 L32 328 Z" fill={C.tile} />
      <Rect x={8} y={334} width={13} height={11} fill={C.sky} />
      <Path d={progress > 0 ? 'M30 334 V300' : 'M30 334 H76'} stroke={C.brick} strokeWidth={4} />
      <Rect x={262} y={330} width={24} height={26} rx={2} fill={C.paper} stroke={C.ink} strokeWidth={2} />
      <T x={274} y={349} fontSize={14} fontWeight="700" fill={C.ink} textAnchor="middle">10</T>
      {back ? (
        <G transform={`translate(${x} ${y + 8 - hop}) scale(-1 1)`}>
          <PoliceCar x={0} y={0} k={0.55} />
        </G>
      ) : (
        <PoliceCar x={x} y={y + 8 - hop} k={0.55} />
      )}
    </Svg>
  );
}

/** Behind the officer: porch, lawn and the pool with the car in it. Drawn on the 300×192 door canvas. */
export function Outside() {
  return (
    <G>
      <Rect width={300} height={192} fill="#8CCBE4" />
      <Path d="M50 40 q3 -11 15 -9 q7 -10 18 -2 q13 0 12 11 Z M200 34 q3 -9 13 -7 q7 -8 15 -1 q11 0 10 8 Z" fill="#FFFFFF" />
      <House x={78} y={106} k={0.8} wall={C.plaster} roof={C.tileSoft} /><House x={232} y={104} k={0.7} wall="#D98F6C" roof="#5D3B25" />
      <Rect y={104} width={300} height={88} fill="#7FA85F" />
      <Path d={Array.from({ length: 19 }, (_, i) => `M${40 + i * 12} 118 V98 l3.5 -4 l3.5 4 V118 Z`).join(' ')} fill={WHITE} /><Rect x={38} y={106} width={226} height={3} fill={WHITE} />
      <Path d="M178 126 H300 V178 H164 Z" fill="#E4DCC8" /><Path d="M184 132 H300 V171 H172 Z" fill={WATER} />
      <Swan x={219} y={118} k={0.78} turn={128} />
      <Path d="M174 163 L179 147 Q194 141 206 147 T232 147 T258 147 H300 V171 H172 Z" fill="#2F93AC" />
      <Path d="M186 157 q6 -4 12 0 t12 0 M232 155 q6 -4 12 0 t12 0" stroke="#A8DCE4" strokeWidth={2} fill="none" />
      <Doily x={246} y={163} k={0.5} />
      <Rect y={176} width={300} height={16} fill="#B98B55" /><Path d="M0 184 H300" stroke="#9A7143" strokeWidth={1.5} />
      <Rect width={300} height={23} fill={WHITE} /><Rect y={23} width={300} height={3} fill={C.line} />
      <Rect x={46} y={23} width={9} height={155} fill={WHITE} /><Rect x={53} y={23} width={2} height={155} fill={C.line} />
      <Path d="M55 146 H98 M62 146 V178 M72 146 V178 M82 146 V178 M92 146 V178" stroke={WHITE} strokeWidth={4} />
    </G>
  );
}
