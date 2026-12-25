import { File, Paths } from 'expo-file-system';
import { PixelRatio, Platform, Share } from 'react-native';
import type Svg from 'react-native-svg';
import { CARD_H, CARD_W } from './cardSize';
import { dare } from './friends';

// iOS saves the drawing at its on-screen size times the pixel ratio, Android at the size it is asked for.
const ratio = Platform.OS === 'ios' ? PixelRatio.get() : 1;
export const DRAWN_WIDTH = Platform.OS === 'ios' ? CARD_W / ratio : 360;

const png = (svg: Svg) =>
  new Promise<string>((done, fail) => {
    const timer = setTimeout(() => fail(new Error('card was not drawn')), 5000);
    svg.toDataURL((data) => {
      clearTimeout(timer);
      if (data) done(data.replace(/\s/g, ''));
      else fail(new Error('card is empty'));
    }, { width: CARD_W / ratio, height: CARD_H / ratio });
  });

/** False only when nothing could be shared; closing the menu is not a failure. */
export async function shareImage(svg: Svg | null, text: string): Promise<boolean> {
  try {
    if (!svg) throw new Error('no card');
    // Loaded late: an app built before this module was added would otherwise fail to start.
    const { shareAsync } = await import('expo-sharing');
    const file = new File(Paths.cache, 'police-at-the-door.png');
    file.create({ overwrite: true });
    file.write(await png(svg), { encoding: 'base64' });
    await shareAsync(file.uri, { mimeType: 'image/png', UTI: 'public.png', dialogTitle: text });
    return true;
  } catch {
    return Share.share({ message: dare(text, Platform.OS) }).then(() => true, () => false);
  }
}
