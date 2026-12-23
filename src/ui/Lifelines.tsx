import { useBack } from './back';
import { useEffect } from 'react';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';
import { Text } from './Text';
import { LACE_SECONDS, type LifelineKind } from '../game/lifelines';
import { t } from '../i18n';
import { Button } from './Button';
import { lookPrice } from './looks';
import { Enter, Press as Pressable } from './motion';
import { F, U } from './theme';

export function LifelineButton({ left, onPress }: { left: number; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={t('Lifelines left: {n}', { n: left })} onPress={onPress} style={({ pressed }) => [s.touch, pressed && s.dim]}>
      <View style={s.back} />
      <View style={s.card}><Text allowFontScaling={false} style={s.count}>{left}</Text></View>
    </Pressable>
  );
}

const TEXT: Record<LifelineKind, () => [string, string]> = {
  lace: () => [t('Untied shoelace'), t('One of the cops stops to tie it. You get {n} more seconds.', { n: LACE_SECONDS })],
  undo: () => [t('Second thoughts'), t('Brings back the last thing you deleted. Not the bank app.')],
  tongue: () => [t('Bite your tongue'), t('Crosses out the worst answer to this question.')],
};

type Props = { choices: { kind: LifelineKind; ready: boolean }[]; left: number; onUse: (kind: LifelineKind) => void; onMore: () => void; onClose: () => void };

/** Never says which answer or clue is the right one, and a game takes only one, so money can't buy a way out. */
export function LifelineSheet({ choices, left, onUse, onMore, onClose }: Props) {
  useBack(onClose);
  useEffect(() => { AccessibilityInfo.announceForAccessibility(t('Lifelines')); }, []);
  return (
    <View style={s.veil} accessibilityViewIsModal onAccessibilityEscape={onClose}>
      <Enter from="pop" style={s.box}>
        <Text maxFontSizeMultiplier={1.2} accessibilityRole="header" style={s.title}>{t('Lifelines')}</Text>
        <Text maxFontSizeMultiplier={1.3} style={s.body}>{left > 0 ? t('Pick carefully. You only get one per game.') : t('None left today. Two free ones come back at midnight.')}</Text>
        {left > 0 ? choices.map(({ kind, ready }) => {
          const [name, note] = TEXT[kind]();
          return (
            <Pressable key={kind} disabled={!ready} accessibilityRole="button" accessibilityState={{ disabled: !ready }} accessibilityLabel={`${name}. ${note}`} onPress={() => onUse(kind)} style={({ pressed }) => [s.choice, !ready && s.off, pressed && s.dim]}>
              <Text maxFontSizeMultiplier={1.3} style={s.name}>{name}</Text>
              <Text maxFontSizeMultiplier={1.3} style={s.note}>{note}</Text>
            </Pressable>
          );
        }) : (
          <>
            <Button onPress={onMore}>{t('Get 5 for {price}', { price: lookPrice() })}</Button>
            <Text maxFontSizeMultiplier={1.2} style={s.free}>{t('Everything is free while we test. Nothing is charged.')}</Text>
          </>
        )}
        <Pressable accessibilityRole="button" onPress={onClose} style={s.close}><Text maxFontSizeMultiplier={1.3} style={s.closeText}>{t('Keep playing')}</Text></Pressable>
      </Enter>
    </View>
  );
}

const s = StyleSheet.create({
  dim: { opacity: 0.7 },
  // The negative margins keep the touch area at 44 without making the bar taller.
  touch: { width: 44, height: 44, marginVertical: -8, marginRight: -8, alignItems: 'center', justifyContent: 'center' },
  back: { position: 'absolute', width: 23, height: 30, borderRadius: 5, backgroundColor: U.siren, transform: [{ rotate: '-14deg' }, { translateX: -4 }] },
  card: { width: 23, height: 30, borderRadius: 5, backgroundColor: U.lamp, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '6deg' }] },
  count: { fontFamily: F.title, fontSize: 20, lineHeight: 24, color: U.ink },
  veil: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(8,10,46,0.88)', justifyContent: 'center', padding: 24 },
  box: { backgroundColor: U.paper, borderRadius: 8, padding: 20, gap: 10, maxWidth: 420, width: '100%', alignSelf: 'center' },
  title: { fontFamily: F.title, fontSize: 31, lineHeight: 36, color: U.ink },
  body: { fontSize: 17, lineHeight: 23, color: U.ink },
  choice: { backgroundColor: U.lamp, borderRadius: 8, paddingHorizontal: 16, paddingVertical: 12, minHeight: 52 },
  off: { backgroundColor: U.haze, opacity: 0.55 },
  name: { fontFamily: F.head, fontSize: 23, lineHeight: 27, color: U.ink },
  note: { fontSize: 15, lineHeight: 20, color: U.ink },
  free: { fontSize: 13, lineHeight: 18, color: U.inkSoft, textAlign: 'center' },
  close: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  closeText: { fontSize: 16, color: U.wall, fontWeight: '600' },
});
