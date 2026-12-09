import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Html } from '@react-three/drei';
import * as THREE from 'three';
import type { DeviceMaterialSet } from './materials';
import { PART_CONFIGS, type PartKey } from './explode';

interface BodyProps {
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

function openCloseCurve(p: number, openStart: number, openEnd: number, closeStart: number, closeEnd: number): number {
  if (p < openStart) return 0;
  if (p <= openEnd) return easeInOutCubic(segment(openStart, openEnd, p));
  if (p < closeStart) return 1;
  if (p <= closeEnd) return 1 - easeInOutCubic(segment(closeStart, closeEnd, p));
  return 0;
}

export const Body: React.FC<BodyProps> = ({
  materials,
  progressRef,
  reducedMotion,
  isMobile,
}) => {
  const bodyTurnRef = useRef<THREE.Group>(null);
  const frontPlateRef = useRef<THREE.Group>(null);
  const leftRimRef = useRef<THREE.Mesh>(null);
  const rightRimRef = useRef<THREE.Mesh>(null);
  const screenRef = useRef<THREE.Group>(null);
  const btnRef = useRef<THREE.Group>(null);
  const airflowRef = useRef<THREE.Group>(null);
  const usbcRef = useRef<THREE.Group>(null);
  const labelsRef = useRef<HTMLDivElement[]>([]);

  useFrame(({ clock }, delta) => {
    const p = progressRef.current;
    const distScale = isMobile ? 0.5 : 1;
    const damp = (cur: number, target: number) =>
      reducedMotion ? target : THREE.MathUtils.damp(cur, target, 6, delta);

    if (bodyTurnRef.current) {
      let targetRotY = 0;
      if (!isMobile) {
        if (p >= 0.25 && p <= 0.5) {
          targetRotY = easeInOutCubic(segment(0.25, 0.45, p)) * Math.PI;
        } else if (p > 0.5 && p < 0.7) {
          targetRotY = Math.PI * (1 - easeInOutCubic(segment(0.5, 0.68, p)));
        }
      }
      const floatRot = p > 0.8 && !reducedMotion ? Math.sin(clock.getElapsedTime() * 1.2) * 0.05 : 0;
      bodyTurnRef.current.rotation.y = damp(bodyTurnRef.current.rotation.y, targetRotY + floatRot);
    }

    const splitT = openCloseCurve(p, 0.1, 0.42, 0.65, 0.95);
    if (frontPlateRef.current) {
      frontPlateRef.current.position.z = damp(frontPlateRef.current.position.z, 0.06 + splitT * 0.14 * distScale);
    }
    if (leftRimRef.current) {
      leftRimRef.current.position.x = damp(leftRimRef.current.position.x, -0.12 - splitT * 0.1 * distScale);
    }
    if (rightRimRef.current) {
      rightRimRef.current.position.x = damp(rightRimRef.current.position.x, 0.12 + splitT * 0.1 * distScale);
    }
    if (screenRef.current) {
      screenRef.current.position.z = damp(screenRef.current.position.z, 0.066 + splitT * 0.22 * distScale);
    }

    const detailT = openCloseCurve(p, 0.15, 0.45, 0.65, 0.95);
    if (btnRef.current) {
      btnRef.current.position.x = damp(btnRef.current.position.x, 0.125 + detailT * 0.14 * distScale);
    }
    if (airflowRef.current) {
      airflowRef.current.position.x = damp(airflowRef.current.position.x, -0.125 - detailT * 0.14 * distScale);
    }
    if (usbcRef.current) {
      usbcRef.current.position.y = damp(usbcRef.current.position.y, -0.57 - detailT * 0.24 * distScale);
    }

    const labelOp = openCloseCurve(p, 0.38, 0.45, 0.62, 0.7);
    labelsRef.current.forEach((el) => {
      if (el) el.style.opacity = String(labelOp);
    });
  });

  const renderLabel = (key: PartKey, idx: number, xOffset = 0.16) => {
    if (isMobile || !PART_CONFIGS[key].showLabel) return null;
    return (
      <Html distanceFactor={2.4} position={[xOffset, 0, 0]} center>
        <div
          ref={(el) => {
            if (el) labelsRef.current[idx] = el;
          }}
          style={{ opacity: 0, transitionDelay: `${idx * 80}ms` }}
          className="pointer-events-none whitespace-nowrap flex items-center gap-2 transition-opacity duration-200"
        >
          <span className="w-5 h-[1px] bg-[#9CA3AF] block" />
          <span className="px-2 py-0.5 bg-white/90 border border-[#D4D4D8] text-[12px] font-medium text-[#111111]">
            {PART_CONFIGS[key].label}
          </span>
        </div>
      </Html>
    );
  };

  return (
    <group ref={bodyTurnRef}>
      <group name="body" position={[0, -0.18, 0]}>
        <RoundedBox args={[0.24, 0.78, 0.11]} radius={0.025} smoothness={6} castShadow receiveShadow material={materials.marbleBack} />
      </group>

      <group ref={frontPlateRef} name="facePlate" position={[0, -0.18, 0.06]}>
        <RoundedBox args={[0.232, 0.76, 0.012]} radius={0.02} smoothness={4} material={materials.marbleFront} />
      </group>

      <group name="rim" position={[0, -0.18, 0]}>
        <RoundedBox ref={leftRimRef} args={[0.006, 0.782, 0.122]} radius={0.002} smoothness={4} position={[-0.12, 0, 0]} material={materials.gold} />
        <RoundedBox ref={rightRimRef} args={[0.006, 0.782, 0.122]} radius={0.002} smoothness={4} position={[0.12, 0, 0]} material={materials.gold} />
      </group>

      <group ref={screenRef} name="screen" position={[0, -0.04, 0.066]}>
        <mesh position={[0, 0, 0.002]} material={materials.oled}>
          <planeGeometry args={[0.14, 0.31]} />
        </mesh>
        <mesh position={[0, 0, 0.005]} material={materials.screenCover}>
          <planeGeometry args={[0.144, 0.314]} />
        </mesh>
        {renderLabel('screen', 0)}
      </group>

      <group ref={btnRef} name="fireButton" position={[0.125, -0.02, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={materials.gold}>
          <cylinderGeometry args={[0.03, 0.03, 0.01, 24]} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} position={[0.003, 0, 0]} material={materials.fireButton}>
          <cylinderGeometry args={[0.024, 0.024, 0.012, 24]} />
        </mesh>
        {renderLabel('fireButton', 1, 0.14)}
      </group>

      <group ref={airflowRef} name="airflowSlot" position={[-0.125, 0.06, 0]}>
        <RoundedBox args={[0.01, 0.07, 0.024]} radius={0.003} smoothness={4} material={materials.gold} />
        {renderLabel('airflowSlot', 2, -0.18)}
      </group>

      <group ref={usbcRef} name="usbc" position={[0, -0.57, 0]}>
        <RoundedBox args={[0.09, 0.024, 0.032]} radius={0.006} smoothness={4} material={materials.darkPolymer} />
        <mesh position={[0, -0.004, 0]} material={materials.gold}>
          <boxGeometry args={[0.06, 0.006, 0.016]} />
        </mesh>
        {renderLabel('usbc', 3)}
      </group>
    </group>
  );
};
