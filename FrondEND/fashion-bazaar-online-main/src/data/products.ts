import { Product, Category } from '@/types';

/**
 * Data dummy di-... (sinkron dengan SQL finpro_labdb)
 * ID produk mengikuti tabel `produk` (PR001 dst) supaya bisa dipakai API cart.
 */

export const categories: Category[] = [
  {
    id: 'KT001',
    name: 'Atasan',
    slug: 'atasan',
    image: 'https://images.unsplash.com/photo-1520975958225-1a5b3e7b0b4c?w=600',
  },
  {
    id: 'KT002',
    name: 'Bawahan',
    slug: 'bawahan',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600',
  },
  {
    id: 'KT003',
    name: 'Dress',
    slug: 'dress',
    image: 'https://images.unsplash.com/photo-1524253482453-3fed8d2fe12b?w=600',
  },
  {
    id: 'KT004',
    name: 'Outer',
    slug: 'outer',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600',
  },
  {
    id: 'KT005',
    name: 'Hijab',
    slug: 'hijab',
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600',
  },
  {
    id: 'KT006',
    name: 'Sepatu',
    slug: 'sepatu',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
  },
  {
    id: 'KT007',
    name: 'Tas',
    slug: 'tas',
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600',
  },
  {
    id: 'KT008',
    name: 'Aksesoris',
    slug: 'aksesoris',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600',
  },
  {
    id: 'KT009',
    name: 'Sportwear',
    slug: 'sportwear',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600',
  },
  {
    id: 'KT010',
    name: 'Formal',
    slug: 'formal',
    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600',
  },
];

const catSlug = (idKategori: string) => {
  const cat = categories.find(c => c.id === idKategori);
  return cat?.slug || 'all';
};

export const products: Product[] = [
  {
    id: 'PR001',
    name: 'Kaos Basic Oversize',
    price: 99000,
    originalPrice: 129000,
    description: 'Kaos basic oversize dengan bahan cotton adem. Cocok untuk daily wear.',
    category: catSlug('KT001'),
    subcategory: 'kaos',
    images: [
      'https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=600',
      'https://images.unsplash.com/photo-1520975958225-1a5b3e7b0b4c?w=600',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Putih', hex: '#FFFFFF' },
      { name: 'Hitam', hex: '#111827' },
      { name: 'Abu-abu', hex: '#9CA3AF' },
    ],
    stock: 120,
    rating: 4.6,
    reviewCount: 85,
    isNew: true,
    isFeatured: true,
    createdAt: '2025-11-20',
  },
  {
    id: 'PR002',
    name: 'Kemeja Linen',
    price: 159000,
    originalPrice: 199000,
    description: 'Kemeja linen ringan, breathable, dan nyaman untuk cuaca tropis.',
    category: catSlug('KT001'),
    subcategory: 'kemeja',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Beige', hex: '#F5F5DC' },
      { name: 'Putih', hex: '#FFFFFF' },
      { name: 'Navy', hex: '#1E3A5F' },
    ],
    stock: 80,
    rating: 4.5,
    reviewCount: 61,
    isFeatured: true,
    createdAt: '2025-11-20',
  },
  {
    id: 'PR003',
    name: 'Celana Chino',
    price: 199000,
    originalPrice: 249000,
    description: 'Celana chino slim fit, rapi untuk casual maupun semi-formal.',
    category: catSlug('KT002'),
    subcategory: 'celana',
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600',
    ],
    sizes: ['28', '29', '30', '31', '32', '33', '34'],
    colors: [
      { name: 'Khaki', hex: '#C3B091' },
      { name: 'Hitam', hex: '#111827' },
    ],
    stock: 60,
    rating: 4.4,
    reviewCount: 44,
    createdAt: '2025-11-20',
  },
  {
    id: 'PR004',
    name: 'Rok Plisket',
    price: 139000,
    originalPrice: 169000,
    description: 'Rok plisket flowy dengan pinggang elastis. Mudah dipadukan.',
    category: catSlug('KT002'),
    subcategory: 'rok',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600',
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Coklat', hex: '#8B4513' },
      { name: 'Hitam', hex: '#111827' },
    ],
    stock: 70,
    rating: 4.7,
    reviewCount: 51,
    isNew: true,
    createdAt: '2025-11-20',
  },
  {
    id: 'PR005',
    name: 'Dress Floral Midi',
    price: 229000,
    originalPrice: 279000,
    description: 'Dress floral midi untuk look feminin. Nyaman dan jatuhnya bagus.',
    category: catSlug('KT003'),
    subcategory: 'dress',
    images: [
      'https://images.unsplash.com/photo-1524253482453-3fed8d2fe12b?w=600',
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Floral', hex: '#FDE68A' },
    ],
    stock: 45,
    rating: 4.8,
    reviewCount: 33,
    isFeatured: true,
    createdAt: '2025-11-20',
  },
  {
    id: 'PR006',
    name: 'Cardigan Rajut',
    price: 179000,
    originalPrice: 219000,
    description: 'Cardigan rajut hangat untuk layering, cocok untuk indoor/outdoor.',
    category: catSlug('KT004'),
    subcategory: 'cardigan',
    images: [
      'https://images.unsplash.com/photo-1520975682030-bc2df2c3e7b0?w=600',
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Cream', hex: '#FFF7ED' },
      { name: 'Hitam', hex: '#111827' },
    ],
    stock: 50,
    rating: 4.5,
    reviewCount: 40,
    createdAt: '2025-11-20',
  },
  {
    id: 'PR007',
    name: 'Pashmina Ceruty',
    price: 45000,
    originalPrice: 59000,
    description: 'Pashmina ceruty premium, ringan dan mudah dibentuk.',
    category: catSlug('KT005'),
    subcategory: 'pashmina',
    images: [
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600',
    ],
    colors: [
      { name: 'Mocca', hex: '#A16207' },
      { name: 'Hitam', hex: '#111827' },
      { name: 'Dusty Pink', hex: '#FBCFE8' },
    ],
    stock: 200,
    rating: 4.6,
    reviewCount: 112,
    createdAt: '2025-11-20',
  },
  {
    id: 'PR008',
    name: 'Sneakers Putih',
    price: 299000,
    originalPrice: 359000,
    description: 'Sneakers putih clean look, cocok untuk berbagai outfit.',
    category: catSlug('KT006'),
    subcategory: 'sneakers',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
    ],
    sizes: ['39', '40', '41', '42', '43', '44'],
    colors: [
      { name: 'Putih', hex: '#FFFFFF' },
    ],
    stock: 40,
    rating: 4.7,
    reviewCount: 58,
    isFeatured: true,
    createdAt: '2025-11-20',
  },
  {
    id: 'PR009',
    name: 'Sling Bag Mini',
    price: 189000,
    originalPrice: 229000,
    description: 'Sling bag mini untuk daily. Ringkas, muat essentials.',
    category: catSlug('KT007'),
    subcategory: 'sling-bag',
    images: [
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600',
    ],
    colors: [
      { name: 'Hitam', hex: '#111827' },
      { name: 'Coklat', hex: '#8B4513' },
    ],
    stock: 55,
    rating: 4.4,
    reviewCount: 26,
    createdAt: '2025-11-20',
  },
  {
    id: 'PR010',
    name: 'Jam Tangan Casual',
    price: 249000,
    originalPrice: 299000,
    description: 'Jam tangan casual untuk melengkapi gaya harian.',
    category: catSlug('KT008'),
    subcategory: 'jam-tangan',
    images: [
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600',
    ],
    colors: [
      { name: 'Silver/Hitam', hex: '#C0C0C0' },
      { name: 'Gold/Coklat', hex: '#FFD700' },
    ],
    stock: 35,
    rating: 4.8,
    reviewCount: 19,
    createdAt: '2025-11-20',
  },
];

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};
