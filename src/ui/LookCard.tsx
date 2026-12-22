import { View } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { Car, lampsOf } from './Cars';
import type { CarLook, CopLook, Kind, Outfit, PhoneLook, SkyLook, YouLook } from './looks';
import { Officer, SmallOfficer } from './Officer';
import { MiniPhone } from './Phones';
import { SKIES } from './Skies';
import { U } from './theme';
import { You } from './Windows';

const round = { borderRadius: 8 };

function Lamps({ look }: { look: CarLook }) {
  const [red, blue, y] = lampsOf(look);
  return <><Rect x={red - 11} y={y - 6} width={22} height={11} rx={3} fill="#FF4A5E" />{blue !== red && <Rect x={blue - 11} y={y - 6} width={22} height={11} rx={3} fill="#7CC0FF" />}</>;
}

/** One thing on the rack, on a square card. */
export function LookCard({ kind, id, caseId, size }: { kind: Kind; id: string; caseId: string; size: number }) {
  if (kind === 'you') return <You id={caseId} look={id as YouLook} size={size} />;
  const card = { width: size, height: size, style: round };
  if (kind === 'cop') return <Svg {...card} viewBox="75 28 150 150"><Rect x={75} y={28} width={150} height={150} fill="#8FA2FF" /><Circle cx={150} cy={90} r={62} fill="#C9D2FF" /><Officer look={id as CopLook} mood={0} /></Svg>;
  if (kind === 'phone') return <Svg {...card} viewBox="-42 -14 156 156"><Rect x={-42} y={-14} width={156} height={156} fill="#FFC72E" /><Circle cx={36} cy={64} r={68} fill="#FFE680" /><G transform="rotate(5 36 64)"><MiniPhone look={id as PhoneLook} /></G></Svg>;
  if (kind === 'car') return <Svg {...card} viewBox="-8 -80 224 224"><Rect x={-8} y={-80} width={224} height={224} fill="#FF8FA3" /><Circle cx={104} cy={26} r={88} fill="#FFC2CC" /><Path d="M-8 92 H216 V144 H-8 Z" fill="#5A2A6B" /><Path d="M4 122 H50 M82 122 H128 M160 122 H206" stroke="#FFC2CC" strokeWidth={5} /><Car look={id as CarLook} /><Lamps look={id as CarLook} /></Svg>;
  const sky = SKIES[id as SkyLook];
  return (
    <Svg {...card} viewBox="172 0 188 188"><Rect x={172} width={188} height={188} fill={sky.base} />{sky.back}{sky.fall}<Path d="M172 188 V170 H206 V156 H246 V172 H360 V188 Z" fill={U.edge} /></Svg>
  );
}

/** The five looks of a set in one picture. */
export function SetCard({ outfit, caseId, size }: { outfit: Outfit; caseId: string; size: number }) {
  const sky = SKIES[outfit.sky];
  const window = size * 0.27;
  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox="0 0 200 200" style={round}>
        <Rect width={200} height={200} fill={sky.base} /><G transform="translate(-160 -8)">{sky.back}{sky.fall}</G>
        <Rect y={152} width={200} height={48} fill={U.wall} /><Rect y={152} width={200} height={5} fill={U.edge} />
        <G transform="translate(14 12) rotate(-7 20 40) scale(.6)"><MiniPhone look={outfit.phone} /></G>
        <G transform="translate(-4 100) scale(.78)"><Car look={outfit.car} /><Lamps look={outfit.car} /></G>
        <G transform="translate(176 182) scale(1.12)"><SmallOfficer look={outfit.cop} /></G>
      </Svg>
      <View style={{ position: 'absolute', left: size * 0.36, top: size * 0.08, borderWidth: Math.max(1.5, size * 0.012), borderColor: '#fff', borderRadius: 9 }}><You id={caseId} look={outfit.you} size={window} /></View>
    </View>
  );
}
