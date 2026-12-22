import { BoxGeometry, Color, ConeGeometry, CylinderGeometry, Group, Mesh, MeshStandardMaterial, SphereGeometry, TorusGeometry, type BufferGeometry, type Material, type Object3D } from 'three';
import { COP_PAINT, type CopLook } from '../ui/looks';

type At = [number, number, number];

/** Repaints a copy of the officer and puts the new hat on her head. Returns what has to be let go afterwards. */
export function dress(model: Object3D, look: CopLook) {
  const made: { dispose: () => void }[] = [];
  if (look === 'uniform') return made;
  const paint = COP_PAINT[look];
  const colors: Record<string, string> = { uniform: paint.body, uniform_soft: paint.trim, cap: paint.cap };
  const copies = new Map<Material, Material>();
  model.traverse((o) => {
    const mesh = o as Mesh;
    if (!mesh.isMesh) return;
    const old = mesh.material as MeshStandardMaterial;
    if (!colors[old.name]) return;
    if (!copies.has(old)) {
      const copy = old.clone();
      copy.color = new Color(colors[old.name]);
      copies.set(old, copy);
      made.push(copy);
    }
    mesh.material = copies.get(old)!;
  });
  for (const name of ['cap', 'visor', 'emblem']) { const part = model.getObjectByName(name); if (part) part.visible = false; }

  const paints = new Map<string, MeshStandardMaterial>();
  const color = (hex: string, extra = {}) => {
    if (!paints.has(hex)) { const m = new MeshStandardMaterial({ color: hex, roughness: 0.7, ...extra }); paints.set(hex, m); made.push(m); }
    return paints.get(hex)!;
  };
  const put = (to: Object3D, geometry: BufferGeometry, material: Material, at: At, turn: At = [0, 0, 0]) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(...at);
    mesh.rotation.set(...turn);
    to.add(mesh);
    made.push(geometry);
    return mesh;
  };
  const head = model.getObjectByName('head');
  const body = model.getObjectByName('body');
  if (!head || !body) return made;
  const hat = new Group();
  head.add(hat);
  const brim = (hex: string, wide: number, band: string) => {
    hat.position.set(0, 0.2, 0);
    hat.rotation.x = -0.1;
    put(hat, new CylinderGeometry(wide, wide, 0.03, 28), color(hex), [0, 0, 0]);
    put(hat, new CylinderGeometry(0.235, 0.3, 0.24, 24), color(hex), [0, 0.12, 0]);
    put(hat, new CylinderGeometry(0.295, 0.306, 0.06, 24), color(band), [0, 0.045, 0]);
  };
  if (look === 'noir') brim(paint.cap, 0.47, '#1B120C');
  if (look === 'vacation') {
    brim(paint.cap, 0.52, '#D9203A');
    for (const x of [-0.1, 0.1]) put(head, new CylinderGeometry(0.08, 0.08, 0.03, 20), color('#14122B', { roughness: 0.2 }), [x, 0.045, 0.285], [Math.PI / 2, 0, 0]);
    put(head, new BoxGeometry(0.1, 0.02, 0.02), color('#14122B'), [0, 0.06, 0.29]);
  }
  if (look === 'witch') {
    hat.rotation.set(-0.12, 0, 0.08);
    put(hat, new CylinderGeometry(0.52, 0.52, 0.03, 32), color(paint.cap), [0, 0.2, 0]);
    put(hat, new ConeGeometry(0.28, 0.62, 24), color(paint.cap), [0, 0.5, 0]);
    put(hat, new CylinderGeometry(0.262, 0.29, 0.08, 24), color('#FF8A1F'), [0, 0.25, 0]);
    put(hat, new BoxGeometry(0.1, 0.09, 0.03), color('#FFD23F'), [0, 0.25, 0.275]);
  }
  if (look === 'chef') {
    put(hat, new CylinderGeometry(0.29, 0.275, 0.24, 24), color(paint.cap), [0, 0.3, 0]);
    for (const [x, z] of [[-0.16, 0], [0.16, 0], [0, 0.15], [0, -0.15]]) put(hat, new SphereGeometry(0.19, 18, 14), color(paint.cap), [x, 0.48, z]);
  }
  if (look === 'sheriff') {
    brim(paint.cap, 0.36, '#7A4A22');
    for (const side of [-1, 1]) put(hat, new BoxGeometry(0.2, 0.03, 0.66), color(paint.cap), [side * 0.42, 0.055, 0], [0, 0, side * 0.6]);
  }
  if (look === 'queen') {
    put(hat, new CylinderGeometry(0.29, 0.28, 0.12, 28), color(paint.cap, { metalness: 0.4, roughness: 0.35 }), [0, 0.24, 0]);
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      put(hat, new ConeGeometry(0.075, 0.2, 10), color(paint.cap), [Math.sin(a) * 0.25, 0.39, Math.cos(a) * 0.25]);
      put(hat, new SphereGeometry(0.03, 10, 8), color(i % 2 ? '#2450D8' : '#D9203A'), [Math.sin(a) * 0.29, 0.24, Math.cos(a) * 0.29]);
    }
  }
  if (look === 'hero') {
    put(head, new SphereGeometry(0.285, 28, 20, 0, Math.PI * 2, 0, 1.2), color('#30231D'), [0, 0.06, -0.02]);
    for (const x of [-0.1, 0.1]) put(head, new TorusGeometry(0.068, 0.026, 10, 24), color(paint.cap), [x, 0.045, 0.275]);
    put(body, new BoxGeometry(0.95, 1.15, 0.05), color(paint.cap), [0, 0.25, -0.36], [0.1, 0, 0]);
  }
  if (look === 'santa') {
    put(head, new TorusGeometry(0.27, 0.065, 12, 28), color('#FFFFFF'), [0, 0.19, 0], [Math.PI / 2, 0, 0]);
    put(head, new ConeGeometry(0.27, 0.42, 24), color(paint.cap), [0.05, 0.38, -0.02], [0, 0, -0.22]);
    put(head, new SphereGeometry(0.075, 16, 12), color('#FFFFFF'), [0.11, 0.6, -0.02]);
  }
  if (look === 'space') {
    put(body, new TorusGeometry(0.27, 0.055, 12, 32), color(paint.trim), [0, 0.82, 0], [Math.PI / 2, 0, 0]);
    put(head, new SphereGeometry(0.47, 28, 20), color('#BFE6FF', { transparent: true, opacity: 0.24, roughness: 0.1, depthWrite: false }), [0, 0.05, 0]);
    put(head, new CylinderGeometry(0.012, 0.012, 0.16, 8), color('#9AA3C7'), [0.2, 0.52, 0]);
    put(head, new SphereGeometry(0.04, 12, 10), color('#D9203A'), [0.2, 0.61, 0]);
  }
  return made;
}
