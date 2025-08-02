import type { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Basmati Rice',
    price: 8.99,
    category: 'Grains & Pulses',
    image: 'https://placehold.co/300x300/E8D8C3/4F4F4F.png',
    stock: 50,
    description: 'Long-grain aromatic rice, perfect for a variety of dishes.'
  },
  {
    id: '2',
    name: 'All-Purpose Flour',
    price: 3.49,
    category: 'Pantry Staples',
    image: 'https://placehold.co/300x300/F5F5DC/4F4F4F.png',
    stock: 40,
    description: '1kg bag of versatile all-purpose flour for baking and cooking.'
  },
  {
    id: '3',
    name: 'Red Lentils',
    price: 2.99,
    category: 'Grains & Pulses',
    image: 'https://placehold.co/300x300/C97F7F/4F4F4F.png',
    stock: 100,
    description: '1lb of nutritious red lentils, great for soups and stews.'
  },
  {
    id: '4',
    name: 'Fresh Vegetable Box',
    price: 15.99,
    category: 'Fruits & Vegetables',
    image: 'https://placehold.co/300x300/a7d1ab/4f4f4f.png',
    stock: 25,
    description: 'A weekly assortment of fresh, seasonal organic vegetables.'
  },
  {
    id: '5',
    name: 'Seasonal Fruit Basket',
    price: 12.99,
    category: 'Fruits & Vegetables',
    image: 'https://placehold.co/300x300/f4a2a2/4f4f4f.png',
    stock: 30,
    description: 'A delightful mix of the freshest seasonal fruits available.'
  },
  {
    id: '6',
    name: 'Organic Whole Milk',
    price: 3.99,
    category: 'Dairy & Eggs',
    image: 'https://placehold.co/300x300/d3e8f0/4f4f4f.png',
    stock: 60,
    description: 'One gallon of fresh, pasteurized organic whole milk.'
  },
  {
    id: '7',
    name: 'Free-Range Brown Eggs',
    price: 5.29,
    category: 'Dairy & Eggs',
    image: 'https://placehold.co/300x300/f5cda7/4f4f4f.png',
    stock: 80,
    description: 'A dozen large brown eggs from happy, free-roaming chickens.'
  },
  {
    id: '8',
    name: 'Artisanal Sourdough Bread',
    price: 5.49,
    category: 'Bakery',
    image: 'https://placehold.co/300x300/d1b99f/4f4f4f.png',
    stock: 50,
    description: 'Crusty on the outside, soft on the inside. Baked fresh daily.'
  }
];

export const categories = [
  'All',
  'Fruits & Vegetables',
  'Dairy & Eggs',
  'Bakery',
  'Grains & Pulses',
  'Pantry Staples'
];
