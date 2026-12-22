import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { View } from 'react-native';
import { MathUtils, type Group } from 'three';
import selma from '../../assets/models/detective.glb';
import { t } from '../i18n';
import { signFor } from './letters';
import { useWorn, type CopLook } from '../ui/looks';
import { dress } from './dress';
import { buildSet, SETS } from './sets';
import { Stage } from './Stage';
import { useModel } from './useModel';

/** 0 calm, 1 suspicious, 2 sure */
export type Mood = 0 | 1 | 2;
const BROWS: Record<Mood, { tilt: number; lift: number; lean: number; mouth: number }> = {
  0: { tilt: 0.05, lift: 0, lean: 0, mouth: 0 },
  1: { tilt: -0.12, lift: 0.03, lean: 0.12, mouth: 0.12 },
  2: { tilt: -0.42, lift: -0.02, lean: 0.35, mouth: -0.1 },
};

function DetectiveModel({ mood, still, look }: { mood: Mood; still: boolean; look: CopLook }) {
  const model = useModel(selma);
  const clothes = useMemo(() => dress(model, look), [model, look]);
  useEffect(() => () => clothes.forEach((c) => c.dispose()), [clothes]);
  const ref = useRef<Group>(null);
  useFrame(({ clock }, dt) => {
    const time = clock.elapsedTime;
    const target = BROWS[mood];
    const k = still ? 1 : Math.min(1, dt * 5);
    const head = model.getObjectByName('head');
    const left = model.getObjectByName('brow_left');
    const right = model.getObjectByName('brow_right');
    const mouth = model.getObjectByName('mouth');
    if (left) left.rotation.z = MathUtils.lerp(left.rotation.z, target.tilt, k);
    if (right) {
      right.rotation.z = MathUtils.lerp(right.rotation.z, -target.tilt, k);
      right.position.y = MathUtils.lerp(right.position.y, 0.125 + target.lift, k);
    }
    if (mouth) mouth.rotation.z = MathUtils.lerp(mouth.rotation.z, target.mouth, k);
    if (head && !still) head.rotation.y = Math.sin(time * 0.7) * 0.12;
    if (ref.current) {
      ref.current.position.z = MathUtils.lerp(ref.current.position.z, target.lean, k);
      // She has just climbed five floors, so she keeps breathing hard.
      if (!still) ref.current.scale.y = 1 + Math.sin(time * 4.2) * 0.012;
    }
  });
  return <group ref={ref}><primitive object={model} /></group>;
}

/** The camera steps in as she grows surer, and drifts a little so the hall has depth. */
function Eye({ mood, still }: { mood: Mood; still: boolean }) {
  useFrame(({ camera, clock }, dt) => {
    const k = still ? 1 : Math.min(1, dt * 3);
    camera.position.z = MathUtils.lerp(camera.position.z, [3.1, 2.95, 2.8][mood], k);
    camera.position.x = still ? 0 : Math.sin(clock.elapsedTime * 0.45) * 0.09;
    camera.lookAt(0, 0.92, 0);
  });
  return null;
}

function Place({ of }: { of: string }) {
  const set = SETS[of] ?? SETS.elevator;
  const sign = signFor(t(set.sign), set.sign);
  const made = useMemo(() => buildSet(of, sign), [of, sign]);
  useEffect(() => () => { made.solid.dispose(); made.glow.dispose(); }, [made]);
  const { sky, ambient, sun, fill } = set.look;
  return (
    <>
      <color attach="background" args={[sky]} />
      <ambientLight color={ambient[0]} intensity={ambient[1]} />
      <directionalLight color={sun[0]} intensity={sun[1]} position={sun[2]} />
      {fill && <directionalLight color={fill[0]} intensity={fill[1]} position={fill[2]} />}
      <mesh geometry={made.solid}><meshStandardMaterial vertexColors roughness={0.75} /></mesh>
      <mesh geometry={made.glow}><meshBasicMaterial vertexColors toneMapped={false} /></mesh>
    </>
  );
}

export function DoorScene3D({ of, mood, height, still, onReady }: { of: string; mood: Mood; height: number; still: boolean; onReady: () => void }) {
  // Read out here, because the canvas is a tree of its own.
  const look = useWorn().cop;
  return (
    // Without this the canvas takes the touch and the page can't be scrolled from it.
    <View pointerEvents="none" style={{ height, width: '100%' }} accessible accessibilityLabel={t('Detective Sloane at the door')}>
      <Stage
        camera={{ position: [0, 1.15, still ? 3.1 : 4], fov: 34 }} onCreated={({ camera }) => camera.lookAt(0, 0.92, 0)}
        still={still} beat={`${mood}-${look}`} onReady={onReady}
        backdrop={(quiet) => <><Eye mood={mood} still={quiet} /><Place of={of} /></>}
        models={(quiet) => <DetectiveModel key={look} look={look} mood={mood} still={quiet} />}
      />
    </View>
  );
}
