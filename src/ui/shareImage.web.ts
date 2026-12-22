import { BarlowCondensed_700Bold } from '@expo-google-fonts/barlow-condensed/700Bold';
import { BarlowCondensed_800ExtraBold } from '@expo-google-fonts/barlow-condensed/800ExtraBold';
import { Asset } from 'expo-asset';
import type Svg from 'react-native-svg';
import { CARD_H, CARD_W } from './cardSize';

export const DRAWN_WIDTH = 360;

const FONTS = { BarlowCondensed_700Bold, BarlowCondensed_800ExtraBold };

const dataUrl = (blob: Blob) =>
  new Promise<string>((done, fail) => {
    const reader = new FileReader();
    reader.onload = () => done(String(reader.result));
    reader.onerror = () => fail(reader.error);
    reader.readAsDataURL(blob);
  });

// A picture made from SVG can't see the page's fonts, so they travel inside it.
const fontFaces = async () => {
  const faces = await Promise.all(Object.entries(FONTS).map(async ([name, module]) => {
    const file = await fetch(Asset.fromModule(module).uri);
    return `@font-face{font-family:"${name}";src:url(${await dataUrl(await file.blob())})}`;
  }));
  return faces.join('');
};

async function png(node: SVGSVGElement): Promise<Blob> {
  const copy = node.cloneNode(true) as SVGSVGElement;
  copy.removeAttribute('style');
  copy.setAttribute('width', String(CARD_W));
  copy.setAttribute('height', String(CARD_H));
  const style = document.createElementNS('http://www.w3.org/2000/svg', 'style');
  style.textContent = await fontFaces().catch(() => '');
  copy.prepend(style);
  const image = new Image();
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  canvas.getContext('2d')!.drawImage(image, 0, 0, CARD_W, CARD_H);
  return new Promise((done, fail) => canvas.toBlob((b) => (b ? done(b) : fail(new Error('card is empty'))), 'image/png'));
}

function download(blob: Blob) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'police-at-the-door.png';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}

/** False only when nothing could be shared; closing the menu is not a failure. */
export async function shareImage(svg: Svg | null, text: string): Promise<boolean> {
  try {
    const node = (svg as unknown as { elementRef: { current: SVGSVGElement | null } } | null)?.elementRef.current;
    if (!node) return false;
    const blob = await png(node);
    const files = [new File([blob], 'police-at-the-door.png', { type: 'image/png' })];
    if (navigator.canShare?.({ files })) {
      try {
        await navigator.share({ files, text });
        return true;
      } catch (e) {
        if ((e as Error).name === 'AbortError') return true;
      }
    }
    download(blob);
    return true;
  } catch {
    return false;
  }
}
