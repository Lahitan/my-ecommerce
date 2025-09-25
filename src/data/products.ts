import type { Product } from '../types/Product';
import image1 from '../assets/images/image-product-1.jpg';
import image2 from '../assets/images/image-product-2.jpg';
import image3 from '../assets/images/image-product-3.jpg';
import image4 from '../assets/images/image-product-4.jpg';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Classic T-Shirt',
    price: 25,
    description: 'Soft cotton tee for everyday wear.',
    image: image1,
  },
  {
    id: '2',
    name: 'Denim Jeans',
    price: 55,
    description: 'Durable and stylish denim.',
    image: image2,
  },
  {
    id: '3',
    name: 'Sneakers',
    price: 75,
    description: 'Comfortable sneakers for all-day wear.',
    image: image3,
  },
  {
    id: '4',
    name: 'Hoodie',
    price: 45,
    description: 'Cozy hoodie with a relaxed fit.',
    image: image4,
  },
  {
    id: '5',
    name: 'Cap',
    price: 18,
    description: 'Classic cap to finish your look.',
    image: image1,
  },
];
