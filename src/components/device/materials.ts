import * as THREE from 'three';
import { createMarbleTextures, createOledTexture } from './textures';

export interface DeviceMaterialSet {
  marbleFront: THREE.MeshPhysicalMaterial;
  marbleBack: THREE.MeshPhysicalMaterial;
  gold: THREE.MeshPhysicalMaterial;
  steel: THREE.MeshPhysicalMaterial;
  podGlass: THREE.MeshPhysicalMaterial;
  oled: THREE.MeshBasicMaterial;
  screenCover: THREE.MeshPhysicalMaterial;
  fireButton: THREE.MeshPhysicalMaterial;
  darkPolymer: THREE.MeshPhysicalMaterial;
  podEdge: THREE.LineBasicMaterial;
  dispose: () => void;
}

export function createDeviceMaterials(maxAnisotropy = 8): DeviceMaterialSet {
  const marbleTex = createMarbleTextures(maxAnisotropy);
  const oledTex = createOledTexture();

  const marbleFront = new THREE.MeshPhysicalMaterial({
    color: '#ffffff',
    map: marbleTex.frontAlbedo,
    roughnessMap: marbleTex.roughness,
    roughness: 0.25,
    metalness: 0.08,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    envMapIntensity: 0.7,
  });

  const marbleBack = new THREE.MeshPhysicalMaterial({
    color: '#ffffff',
    map: marbleTex.backAlbedo,
    roughnessMap: marbleTex.roughness,
    roughness: 0.25,
    metalness: 0.08,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    envMapIntensity: 0.7,
  });

  const gold = new THREE.MeshPhysicalMaterial({
    color: '#D9BF85',
    metalness: 1,
    roughness: 0.22,
    envMapIntensity: 1.2,
  });

  const steel = new THREE.MeshPhysicalMaterial({
    color: '#c8cacd',
    metalness: 1,
    roughness: 0.2,
    envMapIntensity: 0.9,
  });

  const podGlass = new THREE.MeshPhysicalMaterial({
    color: '#8a8d92',
    transparent: true,
    opacity: 0.25,
    roughness: 0.05,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    envMapIntensity: 0.8,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const oled = new THREE.MeshBasicMaterial({
    map: oledTex,
    toneMapped: false,
  });

  const screenCover = new THREE.MeshPhysicalMaterial({
    color: '#08080a',
    roughness: 0.05,
    metalness: 0.05,
    clearcoat: 0.8,
    transparent: true,
    opacity: 0.08,
    envMapIntensity: 0.6,
  });

  const fireButton = new THREE.MeshPhysicalMaterial({
    color: '#18181b',
    metalness: 0.85,
    roughness: 0.35,
    envMapIntensity: 0.6,
  });

  const darkPolymer = new THREE.MeshPhysicalMaterial({
    color: '#161618',
    metalness: 0.1,
    roughness: 0.65,
    envMapIntensity: 0.5,
  });

  const podEdge = new THREE.LineBasicMaterial({
    color: '#555555',
    transparent: true,
    opacity: 0.5,
  });

  return {
    marbleFront,
    marbleBack,
    gold,
    steel,
    podGlass,
    oled,
    screenCover,
    fireButton,
    darkPolymer,
    podEdge,
    dispose: () => {
      marbleTex.frontAlbedo.dispose();
      marbleTex.backAlbedo.dispose();
      marbleTex.roughness.dispose();
      oledTex.dispose();
      marbleFront.dispose();
      marbleBack.dispose();
      gold.dispose();
      steel.dispose();
      podGlass.dispose();
      oled.dispose();
      screenCover.dispose();
      fireButton.dispose();
      darkPolymer.dispose();
      podEdge.dispose();
    },
  };
}
