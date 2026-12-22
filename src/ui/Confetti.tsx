import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View, useWindowDimensions } from 'react-native';
import { NATIVE, useStill } from './motion';
import { U } from './theme';

const COLORS = [U.lamp, U.siren, U.edge, U.paper, '#8CFF9E'];
// Fixed places instead of random ones, so the pieces never clump.
const BITS = Array.from({ length: 26 }, (_, i) => ({ x: (i * 37) % 100, late: ((i * 53) % 26) / 60, drift: ((i * 29) % 90) - 45, turn: 360 + ((i * 71) % 540), wide: 7 + (i % 3) * 3, color: COLORS[i % COLORS.length] }));

/** One shower over the screen when the player gets away with it. */
export function Confetti() {
  const still = useStill();
  const { height } = useWindowDimensions();
  const k = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (still) return;
    const run = Animated.timing(k, { toValue: 1, duration: 3200, delay: 250, easing: Easing.linear, useNativeDriver: NATIVE });
    run.start();
    return () => run.stop();
  }, [still]);
  if (still) return null;
  return (
    <View style={s.all} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {BITS.map((b, i) => {
        const span = { inputRange: [b.late, b.late + 0.57], extrapolate: 'clamp' as const };
        return (
          <Animated.View key={i} style={[s.bit, { left: `${b.x}%`, width: b.wide, backgroundColor: b.color, transform: [
            { translateY: k.interpolate({ ...span, outputRange: [-20, height + 20] }) },
            { translateX: k.interpolate({ ...span, outputRange: [0, b.drift] }) },
            { rotate: k.interpolate({ ...span, outputRange: ['0deg', `${b.turn}deg`] }) },
          ] }]} />
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  all: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, overflow: 'hidden', pointerEvents: 'none' },
  bit: { position: 'absolute', top: 0, height: 13, borderRadius: 2 },
});
