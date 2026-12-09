import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { Body } from './device/Body';
import { Pod } from './device/Pod';
import { createDeviceMaterials } from './device/materials';

function segment(min: number, max: number, p: number): number {
  return Math.max(0, Math.min(1, (p - min) / (max - min)));
}

const SceneContent: React.FC<{
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  width: number;
  aspect: number;
}> = ({ progressRef, reducedMotion, width, aspect }) => {
  const { gl, camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const isMobile = width < 768;

  const materials = useMemo(
    () => createDeviceMaterials(Math.min(8, gl.capabilities.getMaxAnisotropy())),
    [gl]
  );

  useEffect(() => {
    return () => {
      materials.dispose();
    };
  }, [materials]);

  useFrame(({ clock }, delta) => {
    const p = progressRef.current;
    const t = clock.getElapsedTime();

    if (groupRef.current) {
      const introT = segment(0, 0.15, p);
      const closeT = segment(0.75, 1.0, p);
      const targetRotY = -0.52 * (1 - introT) - 0.35 * closeT;
      const idleSway = !reducedMotion ? Math.sin(t * 0.8) * 0.08 : 0;
      const floatY = !reducedMotion ? Math.sin(t * 1.5) * 0.035 : 0;
      const tiltX = !reducedMotion ? Math.cos(t * 1.1) * 0.03 : 0;

      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        targetRotY + idleSway,
        6,
        delta
      );
      groupRef.current.position.y = THREE.MathUtils.damp(
        groupRef.current.position.y,
        floatY,
        6,
        delta
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        0.05 + tiltX,
        6,
        delta
      );
      groupRef.current.scale.setScalar(isMobile ? 0.98 : 1.22);
    }

    if (haloRef.current && !reducedMotion) {
      haloRef.current.rotation.z = t * 0.18 + p * 2.2;
      const s = 1 + Math.sin(t * 1.2) * 0.04 + p * 0.25;
      haloRef.current.scale.setScalar(s);
    }

    const cam = camera as THREE.PerspectiveCamera;
    const targetFov = width >= 1280 ? 24 : width >= 768 ? 28 : 34;
    if (cam.fov !== targetFov) {
      cam.fov = targetFov;
      cam.updateProjectionMatrix();
    }

    const baseZ = aspect > 1.3 ? 4.2 : aspect >= 0.8 ? 4.6 : 5.1;
    cam.position.z = baseZ;
    cam.position.y = 0.05;
    cam.lookAt(0, -0.04, 0);
  });

  return (
    <>
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={1.1} position={[-4, 2, 3]} scale={[8, 8, 1]} target={[0, 0, 0]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.1} position={[4, 2, 3]} scale={[8, 8, 1]} target={[0, 0, 0]} color="#ffffff" />
        <Lightformer form="rect" intensity={0.7} position={[0, -4, 2]} scale={[10, 10, 1]} target={[0, 0, 0]} color="#e4e4e7" />
      </Environment>

      <directionalLight position={[-2, 4, 3]} intensity={0.6} />

      <mesh ref={haloRef} position={[0, -0.05, -0.8]}>
        <ringGeometry args={[0.92, 0.94, 96]} />
        <meshBasicMaterial color="#D9BF85" transparent opacity={0.45} side={THREE.DoubleSide} />
      </mesh>
      {!reducedMotion && (
        <Sparkles
          count={48}
          scale={[3.6, 2.8, 1.8]}
          size={2.2}
          speed={0.35}
          opacity={0.55}
          color="#D9BF85"
        />
      )}

      <group ref={groupRef} rotation={[0.05, -0.52, 0]}>
        <Body
          materials={materials}
          progressRef={progressRef}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />
        <Pod
          materials={materials}
          progressRef={progressRef}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />
      </group>

      <ContactShadows position={[0, -0.92, 0]} opacity={0.25} blur={3} color="#000000" far={10} />
    </>
  );
};

export const DeviceShowcase3D: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [size, setSize] = useState({ width: 1440, aspect: 1.6 });

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    const updateSize = () => {
      const el = canvasWrapRef.current;
      if (!el) return;
      const w = el.clientWidth || window.innerWidth;
      const h = el.clientHeight || window.innerHeight;
      setSize({ width: w, aspect: w / Math.max(1, h) });
    };
    updateSize();

    const ro = new ResizeObserver(updateSize);
    if (canvasWrapRef.current) ro.observe(canvasWrapRef.current);

    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      progressRef.current = Math.max(0, Math.min(1, -rect.top / scrollable));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      ro.disconnect();
    };
  }, []);

  const handleSeeAllParts = () => {
    const el = sectionRef.current;
    if (!el) return;
    const targetY = el.offsetTop + el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: targetY, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const isMobile = size.width < 768;

  return (
    <section
      ref={sectionRef}
      style={{
        height: isMobile ? '160dvh' : '180vh',
        scrollMarginTop: '72px',
        background: 'radial-gradient(circle at 50% 45%, #ffffff 0%, #ececea 100%)',
      }}
      className="relative w-full text-[#111111]"
      aria-label="OXVA Xlim Pro 4 3D Showcase"
    >
      <div
        ref={canvasWrapRef}
        style={{ top: '72px', height: 'calc(100dvh - 72px)', minHeight: '480px' }}
        className="sticky w-full flex flex-col justify-between overflow-visible"
      >
        <div className="flex-1 w-full relative pointer-events-none">
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center text-sm text-[#6B6B72]">
                Loading studio render...
              </div>
            }
          >
            <Canvas
              dpr={[1, Math.min(2, typeof window !== 'undefined' ? window.devicePixelRatio : 1)]}
              camera={{ fov: 24, position: [0, 0.05, 4.2] }}
              style={{ pointerEvents: 'none' }}
              gl={{
                alpha: true,
                antialias: true,
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 0.95,
                outputColorSpace: THREE.SRGBColorSpace,
              }}
            >
              <SceneContent
                progressRef={progressRef}
                reducedMotion={reducedMotion}
                width={size.width}
                aspect={size.aspect}
              />
            </Canvas>
          </Suspense>
        </div>

        {isMobile && (
          <div className="px-4 pb-2 grid grid-cols-2 gap-1.5 text-[11px] text-[#111111]">
            <span className="px-2 py-1 bg-white/85 border border-black/10">Leak-Proof Pod</span>
            <span className="px-2 py-1 bg-white/85 border border-black/10">HD Display</span>
            <span className="px-2 py-1 bg-white/85 border border-black/10">Fire Button</span>
            <span className="px-2 py-1 bg-white/85 border border-black/10">USB Type-C</span>
          </div>
        )}

        <div className="max-w-site w-full mx-auto px-6 pb-6 pt-3 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-black/10">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[#111111] font-semibold">
              Xlim Pro 4 Pod Kit
            </p>
            <p className="text-sm text-[#52525B]">
              Scroll to inspect internal architecture &mdash; liquid-smoke marble, smoked pod &amp; 30W OLED.
            </p>
          </div>
          <button
            type="button"
            onClick={handleSeeAllParts}
            className="min-h-[44px] px-6 bg-[#111111] hover:bg-[#D3161C] text-white text-sm font-semibold rounded-btn transition-colors"
          >
            See all parts
          </button>
        </div>
      </div>
    </section>
  );
};
