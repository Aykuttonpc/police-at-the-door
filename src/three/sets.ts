import { BoxGeometry, type BufferGeometry, CatmullRomCurve3, Color, CylinderGeometry, Float32BufferAttribute, SphereGeometry, TorusGeometry, TubeGeometry, Vector3 } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { strokes } from './letters.ts';

type V3 = [number, number, number];
const NONE: V3 = [0, 0, 0];
// ui/theme pulls in react-native, which the tests can't load.
const C = { tileSoft: '#4C7A67', plaster: '#EFE8D8', paper: '#FBF7EC', ink: '#1D2926', mustard: '#E3A72F', brick: '#B23B27' };

function place(geo: BufferGeometry, color: string, at: V3, rot: V3 = NONE) {
  geo.deleteAttribute('uv');
  geo.rotateX(rot[0]).rotateZ(rot[2]).rotateY(rot[1]).translate(...at);
  const c = new Color(color);
  const n = geo.getAttribute('position').count;
  geo.setAttribute('color', new Float32BufferAttribute(Array.from({ length: n }, () => [c.r, c.g, c.b]).flat(), 3));
  return geo;
}
const box = (color: string, at: V3, size: V3, rot?: V3) => place(new BoxGeometry(...size), color, at, rot);
const ball = (color: string, at: V3, size: V3) => place(new SphereGeometry(1, 14, 10).scale(...size), color, at);
const tube = (color: string, at: V3, bottom: number, top: number, h: number, rot?: V3, sides = 16) => place(new CylinderGeometry(top, bottom, h, sides), color, at, rot);
const ring = (color: string, at: V3, r: number, thick: number, rot?: V3) => place(new TorusGeometry(r, thick, 6, 16), color, at, rot);
const bend = (color: string, points: V3[], r: number) => place(new TubeGeometry(new CatmullRomCurve3(points.map((p) => new Vector3(...p))), 20, r, 10), color, NONE);

/** Moves a finished group, so a car or a swan is built once around its own origin. */
function move(parts: BufferGeometry[], at: V3, rot: V3 = NONE, k = 1) {
  parts.forEach((g) => g.scale(k, k, k).rotateX(rot[0]).rotateZ(rot[2]).rotateY(rot[1]).translate(...at));
  return parts;
}

/** Letters are bars, because phones have no canvas to draw text on. */
function letters(text: string, color: string, at: V3, height: number, tilt = 0) {
  const bars = strokes(text).map(([x1, y1, x2, y2]) =>
    box(color, [(x1 + x2) / 2, (y1 + y2) / 2, 0], [Math.hypot(x2 - x1, y2 - y1) + 0.17, 0.17, 0.05], [0, 0, Math.atan2(y2 - y1, x2 - x1)]));
  return move(bars, at, [0, 0, tilt], height);
}

/** Half the width of the opening; the officer's cap and shoulders must fit inside with room to see past them. */
const GAP = 0.86;
function doorway(wall: string, trim: string, leaf: string) {
  const swing = -1.48;
  const reach = 0.43;
  return [
    ...[-1, 1].flatMap((s) => [
      box(wall, [s * (GAP + 1.55), 1, -0.1], [3, 3.6, 0.12]),
      box(trim, [s * (GAP + 0.05), 1, 0], [0.11, 3.6, 0.24]),
    ]),
    box(leaf, [-GAP - 0.04 + Math.cos(swing) * reach, 1, 0.1 - Math.sin(swing) * reach], [reach * 2, 3.4, 0.06], [0, swing, 0]),
    ball(C.mustard, [-GAP + 0.07, 0.72, 0.8], [0.04, 0.04, 0.04]),
  ];
}

function person(x: number, z: number, body: string, hair: string) {
  return [
    tube(body, [x, 0.15, z], 0.24, 0.13, 1.3),
    ball('#E2B08C', [x, 0.98, z], [0.15, 0.15, 0.17]),
    ball(hair, [x, 1.05, z - 0.04], [0.165, 0.155, 0.15]),
    ...[-0.05, 0.05].map((e) => ball(C.ink, [x + e, 0.98, z + 0.16], [0.016, 0.022, 0.012])),
  ];
}

/** Shrinks a sign that is longer than the board was made for. */
const snug = (sign: string, room: number) => Math.min(1, room / sign.length);

function elevator(sign: string) {
  const wall = '#F0D9A2';
  const parts = [
    ...doorway('#5468D9', '#5D3B25', '#8A6040'),
    box(wall, [0, 1, -1.5], [5, 4, 0.1]),
    box('#C9A96A', [0, 0.05, -1.44], [5, 0.12, 0.04]),
    box('#A99E84', [0, -0.55, -0.8], [5, 0.1, 1.6]),
    box('#59655F', [-0.84, 0.62, -1.42], [0.86, 2.3, 0.08]),
    box('#93A5A0', [-1.03, 0.57, -1.37], [0.36, 2.14, 0.05]),
    box('#93A5A0', [-0.65, 0.57, -1.37], [0.36, 2.14, 0.05]),
    box(C.paper, [-0.82, 1.2, -1.31], [0.66, 0.24, 0.03], [0, 0, 0.08]),
    ...letters(sign, C.brick, [-0.82, 1.2, -1.285], 0.102 * snug(sign, 6), 0.08),
    // Five floors up, so the flight she came from drops away to the right.
    ...[0, 1, 2, 3, 4, 5, 6].map((i) => box(i % 2 ? '#A99E84' : '#BDB296', [0.62 + i * 0.16, -0.32 + i * 0.1, -1.1], [0.17, 0.55 + i * 0.2, 0.5])),
    ...[0, 2, 4, 6].map((i) => box('#5D3B25', [0.62 + i * 0.16, 0.42 + i * 0.2, -0.84], [0.03, 0.75, 0.03])),
    box('#7C2F3B', [1.08, 1.36, -0.84], [1.35, 0.06, 0.07], [0, 0, 0.896]),
  ];
  return { parts, glow: [ball('#FFF3C9', [0.72, 1.92, -1.36], [0.13, 0.09, 0.08]), box(C.brick, [-0.84, 1.88, -1.4], [0.16, 0.07, 0.04])] };
}

/** Pedal boat, neck toward -x; the veil hangs from its crown down its back. */
function swan() {
  const white = '#FBF7EC';
  const veil = '#E9F0F4';
  return [
    ball(white, [0.42, 0, 0], [0.55, 0.3, 0.32]),
    bend(white, [[0.02, 0, 0], [-0.1, 0.3, 0], [0.08, 0.58, 0], [0.06, 0.86, 0], [-0.08, 0.9, 0]], 0.075),
    ball(white, [-0.1, 0.89, 0], [0.13, 0.1, 0.1]),
    tube(C.mustard, [-0.26, 0.86, 0], 0.05, 0.005, 0.16, [0, 0, 1.7], 10),
    ball(C.ink, [-0.15, 0.92, 0.09], [0.02, 0.025, 0.015]),
    tube(veil, [0.2, 0.52, -0.03], 0.3, 0.05, 0.9, [0, 0, 0.2]),
    ball(veil, [0.02, 0.96, 0], [0.13, 0.07, 0.12]),
    ...[-0.08, 0, 0.08].map((x, i) => ball(i === 1 ? C.mustard : C.brick, [x, 1.02 - Math.abs(x) * 0.3, 0.05], [0.04, 0.04, 0.04])),
  ];
}

function wedding(sign: string) {
  const swag = (x: number) => 1.74 - 0.24 * Math.abs(Math.sin((x / 1.4) * Math.PI));
  const bulbs = Array.from({ length: 15 }, (_, i) => -1.4 + i * 0.2);
  const parts = [
    ...doorway('#EBC7C0', C.paper, '#F3E3DA'),
    box('#6E3B57', [0, 1.2, -2.5], [7, 4.6, 0.1]),
    box('#8A6040', [0, -0.55, -1.4], [7, 0.1, 2.6]),
    ...[-1.35, 1.35].map((x) => box('#8C4F6E', [x, 1.2, -2.42], [0.5, 4.6, 0.06])),
    box(C.paper, [0, 2.12, -2.38], [2.35, 0.32, 0.04]),
    ...letters(sign, C.brick, [0, 2.12, -2.35], 0.17 * snug(sign, 12)),
    bend('#4A2A38', bulbs.map((x) => [x, swag(x) + 0.05, -1.62] as V3), 0.012),
    tube(C.paper, [-0.98, -0.1, -1.35], 0.46, 0.42, 0.9),
    ...[0, 1, 2, 3].map((i) => tube(i % 2 ? '#F0B9BF' : '#FFFDF6', [-0.98, 0.45 + i * 0.19, -1.35], 0.3 - i * 0.065, 0.3 - i * 0.065, 0.19)),
    ball(C.brick, [-0.98, 1.16, -1.35], [0.06, 0.06, 0.06]),
    ...person(0.72, -2, C.mustard, '#3B3029'), ...person(1.12, -1.9, C.tileSoft, '#8A4B2A'),
    ...move(swan(), [0.88, 0.1, 0.42], [0, 0.25, 0], 0.86),
  ];
  return { parts, glow: bulbs.map((x) => ball('#FFE3A0', [x, swag(x), -1.6], [0.05, 0.06, 0.05])) };
}

/** Long white sedan, nose toward -x, wheels on y = 0. */
function sedan() {
  const white = '#F7F4EA';
  return [
    box(white, [0, 0.52, 0], [4.2, 0.5, 1.5]),
    box('#7FA9B4', [0.25, 0.98, 0], [1.9, 0.46, 1.28]),
    box(white, [0.3, 1.24, 0], [1.6, 0.1, 1.34]),
    ...[-0.62, 0.3, 1.2].map((x) => box(white, [x, 0.98, 0], [0.1, 0.48, 1.32])),
    box('#C9D2D0', [2.12, 0.36, 0], [0.1, 0.16, 1.5]),
    ...[-0.55, 0.55].map((z) => box(C.brick, [2.12, 0.62, z], [0.06, 0.16, 0.28])),
    ...[-1.35, 1.35].flatMap((x) => [-0.76, 0.76].flatMap((z) => [tube(C.ink, [x, 0.3, z], 0.36, 0.36, 0.2, [Math.PI / 2, 0, 0]), tube('#C9D2D0', [x, 0.3, z * 1.14], 0.18, 0.18, 0.04, [Math.PI / 2, 0, 0])])),
  ];
}

function house(x: number, z: number, wall: string, roof: string) {
  return [
    box(wall, [x, 0.4, z], [2.6, 1.8, 1.6]),
    tube(roof, [x, 1.75, z], 2.1, 0.9, 0.9, [0, Math.PI / 4, 0], 4),
    box('#F7F4EA', [x - 0.55, 0.1, z + 0.84], [1.1, 1.1, 0.06]),
    box(C.brick, [x + 0.45, 0.1, z + 0.84], [0.42, 1.1, 0.06]),
    box('#7FA9B4', [x + 0.98, 0.45, z + 0.84], [0.4, 0.5, 0.06]),
  ];
}

function car() {
  const white = '#F7F4EA';
  const parts = [
    ...doorway('#E8C98F', white, C.brick),
    box('#B98B55', [0, -0.55, -0.6], [5, 0.1, 1.1]),
    box('#7FA85F', [0, -0.68, -7], [30, 0.1, 12]),
    ...[-1.02, 1.12].map((x) => box(white, [x, 1, -1.02], [0.11, 3.4, 0.11])),
    box(white, [0, 2.1, -1.02], [5, 0.2, 0.16]),
    box(white, [-1.7, 0.42, -1.02], [1.3, 0.06, 0.08]),
    ...[-1.16, -1.28, -1.4].map((x) => box(white, [x, -0.05, -1.02], [0.04, 0.95, 0.04])),
    box('#E4DCC8', [2.2, -0.6, -3.2], [3.6, 0.1, 3.2]),
    box('#2F93AC', [2.2, -0.56, -3.2], [3.2, 0.1, 2.8]),
    ...[[1.0, -2.1], [1.6, -2.0], [0.9, -2.9]].map(([x, z]) => box('#8FD0DA', [x, -0.5, z], [0.34, 0.012, 0.05])),
    ...move(sedan(), [1.42, 0.22, -3.0], [0, 0.2, 1.05], 0.44),
    tube(C.paper, [0.95, -0.49, -2.35], 0.16, 0.16, 0.02),
    ...house(-2.5, -8.5, C.plaster, C.tileSoft), ...house(2.6, -9.5, '#C9785A', '#5D3B25'),
    ...Array.from({ length: 27 }, (_, i) => box(white, [-4 + i * 0.3, -0.25, -6], [0.16, 0.8, 0.05])),
    box(white, [0, -0.1, -5.95], [8, 0.09, 0.05]),
    tube('#5D3B25', [-1.3, 0.1, -7], 0.1, 0.1, 1.4), ball('#4F8A52', [-1.3, 1.25, -7], [0.7, 0.8, 0.6]),
  ];
  return { parts, glow: [[-2.4, 3.1], [-1.9, 3.2], [1.9, 3.5], [2.5, 3.6]].map(([x, y]) => ball('#FFFFFF', [x, y, -10], [0.6, 0.26, 0.2])) };
}

function trophy() {
  const gold = '#F0B429';
  return [
    box('#5D3B25', [0, 0.05, 0], [0.24, 0.1, 0.2]),
    box(C.paper, [0, 0.05, 0.105], [0.16, 0.05, 0.01]),
    tube(gold, [0, 0.16, 0], 0.08, 0.025, 0.12),
    tube(gold, [0, 0.35, 0], 0.07, 0.16, 0.28),
    ...[-1, 1].map((s) => ring(gold, [s * 0.16, 0.37, 0], 0.075, 0.018)),
    ring('#FFDF85', [0, 0.49, 0], 0.155, 0.014, [Math.PI / 2, 0, 0]),
  ];
}

function printer() {
  return [
    box('#E6EAEA', [0, 0.15, 0], [0.42, 0.26, 0.32]),
    box('#93A5A0', [0, 0.04, 0.01], [0.43, 0.08, 0.33]),
    box(C.ink, [0, 0.16, 0.162], [0.3, 0.04, 0.01]),
    box('#FFFFFF', [0, 0.1, 0.24], [0.24, 0.012, 0.18], [0.3, 0, 0]),
    box('#FFFFFF', [0, 0.36, -0.08], [0.26, 0.2, 0.015], [-0.25, 0, 0]),
    ball(C.brick, [0.15, 0.24, 0.162], [0.02, 0.02, 0.01]),
  ];
}

function office(sign: string) {
  const cloth = '#5F7F95';
  const trim = '#C7D2D6';
  const parts = [
    box('#DCE6E6', [0, 1, -1.75], [7, 4, 0.1]),
    box('#3F5663', [0, -0.55, -0.5], [7, 0.1, 2.6]),
    box('#59655F', [0, 0.75, -1.68], [1.94, 2.6, 0.06]),
    box('#F3DFAE', [0, 0.7, -1.66], [1.1, 2.4, 0.06]),
    ...[-1, 1].map((s) => box('#9FB1B0', [s * 0.72, 0.7, -1.6], [0.4, 2.4, 0.06])),
    box(C.ink, [0, 2.09, -1.6], [0.44, 0.2, 0.06]),
    box(C.paper, [1.18, 0.62, -1.62], [0.12, 0.22, 0.04]),
    // A water cooler and a plant: she hired whatever was in the room.
    box(C.paper, [1.32, 0.1, -1.3], [0.3, 1.2, 0.3]), tube('#8CC4DC', [1.32, 0.92, -1.3], 0.13, 0.13, 0.42),
    tube(C.brick, [-1.34, 0.3, -1.3], 0.13, 0.18, 0.3),
    ...[-0.5, -0.2, 0.1, 0.4].map((a) => tube('#4F8A62', [-1.34 - a * 0.42, 0.78, -1.3 + a * 0.1], 0.07, 0.005, 0.8, [0, 0, a])),
    ...[-1, 1].flatMap((s) => [
      box(cloth, [s * 1.3, -0.1, -0.55], [0.95, 0.9, 0.07]), box(trim, [s * 1.3, 0.37, -0.55], [0.97, 0.05, 0.09]),
      box('#4F6C80', [s * 1.32, -0.05, 0.36], [1.1, 0.9, 0.09]), box(trim, [s * 1.32, 0.42, 0.36], [1.12, 0.06, 0.3]),
    ]),
    ...move(trophy(), [-0.93, 0.45, 0.4], [0, 0.2, 0], 1.15),
    ...move(printer(), [0.96, 0.45, 0.36], [0, -0.3, 0], 0.88),
    box('#F8EE9A', [1.0, 0.22, 0.41], [0.13, 0.13, 0.01], [0, 0, 0.1]),
  ];
  return { parts, glow: [...letters(sign, C.mustard, [0, 2.09, -1.56], 0.13), ...[-0.95, 0.95].map((x) => box('#FFFFFF', [x, 2.42, -1.2], [0.8, 0.05, 0.5]))] };
}

type Look = { sky: string; ambient: [string, number]; sun: [string, number, V3]; fill?: [string, number, V3] };
type SetDef = { sign: string; look: Look; build: (sign: string) => { parts: BufferGeometry[]; glow: BufferGeometry[] } };

/** The Turkish of each sign also stands in the case's flat drawing, so its dictionary covers it. */
export const SETS: Record<string, SetDef> = {
  elevator: { sign: 'BROKEN', build: elevator, look: { sky: '#F0D9A2', ambient: ['#FFFFFF', 1.2], sun: ['#FFF1D2', 2.3, [2.5, 4, 4]] } },
  wedding: { sign: 'JUST MARRIED', build: wedding, look: { sky: '#5B2F48', ambient: ['#FFD9D0', 1.25], sun: ['#FFD08A', 2.1, [-2.5, 3.5, 4]], fill: ['#FF8FB8', 1.1, [3, 2, -1]] } },
  car: { sign: '', build: car, look: { sky: '#8CCBE4', ambient: ['#EAF6FF', 1.5], sun: ['#FFF0C0', 2.9, [3.5, 5, 3]] } },
  office: { sign: '8', build: office, look: { sky: '#DCE6E6', ambient: ['#E6F1FF', 1.6], sun: ['#F2F8FF', 1.9, [0.5, 5, 3.5]] } },
};

/** The whole place becomes two meshes, so a phone draws it in two calls instead of a hundred. */
export function buildSet(of: string, sign: string) {
  const { parts, glow } = (SETS[of] ?? SETS.elevator).build(sign);
  const merge = (list: BufferGeometry[]) => {
    const whole = mergeGeometries(list);
    list.forEach((g) => g.dispose());
    return whole;
  };
  return { solid: merge(parts), glow: merge(glow) };
}
