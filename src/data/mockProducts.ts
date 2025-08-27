import { Product } from '../types';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'White Bread',
    category: 'Bakery',
    image: 'https://images.pexels.com/photos/209206/pexels-photo-209206.jpeg?auto=compress&cs=tinysrgb&w=300',
    prices: {
      blinkit: 35,
      zepto: 38,
      amazonFresh: 42,
      bigBasket: 40
    },
    lowestPrice: 35,
    bestStore: 'Blinkit'
  },
  {
    id: '2',
    name: 'Fresh Milk (1L)',
    category: 'Dairy',
    image: 'https://images.pexels.com/photos/416491/pexels-photo-416491.jpeg?auto=compress&cs=tinysrgb&w=300',
    prices: {
      blinkit: 65,
      zepto: 62,
      amazonFresh: 68,
      bigBasket: 64
    },
    lowestPrice: 62,
    bestStore: 'Zepto'
  },
  {
    id: '3',
    name: 'Basmati Rice (1kg)',
    category: 'Grains',
    image: 'https://images.pexels.com/photos/128402/pexels-photo-128402.jpeg?auto=compress&cs=tinysrgb&w=300',
    prices: {
      blinkit: 180,
      zepto: 175,
      amazonFresh: 185,
      bigBasket: 172
    },
    lowestPrice: 172,
    bestStore: 'Big Basket'
  },
  {
    id: '4',
    name: 'Fresh Bananas (1kg)',
    category: 'Fruits',
    image: 'https://images.pexels.com/photos/2872767/pexels-photo-2872767.jpeg?auto=compress&cs=tinysrgb&w=300',
    prices: {
      blinkit: 45,
      zepto: 48,
      amazonFresh: 42,
      bigBasket: 46
    },
    lowestPrice: 42,
    bestStore: 'Amazon Fresh'
  },
  {
    id: '5',
    name: 'Chicken Breast (500g)',
    category: 'Meat',
    image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=300',
    prices: {
      blinkit: 280,
      zepto: 275,
      amazonFresh: 290,
      bigBasket: 285
    },
    lowestPrice: 275,
    bestStore: 'Zepto'
  },
  {
    id: '6',
    name: 'Fresh Tomatoes (1kg)',
    category: 'Vegetables',
    image: 'https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=300',
    prices: {
      blinkit: 35,
      zepto: 32,
      amazonFresh: 38,
      bigBasket: 34
    },
    lowestPrice: 32,
    bestStore: 'Zepto'
  }
];