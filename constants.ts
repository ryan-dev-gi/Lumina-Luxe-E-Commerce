
import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Aura Headphones',
    price: 19990.00,
    category: 'Electronics',
    description: 'Noise-canceling over-ear headphones with superior spatial audio and 40-hour battery life.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    rating: 4.8,
    reviews: 1240,
    tags: ['audio', 'wireless', 'premium'],
    stock: 12
  },
  {
    id: '2',
    name: 'Zenith Watch Pro',
    price: 34500.00,
    category: 'Wearables',
    description: 'Titanium smart watch with sapphire crystal, advanced health tracking, and 7-day battery.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    rating: 4.9,
    reviews: 856,
    tags: ['smartwatch', 'fitness', 'luxury'],
    stock: 5
  },
  {
    id: '3',
    name: 'Lumina Smart Bulb',
    price: 2499.00,
    category: 'Home',
    description: 'Matter-enabled smart bulb with 16 million colors and circadian rhythm sync.',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&q=80',
    rating: 4.5,
    reviews: 320,
    tags: ['iot', 'lighting', 'home'],
    stock: 0
  },
  {
    id: '4',
    name: 'Vortex Mechanical Keyboard',
    price: 10999.00,
    category: 'Electronics',
    description: 'Hot-swappable mechanical keyboard with gasket mount and custom linear switches.',
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&q=80',
    rating: 4.7,
    reviews: 512,
    tags: ['gaming', 'productivity', 'peripheral'],
    stock: 8
  },
  {
    id: '5',
    name: 'Essence Diffuser',
    price: 4500.00,
    category: 'Home',
    description: 'Minimalist ultrasonic diffuser with stone-inspired ceramic cover.',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800&q=80',
    rating: 4.6,
    reviews: 215,
    tags: ['wellness', 'minimal', 'decor'],
    stock: 15
  },
  {
    id: '6',
    name: 'Oasis Water Bottle',
    price: 2399.00,
    category: 'Lifestyle',
    description: 'Self-cleaning UV-C water bottle with vacuum insulation.',
    image: 'https://images.unsplash.com/photo-1602143307185-84e67243965e?w=800&q=80',
    rating: 4.8,
    reviews: 940,
    tags: ['eco-friendly', 'health', 'outdoor'],
    stock: 0
  },
  {
    id: '7',
    name: 'Nebula Tablet 12',
    price: 52000.00,
    category: 'Electronics',
    description: '12.9" OLED tablet with stylus support and desktop-class processing power.',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80',
    rating: 4.9,
    reviews: 180,
    tags: ['creativity', 'portable', 'tech'],
    stock: 3
  },
  {
    id: '8',
    name: 'Solo Wireless Earbuds',
    price: 8990.00,
    category: 'Electronics',
    description: 'Compact wireless earbuds with active noise cancellation and IPX7 rating.',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80',
    rating: 4.4,
    reviews: 2100,
    tags: ['audio', 'portable', 'fitness'],
    stock: 20
  }
];

export const CATEGORIES: string[] = ['All', 'Electronics', 'Wearables', 'Home', 'Lifestyle'];
