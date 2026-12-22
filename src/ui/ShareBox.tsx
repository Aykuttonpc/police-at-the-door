import { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from './Text';
import type Svg from 'react-native-svg';
import type { CaseFile, Talk } from '../game/types';
import { t } from '../i18n';
import { Button } from './Button';
import { CARD_H, CARD_W } from './cardSize';
import { cardLine } from './cardText';
import { ShareCard } from './ShareCard';
import { DRAWN_WIDTH, shareImage } from './shareImage';
import { U } from './theme';

const THUMB = 116;

export function ShareBox({ file, ending, talk, seen }: { file: CaseFile; ending: string; talk: Talk; seen: number }) {
  const card = useRef<Svg>(null);
  const [state, setState] = useState<'idle' | 'busy' | 'failed'>('idle');
  const share = async () => {
    if (state === 'busy') return;
    setState('busy');
    const ok = await shareImage(card.current, `${t('Police at the door')}: ${t(file.endings[ending].title)}. ${cardLine(talk, ending === 'arrested')}`);
    setState(ok ? 'idle' : 'failed');
  };
  return (
    <View style={s.box}>
      {/* The card stays on screen: Android can only save a drawing it has drawn. */}
      <View style={s.thumb} accessible accessibilityRole="image" accessibilityLabel={t('Your share card')}>
        <View style={[s.card, { transform: [{ scale: THUMB / DRAWN_WIDTH }] }]}>
          <ShareCard ref={card} file={file} ending={ending} talk={talk} seen={seen} width={DRAWN_WIDTH} />
        </View>
      </View>
      <View style={s.side}>
        <Text maxFontSizeMultiplier={1.3} style={s.text}>{state === 'failed' ? t('That didn’t go through. Try again.') : t('Find out what your friends would delete.')}</Text>
        <Button onPress={share}>{state === 'busy' ? t('One second') : t('Share')}</Button>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', gap: 16, backgroundColor: U.deep, borderWidth: 1.5, borderColor: U.edge, borderRadius: 8, padding: 14 },
  thumb: { width: THUMB, height: (THUMB * CARD_H) / CARD_W, borderRadius: 6, overflow: 'hidden', outlineWidth: 1.5, outlineColor: U.edge, outlineStyle: 'solid' },
  card: { position: 'absolute', left: 0, top: 0, width: DRAWN_WIDTH, transformOrigin: 'top left' },
  side: { flex: 1, gap: 12 },
  text: { fontSize: 16, lineHeight: 23, color: U.soft },
});
