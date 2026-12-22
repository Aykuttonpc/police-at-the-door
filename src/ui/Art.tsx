import type { ReactElement } from 'react';
import { Image } from 'react-native';
import Svg, { Circle, Ellipse, G, Line, Path, Rect, Text as T } from 'react-native-svg';
import p_selfie from '../../assets/renders/p_selfie.jpg';
import p_kutu from '../../assets/renders/p_kutu.jpg';
import p_asansor from '../../assets/renders/p_asansor.jpg';
import p_kedi from '../../assets/renders/p_kedi.jpg';
import p_fatura from '../../assets/renders/p_fatura.jpg';
import p_defter from '../../assets/renders/p_defter.jpg';
import en_kutu from '../../assets/renders/en_kutu.jpg';
import en_asansor from '../../assets/renders/en_asansor.jpg';
import en_fatura from '../../assets/renders/en_fatura.jpg';
import en_defter from '../../assets/renders/en_defter.jpg';
import araba_direksiyon from '../../assets/renders/araba_direksiyon.jpg';
import araba_kamera from '../../assets/renders/araba_kamera.jpg';
import araba_havuz from '../../assets/renders/araba_havuz.jpg';
import araba_dantel from '../../assets/renders/araba_dantel.jpg';
import araba_fis from '../../assets/renders/araba_fis.jpg';
import araba_takoz from '../../assets/renders/araba_takoz.jpg';
import araba_kamera_en from '../../assets/renders/araba_kamera_en.jpg';
import araba_fis_en from '../../assets/renders/araba_fis_en.jpg';
import araba_takoz_en from '../../assets/renders/araba_takoz_en.jpg';
import dugun_kugu from '../../assets/renders/dugun_p_kugu.jpg';
import dugun_teslimat from '../../assets/renders/dugun_p_teslimat.jpg';
import dugun_cikolata from '../../assets/renders/dugun_p_cikolata.jpg';
import dugun_liste from '../../assets/renders/dugun_p_liste.jpg';
import dugun_pasta from '../../assets/renders/dugun_p_pasta.jpg';
import dugun_fis from '../../assets/renders/dugun_p_fis.jpg';
import dugun_teslimat_en from '../../assets/renders/dugun_p_teslimat_en.jpg';
import dugun_cikolata_en from '../../assets/renders/dugun_p_cikolata_en.jpg';
import dugun_liste_en from '../../assets/renders/dugun_p_liste_en.jpg';
import dugun_fis_en from '../../assets/renders/dugun_p_fis_en.jpg';
import ofis_otopark from '../../assets/renders/ofis_otopark.jpg';
import ofis_pusula from '../../assets/renders/ofis_pusula.jpg';
import ofis_kupa from '../../assets/renders/ofis_kupa.jpg';
import ofis_yazici from '../../assets/renders/ofis_yazici.jpg';
import ofis_lazanya from '../../assets/renders/ofis_lazanya.jpg';
import ofis_pasta from '../../assets/renders/ofis_pasta.jpg';
import ofis_otopark_en from '../../assets/renders/ofis_otopark_en.jpg';
import ofis_pusula_en from '../../assets/renders/ofis_pusula_en.jpg';
import ofis_kupa_en from '../../assets/renders/ofis_kupa_en.jpg';
import ofis_yazici_en from '../../assets/renders/ofis_yazici_en.jpg';
import ofis_lazanya_en from '../../assets/renders/ofis_lazanya_en.jpg';
import ofis_pasta_en from '../../assets/renders/ofis_pasta_en.jpg';
import * as araba from '../art/araba';
import * as asansor from '../art/asansor';
import * as dugun from '../art/dugun';
import * as ofis from '../art/ofis';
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
const CASE_ART: Record<string, typeof araba> = { araba, dugun, ofis };
const PHOTO: Record<string, Record<string, number>> = {
  asansor: { p_selfie, p_kutu, p_asansor, p_kedi, p_fatura, p_defter },
  araba: { p_direksiyon: araba_direksiyon, p_kamera: araba_kamera, p_havuz: araba_havuz, p_dantel: araba_dantel, p_fis: araba_fis, p_takoz: araba_takoz },
  dugun: { p_kugu: dugun_kugu, p_teslimat: dugun_teslimat, p_cikolata: dugun_cikolata, p_liste: dugun_liste, p_pasta: dugun_pasta, p_fis: dugun_fis },
  ofis: { p_otopark: ofis_otopark, p_pusula: ofis_pusula, p_kupa: ofis_kupa, p_yazici: ofis_yazici, p_lazanya: ofis_lazanya, p_pasta: ofis_pasta },
};
const PHOTO_EN: Record<string, Record<string, number>> = {
  asansor: { p_kutu: en_kutu, p_asansor: en_asansor, p_fatura: en_fatura, p_defter: en_defter },
  araba: { p_kamera: araba_kamera_en, p_fis: araba_fis_en, p_takoz: araba_takoz_en },
  dugun: { p_teslimat: dugun_teslimat_en, p_cikolata: dugun_cikolata_en, p_liste: dugun_liste_en, p_fis: dugun_fis_en },
  ofis: { p_otopark: ofis_otopark_en, p_pusula: ofis_pusula_en, p_kupa: ofis_kupa_en, p_yazici: ofis_yazici_en, p_lazanya: ofis_lazanya_en, p_pasta: ofis_pasta_en },
};

export function PhotoArt({ of, id, size = 160 }: { of: string; id: string; size?: number }) {
  return <Image source={(getLang() === 'en' && PHOTO_EN[of][id]) || PHOTO[of][id]} style={{ width: size, height: size, borderRadius: 6 }} />;
}

export function AppIcon({ id, size = 64 }: { id: AppId; size?: number }) {
  const bg: Record<AppId, string> = { mesajlar: '#1F9D57', fotograflar: '#FFFFFF', notlar: '#E8BE57', sesler: '#8C3F4C', banka: '#2E4F7A' };
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64">
      <Rect width={64} height={64} rx={15} fill={bg[id]} />
      {id === 'mesajlar' && <Path d="M14 18 H50 V42 H30 L20 51 V42 H14 Z" fill={C.paper} strokeLinejoin="round" stroke={C.paper} strokeWidth={4} />}
      {id === 'fotograflar' && <><Circle cx={43} cy={22} r={6} fill={C.mustard} /><Path d="M8 50 L25 25 L37 43 L43 35 L56 50 Z" fill={C.tileSoft} /></>}
      {id === 'notlar' && <><Rect x={15} y={12} width={34} height={40} rx={3} fill={C.paper} /><Path d="M21 23 H43 M21 32 H43 M21 41 H34" stroke={C.inkSoft} strokeWidth={3} strokeLinecap="round" /></>}
      {id === 'sesler' && <Path d="M14 27 V37 M23 19 V45 M32 12 V52 M41 21 V43 M50 28 V36" stroke={C.paper} strokeWidth={5} strokeLinecap="round" />}
      {id === 'banka' && <><Path d="M12 26 L32 13 L52 26 Z" fill={C.paper} /><Path d="M19 30 V44 M32 30 V44 M45 30 V44" stroke={C.paper} strokeWidth={5} /><Rect x={12} y={46} width={40} height={5} fill={C.paper} /></>}
    </Svg>
  );
}

/** What the officer stands in, the same places src/three/sets.ts builds in 3D. An office has no door leaf. */
type Place = { Outside: () => ReactElement; Inside?: () => ReactElement; wall?: string; dado?: string; trim?: string; leaf?: string };
const PLACES: Record<string, Place> = {
  asansor: { ...asansor, wall: '#5468D9', dado: '#3A4BB8', trim: '#5D3B25', leaf: '#8A6040' },
  dugun: { Outside: dugun.Outside, Inside: dugun.Inside, wall: '#EBC7C0', dado: '#DDAEA8', trim: C.paper, leaf: '#F3E3DA' },
  araba: { Outside: araba.Outside, wall: '#E8C98F', dado: '#D9B473', trim: '#F7F4EA', leaf: C.brick },
  ofis: { Outside: ofis.Outside, Inside: ofis.Inside },
};

/** mood: 0 calm, 1 suspicious, 2 sure */
export function DoorScene({ of, mood, width }: { of: string; mood: 0 | 1 | 2; width: number }) {
  const brow = mood === 0 ? 'M128 82 L142 81 M158 81 L172 82' : mood === 1 ? 'M128 83 L142 82 M158 78 L172 75' : 'M128 77 L143 84 M157 84 L172 77';
  const mouth = mood === 0 ? 'M141 112 Q150 116 159 112' : mood === 1 ? 'M142 113 L159 111' : 'M141 115 Q150 109 159 115';
  const { Outside, Inside, wall, dado, trim, leaf } = PLACES[of] ?? PLACES.asansor;
  return (
    <Svg width={width} height={width * 0.64} viewBox="0 0 300 192" accessible accessibilityLabel={t('Komiser Selma kapıda')}>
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
      <Rect width={300} height={168} fill={id === 'yirttin' ? '#2B3A55' : id === 'karakol' ? '#3B4550' : C.sky} />
      <Rect y={132} width={300} height={36} fill={C.tile} />
      {id === 'yirttin' && <><Circle cx={246} cy={36} r={15} fill="#F2E6BD" /><ChairShape x={92} y={22} k={1.15} lit /><Face x={148} y={50} sleep /></>}
      {id === 'karakol' && (
        <>
          <ChairShape x={24} y={36} k={0.95} />
          <Face x={206} y={62} /><Path d="M180 132 Q180 84 206 82 Q232 84 232 132 Z" fill="#D7DDE0" />
          <Path d="M150 0 V168 M176 0 V168 M202 0 V168 M228 0 V168 M254 0 V168 M280 0 V168" stroke="#171D23" strokeWidth={6} />
        </>
      )}
      {id === 'bacanak' && (
        <>
          <Rect x={52} y={52} width={170} height={72} rx={12} fill={C.paper} /><Rect x={52} y={88} width={170} height={14} fill="#2E4F7A" />
          <Rect x={122} y={40} width={34} height={12} rx={4} fill={C.brick} />
          <Rect x={82} y={60} width={48} height={27} fill="#24364A" /><G transform="translate(106 78) scale(.7)"><Face x={0} y={0} /></G>
          <T x={176} y={82} fontSize={16} fontWeight="800" textAnchor="middle" fill="#2E4F7A">{t('POLİS')}</T>
          <Circle cx={90} cy={126} r={15} fill={C.ink} /><Circle cx={186} cy={126} r={15} fill={C.ink} />
        </>
      )}
      {id === 'ortak' && (
        <>
          <Rect x={18} y={18} width={76} height={54} fill={C.paper} />
          <T x={56} y={38} fontSize={11} fontWeight="800" textAnchor="middle" fill={C.ink}>{t('KOLTUK SIRASI')}</T>
          <Path d="M28 48 H84 M28 56 H84 M28 64 H64" stroke={C.inkSoft} strokeWidth={2} />
          <ChairShape x={100} y={32} k={0.95} lit />
          {[222, 250, 278].map((x, i) => <G key={x}><Path d={`M${x - 13} 134 Q${x - 13} 92 ${x} 90 Q${x + 13} 92 ${x + 13} 134 Z`} fill={[C.brick, C.mustard, C.tileSoft][i]} /><Circle cx={x} cy={80} r={11} fill="#E2B08C" /></G>)}
        </>
      )}
      {id === 'hikmet' && (
        <>
          <Rect x={40} y={26} width={132} height={98} rx={5} fill="#7A4F31" /><Rect x={47} y={32} width={118} height={86} fill={C.paper} />
          <Path d="M106 32 V118 M56 48 H96 M56 62 H96 M56 76 H84 M116 48 H156 M116 62 H156" stroke={C.inkSoft} strokeWidth={2.5} />
          <T x={136} y={94} fontSize={14} fontWeight="800" textAnchor="middle" fill={C.brick}>{t('36.000')}</T>
          <Ellipse cx={136} cy={89} rx={27} ry={14} fill="none" stroke={C.brick} strokeWidth={3} />
          <Path d="M202 134 Q202 86 232 84 Q262 86 262 134 Z" fill={C.mustard} /><Face x={232} y={62} />
          <Circle cx={222} cy={122} r={8} fill="none" stroke={C.inkSoft} strokeWidth={4} /><Circle cx={242} cy={122} r={8} fill="none" stroke={C.inkSoft} strokeWidth={4} />
        </>
      )}
      {id === 'ikisi' && (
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
      {id === 'iade' && (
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
      {id === 'itiraf' && (
        <>
          <Rect x={92} y={14} width={116} height={120} fill="#6E7F7B" /><Rect x={106} y={22} width={88} height={112} fill="#F0D9A2" />
          <Path d="M150 46 V96 M136 60 L150 44 L164 60" stroke={C.tileSoft} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <Circle cx={224} cy={76} r={6} fill="#6FD08C" />
        </>
      )}
    </Svg>
  );
}
