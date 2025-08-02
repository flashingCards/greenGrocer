import type { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Organic Avocados',
    price: 4.99,
    category: 'Fruits & Vegetables',
    image: 'https://placehold.co/300x300/A7D1AB/4F4F4F.png',
    stock: 50,
    description: 'Fresh, creamy, and packed with nutrients. Perfect for toast or guacamole.'
  },
  {
    id: '2',
    name: 'Artisanal Sourdough Bread',
    price: 5.49,
    category: 'Bakery',
    image: 'https://placehold.co/300x300/A7D1AB/4F4F4F.png',
    stock: 30,
    description: 'Crusty on the outside, soft on the inside. Baked fresh daily.'
  },
  {
    id: '3',
    name: 'Free-Range Eggs',
    price: 6.29,
    category: 'Dairy & Eggs',
    image: 'https://placehold.co/300x300/A7D1AB/4F4F4F.png',
    stock: 100,
    description: 'A dozen large brown eggs from happy, free-roaming chickens.'
  },
  {
    id: '4',
    name: 'Grass-Fed Ground Beef',
    price: 9.99,
    category: 'Meat & Seafood',
    image: 'https://placehold.co/300x300/A7D1AB/4F4F4F.png',
    stock: 25,
    description: '1lb of 90% lean grass-fed ground beef. Rich flavor and high quality.'
  },
  {
    id: '5',
    name: 'Organic Strawberries',
    price: 5.99,
    category: 'Fruits & Vegetables',
    image: 'https://placehold.co/300x300/A7D1AB/4F4F4F.png',
    stock: 40,
    description: 'Sweet and juicy organic strawberries, perfect for snacks or desserts.'
  },
  {
    id: '6',
    name: 'Whole Milk',
    price: 3.99,
    category: 'Dairy & Eggs',
    image: 'https://placehold.co/300x300/A7D1AB/4F4F4F.png',
    stock: 60,
    description: 'One gallon of fresh, pasteurized whole milk.'
  },
  {
    id: '7',
    name: 'Whole Wheat Bread',
    price: 4.50,
    category: 'Bakery',
    image: 'https://placehold.co/300x300/A7D1AB/4F4F4F.png',
    stock: 50,
    description: 'A healthy and delicious loaf of whole wheat bread.'
  },
  {
    id: '8',
    name: 'Wild-Caught Salmon Fillet',
    price: 14.99,
    category: 'Meat & Seafood',
    image: 'https://placehold.co/300x300/A7D1AB/4F4F4F.png',
    stock: 20,
    description: 'Fresh, flavorful, and rich in Omega-3s. Sold per pound.'
  }
];

export const categories = [
  'All',
  'Fruits & Vegetables',
  'Bakery',
  'Dairy & Eggs',
  'Meat & Seafood',
];
