import { Press as Pressable } from './motion';
import { useState } from 'react';
import { Modal, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Text } from './Text';
import { HINTS } from '../cases/hints';
import type { CaseFile } from '../game/types';
import { t } from '../i18n';
import { EndingArt } from './Art';
import { Button } from './Button';
import { F, U } from './theme';

const GAP = 10;
const PAD = 12;

/** Every ending of a case: the ones seen as pictures, the others as a hint. */
export function Album({ file, found, folded = false }: { file: CaseFile; found: string[]; folded?: boolean }) {
  const [open, setOpen] = useState(!folded);
  const [shown, setShown] = useState<string | null>(null);
  const [width, setWidth] = useState(0);
  const window = useWindowDimensions();
  const order = Object.keys(file.endings);
  const cell = Math.floor((width - 2 * PAD - GAP) / 2);
  // Closed, it is one line, so the case still fits the screen.
  if (!open) {
    return (
      <Pressable accessibilityRole="button" onPress={() => setOpen(true)} style={s.line}>
        <Text maxFontSizeMultiplier={1.2} style={s.count}>{t('You have seen {n} of {all} endings', { all: order.length, n: found.length })}</Text>
        <Text maxFontSizeMultiplier={1.2} style={s.link}>{t('Show me some hints')}</Text>
      </Pressable>
    );
  }
  return (
    <View style={s.box} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      <Text maxFontSizeMultiplier={1.3} accessibilityRole="header" style={s.head}>{t('Your endings')}</Text>
      <Text maxFontSizeMultiplier={1.3} style={s.count}>{t('You have seen {n} of {all} endings', { all: order.length, n: found.length })}</Text>
      {open && cell > 0 && (
        <View style={s.grid}>
          {order.map((id) => found.includes(id) ? (
            <Pressable key={id} accessibilityRole="button" accessibilityLabel={t(file.endings[id].title)} onPress={() => setShown(id)} style={({ pressed }) => [s.cell, { width: cell }, pressed && s.pressed]}>
              <EndingArt of={file.id} id={id} width={cell} />
              <Text maxFontSizeMultiplier={1.3} style={s.name}>{t(file.endings[id].title)}</Text>
            </Pressable>
          ) : (
            <View key={id} accessible style={[s.cell, s.hidden, { width: cell }]}>
              <Text maxFontSizeMultiplier={1.2} style={s.unseen}>{t('Not seen yet')}</Text>
              <Text maxFontSizeMultiplier={1.3} style={s.hint}>{t(HINTS[file.id]?.[id] ?? '')}</Text>
            </View>
          ))}
        </View>
      )}
      {folded && <Button kind="plain" onPress={() => setOpen(false)}>{t('Hide endings')}</Button>}
      <Modal visible={shown !== null} transparent animationType="fade" onRequestClose={() => setShown(null)}>
        <View style={s.veil}>
          {shown && (
            <View style={[s.sheet, { maxHeight: window.height - 80 }]}>
              <EndingArt of={file.id} id={shown} width={Math.min(window.width - 32, 488)} />
              <ScrollView style={s.scroll} contentContainerStyle={s.words}>
                <Text maxFontSizeMultiplier={1.2} accessibilityRole="header" style={s.title}>{t(file.endings[shown].title)}</Text>
                <Text maxFontSizeMultiplier={1.4} style={s.body}>{t(file.endings[shown].body)}</Text>
              </ScrollView>
              <View style={s.foot}><Button onPress={() => setShown(null)}>{t('Close')}</Button></View>
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  line: { minHeight: 44, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 10 },
  link: { fontSize: 15, color: U.lamp, textDecorationLine: 'underline' },
  box: { backgroundColor: U.deep, borderRadius: 8, padding: PAD, gap: 8 },
  head: { fontFamily: F.head, fontSize: 22, color: U.paper },
  count: { fontSize: 15, color: U.haze },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP, marginVertical: 4 },
  cell: { borderRadius: 10, overflow: 'hidden', backgroundColor: U.paper },
  pressed: { opacity: 0.75 },
  name: { fontFamily: F.head, fontSize: 18, lineHeight: 21, color: U.ink, padding: 10 },
  hidden: { backgroundColor: 'transparent', borderWidth: 1.5, borderStyle: 'dashed', borderColor: U.edge, padding: 10, gap: 5 },
  unseen: { fontFamily: F.head, fontSize: 17, color: U.lamp },
  hint: { fontSize: 14, lineHeight: 20, color: U.soft },
  veil: { flex: 1, backgroundColor: 'rgba(8,10,46,0.82)', alignItems: 'center', justifyContent: 'center', padding: 16 },
  sheet: { width: '100%', maxWidth: 488, backgroundColor: U.paper, borderRadius: 8, overflow: 'hidden' },
  scroll: { flexGrow: 0, flexShrink: 1 },
  words: { padding: 18, gap: 8 },
  title: { fontFamily: F.title, fontSize: 34, lineHeight: 37, color: U.ink },
  body: { fontSize: 17, lineHeight: 25, color: U.ink },
  foot: { padding: 16, paddingTop: 0 },
});
