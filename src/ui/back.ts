import { useEffect, useRef } from 'react';
import { BackHandler } from 'react-native';

/** Android's back button. The newest screen or box is asked first; returning false passes it on. */
export function useBack(run: () => boolean | void) {
  const latest = useRef(run);
  latest.current = run;
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => latest.current() !== false);
    return () => sub.remove();
  }, []);
}
