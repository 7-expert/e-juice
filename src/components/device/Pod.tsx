import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Html } from '@react-three/drei';
import * as THREE from 'three';
import type { DeviceMaterialSet } from './materials';
import { PART_CONFIGS } from './explode';

interface PodProps {
  materials: DeviceMaterialSet;
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  isMobile: boolean;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function segment(min: number, max: number, p: number): number {
  return Math.max(0, Math.min(1, (p - min) / (max - min)));
}

export const Pod: React.FC<PodProps> = ({
  materials,
  progressRef,
  reducedMotion,
  isMobile,
}) => {
  const podRef = useRef<THREE.Group>(null);
  const coilRef = useRef<THREE.Group>(null);
  const mpRef = useRef<THREE.Group>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useFrame((_, delta) => {
    const p = progressRef.current;
    const distScale = isMobile ? 0.5 : 1;
    const damp = (cur: number, target: number) =>
      reducedMotion ? target : THREE.MathUtils.damp(cur, target, 6, delta);

    let liftT = 0;
    if (p >= 0.08 && p <= 0.4) liftT = easeInOutCubic(segment(0.08, 0.4, p));
    else if (p > 0.4 && p < 0.65) liftT = 1;
    else if (p >= 0.65 && p <= 0.95) liftT = 1 - easeInOutCubic(segment(0.65, 0.95, p));

    if (podRef.current) {
      podRef.current.position.x = damp(podRef.current.position.x, -liftT * 0.34 * distScale);
      podRef.current.position.y = damp(podRef.current.position.y, 0.38 - liftT * 0.04 * distScale);
      podRef.current.rotation.x = damp(podRef.current.rotation.x, -liftT * 0.105);
    }
    if (mpRef.current) {
      mpRef.current.position.x = damp(mpRef.current.position.x, -liftT * 0.34 * distScale);
      mpRef.current.position.y = damp(mpRef.current.position.y, 0.54 + liftT * 0.04 * distScale);
    }
    if (coilRef.current) {
      coilRef.current.position.x = damp(coilRef.current.position.x, -liftT * 0.34 * distScale);
      coilRef.current.position.y = damp(coilRef.current.position.y, 0.35 - liftT * 0.22 * distScale);
      coilRef.current.rotation.y = damp(coilRef.current.rotation.y, liftT * (Math.PI / 2));
    }

    if (labelRef.current) {
      let op = 0;
      if (p >= 0.38 && p <= 0.45) op = segment(0.38, 0.45, p);
      else if (p > 0.45 && p < 0.62) op = 1;
      else if (p >= 0.62 && p <= 0.7) op = 1 - segment(0.62, 0.7, p);
      labelRef.current.style.opacity = String(op);
    }
  });

  const helixGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 80; i++) {
      const t = (i / 80) * Math.PI * 12;
      pts.push(new THREE.Vector3(Math.cos(t) * 0.03, (i / 80 - 0.5) * 0.16, Math.sin(t) * 0.03));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.006, 8, false);
  }, []);

  const podEdgesGeo = useMemo(() => {
    return new THREE.EdgesGeometry(new THREE.BoxGeometry(0.22, 0.34, 0.1));
  }, []);

  return (
    <>
      <group ref={podRef} name="pod" position={[0, 0.38, 0]}>
        <mesh position={[0, -0.05, 0]} material={materials.darkPolymer}>
          <boxGeometry args={[0.16, 0.18, 0.06]} />
        </mesh>
        <mesh material={materials.steel}>
          <cylinderGeometry args={[0.018, 0.018, 0.32, 20]} />
        </mesh>
        <RoundedBox
          args={[0.22, 0.34, 0.1]}
          radius={0.02}
          smoothness={6}
          renderOrder={10}
          material={materials.podGlass}
        />
        <lineSegments geometry={podEdgesGeo} material={materials.podEdge} />

        {!isMobile && (
          <Html distanceFactor={2.4} position={[0.16, 0, 0]} center>
            <div
              ref={labelRef}
              style={{ opacity: 0 }}
              className="pointer-events-none whitespace-nowrap flex items-center gap-2 transition-opacity duration-200"
            >
              <span className="w-5 h-[1px] bg-[#9CA3AF] block" />
              <span className="px-2 py-0.5 bg-white/90 border border-[#D4D4D8] text-[12px] font-medium text-[#111111]">
                {PART_CONFIGS.pod.label}
              </span>
            </div>
          </Html>
        )}
      </group>

      <group ref={coilRef} name="coil" position={[0, 0.35, 0]}>
        <mesh geometry={helixGeo} material={materials.steel} />
      </group>

      <group ref={mpRef} name="mouthpiece" position={[0, 0.54, 0]}>
        <mesh material={materials.darkPolymer}>
          <cylinderGeometry args={[0.028, 0.012, 0.13, 16]} />
        </mesh>
        <mesh scale={[1.4, 1, 0.7]} renderOrder={10} material={materials.podGlass}>
          <cylinderGeometry args={[0.052, 0.08, 0.14, 32]} />
        </mesh>
      </group>
    </>
  );
};
