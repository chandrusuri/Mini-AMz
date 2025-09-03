// src/data/products.ts
export type Product = {
  id: string;
  slug: string;
  title: string;
  brand?: string;
  price: number;
  mrp?: number;
  currency?: string;
  category: string; // e.g. 'gaming-keyboards'
  condition?: 'Open Box' | 'Like New' | 'New';
  images: string[]; // paths in /public
  description: string;
  features?: string[];
  rating?: number;
  stock?: number;
};

export const products: Product[] = [
  {
    id: 'k1',
    slug: 'redragon-k552',
    title: 'Redragon K552 Mechanical Keyboard',
    brand: 'Redragon',
    price: 2499,
    mrp: 4999,
    currency: '₹',
    category: 'mechanical-keyboards',
    condition: 'Open Box',
    images: ['/key1.jpg'],
    description: 'Compact mechanical gaming keyboard — tactile switches, RGB backlight. Open box, 100% working.',
    features: ['Compact 87-key', 'RGB lighting', 'Tactile switches'],
    rating: 4.3,
    stock: 12
  },
  {
    id: 'm1',
    slug: 'logitech-m335',
    title: 'Logitech M335 Wireless Mouse',
    brand: 'Logitech',
    price: 899,
    mrp: 1999,
    currency: '₹',
    category: 'wireless-mice',
    condition: 'Like New',
    images: ['/mouse1.webp'],
    description: 'Reliable cordless mouse with smooth tracking — ideal for work & gaming.',
    features: ['Wireless', 'Compact design'],
    rating: 4.1,
    stock: 25
  },
  {
    id: 'h1',
    slug: 'hyperx-cloud',
    title: 'HyperX Cloud Headset',
    brand: 'HyperX',
    price: 2999,
    mrp: 5999,
    currency: '₹',
    category: 'headphones',
    condition: 'Open Box',
    images: ['/Zebronics_Jet.jpg'],
    description: 'Comfortable gaming headset with great audio. Microphone included.',
    features: ['Memory foam', 'Surround sound'],
    rating: 4.5,
    stock: 8
  },
  {
    id: 'mk1',
    slug: 'kreo-swarm',
    title: 'Kreo Swarm Mechanical Keyboard',
    brand: 'Kreo',
    price: 6890,
    mrp: 10000,
    currency: '₹',
    category: 'key1.jpg',
    condition: 'Like New',
    images: ['/kreo1.png'],
    description: 'Gasket-mounted mechanical keyboard with swappable switches and custom keycaps.',
    features: ['Hot-swappable', 'PBT keycaps'],
    rating: 4.4,
    stock: 6
  },
];
