import { Circle, Ellipse, Path } from 'react-native-svg';
import type { YouLook } from './looks';
import { U } from './theme';

const SKIN = '#E2A884';

/** Goes behind the player. */
export function Behind({ look }: { look: YouLook }) {
  if (look !== 'angel') return null;
  return <Path d="M40 100 Q4 66 6 104 Q2 122 26 126 Z M72 100 Q108 66 106 104 Q110 122 86 126 Z" fill="#fff" stroke="#C9D2FF" strokeWidth={2} />;
}

/** Eyes peering out of something that hides the face. */
const PEEK = <>{[48, 68].map((x) => [<Circle key={x} cx={x} cy={53} r={8} fill={U.ink} />, <Circle key={`w${x}`} cx={x} cy={53} r={4.8} fill="#fff" />, <Circle key={`p${x}`} cx={x + 2} cy={54} r={2.3} fill={U.ink} />])}</>;

/** Goes over the player. The head sits at 56, 54 and is 40 wide. */
export function Costume({ look }: { look: YouLook }) {
  if (look === 'groucho') return (
    <>
      <Circle cx={49} cy={52} r={9} fill="none" stroke={U.ink} strokeWidth={3.5} /><Circle cx={68} cy={52} r={9} fill="none" stroke={U.ink} strokeWidth={3.5} />
      <Ellipse cx={59} cy={61} rx={5.5} ry={7} fill="#F08C78" /><Path d="M41 71 Q48 62 59 67 Q70 62 77 71 Q68 75 59 71 Q50 75 41 71 Z" fill={U.ink} />
      <Path d="M39 41 L55 38 V42 L40 45 Z M62 38 L78 41 V45 L62 42 Z" fill={U.ink} />
    </>
  );
  if (look === 'foil') return (
    <>
      <Path d="M32 42 L57 6 L82 42 Q57 34 32 42 Z" fill="#D5DCE8" /><Path d="M57 6 L50 37 L32 42 Z" fill="#F7FAFF" />
      <Path d="M57 6 L68 38 L82 42 Z" fill="#9EA9C0" /><Path d="M30 43 Q57 33 84 43 L83 48 Q57 39 31 48 Z" fill="#B9C3D6" />
    </>
  );
  if (look === 'robe') return (
    <>
      <Path d="M22 130 Q22 86 56 82 Q90 86 90 130 Z" fill="#fff" /><Path d="M46 82 L57 112 L68 82 L62 78 H50 Z" fill={SKIN} />
      <Path d="M46 80 L58 116 L52 130 H42 L38 88 Z M68 80 L56 116 L62 130 H72 L76 88 Z" fill="#D5DBFF" />
      <Path d="M34 44 Q30 14 58 12 Q88 12 79 44 Q56 32 34 44 Z" fill="#FF8FA3" /><Path d="M36 40 Q52 20 78 24 M46 36 Q60 26 80 34" stroke="#D9566F" strokeWidth={3} fill="none" strokeLinecap="round" />
    </>
  );
  if (look === 'angel') return <><Path d="M57 14 V28" stroke={U.edge} strokeWidth={2} /><Ellipse cx={57} cy={15} rx={20} ry={6} fill="none" stroke={U.lamp} strokeWidth={5} /></>;
  if (look === 'elf') return (
    <>
      <Path d="M37 50 L22 44 L36 62 Z M75 50 L90 44 L76 62 Z" fill={SKIN} stroke="#C98C69" strokeWidth={1.5} strokeLinejoin="round" />
      <Path d="M34 41 Q40 14 62 12 Q84 12 92 30 Q80 26 78 41 Z" fill="#1E9E52" /><Path d="M32 37 Q56 29 80 37 V46 Q56 38 32 46 Z" fill="#fff" /><Circle cx={92} cy={32} r={5} fill={U.lamp} />
      <Path d="M22 130 Q22 88 56 84 Q90 88 90 130 Z" fill="#1E9E52" /><Path d="M34 90 L40 104 L48 92 L56 106 L64 92 L72 104 L78 90 Q56 78 34 90 Z" fill={U.siren} />
      {[[40, 106], [56, 108], [72, 106]].map(([x, y]) => <Circle key={x} cx={x} cy={y} r={3} fill={U.lamp} />)}
    </>
  );
  if (look === 'alien') return (
    <>
      <Path d="M44 30 Q38 18 30 14 M68 30 Q74 18 82 14" stroke="#5CC24E" strokeWidth={4} fill="none" strokeLinecap="round" /><Circle cx={29} cy={13} r={5} fill="#FF8AD8" /><Circle cx={83} cy={13} r={5} fill="#FF8AD8" />
      <Path d="M56 26 Q86 26 82 54 Q78 80 56 82 Q34 80 30 54 Q26 26 56 26 Z" fill="#7BDB62" />
      <Ellipse cx={45} cy={53} rx={8} ry={11} fill={U.ink} transform="rotate(-18 45 53)" /><Ellipse cx={67} cy={53} rx={8} ry={11} fill={U.ink} transform="rotate(18 67 53)" /><Circle cx={47} cy={48} r={2.6} fill="#fff" /><Circle cx={69} cy={48} r={2.6} fill="#fff" />
      <Path d="M50 72 Q56 69 62 73" stroke="#2F7A2B" strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <Path d="M22 130 Q22 90 56 86 Q90 90 90 130 Z" fill="#7A5CFF" /><Path d="M44 88 L56 104 L68 88 Z" fill="#FF8AD8" />
    </>
  );
  if (look === 'ghost') return (
    <>
      <Path d="M16 130 Q28 96 30 56 Q32 24 56 24 Q82 24 83 56 Q86 96 98 130 Z" fill="#fff" /><Path d="M38 130 Q42 104 40 84 M72 130 Q70 106 74 86" stroke="#C9D2FF" strokeWidth={3} fill="none" strokeLinecap="round" />
      {PEEK}<Path d="M53 71 Q58 67 63 72" stroke={U.ink} strokeWidth={2.6} fill="none" strokeLinecap="round" />
    </>
  );
  if (look === 'snorkel') return (
    <>
      <Path d="M62 74 Q92 80 90 50 V12" stroke="#FF8A1F" strokeWidth={6} fill="none" strokeLinecap="round" /><Path d="M87 6 H94 V20 H87 Z" fill="#fff" />
      <Path d="M35 42 H77 V60 Q68 68 60 60 H53 Q44 68 35 60 Z" fill="#BFE6FF" fillOpacity={0.5} stroke="#0E7A94" strokeWidth={4.5} strokeLinejoin="round" />
      <Ellipse cx={55} cy={122} rx={42} ry={15} fill={U.lamp} /><Path d="M18 114 Q10 96 22 92 Q34 92 32 108 Z" fill={U.lamp} /><Path d="M15 98 L5 101 L15 105 Z" fill="#FF8A1F" /><Circle cx={22} cy={99} r={2.4} fill={U.ink} />
    </>
  );
  if (look === 'bag') return (
    <>
      <Path d="M30 22 L36 18 L42 22 L48 18 L54 22 L60 18 L66 22 L72 18 L78 22 L84 18 L83 84 H31 Z" fill="#C89B62" /><Path d="M76 23 L84 18 L83 84 H75 Z" fill="#A97E49" />
      {PEEK}<Path d="M44 68 Q57 80 70 68" stroke={U.siren} strokeWidth={4} fill="none" strokeLinecap="round" />
    </>
  );
  return null;
}
