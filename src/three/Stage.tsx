import { Canvas, useFrame, useThree, type CanvasProps } from '@react-three/fiber';
import { Suspense, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';

const SLOW_MS = 100;
// Learned once per launch, so the next scene opens calm straight away.
let slow = false;

function Loaded({ mark }: { mark: RefObject<boolean> }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => { mark.current = true; invalidate(); }, []);
  return null;
}

/** Waits for each picture until one with the models in it is done: a phone that can't keep up would pile frames up and freeze. */
function Pace({ loaded, beat, onReady, onSlow }: { loaded: RefObject<boolean>; beat: string; onReady: () => void; onSlow: () => void }) {
  const drawn = useRef(0);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => { invalidate(); }, [beat]);
  // A priority above zero hands the drawing over to this callback.
  useFrame(({ gl, scene, camera }) => {
    const began = performance.now();
    gl.render(scene, camera);
    if (drawn.current >= 2) return;
    const context = gl.getContext();
    context.finish();
    context.getError();
    // The first full picture also builds the shaders, so only the second one tells the phone's speed.
    if (loaded.current) drawn.current += 1;
    if (drawn.current < 2) { invalidate(); return; }
    if (performance.now() - began > SLOW_MS) { slow = true; onSlow(); }
    onReady();
  }, 1);
  return null;
}

type Props = { camera: CanvasProps['camera']; onCreated: CanvasProps['onCreated']; still: boolean; beat: string | number; onReady: () => void; backdrop: (quiet: boolean) => ReactNode; models: (quiet: boolean) => ReactNode };

/** Draws all the time on a phone that can, and only when something changes on one that can't or shouldn't. */
export function Stage({ camera, onCreated, still, beat, onReady, backdrop, models }: Props) {
  const [crawl, setCrawl] = useState(slow);
  const loaded = useRef(false);
  const quiet = still || crawl;
  return (
    <Canvas camera={camera} onCreated={onCreated} frameloop={quiet ? 'demand' : 'always'}>
      {backdrop(quiet)}
      <Suspense fallback={null}><Loaded mark={loaded} />{models(quiet)}</Suspense>
      <Pace loaded={loaded} beat={`${beat}-${quiet}`} onReady={onReady} onSlow={() => setCrawl(true)} />
    </Canvas>
  );
}
