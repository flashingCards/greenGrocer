import type { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Basmati Rice',
    price: 8.99,
    category: 'Grains & Pulses',
    image: 'https://bsmedia.business-standard.com/_media/bs/img/article/2022-03/21/full/1647851191-8337.jpg',
    stock: 50,
    description: 'Long-grain aromatic rice, perfect for a variety of dishes.'
  },
  {
    id: '2',
    name: 'All-Purpose Flour',
    price: 3.49,
    category: 'Pantry Staples',
    image: 'https://www.biggerbolderbaking.com/wp-content/uploads/2021/02/1C5A9856-scaled.jpg',
    stock: 40,
    description: '1kg bag of versatile all-purpose flour for baking and cooking.'
  },
  {
    id: '3',
    name: 'Red Lentils',
    price: 2.99,
    category: 'Grains & Pulses',
    image: 'https://veggiedesserts.com/wp-content/uploads/2023/10/red-lentils-square.jpg',
    stock: 100,
    description: '1lb of nutritious red lentils, great for soups and stews.'
  },
  {
    id: '4',
    name: 'Fresh Vegetable Box',
    price: 15.99,
    category: 'Fruits & Vegetables',
    image: 'https://www.sowfresh.in/cdn/shop/products/veg-box_1000x1000.png?v=1627879416',
    stock: 25,
    description: 'A weekly assortment of fresh, seasonal organic vegetables.'
  },
  {
    id: '5',
    name: 'Seasonal Fruit Basket',
    price: 12.99,
    category: 'Fruits & Vegetables',
    image: 'https://cdn.dotpe.in/longtail/store-items/2490120/DRirmiBJ.jpeg',
    stock: 30,
    description: 'A delightful mix of the freshest seasonal fruits available.'
  },
  {
    id: '6',
    name: 'Organic Whole Milk',
    price: 3.99,
    category: 'Dairy & Eggs',
    image: 'https://www.mcqueensdairies.co.uk/wp-content/uploads/2024/10/McQueens-Dairies-Fresh-Organic-Whole-Milk-2-Litre-Carton-2-mcqueensdairies.co_.uk_.jpg',
    stock: 60,
    description: 'One gallon of fresh, pasteurized organic whole milk.'
  },
  {
    id: '7',
    name: 'Free-Range Brown Eggs',
    price: 5.29,
    category: 'Dairy & Eggs',
    image: 'https://farmmadefoods.com/cdn/shop/files/24-eggs_eeadc099-be2d-4c50-a0a7-8368da1960aa.png?v=1695897084',
    stock: 80,
    description: 'A dozen large brown eggs from happy, free-roaming chickens.'
  },
  {
    id: '8',
    name: 'Artisanal Sourdough Bread',
    price: 5.49,
    category: 'Bakery',
    image: 'https://daddioskitchen.com/wp-content/uploads/2022/12/IMG-4832.jpg',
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
