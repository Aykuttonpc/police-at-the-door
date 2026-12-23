import { useBack } from './back';
import { Press as Pressable, Enter } from './motion';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from './Text';
import { LANGS, t, type Lang } from '../i18n';
import { F, U } from './theme';

type Props = { lang: Lang; onPick: (l: Lang) => void; onClose: () => void };

/** Drawn inside the screen, like the other questions the game asks. */
export function Languages({ lang, onPick, onClose }: Props) {
  useBack(onClose);
  return (
    <View style={s.veil} accessibilityViewIsModal onAccessibilityEscape={onClose}>
      <Enter from="pop" style={s.box}>
        <View style={s.top}>
          <Text maxFontSizeMultiplier={1.2} accessibilityRole="header" style={s.title}>{t('Language')}</Text>
          <Pressable accessibilityRole="button" accessibilityLabel={t('Close')} onPress={onClose} style={s.cross}><Text allowFontScaling={false} style={s.crossText}>✕</Text></Pressable>
        </View>
        <ScrollView contentContainerStyle={s.list} bounces={false}>
          {LANGS.map((l) => (
            <Pressable key={l.id} accessibilityRole="button" accessibilityLanguage={l.id} accessibilityState={{ selected: l.id === lang }} onPress={() => onPick(l.id)} style={({ pressed }) => [s.item, l.id === lang && s.on, pressed && s.dim]}>
              <Text maxFontSizeMultiplier={1.2} numberOfLines={1} style={s.name}>{l.name}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </Enter>
    </View>
  );
}

const s = StyleSheet.create({
  dim: { opacity: 0.6 },
  veil: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(8,10,46,0.88)', justifyContent: 'center', padding: 20 },
  box: { backgroundColor: U.paper, borderRadius: 8, padding: 18, gap: 10, maxWidth: 420, maxHeight: '100%', width: '100%', alignSelf: 'center' },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontFamily: F.title, fontSize: 31, lineHeight: 36, color: U.ink },
  cross: { width: 44, height: 44, marginRight: -10, alignItems: 'center', justifyContent: 'center' },
  crossText: { fontSize: 18, color: U.ink },
  list: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  item: { flexGrow: 1, flexBasis: '45%', minHeight: 46, paddingHorizontal: 12, borderRadius: 8, backgroundColor: U.their, justifyContent: 'center' },
  on: { backgroundColor: U.lamp },
  name: { fontSize: 17, fontWeight: '600', color: U.ink },
});
