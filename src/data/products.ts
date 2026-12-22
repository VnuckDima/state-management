import type { Product } from '../types'

export const products: Product[] = [
  {
    id: 1,
    title: 'Fjallraven Backpack',
    price: 109.95,
    description: 'Ваш идеальный компаньон для повседневных приключений.',
    category: "men's clothing",
    emoji: '🎒',
  },
  {
    id: 2,
    title: 'Mens Casual T-Shirt',
    price: 22.3,
    description: 'Свободный крой, приятная ткань, на каждый день.',
    category: "men's clothing",
    emoji: '👕',
  },
  {
    id: 3,
    title: 'Mens Cotton Jacket',
    price: 55.99,
    description: 'Тёплая куртка для прохладной погоды.',
    category: "men's clothing",
    emoji: '🧥',
  },
  {
    id: 4,
    title: 'Womens Gold Bracelet',
    price: 695.0,
    description: 'Изысканный браслет из золота.',
    category: 'jewelery',
    emoji: '📿',
  },
  {
    id: 5,
    title: 'Portable SSD 1TB',
    price: 129.99,
    description: 'Быстрый и компактный внешний накопитель.',
    category: 'electronics',
    emoji: '💾',
  },
  {
    id: 6,
    title: 'Wireless Headphones',
    price: 89.5,
    description: 'Чистый звук и активное шумоподавление.',
    category: 'electronics',
    emoji: '🎧',
  },
]
