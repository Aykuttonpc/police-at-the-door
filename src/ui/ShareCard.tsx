import { forwardRef } from 'react';
import { Platform } from 'react-native';
import Svg, { G, Rect, Text as T } from 'react-native-svg';
import { ARREST_AT } from '../game/engine';
import type { CaseFile, Talk } from '../game/types';
import { t } from '../i18n';
import { EndingArt } from './Art';
import { cardLine, fit } from './cardText';
import { CARD_H, CARD_W } from './cardSize';
import { F, U } from './theme';

// The browser would thicken the already heavy font; the phones need the weight to pick the right one.
const heavy = Platform.OS === 'web' ? {} : { fontWeight: '800' as const };
const bold = Platform.OS === 'web' ? {} : { fontWeight: '700' as const };
const X = 72;
const W = CARD_W - 2 * X;

type Props = { file: CaseFile; ending: string; talk: Talk; seen: number; width: number };

/** The picture that gets shared. Drawn whole as SVG, so it can be saved without a screenshot. */
export const ShareCard = forwardRef<Svg, Props>(function ShareCard({ file, ending, talk, seen, width }, ref) {
  const title = fit(t(file.endings[ending].title), 112, W, 2);
  const line = fit(cardLine(talk, ending === 'arrested'), 46, W, 2);
  const step = title.size * 1.04;
  const art = title.lines.length > 1 ? 856 : 912;
  const left = (CARD_W - art - 40) / 2;
  const top = title.lines.length > 1 ? 872 : 912;
  const meter = top + (title.lines.length - 1) * step + 84;
  const quip = meter + 118;
  return (
    <Svg ref={ref} width={width} height={(width * CARD_H) / CARD_W} viewBox={`0 0 ${CARD_W} ${CARD_H}`}>
      <Rect width={CARD_W} height={CARD_H} fill={U.deep} />
      <T x={X} y={118} fontFamily={F.title} {...heavy} fontSize={68} fill={U.lamp}>{t('Police at the door')}</T>
      <T x={X} y={176} fontFamily={F.head} {...bold} fontSize={44} fill={U.soft}>{t(file.title)}</T>
      <G transform="rotate(-1.6 540 500)">
        <Rect x={left} y={216} width={art + 40} height={art * 0.56 + 40} rx={10} fill={U.paper} />
        <G transform={`translate(${left + 20} 236)`}><EndingArt of={file.id} id={ending} width={art} /></G>
      </G>
      {title.lines.map((l, i) => (
        <T key={l} x={X} y={top + i * step} fontFamily={F.title} {...heavy} fontSize={title.size} fill={U.paper}>{l}</T>
      ))}
      <T x={X} y={meter} fontFamily={F.head} {...bold} fontSize={44} fill={U.paper}>{t('Suspicion {n}%', { n: talk.suspicion })}</T>
      <Rect x={X} y={meter + 22} width={W} height={26} rx={13} fill={U.edge} />
      <Rect x={X} y={meter + 22} width={Math.max(26, (W * talk.suspicion) / 100)} height={26} rx={13} fill={talk.suspicion >= ARREST_AT ? U.siren : U.lamp} />
      <Rect x={X + (W * ARREST_AT) / 100} y={meter + 14} width={5} height={42} fill={U.paper} />
      {line.lines.map((l, i) => (
        <T key={l} x={X} y={quip + i * line.size * 1.2} fontFamily={F.head} {...bold} fontSize={line.size} fill={U.haze}>{l}</T>
      ))}
      <T x={X} y={1300} fontFamily={F.head} {...bold} fontSize={40} fill={U.lamp}>{t('{n} of {all} endings', { all: Object.keys(file.endings).length, n: seen })}</T>
      <T x={CARD_W - X} y={1300} textAnchor="end" fontFamily={F.head} {...bold} fontSize={40} fill={U.paper}>{t('What would you delete?')}</T>
    </Svg>
  );
});
