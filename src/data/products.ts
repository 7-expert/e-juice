export type CategorySlug = 'devices' | 'eliquids' | 'coils' | 'accessories';

export interface ProductSpec {
  ohms?: string;
  wattage?: string;
  capacity?: string;
  coilMaterial?: string;
  ratio?: string;
  origin?: string;
}

export interface Product {
  id: string;
  slug: string;
  brand: string;
  name: string;
  category: CategorySlug;
  price: number;
  image: string;
  gallery: string[];
  flavorProfile?: [string, string, string];
  strengths: string[];
  badge?: string;
  shortDesc: string;
  specs: ProductSpec;
  pairsWith: string[];
}

export const CATEGORIES: {
  slug: CategorySlug;
  label: string;
  count: number;
  image: string;
  staggerClass: string;
}[] = [
  {
    slug: 'devices',
    label: 'Devices',
    count: 14,
    image: '/images/hero-device.png',
    staggerClass: 'lg:mt-0',
  },
  {
    slug: 'eliquids',
    label: 'E-Liquids',
    count: 32,
    image: '/images/eliquid-amber.png',
    staggerClass: 'lg:mt-10',
  },
  {
    slug: 'coils',
    label: 'Coils & Pods',
    count: 18,
    image: '/images/coils-macro.png',
    staggerClass: 'lg:mt-4',
  },
  {
    slug: 'accessories',
    label: 'Hardware',
    count: 9,
    image: '/images/device-pod.png',
    staggerClass: 'lg:mt-14',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'ec-01',
    slug: 'kestrel-80w-box-mod',
    brand: 'EMBER & COIL',
    name: 'Kestrel 80W Box Mod',
    category: 'devices',
    price: 84,
    image: '/images/hero-device.png',
    gallery: ['/images/hero-device.png', '/images/device-pod.png', '/images/coils-macro.png'],
    strengths: ['Matte Black', 'Raw Brass', 'Graphite'],
    badge: 'Flagship',
    shortDesc:
      'CNC-milled 6061 aluminum chassis with a regulated 80W board, tactile brass fire switch, and zero-rattling battery door.',
    specs: {
      ohms: '0.15 – 3.0 Ω',
      wattage: '5 – 80W',
      capacity: 'Single 18650',
      coilMaterial: 'Kanthal / SS316L',
    },
    pairsWith: ['ec-02', 'ec-05', 'ec-07'],
  },
  {
    id: 'ec-02',
    slug: 'blood-orange-cardamom',
    brand: 'ROASTERY RESERVE',
    name: 'Blood Orange & Cardamom',
    category: 'eliquids',
    price: 26,
    image: '/images/eliquid-amber.png',
    gallery: ['/images/eliquid-amber.png', '/images/story-workshop.png'],
    flavorProfile: ['Citrus', 'Spiced', 'Dry'],
    strengths: ['0mg', '3mg', '6mg', '12mg'],
    badge: 'Small Batch',
    shortDesc:
      'Cold-pressed Sicilian blood orange peel balanced with crushed green cardamom pod. Steeped 21 days in amber glass.',
    specs: {
      capacity: '60ml Amber Glass',
      ratio: '70VG / 30PG',
      origin: 'Portland, OR',
      coilMaterial: 'Sub-ohm / RBA',
    },
    pairsWith: ['ec-01', 'ec-03', 'ec-05'],
  },
  {
    id: 'ec-03',
    slug: 'slate-mtl-pod-system',
    brand: 'EMBER & COIL',
    name: 'Slate MTL Pod System',
    category: 'devices',
    price: 42,
    image: '/images/device-pod.png',
    gallery: ['/images/device-pod.png', '/images/hero-device.png', '/images/coils-macro.png'],
    strengths: ['Charcoal', 'Brushed Steel'],
    shortDesc:
      'Pocket-weight draw-activated pod with a stepless brass airflow collar tuned for tight mouth-to-lung draws.',
    specs: {
      ohms: '0.8 / 1.2 Ω',
      wattage: '11 – 18W',
      capacity: '2.0ml / 900mAh',
      coilMaterial: 'Kanthal Mesh',
    },
    pairsWith: ['ec-04', 'ec-06', 'ec-08'],
  },
  {
    id: 'ec-04',
    slug: 'smoked-vanilla-tobacco',
    brand: 'HEARTH BLEND',
    name: 'Smoked Vanilla & Virginia',
    category: 'eliquids',
    price: 28,
    image: '/images/eliquid-amber.png',
    gallery: ['/images/eliquid-amber.png', '/images/story-workshop.png'],
    flavorProfile: ['Tobacco', 'Vanilla', 'Oak'],
    strengths: ['3mg', '6mg', '12mg', '18mg'],
    badge: 'Best Seller',
    shortDesc:
      'Naturally extracted Virginia leaf cured over charred oak, finished with Madagascar vanilla bean. Zero artificial sweeteners.',
    specs: {
      capacity: '60ml Amber Glass',
      ratio: '50VG / 50PG',
      origin: 'Portland, OR',
      coilMaterial: 'MTL / Pod',
    },
    pairsWith: ['ec-03', 'ec-07', 'ec-08'],
  },
  {
    id: 'ec-05',
    slug: 'kanthal-mesh-coils-5pk',
    brand: 'EMBER & COIL',
    name: '0.3Ω Kanthal Mesh Coils (5-Pack)',
    category: 'coils',
    price: 18,
    image: '/images/coils-macro.png',
    gallery: ['/images/coils-macro.png', '/images/hero-device.png'],
    strengths: ['0.3Ω', '0.6Ω', '0.8Ω'],
    shortDesc:
      'Laser-etched Kanthal A1 mesh wrapped in unbleached organic Japanese cotton. Clean flavor through 40ml+ per coil.',
    specs: {
      ohms: '0.3 Ω',
      wattage: '32 – 45W',
      capacity: '5 Coils / Box',
      coilMaterial: 'Kanthal A1 Mesh',
    },
    pairsWith: ['ec-01', 'ec-02', 'ec-06'],
  },
  {
    id: 'ec-06',
    slug: 'white-peach-oolong',
    brand: 'ROASTERY RESERVE',
    name: 'White Peach & Oolong',
    category: 'eliquids',
    price: 24,
    image: '/images/eliquid-amber.png',
    gallery: ['/images/eliquid-amber.png', '/images/story-workshop.png'],
    flavorProfile: ['Peach', 'Tea', 'Crisp'],
    strengths: ['0mg', '3mg', '6mg'],
    shortDesc:
      'High-mountain roasted oolong tea layered with ripe white peach. Light, dry finish built for all-day rotation.',
    specs: {
      capacity: '60ml Amber Glass',
      ratio: '70VG / 30PG',
      origin: 'Portland, OR',
      coilMaterial: 'Sub-ohm / Mesh',
    },
    pairsWith: ['ec-01', 'ec-05', 'ec-03'],
  },
  {
    id: 'ec-07',
    slug: 'ss316l-temp-control-coils',
    brand: 'EMBER & COIL',
    name: 'SS316L Precision Coils (5-Pack)',
    category: 'coils',
    price: 20,
    image: '/images/coils-macro.png',
    gallery: ['/images/coils-macro.png', '/images/device-pod.png'],
    strengths: ['0.4Ω', '0.8Ω'],
    shortDesc:
      'Surgical-grade 316L stainless steel coils engineered for accurate temperature control and zero dry hits.',
    specs: {
      ohms: '0.4 Ω',
      wattage: '25 – 38W',
      capacity: '5 Coils / Box',
      coilMaterial: 'SS316L',
    },
    pairsWith: ['ec-01', 'ec-04', 'ec-02'],
  },
  {
    id: 'ec-08',
    slug: 'black-mango-menthol',
    brand: 'HEARTH BLEND',
    name: 'Alphonso Mango & Ice',
    category: 'eliquids',
    price: 24,
    image: '/images/eliquid-amber.png',
    gallery: ['/images/eliquid-amber.png', '/images/story-workshop.png'],
    flavorProfile: ['Mango', 'Ice', 'Sweet'],
    strengths: ['0mg', '3mg', '6mg', '12mg'],
    shortDesc:
      'Ripe Alphonso mango pulp with a measured crystal menthol finish. Crisp, never syrupy.',
    specs: {
      capacity: '60ml Amber Glass',
      ratio: '65VG / 35PG',
      origin: 'Portland, OR',
      coilMaterial: 'All Devices',
    },
    pairsWith: ['ec-03', 'ec-05', 'ec-01'],
  },
];

export const REVIEWS = [
  {
    id: 'rev-1',
    name: 'Marcus T.',
    location: 'Seattle, WA',
    rating: 5,
    quote:
      'Coils that don’t quit. I get two full weeks on the 0.3Ω mesh with Smoked Vanilla and zero burnt cotton.',
    product: '0.3Ω Kanthal Mesh Coils',
  },
  {
    id: 'rev-2',
    name: 'Elena R.',
    location: 'Portland, OR',
    rating: 5,
    quote:
      'Finally an e-liquid line that doesn’t taste like candy syrup. Blood Orange & Cardamom is dry, sharp, and clean.',
    product: 'Blood Orange & Cardamom',
  },
  {
    id: 'rev-3',
    name: 'Devon K.',
    location: 'Denver, CO',
    rating: 5,
    quote:
      'The Kestrel 80W feels like a Leica in the hand. Solid brass button, zero rattle, and the 2-day shipping actually arrived in two days.',
    product: 'Kestrel 80W Box Mod',
  },
];
