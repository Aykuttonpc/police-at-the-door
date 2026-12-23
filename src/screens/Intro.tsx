import { Press as Pressable, Alive, Enter, useStill } from '../ui/motion';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Text } from '../ui/Text';
import type { CaseFile } from '../game/types';
import { t } from '../i18n';
import { ClimbScene } from '../three/ClimbScene';
import { Scene } from '../three/Scene';
import { Album } from '../ui/Album';
import { arrivalOf } from '../ui/Art';
import { Building } from '../ui/Building';
import { Button } from '../ui/Button';
import { tagOf, useShop } from '../ui/shop';
import { caseSku } from '../ui/store';
import { F, U } from '../ui/theme';

type Props = { file: CaseFile; found: string[]; locked: boolean; onBack: () => void; onStart: (timed: boolean) => void };

export function Intro({ file, found, locked, onBack, onStart }: Props) {
  const still = useStill();
  const { busy, tags, buy } = useShop();
  const { height } = useWindowDimensions();
  const Arrival = arrivalOf(file.id);
  const [climb, setClimb] = useState(0.06);
  useEffect(() => {
    if (still) return;
    const timer = setInterval(() => setClimb((c) => (c >= 0.98 ? 0.06 : c + 0.004)), 90);
    return () => clearInterval(timer);
  }, [still]);
  // A longer language takes its room from the drawing, not from the player's thumb.
  const [room, setRoom] = useState(0);
  const [need, setNeed] = useState(0);
  const [cut, setCut] = useState(0);
  useEffect(() => {
    if (room > 0 && need > room + 1) setCut((c) => c + need - room);
  }, [need, room]);
  const full = Math.min(300, Math.max(130, height * 0.36 - 90));
  const tall = Math.max(70, full - cut);
  return (
    <View style={s.fill}>
    <ScrollView style={s.fill} contentContainerStyle={s.page} bounces={false} onLayout={(e) => setRoom(e.nativeEvent.layout.height)} onContentSizeChange={(_, h) => setNeed(h)}>
      <Pressable accessibilityRole="button" onPress={onBack} style={s.back}><Text maxFontSizeMultiplier={1.3} style={s.backText}>{t('All cases')}</Text></Pressable>
      <View style={s.art} accessible>
        {Arrival ? <Arrival progress={climb} height={tall} /> : <Scene flat={<Building progress={climb} height={tall} />}>{(ready) => <ClimbScene progress={climb} height={tall} still={still} onReady={ready} />}</Scene>}
      </View>
      <Enter from="stamp" delay={120}><Text maxFontSizeMultiplier={1.2} accessibilityRole="header" style={s.title}>{t(file.title)}</Text></Enter>
      {file.intro.map((line, i) => <Enter key={line} delay={220 + i * 90}><Text maxFontSizeMultiplier={1.4} style={s.body}>{t(line)}</Text></Enter>)}
      <View style={s.album}><Album key={file.id} file={file} found={found} folded /></View>
    </ScrollView>
    <Enter delay={200} style={s.actions}>
      {!locked && <Button kind="plain" onPress={() => onStart(false)}>{t('No timer')}</Button>}
      <Alive kind="hop" every={2600} delay={1800} style={s.fill}>
        {locked
          ? <Button disabled={!!busy} onPress={() => buy(caseSku(file.id))}>{t('Get it for {price}', { price: tagOf(tags, caseSku(file.id), t('$2.99')) })}</Button>
          : <Button onPress={() => onStart(true)}>{t('Unlock the phone')}</Button>}
      </Alive>
    </Enter>
    </View>
  );
}

const s = StyleSheet.create({
  fill: { flex: 1 },
  page: { flexGrow: 1, padding: 22, paddingTop: 2, paddingBottom: 6, justifyContent: 'center', maxWidth: 520, width: '100%', alignSelf: 'center' },
  art: { alignItems: 'center', marginBottom: 6 },
  title: { fontFamily: F.title, fontSize: 42, lineHeight: 45, color: U.paper },
  body: { fontSize: 17, lineHeight: 23, color: U.soft, marginTop: 8 },
  actions: { flexDirection: 'row', gap: 10, paddingHorizontal: 22, paddingVertical: 10, maxWidth: 520, width: '100%', alignSelf: 'center' },
  back: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  backText: { fontSize: 16, color: U.haze, textDecorationLine: 'underline' },
  album: { marginTop: 10 },
});
