// src/data/products.ts
import type { Product } from '../types';

export const products: Product[] = [
  // Dog Products
  { id: 'dog-001', name: 'Premium Adult Dog Food', brand: 'Pedigo', size: '2 kg', currentPrice: 89.99, oldPrice: 109.99, image: '/dog01.png', onSale: true, category: 'dog' },
  { id: 'dog-002', name: 'Senior Dog Food', brand: 'Winner Pet', size: '1.5 kg', currentPrice: 95.99, image: '/dog02.png', category: 'dog' },
  { id: 'dog-003', name: 'Puppy Growth Formula', brand: 'Doggie', size: '1 kg', currentPrice: 79.99, oldPrice: 89.99, image: '/dog03.png', onSale: true, category: 'dog' },
  { id: 'dog-004', name: 'Active Dog High Energy', brand: 'Winner Pet', size: '3 kg', currentPrice: 119.99, image: '/dog04.jpg', category: 'dog' },
  
  // Cat Products
  { id: 'cat-001', name: 'Adult Cat Food', brand: 'Reattie', size: '1.2 kg', currentPrice: 69.99, oldPrice: 79.99, image: '/cat01.png', onSale: true, category: 'cat' },
  { id: 'cat-002', name: 'Indoor Cat Formula', brand: 'Winner Pet', size: '2 kg', currentPrice: 85.99, image: '/cat02.png', category: 'cat' },
  { id: 'cat-003', name: 'Kitten Starter', brand: 'Winner Pet', size: '800g', currentPrice: 59.99, image: '/cat03.png', category: 'cat' },
  { id: 'cat-004', name: 'Senior Cat Special', brand: 'Catskat', size: '1.5 kg', currentPrice: 92.99, oldPrice: 105.99, image: '/cat04.jpg', onSale: true, category: 'cat' },
  
  // Rabbit Products - Change to .png if your files are PNG
  { id: 'rabbit-001', name: 'High Fiber ', brand: 'Winner Pet', size: '1 kg', currentPrice: 45.99, oldPrice: 55.99, image: '/rab01.png', onSale: true, category: 'rabbit' },
  { id: 'rabbit-002', name: 'Timothy Hay Mix', brand: 'Winner Pet', size: '500g', currentPrice: 29.99, image: '/rab02.png', category: 'rabbit' },
  { id: 'rabbit-003', name: 'Vegetable Blend Pellets', brand: 'Winner Pet', size: '1.2 kg', currentPrice: 52.99, image: '/rab03.png', category: 'rabbit' },
  { id: 'rabbit-004', name: 'Young Rabbit Formula', brand: 'Winner Pet', size: '800g', currentPrice: 42.99, image: '/rab04.jpg', category: 'rabbit' },
  
  // Bird Products
  { id: 'bird-001', name: 'Tropical Bird Seed Mix', brand: 'Winner Pet', size: '1 kg', currentPrice: 39.99, oldPrice: 49.99, image: '/bird01.png', onSale: true, category: 'bird' },
  { id: 'bird-002', name: 'Canary Special Formula', brand: 'Winner Pet', size: '800g', currentPrice: 35.99, image: '/bird02.png', category: 'bird' },
  { id: 'bird-003', name: 'Parakeet Premium Mix', brand: 'Big Bro', size: '600g', currentPrice: 32.99, oldPrice: 38.99, image: '/bird03.png', onSale: true, category: 'bird' },
  { id: 'bird-004', name: 'Finch Daily Nutrition', brand: 'Big Bro', size: '500g', currentPrice: 28.99, image: '/bird04.png', category: 'bird' },
  
  // Pig Products
  { id: 'pig-001', name: 'Pig Complete Nutrition', brand: 'Winner Pet', size: '5 kg', currentPrice: 4190, oldPrice: 4890, image: '/pig01.png', onSale: true, category: 'pig' },
  { id: 'pig-002', name: 'Pig Starter Feed', brand: 'Winner Pet', size: '10 kg', currentPrice: 2890, image: '/pig02.png', category: 'pig' },
  { id: 'pig-003', name: 'Organic Pig Feed', brand: 'Winner Pet', size: '8 kg', currentPrice: 4690, oldPrice: 5390, image: '/pig03.png', onSale: true, category: 'pig' },
  { id: 'pig-004', name: 'Maintenance Formula', brand: 'Winner Pet', size: '15 kg', currentPrice: 3590, image: '/pig04.jpg', category: 'pig' },
  
  // Fish Products
  { id: 'fish-001', name: 'Tropical Fish Flakes', brand: 'Sasuke', size: '200g', currentPrice: 850, oldPrice: 1090, image: '/fish01.png', onSale: true, category: 'fish' },
  { id: 'fish-002', name: 'Goldfish Pellets', brand: 'Winner Pet', size: '300g', currentPrice: 650, image: '/fish02.png', category: 'fish' },
  { id: 'fish-003', name: 'Marine Fish Formula', brand: 'Winner Pet', size: '150g', currentPrice: 1150, oldPrice: 1390, image: '/fish03.png', onSale: true, category: 'fish' },
  { id: 'fish-004', name: 'Betta Fish Special', brand: 'Winner Pet', size: '100g', currentPrice: 750, image: '/fish04.png', category: 'fish' }
];