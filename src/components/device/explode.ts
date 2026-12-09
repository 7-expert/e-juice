export type PartKey =
  | 'mouthpiece'
  | 'pod'
  | 'coil'
  | 'podBase'
  | 'body'
  | 'rim'
  | 'screen'
  | 'fireButton'
  | 'airflowSlot'
  | 'usbc';

export interface PartConfig {
  key: PartKey;
  label: string;
  assembled: [number, number, number];
  exploded: [number, number, number];
  showLabel?: boolean;
}

export const PART_CONFIGS: Record<PartKey, PartConfig> = {
  mouthpiece: {
    key: 'mouthpiece',
    label: 'Leak-Proof Pod',
    assembled: [0, 0.54, 0],
    exploded: [0, 0.94, 0],
  },
  pod: {
    key: 'pod',
    label: 'Leak-Proof Pod',
    assembled: [0, 0.38, 0],
    exploded: [0, 0.78, 0],
    showLabel: true,
  },
  coil: {
    key: 'coil',
    label: 'Silver Mesh Coil',
    assembled: [0, 0.35, 0],
    exploded: [0, 0.54, 0.08],
  },
  podBase: {
    key: 'podBase',
    label: 'Pod Base',
    assembled: [0, 0.21, 0],
    exploded: [0, 0.36, 0],
  },
  body: {
    key: 'body',
    label: 'Marble Body',
    assembled: [0, -0.18, 0],
    exploded: [0, -0.18, 0],
  },
  rim: {
    key: 'rim',
    label: 'Gold Rim',
    assembled: [0, -0.18, 0],
    exploded: [0, -0.18, -0.08],
  },
  screen: {
    key: 'screen',
    label: 'HD Display',
    assembled: [0, -0.04, 0.066],
    exploded: [0, -0.04, 0.2],
    showLabel: true,
  },
  fireButton: {
    key: 'fireButton',
    label: 'Fire Button',
    assembled: [0.125, -0.02, 0],
    exploded: [0.24, -0.02, 0.06],
    showLabel: true,
  },
  airflowSlot: {
    key: 'airflowSlot',
    label: 'Airflow Control',
    assembled: [-0.125, 0.06, 0],
    exploded: [-0.24, 0.06, 0.04],
    showLabel: true,
  },
  usbc: {
    key: 'usbc',
    label: 'USB Type-C',
    assembled: [0, -0.57, 0],
    exploded: [0, -0.78, 0],
    showLabel: true,
  },
};
