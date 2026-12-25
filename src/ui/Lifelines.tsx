import { useBack } from './back';
import { useEffect } from 'react';
import { AccessibilityInfo, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Text } from './Text';
import { LACE_SECONDS, type LifelineKind } from '../game/lifelines';
import { t } from '../i18n';
import { Button } from './Button';
import { lookPrice, setPrice } from './looks';
import { tagOf, useShop } from './shop';
import { LIFELINES, LIFELINES_BIG } from './store';
import { Enter, Press as Pressable } from './motion';
import { F, U } from './theme';

/** A pass has no end of lifelines, and a card has room for one sign. */
const count = (left: number) => (Number.isFinite(left) ? left : '∞');

export function LifelineButton({ left, onPress }: { left: number; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={t('Lifelines left: {n}', { n: count(left) })} onPress={onPress} style={({ pressed }) => [s.touch, pressed && s.dim]}>
      <Cards left={left} />
    </Pressable>
  );
}

function Cards({ left }: { left: number }) {
  return (
    <>
      <View style={s.back} />
      <View style={s.card}><Text allowFontScaling={false} numberOfLines={1} adjustsFontSizeToFit style={s.count}>{count(left)}</Text></View>
    </>
  );
}

/** The way to the lifelines in the shop. It carries the same cards as in the game, so one teaches the other. */
export function LifelineTab({ left, on, onPress }: { left: number; on: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={`${t('Lifelines')}. ${t('Lifelines left: {n}', { n: count(left) })}`} onPress={onPress} style={[s.tab, on && s.tabOn]}>
      <View style={s.cards}><Cards left={left} /></View>
      <Text maxFontSizeMultiplier={1.1} numberOfLines={1} adjustsFontSizeToFit style={[s.tabText, on && s.tabTextOn]}>{t('Lifelines')}</Text>
    </Pressable>
  );
}

/** What each lifeline does and how many are left. They are used in the game, never here. */
export function LifelineShelf({ left, onMore }: { left: number; onMore: (sku: string) => void }) {
  const { busy, tags } = useShop();
  const low = useWindowDimensions().height < 740;
  return (
    <>
      <ScrollView style={s.shelf} contentContainerStyle={[s.shelfIn, low && s.lowIn]} showsVerticalScrollIndicator={false}>
        <Text maxFontSizeMultiplier={1.2} accessibilityLiveRegion="polite" style={[s.left, low && s.lowLeft]}>{t('Lifelines left: {n}', { n: count(left) })}</Text>
        <Text maxFontSizeMultiplier={1.2} style={[s.daily, low && s.lowText]}>{Number.isFinite(left) ? t('Two free ones every day. They come back at midnight.') : t('Included in your pass')}</Text>
        {(Object.keys(TEXT) as LifelineKind[]).map((kind, i) => {
          const [name, note] = TEXT[kind]();
          return (
            <Enter key={kind} from="right" delay={i * 60} style={[s.about, low && s.lowAbout]}>
              <Text maxFontSizeMultiplier={1.2} style={[s.name, s.light, low && s.lowName]}>{name}</Text>
              <Text maxFontSizeMultiplier={1.2} style={[s.note, s.light, low && s.lowText]}>{note}</Text>
            </Enter>
          );
        })}
        <Text maxFontSizeMultiplier={1.2} style={[s.daily, low && s.lowText]}>{t('Pick carefully. You only get one per game.')}</Text>
      </ScrollView>
      {Number.isFinite(left) && <More busy={!!busy} tags={tags} onMore={onMore} />}
    </>
  );
}

/** The bigger box is cheaper for each one, so it stands first. */
function More({ busy, tags, onMore }: { busy: boolean; tags: Parameters<typeof tagOf>[0]; onMore: (sku: string) => void }) {
  return (
    <View style={{ gap: 6 }}>
      <Button onPress={() => onMore(LIFELINES_BIG)} disabled={busy}>{t('Get 20 for {price}', { price: tagOf(tags, LIFELINES_BIG, setPrice()) })}</Button>
      <Button kind="plain" onPress={() => onMore(LIFELINES)} disabled={busy}>{t('Get 5 for {price}', { price: tagOf(tags, LIFELINES, lookPrice()) })}</Button>
    </View>
  );
}

const TEXT: Record<LifelineKind, () => [string, string]> = {
  lace: () => [t('Untied shoelace'), t('One of the cops stops to tie it. You get {n} more seconds.', { n: LACE_SECONDS })],
  undo: () => [t('Second thoughts'), t('Brings back the last thing you deleted. Not the bank app.')],
  tongue: () => [t('Bite your tongue'), t('Crosses out the worst answer to this question.')],
};

type Props = { choices: { kind: LifelineKind; ready: boolean }[]; left: number; onUse: (kind: LifelineKind) => void; onMore: (sku: string) => void; onClose: () => void };

/** Never says which answer or clue is the right one, and a game takes only one, so money can't buy a way out. */
export function LifelineSheet({ choices, left, onUse, onMore, onClose }: Props) {
  useBack(onClose);
  const { busy, tags } = useShop();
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
          <More busy={!!busy} tags={tags} onMore={onMore} />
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
  tab: { flexShrink: 1, minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 6, paddingLeft: 8, paddingRight: 12, borderRadius: 7, borderWidth: 1.5, borderColor: U.lamp },
  tabOn: { backgroundColor: U.paper, borderColor: U.paper },
  tabText: { flexShrink: 1, fontFamily: F.head, fontSize: 19, color: U.lamp },
  tabTextOn: { color: U.ink },
  cards: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center' },
  shelf: { flex: 1, marginVertical: 2 },
  shelfIn: { flexGrow: 1, justifyContent: 'center', gap: 6 },
  about: { backgroundColor: U.night, borderRadius: 8, borderWidth: 1.5, borderColor: U.edge, paddingHorizontal: 14, paddingVertical: 6 },
  light: { color: U.paper },
  lowIn: { gap: 4 },
  lowLeft: { fontSize: 22, lineHeight: 25 },
  lowText: { fontSize: 13, lineHeight: 16 },
  lowAbout: { paddingVertical: 3 },
  lowName: { fontSize: 19, lineHeight: 22 },
  left: { fontFamily: F.title, fontSize: 28, lineHeight: 32, color: U.paper, textAlign: 'center' },
  daily: { fontSize: 15, lineHeight: 20, color: U.soft, textAlign: 'center' },
  veil: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(8,10,46,0.88)', justifyContent: 'center', padding: 24 },
  box: { backgroundColor: U.paper, borderRadius: 8, padding: 20, gap: 10, maxWidth: 420, width: '100%', alignSelf: 'center' },
  title: { fontFamily: F.title, fontSize: 31, lineHeight: 36, color: U.ink },
  body: { fontSize: 17, lineHeight: 23, color: U.ink },
  choice: { backgroundColor: U.lamp, borderRadius: 8, paddingHorizontal: 16, paddingVertical: 12, minHeight: 52 },
  off: { backgroundColor: U.haze, opacity: 0.55 },
  name: { fontFamily: F.head, fontSize: 23, lineHeight: 27, color: U.ink },
  note: { fontSize: 15, lineHeight: 20, color: U.ink },
  close: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  closeText: { fontSize: 16, color: U.wall, fontWeight: '600' },
});
