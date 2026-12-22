import { forwardRef } from 'react';
import { Platform } from 'react-native';
import Svg, { G, Rect, Text as T } from 'react-native-svg';
import { ARREST_AT } from '../game/engine';
import type { CaseFile, Talk } from '../game/types';
import { t } from '../i18n';
import { EndingArt } from './Art';
import { cardLine, fit } from './cardText';
import { CARD_H, CARD_W } from './cardSize';
import { isForeign } from './Text';
import { F, U } from './theme';

// The browser would thicken the already heavy font; the phones need the weight to pick the right one.
const heavy = Platform.OS === 'web' ? {} : { fontWeight: '800' as const };
const bold = Platform.OS === 'web' ? {} : { fontWeight: '700' as const };
const face = (text: string, title = false) => (isForeign(text) ? { fontWeight: '800' as const } : title ? { fontFamily: F.title, ...heavy } : { fontFamily: F.head, ...bold });
const X = 72;
const W = CARD_W - 2 * X;

type Props = { file: CaseFile; ending: string; talk: Talk; seen: number; width: number };

/** The picture that gets shared. Drawn whole as SVG, so it can be saved without a screenshot. */
export const ShareCard = forwardRef<Svg, Props>(function ShareCard({ file, ending, talk, seen, width }, ref) {
  const title = fit(t(file.endings[ending].title), 112, W, 2);
  const line = fit(cardLine(talk, ending === 'arrested'), 46, W, 2);
  const count = t('{n} of {all} endings', { all: Object.keys(file.endings).length, n: seen });
  const foot = Math.min(40, fit(`${count} ${t('What would you delete?')}`, 40, W - 20, 1).size);
  const step = title.size * 1.04;
  const art = title.lines.length > 1 ? 856 : 912;
  const left = (CARD_W - art - 40) / 2;
  const top = title.lines.length > 1 ? 872 : 912;
  const meter = top + (title.lines.length - 1) * step + 84;
  const quip = meter + 118;
  return (
    <Svg ref={ref} width={width} height={(width * CARD_H) / CARD_W} viewBox={`0 0 ${CARD_W} ${CARD_H}`}>
      <Rect width={CARD_W} height={CARD_H} fill={U.deep} />
      <T x={X} y={118} {...face(t('Police at the door'), true)} fontSize={fit(t('Police at the door'), 68, W, 1).size} fill={U.lamp}>{t('Police at the door')}</T>
      <T x={X} y={176} {...face(t(file.title))} fontSize={44} fill={U.soft}>{t(file.title)}</T>
      <G transform="rotate(-1.6 540 500)">
        <Rect x={left} y={216} width={art + 40} height={art * 0.56 + 40} rx={10} fill={U.paper} />
        <G transform={`translate(${left + 20} 236)`}><EndingArt of={file.id} id={ending} width={art} /></G>
      </G>
      {title.lines.map((l, i) => (
        <T key={l} x={X} y={top + i * step} {...face(l, true)} fontSize={title.size} fill={U.paper}>{l}</T>
      ))}
      <T x={X} y={meter} {...face(t('Suspicion {n}%', { n: talk.suspicion }))} fontSize={44} fill={U.paper}>{t('Suspicion {n}%', { n: talk.suspicion })}</T>
      <Rect x={X} y={meter + 22} width={W} height={26} rx={13} fill={U.edge} />
      <Rect x={X} y={meter + 22} width={Math.max(26, (W * talk.suspicion) / 100)} height={26} rx={13} fill={talk.suspicion >= ARREST_AT ? U.siren : U.lamp} />
      <Rect x={X + (W * ARREST_AT) / 100} y={meter + 14} width={5} height={42} fill={U.paper} />
      {line.lines.map((l, i) => (
        <T key={l} x={X} y={quip + i * line.size * 1.2} {...face(l)} fontSize={line.size} fill={U.haze}>{l}</T>
      ))}
      <T x={X} y={1300} {...face(count)} fontSize={foot} fill={U.lamp}>{count}</T>
      <T x={CARD_W - X} y={1300} textAnchor="end" {...face(t('What would you delete?'))} fontSize={foot} fill={U.paper}>{t('What would you delete?')}</T>
    </Svg>
  );
});
