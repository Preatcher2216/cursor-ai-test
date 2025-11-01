import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Linen Beach Towel',
    price: 30,
    image: '/images/product-5.png',
    category: 'towels',
    artNo: '54637253',
    color: 'Mint',
    size: '21*45'
  },
  {
    id: '2',
    name: 'Square Clear Glass Box',
    price: 30,
    image: '/images/product-4.png',
    category: 'storage',
    artNo: '54633464',
    color: 'Beige',
    size: '45*64'
  },
  {
    id: '3',
    name: '4-pack Small Ceramic Plates',
    price: 30,
    image: '/images/product-3.png',
    category: 'tableware',
    artNo: '54633566',
    color: 'White',
    size: 'Standard'
  },
  {
    id: '4',
    name: 'Metal Wire Basket',
    price: 30,
    image: '/images/product-2.png',
    category: 'storage',
    artNo: '54633788',
    color: 'Silver',
    size: 'Medium'
  },
  {
    id: '5',
    name: 'INY VINTAGE CHAIR',
    price: 500,
    image: '/images/product-1.png',
    category: 'furniture',
    description: 'Vintage chair with modern comfort',
    artNo: '54633999',
    color: 'Beige',
    size: 'Standard'
  },
  {
    id: '6',
    name: 'Bedsheet Sets',
    price: 50,
    image: '/images/bedsheet-sets.png',
    category: 'bedroom',
    description: 'Premium cotton bedsheet set',
    artNo: '0643448004',
    color: 'White',
    size: 'Twin'
  },
  {
    id: '7',
    name: 'Checked Duvet Cover Set',
    price: 39.99,
    image: '/images/product-3.png',
    category: 'bedroom',
    description: 'Light khaki green/white checks',
    artNo: '0643448004',
    color: 'Light khaki green/white',
    size: 'Twin'
  },
  {
    id: '8',
    name: 'Tasseled Throw',
    price: 42.99,
    image: '/images/product-2.png',
    category: 'bedroom',
    description: 'Soft and cozy throw blanket',
    artNo: '0643448005',
    color: 'Beige',
    size: 'Standard'
  }
];

export const categories = [
  'All',
  'Bathroom',
  'Bedroom',
  'Living Room',
  'Kitchen',
  'Storage',
  'Decorative'
];

