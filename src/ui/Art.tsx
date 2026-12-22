import type { ReactElement } from 'react';
import { Image } from 'react-native';
import Svg, { Circle, Ellipse, G, Line, Path, Rect, Text as T } from 'react-native-svg';
import car_doily from '../../assets/renders/car_doily.jpg';
import car_doorbell from '../../assets/renders/car_doorbell.jpg';
import car_doorbell_tr from '../../assets/renders/car_doorbell_tr.jpg';
import car_glovebox from '../../assets/renders/car_glovebox.jpg';
import car_glovebox_tr from '../../assets/renders/car_glovebox_tr.jpg';
import car_pool from '../../assets/renders/car_pool.jpg';
import car_repair from '../../assets/renders/car_repair.jpg';
import car_repair_tr from '../../assets/renders/car_repair_tr.jpg';
import car_wheel from '../../assets/renders/car_wheel.jpg';
import elevator_box from '../../assets/renders/elevator_box.jpg';
import elevator_box_tr from '../../assets/renders/elevator_box_tr.jpg';
import elevator_cat from '../../assets/renders/elevator_cat.jpg';
import elevator_door from '../../assets/renders/elevator_door.jpg';
import elevator_door_tr from '../../assets/renders/elevator_door_tr.jpg';
import elevator_invoice from '../../assets/renders/elevator_invoice.jpg';
import elevator_invoice_tr from '../../assets/renders/elevator_invoice_tr.jpg';
import elevator_ledger from '../../assets/renders/elevator_ledger.jpg';
import elevator_ledger_tr from '../../assets/renders/elevator_ledger_tr.jpg';
import elevator_selfie from '../../assets/renders/elevator_selfie.jpg';
import office_ballots from '../../assets/renders/office_ballots.jpg';
import office_ballots_tr from '../../assets/renders/office_ballots_tr.jpg';
import office_cake from '../../assets/renders/office_cake.jpg';
import office_cake_tr from '../../assets/renders/office_cake_tr.jpg';
import office_cubicle from '../../assets/renders/office_cubicle.jpg';
import office_cubicle_tr from '../../assets/renders/office_cubicle_tr.jpg';
import office_lasagna from '../../assets/renders/office_lasagna.jpg';
import office_lasagna_tr from '../../assets/renders/office_lasagna_tr.jpg';
import office_mug from '../../assets/renders/office_mug.jpg';
import office_mug_tr from '../../assets/renders/office_mug_tr.jpg';
import office_parking from '../../assets/renders/office_parking.jpg';
import office_parking_tr from '../../assets/renders/office_parking_tr.jpg';
import wedding_cake from '../../assets/renders/wedding_cake.jpg';
import wedding_chocolate from '../../assets/renders/wedding_chocolate.jpg';
import wedding_chocolate_tr from '../../assets/renders/wedding_chocolate_tr.jpg';
import wedding_delivery from '../../assets/renders/wedding_delivery.jpg';
import wedding_delivery_tr from '../../assets/renders/wedding_delivery_tr.jpg';
import wedding_invoice from '../../assets/renders/wedding_invoice.jpg';
import wedding_invoice_tr from '../../assets/renders/wedding_invoice_tr.jpg';
import wedding_notebook from '../../assets/renders/wedding_notebook.jpg';
import wedding_notebook_tr from '../../assets/renders/wedding_notebook_tr.jpg';
import wedding_swan from '../../assets/renders/wedding_swan.jpg';
import * as car from '../art/car';
import * as elevator from '../art/elevator';
import * as wedding from '../art/wedding';
import * as office from '../art/office';
import type { AppId } from '../game/types';
import { getLang, t } from '../i18n';
import { C } from './theme';

export function ChairShape({ x = 0, y = 0, k = 1, lit = false }: { x?: number; y?: number; k?: number; lit?: boolean }) {
  return (
    <G transform={`translate(${x} ${y}) scale(${k})`}>
      {lit && <Ellipse cx={50} cy={60} rx={62} ry={58} fill={C.mustard} opacity={0.28} />}
      <Path d="M28 8 Q48 -4 66 8 L74 62 Q50 74 24 62 Z" fill={C.chair} />
      <Path d="M34 14 Q48 6 60 14 L62 30 Q48 36 33 30 Z" fill="#9E4552" />
      <Path d="M12 48 Q12 40 22 42 L30 44 L32 88 Q14 92 12 80 Z" fill="#5C222C" />
      <Path d="M88 48 Q88 40 78 42 L70 44 L68 88 Q86 92 88 80 Z" fill="#5C222C" />
      <Rect x={28} y={60} width={44} height={22} rx={8} fill="#9E4552" />
      <Path d="M30 82 L70 82 L76 108 Q50 116 24 108 Z" fill={C.chair} />
      <Circle cx={20} cy={52} r={3} fill={lit ? '#7DF0D0' : '#D9B25F'} />
      <Circle cx={80} cy={52} r={3} fill={lit ? '#7DF0D0' : '#D9B25F'} />
    </G>
  );
}

function Face({ x, y, sleep }: { x: number; y: number; sleep?: boolean }) {
  return (
    <G transform={`translate(${x} ${y})`}>
      <Circle r={17} fill="#E2B08C" />
      <Path d="M-17 -4 Q-14 -19 0 -18 Q14 -19 17 -4 Q8 -11 0 -11 Q-8 -11 -17 -4" fill="#3B3029" />
      {sleep ? (
        <Path d="M-10 0 q4 4 8 0 M2 0 q4 4 8 0" stroke={C.ink} strokeWidth={1.8} fill="none" />
      ) : (
        <><Circle cx={-6} cy={0} r={1.8} fill={C.ink} /><Circle cx={6} cy={0} r={1.8} fill={C.ink} /></>
      )}
      <Path d="M-10 8 Q0 3 10 8 Q0 11 -10 8" fill="#3B3029" />
    </G>
  );
}

// Two cases can use the same photo or ending id, so both are looked up by case first.
const CASE_ART: Record<string, typeof car> = { car, wedding, office };
const PHOTO: Record<string, Record<string, number>> = {
  elevator: { p_box: elevator_box, p_cat: elevator_cat, p_elevator: elevator_door, p_invoice: elevator_invoice, p_ledger: elevator_ledger, p_selfie: elevator_selfie },
  car: { p_doily: car_doily, p_doorbell: car_doorbell, p_glovebox: car_glovebox, p_pool: car_pool, p_repair: car_repair, p_wheel: car_wheel },
  wedding: { p_cake: wedding_cake, p_chocolate: wedding_chocolate, p_delivery: wedding_delivery, p_invoice: wedding_invoice, p_notebook: wedding_notebook, p_swan: wedding_swan },
  office: { p_ballots: office_ballots, p_cake: office_cake, p_cubicle: office_cubicle, p_lasagna: office_lasagna, p_mug: office_mug, p_parking: office_parking },
};
/** The same photos with their signs, labels and screens in Turkish. */
const PHOTO_TR: Record<string, Record<string, number>> = {
  elevator: { p_box: elevator_box_tr, p_elevator: elevator_door_tr, p_invoice: elevator_invoice_tr, p_ledger: elevator_ledger_tr },
  car: { p_doorbell: car_doorbell_tr, p_glovebox: car_glovebox_tr, p_repair: car_repair_tr },
  wedding: { p_chocolate: wedding_chocolate_tr, p_delivery: wedding_delivery_tr, p_invoice: wedding_invoice_tr, p_notebook: wedding_notebook_tr },
  office: { p_ballots: office_ballots_tr, p_cake: office_cake_tr, p_cubicle: office_cubicle_tr, p_lasagna: office_lasagna_tr, p_mug: office_mug_tr, p_parking: office_parking_tr },
};

export function PhotoArt({ of, id, size = 160 }: { of: string; id: string; size?: number }) {
  return <Image source={(getLang() === 'tr' && PHOTO_TR[of][id]) || PHOTO[of][id]} style={{ width: size, height: size, borderRadius: 6 }} />;
}

export function AppIcon({ id, size = 64 }: { id: AppId; size?: number }) {
  const bg: Record<AppId, string> = { messages: '#1F9D57', photos: '#FFFFFF', notes: '#E8BE57', voices: '#8C3F4C', bank: '#2E4F7A' };
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <Rect width={64} height={64} rx={15} fill={bg[id]} />
      {id === 'messages' && <Path d="M14 18 H50 V42 H30 L20 51 V42 H14 Z" fill={C.paper} strokeLinejoin="round" stroke={C.paper} strokeWidth={4} />}
      {id === 'photos' && <><Circle cx={43} cy={22} r={6} fill={C.mustard} /><Path d="M8 50 L25 25 L37 43 L43 35 L56 50 Z" fill={C.tileSoft} /></>}
      {id === 'notes' && <><Rect x={15} y={12} width={34} height={40} rx={3} fill={C.paper} /><Path d="M21 23 H43 M21 32 H43 M21 41 H34" stroke={C.inkSoft} strokeWidth={3} strokeLinecap="round" /></>}
      {id === 'voices' && <Path d="M14 27 V37 M23 19 V45 M32 12 V52 M41 21 V43 M50 28 V36" stroke={C.paper} strokeWidth={5} strokeLinecap="round" />}
      {id === 'bank' && <><Path d="M12 26 L32 13 L52 26 Z" fill={C.paper} /><Path d="M19 30 V44 M32 30 V44 M45 30 V44" stroke={C.paper} strokeWidth={5} /><Rect x={12} y={46} width={40} height={5} fill={C.paper} /></>}
    </Svg>
  );
}

/** What the officer stands in, the same places src/three/sets.ts builds in 3D. An office has no door leaf. */
type Place = { Outside: () => ReactElement; Inside?: () => ReactElement; wall?: string; dado?: string; trim?: string; leaf?: string };
const PLACES: Record<string, Place> = {
  elevator: { ...elevator, wall: '#5468D9', dado: '#3A4BB8', trim: '#5D3B25', leaf: '#8A6040' },
  wedding: { Outside: wedding.Outside, Inside: wedding.Inside, wall: '#EBC7C0', dado: '#DDAEA8', trim: C.paper, leaf: '#F3E3DA' },
  car: { Outside: car.Outside, wall: '#E8C98F', dado: '#D9B473', trim: '#F7F4EA', leaf: C.brick },
  office: { Outside: office.Outside, Inside: office.Inside },
};

/** mood: 0 calm, 1 suspicious, 2 sure */
export function DoorScene({ of, mood, width }: { of: string; mood: 0 | 1 | 2; width: number }) {
  const brow = mood === 0 ? 'M128 82 L142 81 M158 81 L172 82' : mood === 1 ? 'M128 83 L142 82 M158 78 L172 75' : 'M128 77 L143 84 M157 84 L172 77';
  const mouth = mood === 0 ? 'M141 112 Q150 116 159 112' : mood === 1 ? 'M142 113 L159 111' : 'M141 115 Q150 109 159 115';
  const { Outside, Inside, wall, dado, trim, leaf } = PLACES[of] ?? PLACES.elevator;
  return (
    <Svg width={width} height={width * 0.64} viewBox="0 0 300 192" accessible accessibilityLabel={t('Detective Sloane at the door')}>
      <Outside />
      {wall && (
        <>
          <Path d="M0 0 H36 V192 H0 Z M264 0 H300 V192 H264 Z" fill={wall} /><Path d="M0 128 H36 V192 H0 Z M264 128 H300 V192 H264 Z" fill={dado} />
          <Path d="M34 0 H44 V192 H34 Z M256 0 H266 V192 H256 Z" fill={trim} />
          <Path d="M36 0 L14 0 V192 H36 Z" fill={leaf} /><Path d="M36 0 V192" stroke={C.ink} strokeOpacity={0.25} strokeWidth={2} /><Circle cx={21} cy={112} r={3.5} fill={C.mustard} />
        </>
      )}
      <Path d="M96 192 Q98 142 130 136 L170 136 Q202 142 204 192 Z" fill="#26395C" />
      <Path d="M138 134 L150 152 L162 134 V122 H138 Z" fill="#D9A27C" />
      <Path d="M134 136 L150 154 L143 162 Z M166 136 L150 154 L157 162 Z" fill="#35507E" />
      <Path d="M176 158 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 Z" fill={C.mustard} />
      <Path d="M118 76 Q116 124 128 128 Q124 100 128 78 Z M182 76 Q184 124 172 128 Q176 100 172 78 Z" fill="#30231D" />
      <Path d="M124 74 H176 V98 Q174 126 150 128 Q126 126 124 98 Z" fill="#E4B08B" />
      <Path d="M116 72 Q120 48 150 46 Q180 48 184 72 Z" fill="#26395C" />
      <Path d="M114 72 H186 L180 79 Q150 72 120 79 Z" fill="#162440" />
      <Circle cx={150} cy={60} r={6} fill={C.mustard} />
      <Path d={brow} stroke="#30231D" strokeWidth={3.5} strokeLinecap="round" />
      <Circle cx={136} cy={92} r={3} fill={C.ink} /><Circle cx={164} cy={92} r={3} fill={C.ink} />
      <Path d="M150 94 L147 103 L152 104" stroke="#B77E5C" strokeWidth={2} fill="none" />
      <Path d={mouth} stroke="#8C4334" strokeWidth={3} fill="none" strokeLinecap="round" />
      <Path d="M178 84 q5 8 0 11 q-5 -3 0 -11 M119 96 q4 7 0 10 q-4 -3 0 -10" fill="#8FC4D6" />
      <Rect x={196} y={150} width={30} height={40} rx={2} fill={C.paper} transform="rotate(8 211 170)" />
      <Path d="M203 162 l16 2 M202 170 l16 2 M201 178 l10 1" stroke={C.inkSoft} strokeWidth={2} />
      {Inside && <Inside />}
    </Svg>
  );
}

/** The officer on the way up, drawn by the case itself; the first case has its own building. */
export const arrivalOf = (id: string) => CASE_ART[id]?.Arrival;

export function EndingArt({ of, id, width }: { of: string; id: string; width: number }) {
  const Own = CASE_ART[of]?.Ending;
  if (Own) return <Svg width={width} height={width * 0.56} viewBox="0 0 300 168"><Own id={id} /></Svg>;
  return (
    <Svg width={width} height={width * 0.56} viewBox="0 0 300 168">
      <Rect width={300} height={168} fill={id === 'got_away' ? '#2B3A55' : id === 'arrested' ? '#3B4550' : C.sky} />
      <Rect y={132} width={300} height={36} fill={C.tile} />
      {id === 'got_away' && <><Circle cx={246} cy={36} r={15} fill="#F2E6BD" /><ChairShape x={92} y={22} k={1.15} lit /><Face x={148} y={50} sleep /></>}
      {id === 'arrested' && (
        <>
          <ChairShape x={24} y={36} k={0.95} />
          <Face x={206} y={62} /><Path d="M180 132 Q180 84 206 82 Q232 84 232 132 Z" fill="#D7DDE0" />
          <Path d="M150 0 V168 M176 0 V168 M202 0 V168 M228 0 V168 M254 0 V168 M280 0 V168" stroke="#171D23" strokeWidth={6} />
        </>
      )}
      {id === 'brother_in_law' && (
        <>
          <Rect x={52} y={52} width={170} height={72} rx={12} fill={C.paper} /><Rect x={52} y={88} width={170} height={14} fill="#2E4F7A" />
          <Rect x={122} y={40} width={34} height={12} rx={4} fill={C.brick} />
          <Rect x={82} y={60} width={48} height={27} fill="#24364A" /><G transform="translate(106 78) scale(.7)"><Face x={0} y={0} /></G>
          <T x={176} y={82} fontSize={16} fontWeight="800" textAnchor="middle" fill="#2E4F7A">{t('POLICE')}</T>
          <Circle cx={90} cy={126} r={15} fill={C.ink} /><Circle cx={186} cy={126} r={15} fill={C.ink} />
        </>
      )}
      {id === 'shared' && (
        <>
          <Rect x={18} y={18} width={76} height={54} fill={C.paper} />
          <T x={56} y={38} fontSize={11} fontWeight="800" textAnchor="middle" fill={C.ink}>{t('CHAIR LIST')}</T>
          <Path d="M28 48 H84 M28 56 H84 M28 64 H64" stroke={C.inkSoft} strokeWidth={2} />
          <ChairShape x={100} y={32} k={0.95} lit />
          {[222, 250, 278].map((x, i) => <G key={x}><Path d={`M${x - 13} 134 Q${x - 13} 92 ${x} 90 Q${x + 13} 92 ${x + 13} 134 Z`} fill={[C.brick, C.mustard, C.tileSoft][i]} /><Circle cx={x} cy={80} r={11} fill="#E2B08C" /></G>)}
        </>
      )}
      {id === 'howard' && (
        <>
          <Rect x={40} y={26} width={132} height={98} rx={5} fill="#7A4F31" /><Rect x={47} y={32} width={118} height={86} fill={C.paper} />
          <Path d="M106 32 V118 M56 48 H96 M56 62 H96 M56 76 H84 M116 48 H156 M116 62 H156" stroke={C.inkSoft} strokeWidth={2.5} />
          <T x={136} y={94} fontSize={14} fontWeight="800" textAnchor="middle" fill={C.brick}>{t('$3,600')}</T>
          <Ellipse cx={136} cy={89} rx={27} ry={14} fill="none" stroke={C.brick} strokeWidth={3} />
          <Path d="M202 134 Q202 86 232 84 Q262 86 262 134 Z" fill={C.mustard} /><Face x={232} y={62} />
          <Circle cx={222} cy={122} r={8} fill="none" stroke={C.inkSoft} strokeWidth={4} /><Circle cx={242} cy={122} r={8} fill="none" stroke={C.inkSoft} strokeWidth={4} />
        </>
      )}
      {id === 'both' && (
        <>
          <Path d="M20 168 V140 H80 V118 H140 V96 H200 V74 H300 V168 Z" fill="#A99E84" />
          {[[104, 118, C.chair], [226, 74, C.mustard]].map(([x, y, fill]) => (
            <G key={x} transform={`translate(${x} ${y})`}>
              <Path d="M-20 0 Q-20 -36 0 -38 Q20 -36 20 0 Z" fill={fill as string} /><Face x={0} y={-54} />
              <Path d="M22 -24 h22 v24 h-22 Z" fill="#B98B55" /><Path d="M27 -24 q2 -16 6 0 M36 -24 q4 -12 5 0" stroke={C.tileSoft} strokeWidth={5} fill="none" />
            </G>
          ))}
        </>
      )}
      {id === 'returned' && (
        <>
          <Rect x={92} y={6} width={116} height={128} fill="#6E7F7B" /><Rect x={102} y={12} width={96} height={122} fill="#4A5652" />
          <Rect x={106} y={12} width={88} height={84} fill="#F0D9A2" />
          <Path d="M112 96 Q112 74 130 72 Q148 74 148 96 Z" fill="#26395C" /><Circle cx={130} cy={56} r={17} fill="#E2B08C" />
          <Circle cx={124} cy={56} r={1.8} fill={C.ink} /><Circle cx={136} cy={56} r={1.8} fill={C.ink} /><Path d="M125 65 H135" stroke={C.ink} strokeWidth={1.8} strokeLinecap="round" />
          <Path d="M112 50 Q130 24 148 50 Z" fill="#162440" /><Circle cx={130} cy={42} r={2.6} fill={C.mustard} />
          <Path d="M152 96 Q152 74 170 72 Q188 74 188 96 Z" fill={C.mustard} /><Face x={170} y={56} />
          <Rect x={102} y={96} width={96} height={7} fill="#A9B7B3" />
          <Circle cx={224} cy={70} r={6} fill="#6FD08C" /><Circle cx={224} cy={88} r={6} fill={C.brick} />
        </>
      )}
      {id === 'confession' && (
        <>
          <Rect x={92} y={14} width={116} height={120} fill="#6E7F7B" /><Rect x={106} y={22} width={88} height={112} fill="#F0D9A2" />
          <Path d="M150 46 V96 M136 60 L150 44 L164 60" stroke={C.tileSoft} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <Circle cx={224} cy={76} r={6} fill="#6FD08C" />
        </>
      )}
    </Svg>
  );
}
