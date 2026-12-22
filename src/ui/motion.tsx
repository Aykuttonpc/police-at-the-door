import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, Pressable, StyleSheet, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

export const NATIVE = Platform.OS !== 'web';

// Known before the first screen is drawn, so nothing starts moving for a player who asked for stillness.
let reduced = false;
AccessibilityInfo.isReduceMotionEnabled().then((v) => { reduced = v; }).catch(() => {});

export function useStill() {
  const [still, setStill] = useState(reduced);
  useEffect(() => {
    const set = (v: boolean) => { reduced = v; setStill(v); };
    AccessibilityInfo.isReduceMotionEnabled().then(set).catch(() => {});
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', set);
    return () => sub.remove();
  }, []);
  return still;
}

type From = 'up' | 'left' | 'right' | 'pop' | 'stamp' | 'fade';
const START: Record<From, { x?: number; y?: number; scale?: number }> = {
  up: { y: 22 }, left: { x: -36 }, right: { x: 36 }, pop: { scale: 0.9 }, stamp: { scale: 1.35 }, fade: {},
};
type EnterProps = { children?: ReactNode; from?: From; delay?: number; style?: StyleProp<ViewStyle> };

/** Brings its content in once; a new `key` plays it again. */
export function Enter({ children, from = 'up', delay = 0, style }: EnterProps) {
  const k = useRef(new Animated.Value(reduced ? 1 : 0)).current;
  useEffect(() => {
    if (reduced) return;
    const run = Animated.spring(k, { toValue: 1, delay, speed: 18, bounciness: from === 'pop' || from === 'stamp' ? 7 : 3, useNativeDriver: NATIVE });
    run.start();
    return () => run.stop();
  }, []);
  const { x = 0, y = 0, scale = 1 } = START[from];
  const to = (a: number, b: number) => k.interpolate({ inputRange: [0, 1], outputRange: [a, b] });
  return (
    <Animated.View style={[style, { opacity: k.interpolate({ inputRange: [0, 0.6], outputRange: [0, 1], extrapolate: 'clamp' }), transform: [{ translateX: to(x, 0) }, { translateY: to(y, 0) }, { scale: to(scale, 1) }] }]}>
      {children}
    </Animated.View>
  );
}

const Base = Animated.createAnimatedComponent(Pressable);

/** A Pressable that gives under the finger. */
export function Press({ style, onPressIn, onPressOut, ...rest }: PressableProps) {
  const k = useRef(new Animated.Value(1)).current;
  const [pressed, setPressed] = useState(false);
  const to = (toValue: number) => { if (!reduced) Animated.spring(k, { toValue, speed: 50, bounciness: toValue === 1 ? 12 : 0, useNativeDriver: NATIVE }).start(); };
  return (
    <Base
      {...rest}
      onPressIn={(e) => { setPressed(true); to(0.95); onPressIn?.(e); }}
      onPressOut={(e) => { setPressed(false); to(1); onPressOut?.(e); }}
      style={[typeof style === 'function' ? style({ pressed } as Parameters<typeof style>[0]) : style, { transform: [{ scale: k }] }]}
    />
  );
}

/** A bar that slides to its new length. */
export function Fill({ part, time = 450, style }: { part: number; time?: number; style: StyleProp<ViewStyle> }) {
  const k = useRef(new Animated.Value(part)).current;
  useEffect(() => {
    if (reduced) { k.setValue(part); return; }
    const run = Animated.timing(k, { toValue: part, duration: time, easing: time >= 1000 ? Easing.linear : Easing.out(Easing.cubic), useNativeDriver: NATIVE });
    run.start();
    return () => run.stop();
  }, [part, time]);
  return <Animated.View style={[style, { width: '100%', transformOrigin: 'left', transform: [{ scaleX: k }] }]} />;
}

type FoldProps = { gone: boolean; fresh?: boolean; gap: number; style?: StyleProp<ViewStyle>; children: ReactNode };

/** Closes up over something deleted. The deletion itself has already happened, only the picture lags. */
export function Fold({ gone, fresh = false, gap, style, children }: FoldProps) {
  const [out, setOut] = useState(gone);
  const [closing, setClosing] = useState(false);
  const [arriving] = useState(fresh);
  const tall = useRef(0);
  const k = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!gone || out) return;
    if (reduced) { setOut(true); return; }
    setClosing(true);
    const run = Animated.timing(k, { toValue: 0, duration: 230, easing: Easing.in(Easing.quad), useNativeDriver: false });
    run.start(({ finished }) => { if (finished) setOut(true); });
    return () => run.stop();
  }, [gone]);
  if (out) return null;
  const to = (a: number, b: number) => k.interpolate({ inputRange: [0, 1], outputRange: [a, b] });
  return (
    <Animated.View
      onLayout={(e) => { if (!closing) tall.current = e.nativeEvent.layout.height; }}
      accessibilityElementsHidden={closing} importantForAccessibility={closing ? 'no-hide-descendants' : 'auto'}
      style={[style, closing && { height: to(0, tall.current), marginBottom: to(-gap, 0), opacity: k, transform: [{ scale: to(0.6, 1) }], overflow: 'hidden', pointerEvents: 'none' }]}
    >
      {arriving ? <Enter from="pop">{children}</Enter> : children}
    </Animated.View>
  );
}

/** Three dots while the other side writes. */
export function Typing({ color }: { color: string }) {
  const k = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (reduced) return;
    const loop = Animated.loop(Animated.timing(k, { toValue: 1, duration: 900, easing: Easing.linear, useNativeDriver: NATIVE }));
    loop.start();
    return () => loop.stop();
  }, []);
  return (
    <View style={s.dots} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {[0.1, 0.3, 0.5].map((at) => (
        <Animated.View key={at} style={[s.dot, { backgroundColor: color, transform: [{ translateY: k.interpolate({ inputRange: [0, at, at + 0.15, at + 0.3, 1], outputRange: [0, 0, -6, 0, 0] }) }] }]} />
      ))}
    </View>
  );
}

/** Beats once every time `beat` changes. */
export function Pulse({ beat, on, children }: { beat: number; on: boolean; children: ReactNode }) {
  const k = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!on || reduced) return;
    k.setValue(1.22);
    Animated.spring(k, { toValue: 1, speed: 14, bounciness: 6, useNativeDriver: NATIVE }).start();
  }, [beat, on]);
  return <Animated.View style={{ transform: [{ scale: k }] }}>{children}</Animated.View>;
}

/** A single shake with a red glow, for the moment an answer goes wrong. */
export function useJolt() {
  const k = useRef(new Animated.Value(0)).current;
  const hit = () => {
    if (reduced) return;
    k.setValue(0);
    Animated.timing(k, { toValue: 1, duration: 420, easing: Easing.out(Easing.quad), useNativeDriver: NATIVE }).start();
  };
  return {
    hit,
    shake: { transform: [{ translateX: k.interpolate({ inputRange: [0, 0.15, 0.35, 0.55, 0.75, 1], outputRange: [0, -10, 9, -6, 3, 0] }) }] },
    glow: { opacity: k.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0, 0.5, 0] }) },
  };
}

const s = StyleSheet.create({
  dots: { flexDirection: 'row', gap: 5, paddingVertical: 8, paddingHorizontal: 4 },
  dot: { width: 8, height: 8, borderRadius: 4 },
});
