// src/data/categories.ts
import type { Category } from '../types';

export const categories: Category[] = [
  { 
    id: '1', 
    name: 'Dog Food', 
    icon: 'dog', 
    slug: 'dog',
    image: '/dogCategory.jpg'
  },
  { 
    id: '2', 
    name: 'Cat Food', 
    icon: 'cat', 
    slug: 'cat',
    image: '/catCategory.jpg'
  },
  { 
    id: '3', 
    name: 'Rabbit Food', 
    icon: 'rabbit', 
    slug: 'rabbit',
    image: '/rabbitCategory.jpg'
  },
  { 
    id: '4', 
    name: 'Bird Food', 
    icon: 'bird', 
    slug: 'bird',
    image: '/birdCategory.jpg'
  },
  { 
    id: '5', 
    name: 'Pig Food', 
    icon: 'pig', 
    slug: 'pig',
    image: '/pigCategory.jpg'
  },
  { 
    id: '6', 
    name: 'Fish Food', 
    icon: 'fish', 
    slug: 'fish',
    image: '/fishCategory.jpg'
  }
];