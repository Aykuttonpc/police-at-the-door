import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { CASES } from '../cases';
import type { CaseFile } from '../game/types';
import { t } from '../i18n';
import { buzz } from './buzz';
import { Button } from './Button';
import { Press as Pressable } from './motion';
import { tagOf, useShop } from './shop';
import { caseSku } from './store';
import { Text } from './Text';
import { F, U } from './theme';
import { CaseArt } from './Windows';

/** The other cases. A locked one opens its first page, where it can be bought. */
export function Cases({ file, locked, onOpen }: { file: CaseFile; locked: string[]; onOpen: (id: string) => void }) {
  const [open, setOpen] = useState<string | null>(null);
  const { tags } = useShop();
  return (
    <View style={s.wrap}>
      <Text maxFontSizeMultiplier={1.2} accessibilityRole="header" style={s.head}>{t('Next cases')}</Text>
      {CASES.filter((c) => c.id !== file.id && c.file).map((c) => (
        <View key={c.id} style={s.card}>
          <Pressable accessibilityRole="button" accessibilityState={{ expanded: open === c.id }} onPress={() => { buzz('tap'); setOpen(open === c.id ? null : c.id); }} style={({ pressed }) => [s.row, pressed && s.dim]}>
            <CaseArt id={c.id} size={84} />
            <View style={s.fill}>
              <Text maxFontSizeMultiplier={1.3} style={s.title}>{t(c.title)}</Text>
              <Text maxFontSizeMultiplier={1.3} style={s.teaser}>{t(c.teaser)}</Text>
              {locked.includes(c.id) && <Text maxFontSizeMultiplier={1.3} style={s.price}>{tagOf(tags, caseSku(c.id), t(c.price!))}</Text>}
            </View>
          </Pressable>
          {open === c.id && <View style={s.ask}><Button onPress={() => { buzz('tap'); onOpen(c.id); }}>{t('Open this case')}</Button></View>}
        </View>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  fill: { flex: 1 },
  dim: { opacity: 0.75 },
  wrap: { marginTop: 28, gap: 12 },
  head: { fontFamily: F.head, fontSize: 26, color: U.paper },
  card: { backgroundColor: U.paper, borderRadius: 8, overflow: 'hidden' },
  row: { flexDirection: 'row', gap: 14, padding: 12, alignItems: 'center' },
  title: { fontFamily: F.head, fontSize: 22, color: U.ink },
  teaser: { fontSize: 15, lineHeight: 21, color: U.inkSoft, marginTop: 2 },
  price: { fontSize: 15, fontWeight: '700', color: U.siren, marginTop: 5 },
  ask: { borderTopWidth: 1, borderColor: U.line, padding: 14, gap: 12 },
});
