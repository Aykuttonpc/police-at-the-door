import { useLoader } from '@react-three/fiber';
import { Asset } from 'expo-asset';
import { useEffect, useMemo } from 'react';
import { Platform } from 'react-native';
import { Group, Mesh, type BufferGeometry, type Material } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const joined = new WeakMap<Group, Group>();

/** One mesh per material. The building alone is 94 pieces, and each one costs the phone a separate call in every frame. */
function join(scene: Group) {
  const known = joined.get(scene);
  if (known) return known;
  scene.updateMatrixWorld(true);
  const parts = new Map<Material, BufferGeometry[]>();
  scene.traverse((o) => {
    const mesh = o as Mesh;
    if (!mesh.isMesh) return;
    const geo = mesh.geometry.clone().applyMatrix4(mesh.matrixWorld);
    geo.deleteAttribute('uv');
    const material = mesh.material as Material;
    parts.set(material, [...(parts.get(material) ?? []), geo]);
  });
  const out = new Group();
  parts.forEach((list, material) => out.add(new Mesh(mergeGeometries(list), material)));
  joined.set(scene, out);
  return out;
}

/** `whole` is for models whose parts never move on their own. */
export function useModel(module: number, whole = false) {
  // The native renderer resolves bundled asset ids itself; the browser needs a URL.
  const source = Platform.OS === 'web' ? Asset.fromModule(module).uri : (module as unknown as string);
  const gltf = useLoader(GLTFLoader, source);
  const scene = useMemo(() => (whole ? join(gltf.scene) : gltf.scene), [gltf, whole]);
  // The loader keeps the file for the next visit; only the copy on the graphics card is let go.
  useEffect(() => () => scene.traverse((o) => {
    const mesh = o as Mesh;
    if (!mesh.isMesh) return;
    mesh.geometry.dispose();
    (mesh.material as Material).dispose();
  }), [scene]);
  return useMemo(() => scene.clone(true), [scene]);
}
