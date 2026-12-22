import Svg, { Circle, Ellipse, G, Line, Path, Rect, Text as T } from 'react-native-svg';
import { t } from '../i18n';
import { C, F } from '../ui/theme';

const SWAN = '#FBF7EC';
const SHADE = '#DDD3BD';
const WATER = '#7FAFB6';
const LAKE = '#A9CBD0';
const LAWN = '#8FA878';

/** Pedal boat, about 96 wide; the origin is the middle of the hull at the waterline. Faces right. */
function Swan({ x, y, k = 1, veil }: { x: number; y: number; k?: number; veil?: boolean }) {
  return (
    <G transform={`translate(${x} ${y}) scale(${k})`}>
      <Path d="M-46 -30 L-34 -22 L-40 -10 Z" fill={SHADE} />
      <Path d="M-44 -22 Q-44 0 -20 0 H22 Q42 -2 42 -22 Z" fill={SWAN} />
      <Path d="M26 -14 C50 -24 14 -52 32 -68 C38 -74 48 -70 47 -62" stroke={SWAN} strokeWidth={11} strokeLinecap="round" fill="none" />
      <Path d="M50 -66 L64 -59 L50 -56 Z" fill={C.mustard} />
      <Circle cx={46} cy={-65} r={2} fill={C.ink} />
      <Path d="M-30 -18 Q-10 -30 10 -16 Q-6 -4 -26 -8 Z" fill={SHADE} />
      <Rect x={-26} y={-34} width={6} height={14} rx={2} fill={C.brick} />
      {veil && (
        <>
          <Path d="M34 -76 Q50 -82 53 -68 L46 -46 Q30 -24 -8 -16 Q14 -48 34 -76 Z" fill="#FFFFFF" opacity={0.72} />
          <Circle cx={36} cy={-76} r={3} fill={C.brick} />
          <Circle cx={42} cy={-79} r={3} fill={C.mustard} />
          <Circle cx={48} cy={-78} r={3} fill={C.brick} />
        </>
      )}
    </G>
  );
}

type Look = 'groom' | 'bride' | 'mother' | 'best' | 'dj' | 'guest' | 'officer';
const BODY: Record<Look, string> = { groom: C.ink, bride: '#FFFFFF', mother: '#A8506B', best: '#56625D', dj: C.chair, guest: C.tileSoft, officer: '#26395C' };

/** Head-and-shoulders figure, 34 wide; the origin is the bottom of the chest. */
function Person({ x, y, look, k = 1, glum, body }: { x: number; y: number; look: Look; k?: number; glum?: boolean; body?: string }) {
  const tux = look === 'groom' || look === 'best';
  return (
    <G transform={`translate(${x} ${y}) scale(${k})`}>
      {look === 'bride' && <Path d="M-14 -46 Q0 -62 14 -46 L20 -8 H-20 Z" fill="#FFFFFF" opacity={0.75} />}
      <Path d="M-17 0 V-14 Q-17 -25 0 -25 Q17 -25 17 -14 V0 Z" fill={body ?? BODY[look]} />
      {tux && (
        <>
          <Path d="M-6 -25 L0 -8 L6 -25 Z" fill={C.paper} />
          <Path d="M-6 -25 L0 -21.5 L-6 -18 Z M6 -25 L0 -21.5 L6 -18 Z" fill={C.brick} />
        </>
      )}
      {look === 'mother' && <Path d="M-8 -23 Q0 -15 8 -23" stroke={SWAN} strokeWidth={2.5} fill="none" />}
      <Circle cy={-36} r={12} fill="#E2B08C" />
      {look === 'officer' ? (
        <>
          <Path d="M-14 -39 Q0 -58 14 -39 Z" fill="#162440" />
          <Circle cy={-45} r={2.2} fill={C.mustard} />
        </>
      ) : (
        <Path d={look === 'mother' ? 'M-14 -33 Q-18 -54 0 -54 Q18 -54 14 -33 Q8 -44 0 -44 Q-8 -44 -14 -33 Z' : 'M-12 -37 Q-12 -50 0 -50 Q12 -50 12 -37 Q4 -44 -12 -37 Z'} fill={look === 'mother' ? '#B9B2A4' : '#3B3029'} />
      )}
      <Circle cx={-4.5} cy={-36} r={1.4} fill={C.ink} />
      <Circle cx={4.5} cy={-36} r={1.4} fill={C.ink} />
      <Path d={glum ? 'M-4 -28.5 Q0 -32 4 -28.5' : 'M-4 -31 Q0 -27.5 4 -31'} stroke={C.ink} strokeWidth={1.4} fill="none" strokeLinecap="round" />
    </G>
  );
}

function Lights({ y = 14 }: { y?: number }) {
  return (
    <>
      <Path d={`M0 ${y} Q50 ${y + 18} 100 ${y} Q150 ${y + 18} 200 ${y} Q250 ${y + 18} 300 ${y}`} stroke={C.inkSoft} strokeWidth={1.2} fill="none" />
      {[20, 50, 80, 120, 150, 180, 220, 250, 280].map((x) => (
        <Circle key={x} cx={x} cy={y + (x % 100 === 50 ? 10 : 7)} r={3} fill="#F0D9A2" />
      ))}
    </>
  );
}

function Hall({ wall = '#D9CFB7' }: { wall?: string }) {
  return (
    <>
      <Rect width={300} height={168} fill={wall} />
      <Rect y={132} width={300} height={36} fill="#8A6040" />
      <Lights />
    </>
  );
}

function Lake() {
  return (
    <>
      <Rect width={300} height={168} fill={C.sky} />
      <Path d="M0 78 Q60 52 120 74 Q190 48 300 72 V96 H0 Z" fill={C.tileSoft} />
      <Rect y={88} width={300} height={80} fill={WATER} />
      {[[24, 104], [120, 98], [236, 108], [70, 154], [200, 156]].map(([x, y]) => (
        <Line key={x} x1={x} y1={y} x2={x + 26} y2={y} stroke={LAKE} strokeWidth={2.5} strokeLinecap="round" />
      ))}
    </>
  );
}

function Sign({ x, y, w, text, size = 10 }: { x: number; y: number; w: number; text: string; size?: number }) {
  return (
    <>
      <Rect x={x - w / 2} y={y - 11} width={w} height={17} rx={2} fill={C.paper} stroke={C.line} />
      <T x={x} y={y + 1.5} fontSize={size} fontWeight="bold" textAnchor="middle" fill={C.brick}>{text}</T>
    </>
  );
}

function Cake({ x, y }: { x: number; y: number }) {
  return (
    <G transform={`translate(${x} ${y})`}>
      {[0, 1, 2, 3].map((i) => (
        <Rect key={i} x={-32 + i * 7} y={-16 - i * 16} width={64 - i * 14} height={16} rx={2} fill={i % 2 ? '#F3DDE0' : SWAN} stroke={SHADE} />
      ))}
      <Path d="M34 0 V-16 H16 L22 0 Z M27 -16 V-32 H12 L17 -16 Z" fill="#D9CFB7" />
    </G>
  );
}

function Free() {
  return (
    <>
      <Hall />
      <Rect x={14} y={42} width={58} height={90} fill="#5D3B25" />
      <Rect x={19} y={47} width={48} height={85} fill="#8A6040" />
      <Circle cx={60} cy={92} r={2.6} fill={C.mustard} />
      <Swan x={210} y={140} k={1.1} veil />
      <Person x={128} y={140} look="groom" k={1.25} />
    </>
  );
}

function BestMan() {
  return (
    <>
      <Hall />
      <Rect x={18} y={106} width={104} height={8} fill={C.paper} />
      <Rect x={24} y={114} width={92} height={30} fill={SHADE} />
      <Cake x={70} y={106} />
      <Person x={170} y={144} look="officer" k={1.15} />
      <Person x={216} y={144} look="best" k={1.2} />
      <Person x={262} y={144} look="officer" k={1.15} />
      <Path d="M210 108 Q216 113 223 108" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" fill="none" />
      <Path d="M206 130 L228 130 L217 121 Z" fill="#F3DDE0" stroke={C.brick} />
    </>
  );
}

function Shared() {
  return (
    <>
      <Rect width={300} height={168} fill="#35507E" />
      <Rect x={0} y={34} width={300} height={74} fill={C.plaster} />
      {[20, 72, 124, 176, 228, 270].map((x) => <Rect key={x} x={x} y={50} width={20} height={40} rx={10} fill="#F0D9A2" />)}
      <Rect y={108} width={300} height={60} fill={LAWN} />
      <Person x={114} y={112} look="mother" k={0.85} />
      <Swan x={118} y={132} k={1.05} />
      <Path d="M99 93 H129 V104 H99 Z" fill={C.mustard} />
      <Ellipse cx={116} cy={138} rx={92} ry={13} fill={WATER} />
      <Path d="M24 138 Q116 164 208 138 V150 Q116 176 24 150 Z" fill="#A99E84" />
      {[0, 1, 2].map((i) => <Person key={i} x={222 + i * 24} y={128 + i * 10} look="guest" k={0.6} body={[C.chair, C.mustard, C.tileSoft][i]} />)}
      <Person x={284} y={164} look="groom" k={0.75} glum />
      <Sign x={244} y={26} w={96} text={t('SWAN RIDES')} size={9} />
    </>
  );
}

function Dj() {
  return (
    <>
      <Hall wall="#3A2A3E" />
      <Path d="M150 0 L96 132 H204 Z" fill="#F0D9A2" opacity={0.28} />
      <Person x={150} y={118} look="dj" k={1.35} glum />
      <Path d="M135 66 Q150 40 165 66" stroke={C.ink} strokeWidth={4} fill="none" />
      <Rect x={131} y={64} width={7} height={13} rx={3} fill={C.ink} />
      <Rect x={162} y={64} width={7} height={13} rx={3} fill={C.ink} />
      <Rect x={98} y={106} width={104} height={40} rx={3} fill={C.ink} />
      <Circle cx={122} cy={106} r={11} fill={C.inkSoft} />
      <Circle cx={178} cy={106} r={11} fill={C.inkSoft} />
      <Circle cx={141} cy={128} r={8} stroke="#B9C4C1" strokeWidth={3} fill="none" />
      <Circle cx={160} cy={128} r={8} stroke="#B9C4C1" strokeWidth={3} fill="none" />
      <Person x={48} y={146} look="officer" k={1.2} />
      {[[222, 142], [236, 146], [250, 141], [264, 147], [243, 135], [257, 133]].map(([x, y]) => (
        <G key={`${x}`}>
          <Circle cx={x} cy={y} r={7} fill={C.mustard} />
          <Circle cx={x} cy={y} r={4.5} stroke="#B98B2A" fill="none" />
        </G>
      ))}
    </>
  );
}

function Both() {
  return (
    <>
      <Lake />
      <Person x={128} y={114} look="groom" k={0.9} glum />
      <Person x={164} y={114} look="dj" k={0.9} />
      <Swan x={150} y={138} k={1.35} />
      <Line x1={174} y1={96} x2={184} y2={89} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <G key={i} transform={`translate(${246 + i * 18} ${132 + i * 7})`}>
          <Ellipse rx={7} ry={4} fill="#8A6040" />
          <Circle cx={-6} cy={-5} r={3.4} fill={C.tile} />
          <Path d="M-9 -5 L-13 -4 L-9 -3 Z" fill={C.mustard} />
        </G>
      ))}
    </>
  );
}

function Honeymoon() {
  return (
    <>
      <Rect width={300} height={168} fill="#26395C" />
      <Circle cx={236} cy={30} r={13} fill="#F0D9A2" />
      {[[30, 20], [84, 34], [138, 16], [188, 40], [276, 58]].map(([x, y]) => <Circle key={x} cx={x} cy={y} r={1.6} fill={C.paper} />)}
      <Path d="M0 78 Q60 52 120 74 Q190 48 300 72 V96 H0 Z" fill="#35507E" />
      <Rect y={88} width={300} height={80} fill="#4C6F8A" />
      {[[222, 100], [214, 112], [226, 124], [96, 156], [250, 154]].map(([x, y]) => (
        <Line key={x} x1={x} y1={y} x2={x + 28} y2={y} stroke="#F0D9A2" opacity={0.55} strokeWidth={2.5} strokeLinecap="round" />
      ))}
      <Person x={136} y={116} look="groom" k={0.85} />
      <Person x={166} y={116} look="bride" k={0.85} />
      <Swan x={154} y={140} k={1.35} />
      <Person x={40} y={140} look="mother" k={0.95} glum />
      <Rect x={44} y={118} width={17} height={13} rx={1.5} fill={C.brick} />
      <Line x1={52.5} y1={118} x2={52.5} y2={131} stroke={C.paper} strokeWidth={1.2} />
      <Rect x={0} y={140} width={76} height={9} fill="#8A6040" />
      {[12, 58].map((x) => <Rect key={x} x={x} y={149} width={7} height={19} fill="#5D3B25" />)}
    </>
  );
}

function Honest() {
  return (
    <>
      <Lake />
      <Person x={208} y={86} look="bride" k={0.75} />
      <Swan x={212} y={104} k={0.95} />
      <Rect x={0} y={140} width={118} height={9} fill="#8A6040" />
      {[14, 58, 102].map((x) => <Rect key={x} x={x} y={149} width={7} height={19} fill="#5D3B25" />)}
      <Person x={58} y={140} look="groom" k={1.2} glum />
      <Line x1={76} y1={124} x2={92} y2={98} stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
      <Circle cx={93} cy={95} r={5} fill="#E2B08C" />
    </>
  );
}

function Station() {
  return (
    <>
      <Rect width={300} height={168} fill="#26395C" />
      <Circle cx={262} cy={28} r={11} fill="#F0D9A2" />
      <Rect y={132} width={300} height={36} fill="#59655F" />
      <Path d="M112 134 V104 Q114 96 126 94 L146 72 H208 L230 94 H262 Q272 96 272 106 V134 Z" fill={C.paper} />
      <Path d="M112 134 V112 H272 V134 Z" fill={C.ink} />
      <Path d="M150 77 H176 V94 H134 Z" fill={C.sky} />
      <Path d="M182 77 H205 L220 94 H182 Z" fill={C.sky} />
      <G transform="translate(156 95) scale(0.45)"><Person x={0} y={0} look="groom" glum /></G>
      <Rect x={164} y={64} width={14} height={8} rx={2} fill={C.brick} />
      <Rect x={178} y={64} width={14} height={8} rx={2} fill="#4C7FD1" />
      {[146, 238].map((x) => (
        <G key={x}>
          <Circle cx={x} cy={136} r={13} fill="#171D23" />
          <Circle cx={x} cy={136} r={5} fill="#B9C4C1" />
        </G>
      ))}
      <T x={200} y={127} fontSize={12} fontWeight="bold" textAnchor="middle" fill={C.paper}>{t('POLICE')}</T>
      <Line x1={112} y1={122} x2={80} y2={96} stroke="#B9C4C1" strokeWidth={2.5} />
      <Swan x={48} y={144} k={0.85} />
      <Sign x={56} y={36} w={92} text={t('JUST MARRIED')} />
      <Path d="M100 40 L114 98" stroke={C.line} strokeWidth={1.5} />
    </>
  );
}

/** Drawn on a 300×168 canvas, background included. */
export function Ending({ id }: { id: string }) {
  return (
    <G>
      {id === 'got_away' && <Free />}
      {id === 'best_man' && <BestMan />}
      {id === 'shared' && <Shared />}
      {id === 'freddy' && <Dj />}
      {id === 'both' && <Both />}
      {id === 'honeymoon' && <Honeymoon />}
      {id === 'confession' && <Honest />}
      {id === 'arrested' && <Station />}
    </G>
  );
}

const CX = 150;
const CY = 226;

/** Five laps that also creep toward the door, so the player sees both the dancing and the danger. */
function lap(progress: number, behind: number) {
  const p = Math.max(0, Math.min(1, progress));
  const a = (p * 5 - behind * 0.075) * 2 * Math.PI + Math.PI / 2;
  return { x: CX + Math.cos(a) * 104, y: CY - p * 34 + Math.sin(a) * 52 };
}

const LINE: { look: Look; body?: string }[] = [
  { look: 'officer' }, { look: 'officer' }, { look: 'mother' }, { look: 'guest' }, { look: 'bride' },
  { look: 'guest', body: C.mustard }, { look: 'best' }, { look: 'guest', body: '#5B6C8F' },
];

export function Arrival({ progress, height }: { progress: number; height: number }) {
  const dancers = LINE.map((who, i) => ({ ...who, i, ...lap(progress, i) })).sort((a, b) => a.y - b.y);
  return (
    <Svg width={height * (300 / 364)} height={height} viewBox="0 0 300 364" accessibilityLabel={t('Two officers caught in the conga line on their way to the bridal suite')}>
      <Rect width={300} height={364} fill={C.plaster} />
      <Rect y={128} width={300} height={236} fill="#8A6040" />
      <Rect y={122} width={300} height={7} fill="#A99E84" />
      <G transform="translate(0 6)"><Lights /></G>
      <Rect x={118} y={44} width={64} height={84} fill="#5D3B25" />
      <Rect x={123} y={49} width={54} height={79} fill={C.chair} />
      <Circle cx={170} cy={92} r={2.8} fill={C.mustard} />
      <Sign x={150} y={38} w={100} text={t('BRIDAL SUITE')} />
      <Person x={48} y={112} look="dj" k={0.9} />
      <Rect x={18} y={100} width={60} height={30} rx={2} fill={C.ink} />
      <Circle cx={34} cy={100} r={7} fill={C.inkSoft} />
      <Circle cx={62} cy={100} r={7} fill={C.inkSoft} />
      <Rect x={212} y={120} width={78} height={12} fill={C.paper} />
      <G transform="translate(210 20) scale(0.95)"><Cake x={42} y={105} /></G>
      <Ellipse cx={CX} cy={CY - 6} rx={138} ry={92} fill="#B98B55" />
      <Ellipse cx={CX} cy={CY - 6} rx={138} ry={92} fill="none" stroke="#F0D9A2" strokeWidth={3} />
      {dancers.map((d) => <Person key={d.i} x={d.x} y={d.y + 22 + (d.i % 2) * 2} look={d.look} body={d.body} k={0.92} />)}
      {[[26, 344], [274, 344]].map(([x, y]) => (
        <G key={x}>
          <Ellipse cx={x} cy={y} rx={40} ry={18} fill={C.paper} />
          <Circle cx={x} cy={y - 10} r={7} fill={C.brick} />
          <Circle cx={x + 9} cy={y - 7} r={5} fill="#F3DDE0" />
        </G>
      ))}
    </Svg>
  );
}

/** Behind the officer: the dance floor. Drawn on the 300×192 door canvas. */
export function Outside() {
  return (
    <G>
      <Rect width={300} height={192} fill="#6E3B57" />
      <Rect x={62} width={26} height={150} fill="#8C4F6E" /><Rect x={214} width={26} height={150} fill="#8C4F6E" />
      <Rect y={148} width={300} height={44} fill="#8A6040" /><Path d="M0 160 H300 M0 174 H300" stroke="#7A5236" strokeWidth={1.5} />
      <Path d="M44 30 Q97 62 150 34 Q203 62 256 30" stroke="#4A2A38" strokeWidth={1.5} fill="none" />
      {[[56, 37], [74, 45], [92, 48], [110, 45], [190, 45], [208, 48], [226, 45], [244, 37]].map(([x, y]) => (
        <G key={x}><Circle cx={x} cy={y + 3} r={8} fill="#FFE3A0" opacity={0.25} /><Circle cx={x} cy={y + 3} r={3.8} fill="#FFE3A0" /></G>
      ))}
      <Rect x={84} y={8} width={132} height={21} rx={2} fill={C.paper} />
      <T x={150} y={23.5} fontSize={13.5} fontFamily={F.head} textAnchor="middle" fill={C.brick}>{t('JUST MARRIED')}</T>
      <Person x={208} y={158} look="guest" body={C.mustard} k={1.15} /><Person x={241} y={146} look="mother" k={1.05} />
      <Path d="M40 142 H106 L112 180 H34 Z" fill={C.paper} /><Path d="M52 142 L48 180 M73 142 V180 M94 142 L98 180" stroke={SHADE} strokeWidth={2} />
      <Cake x={73} y={142} /><Circle cx={73} cy={75} r={3.5} fill={C.brick} />
    </G>
  );
}

/** In front of the officer, on the player's side of the door. */
export function Inside() {
  return <G transform="translate(284 190) scale(-1 1)"><Swan x={0} y={0} k={0.8} veil /></G>;
}
