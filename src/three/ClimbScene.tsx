import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { View } from 'react-native';
import type { Group } from 'three';
import building from '../../assets/models/building.glb';
import buildingTr from '../../assets/models/building_tr.glb';
import officer from '../../assets/models/officer.glb';
import { getLang, t } from '../i18n';
import { useWorn, type CopLook } from '../ui/looks';
import { dress } from './dress';
import { Stage } from './Stage';
import { useModel } from './useModel';

const FLOOR = 1.2;

/** Same zigzag the stairs follow in scripts/modeller.py. */
export function stairAt(progress: number) {
  const f = Math.max(0, Math.min(0.9999, progress)) * 5;
  const floor = Math.floor(f);
  const part = f - floor;
  const way = floor % 2 === 0 ? 1 : -1;
  return { x: -1.95 + way * (-0.7 + part * 1.4), y: (floor + part) * FLOOR + 0.06, way };
}

function Officer({ progress, still, look }: { progress: number; still: boolean; look: CopLook }) {
  const ref = useRef<Group>(null);
  const model = useModel(officer, true);
  const clothes = useMemo(() => dress(model, look), [model, look]);
  useEffect(() => () => clothes.forEach((c) => c.dispose()), [clothes]);
  useFrame(({ clock }, dt) => {
    if (!ref.current) return;
    const to = stairAt(progress);
    const k = still ? 1 : Math.min(1, dt * 6);
    const p = ref.current.position;
    p.x += (to.x - p.x) * k;
    p.y += (to.y + (still ? 0 : Math.abs(Math.sin(clock.elapsedTime * 7)) * 0.05) - p.y) * k;
    ref.current.rotation.y = (to.way * Math.PI) / 2.6;
  });
  const start = stairAt(progress);
  return <group ref={ref} position={[start.x, start.y, 0.05]}><primitive object={model} /></group>;
}

function House({ still }: { still: boolean }) {
  const model = useModel(getLang() === 'tr' ? buildingTr : building, true);
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => { if (ref.current && !still) ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.35) * 0.16; });
  return <group ref={ref}><primitive object={model} /></group>;
}

export function ClimbScene({ progress, height, still, onReady }: { progress: number; height: number; still: boolean; onReady: () => void }) {
  const look = useWorn().cop;
  return (
    // Without this the canvas takes the touch and the page can't be scrolled from it.
    <View pointerEvents="none" style={{ height, width: '100%' }} accessible accessibilityLabel={t('Two officers climbing the stairs of the building')}>
      <Stage
        camera={{ position: [1.6, 4.4, 11.5], fov: 36 }} onCreated={({ camera }) => camera.lookAt(-0.2, 2.9, 0)}
        still={still} beat={progress} onReady={onReady}
        backdrop={() => (
          <>
            <ambientLight intensity={1.3} />
            <directionalLight position={[4, 8, 7]} intensity={2.2} color="#FFF1D2" />
          </>
        )}
        models={(quiet) => (
          <>
            <House still={quiet} />
            <Officer key={look} progress={progress} still={quiet} look={look} />
            <Officer key={`${look}2`} progress={progress - 0.05} still={quiet} look={look} />
          </>
        )}
      />
    </View>
  );
}
