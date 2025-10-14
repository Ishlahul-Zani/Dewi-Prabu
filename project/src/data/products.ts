import { Product, Category } from '../types';

export const categories: Category[] = [
  { id: 'food', name: 'Food', icon: 'UtensilsCrossed', color: 'bg-orange-500' },
  {
    id: 'fertilizer',
    name: 'Fertilizer',
    icon: 'Sprout',
    color: 'bg-green-500',
  },
  { id: 'soap', name: 'Soap', icon: 'Droplets', color: 'bg-blue-500' },
  { id: 'flour', name: 'Flour', icon: 'Wheat', color: 'bg-yellow-500' },
  { id: 'fashion', name: 'Fashion', icon: 'Shirt', color: 'bg-purple-500' },
];

export const products: Product[] = [
  {
    id: 'sendookies',
    name: 'Sendookies',
    category: 'food',
    description:
      'Cookies sehat MPASI berbahan dasar pisang, tekstur lembut, tanpa pengawet dengan extra madu. Bergizi, dan aman untuk bayi & balita.',
    image: '/WhatsApp Image 2025-09-29 at 22.00.53_1f8df654.jpg',
    brandColor: {
      primary: 'from-amber-400 to-orange-500',
      secondary: 'bg-amber-50',
      gradient: 'bg-gradient-to-br from-amber-400 to-orange-500',
    },
  },
  {
    id: 'goldenbana',
    name: 'GoldenBana',
    category: 'food',
    description:
      'Bolu Pusang adalah kue lembut dengan aroma khas pisang raja bulu manis dan legit dengan toping chocochips.',
    image:
      '/Gemini_Generated_Image_oazdgcoazdgcoazd.png',
    brandColor: {
      primary: 'from-yellow-400 to-orange-400',
      secondary: 'bg-yellow-50',
      gradient: 'bg-gradient-to-br from-yellow-400 to-orange-400',
    },
  },
  {
    id: 'econana',
    name: 'Econana',
    category: 'fertilizer',
    description:
      'Pupuk organik pelepah pisang, ramah lingkungan & menyburkan tanaman',
    image: '/econana.png',
    brandColor: {
      primary: 'from-green-500 to-emerald-600',
      secondary: 'bg-green-50',
      gradient: 'bg-gradient-to-br from-green-500 to-emerald-600',
    },
  },
  {
    id: 'bananique',
    name: 'Bananique',
    category: 'soap',
    description:
      'sabun alami dari kulit pisang, membersihkan noda membandel, aman tanpa bahan kimia berbahaya',
    image:
      '/sabun.png',
    brandColor: {
      primary: 'from-blue-400 to-cyan-500',
      secondary: 'bg-blue-50',
      gradient: 'bg-gradient-to-br from-blue-400 to-cyan-500',
    },
  },
  {
    id: 'grenana-flour',
    name: 'Grenana Flour',
    category: 'flour',
    description:
      'Tepung pisang alami, bebas gluten, kaya serat & cocok untuk MPASI serta olahan sehat',
    image:
      '/tepung.png',
    brandColor: {
      primary: 'from-yellow-500 to-amber-600',
      secondary: 'bg-yellow-50',
      gradient: 'bg-gradient-to-br from-yellow-500 to-amber-600',
    },
  },
  {
    id: 'sunbana-leaf',
    name: 'Sunbana Leaf',
    category: 'fashion',
    description:
      'Topi hanmade pelepah pisang, nyaman dipakai & ramah lingkungan. Harga mulai 50-175k.',
    image:
      '/topi.png',
    brandColor: {
      primary: 'from-purple-500 to-pink-500',
      secondary: 'bg-purple-50',
      gradient: 'bg-gradient-to-br from-purple-500 to-pink-500',
    },
  },
  {
    id: 'banaleaf-craft',
    name: 'Banaleaf Craft',
    category: 'fashion',
    description:
      'Keranjang anyaman eco-chic dari pelepah pisang. Harga mulai 50-175k',
    image:
      '/tas.png',
    brandColor: {
      primary: 'from-indigo-500 to-purple-600',
      secondary: 'bg-indigo-50',
      gradient: 'bg-gradient-to-br from-indigo-500 to-purple-600',
    },
  },
];
