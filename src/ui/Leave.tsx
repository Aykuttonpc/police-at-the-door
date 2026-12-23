import { Press as Pressable, Enter } from './motion';
import { useEffect } from 'react';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';
import { Text } from './Text';
import { t } from '../i18n';
import { useBack } from './back';
import { Button } from './Button';
import { F, U } from './theme';

export function LeaveButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={t('Leave the case')} onPress={onPress} style={({ pressed }) => [s.cross, pressed && s.dim]}>
      <Text allowFontScaling={false} style={s.crossText}>✕</Text>
    </Pressable>
  );
}

/** Drawn inside the screen, because the browser build has no system alert. */
export function LeaveAsk({ note, onStay, onLeave }: { note?: string; onStay: () => void; onLeave: () => void }) {
  useBack(onStay);
  useEffect(() => { AccessibilityInfo.announceForAccessibility(t('Leave this case?')); }, []);
  return (
    <View style={s.veil} accessibilityViewIsModal onAccessibilityEscape={onStay}>
      <Enter from="pop" style={s.box}>
        <Text maxFontSizeMultiplier={1.2} accessibilityRole="header" style={s.title}>{t('Leave this case?')}</Text>
        <Text maxFontSizeMultiplier={1.3} style={s.body}>{note ?? t('Your game will wait right here. So will the cops.')}</Text>
        <Button onPress={onStay}>{t('Keep playing')}</Button>
        <Button kind="danger" onPress={onLeave}>{t('Main menu')}</Button>
      </Enter>
    </View>
  );
}

const s = StyleSheet.create({
  dim: { opacity: 0.6 },
  // The negative margins keep the touch area at 44 without making the bar taller.
  cross: { width: 44, height: 44, marginVertical: -8, marginRight: -12, alignItems: 'center', justifyContent: 'center' },
  crossText: { fontSize: 18, color: U.paper },
  veil: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(8,10,46,0.88)', justifyContent: 'center', padding: 24 },
  box: { backgroundColor: U.paper, borderRadius: 8, padding: 22, gap: 12, maxWidth: 420, width: '100%', alignSelf: 'center' },
  title: { fontFamily: F.title, fontSize: 31, lineHeight: 36, color: U.ink },
  body: { fontSize: 17, lineHeight: 24, color: U.ink },
});
