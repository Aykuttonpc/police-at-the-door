import * as Haptics from 'expo-haptics';
import { play, type Effect } from './sound';

type Kind = 'tap' | 'delete' | 'door' | 'bad' | 'good' | 'message' | 'hurry';
const SOUND: Record<Kind, Effect> = { tap: 'tap', delete: 'erase', door: 'doorbell', bad: 'suspicious', good: 'convinced', message: 'message', hurry: 'suspicious' };

export function buzz(kind: Kind) {
  play(SOUND[kind]);
  const run =
    kind === 'tap' || kind === 'message' ? Haptics.selectionAsync()
    : kind === 'delete' ? Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
    : Haptics.notificationAsync(
        kind === 'good' ? Haptics.NotificationFeedbackType.Success
        : kind === 'bad' ? Haptics.NotificationFeedbackType.Error
        : Haptics.NotificationFeedbackType.Warning,
      );
  // Devices without a vibration motor reject; the game does not depend on it.
  run.catch(() => {});
}
