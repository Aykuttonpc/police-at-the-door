import { Circle, G, Path, Rect, Text as T } from 'react-native-svg';
import { t } from '../i18n';
import { C, F } from '../ui/theme';

/** Behind the officer: the fifth-floor landing. Drawn on the 300×192 door canvas. */
export function Outside() {
  return (
    <G>
      <Rect width={300} height={192} fill="#F0D9A2" />
      <Rect y={160} width={300} height={32} fill="#A99E84" /><Rect y={155} width={300} height={5} fill="#C9A96A" />
      <Rect x={44} y={34} width={62} height={126} fill="#59655F" />
      <Rect x={49} y={40} width={25} height={120} fill="#93A5A0" /><Rect x={76} y={40} width={25} height={120} fill="#93A5A0" />
      <Rect x={68} y={24} width={14} height={7} rx={2} fill={C.brick} />
      <G transform="rotate(-6 75 82)">
        <Rect x={46} y={71} width={58} height={22} rx={1} fill={C.paper} /><Rect x={70} y={67} width={10} height={7} fill="#E3C68A" />
        <T x={75} y={86.5} fontSize={12} fontFamily={F.head} textAnchor="middle" fill={C.brick}>{t('ARIZALI')}</T>
      </G>
      {[0, 1, 2, 3, 4, 5].map((i) => <Rect key={i} x={188 + i * 14} y={148 - i * 15} width={15} height={44 + i * 15} fill={i % 2 ? '#BDB296' : '#A99E84'} />)}
      <Path d="M195 148 V108 M223 118 V78 M251 88 V48" stroke="#5D3B25" strokeWidth={3} />
      <Path d="M190 114 L262 37" stroke={C.chair} strokeWidth={5} strokeLinecap="round" />
      <Circle cx={208} cy={30} r={17} fill="#FFF3C9" opacity={0.6} /><Circle cx={208} cy={30} r={8} fill="#FFF9E3" />
    </G>
  );
}
