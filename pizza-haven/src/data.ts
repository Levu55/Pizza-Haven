import margheritaImg from './assets/images/margherita_pizza_1782819765181.jpg';
import pepperoniImg from './assets/images/pepperoni_pizza_1782819782788.jpg';
import truffleImg from './assets/images/truffle_pizza_1782819797662.jpg';
import havenSpecialImg from './assets/images/haven_special_pizza_1782820751243.jpg';
import spicyInfernoImg from './assets/images/spicy_inferno_pizza_1782820768509.jpg';
import gardenFreshImg from './assets/images/garden_fresh_pizza_1782820786751.jpg';
import bbqChickenImg from './assets/images/bbq_chicken_pizza_1782820802858.jpg';
import hawaiianBlissImg from './assets/images/hawaiian_bliss_pizza_1782820821345.jpg';
import meatLoverImg from './assets/images/meat_lovers_pizza_1782821119657.jpg';
import quattroFormaggiImg from './assets/images/quattro_formaggi_pizza_1782821138220.jpg';
import pestoChickenImg from './assets/images/pesto_chicken_pizza_1782821155406.jpg';
import veganSupremeImg from './assets/images/vegan_supreme_pizza_1782821174386.jpg';

export interface Pizza {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'Classic Pizzas' | 'Signature Pizzas' | 'Veggie Pizzas';
  isSpicy?: boolean;
  isVegetarian?: boolean;
}

export const menuData: Pizza[] = [
  {
    id: 'p1',
    name: 'Margherita',
    description: 'Classic delight with 100% real mozzarella cheese, fresh basil, and our signature tomato sauce.',
    price: 14.99,
    image: margheritaImg,
    category: 'Classic Pizzas',
    isVegetarian: true,
  },
  {
    id: 'p2',
    name: 'Pepperoni Feast',
    description: 'Double pepperoni, extra mozzarella, and a dash of oregano on a crispy crust.',
    price: 17.99,
    image: pepperoniImg,
    category: 'Classic Pizzas',
  },
  {
    id: 'p3',
    name: 'The Haven Special',
    description: 'Our signature! Italian sausage, pepperoni, mushrooms, red onions, bell peppers, and black olives.',
    price: 21.99,
    image: havenSpecialImg,
    category: 'Signature Pizzas',
  },
  {
    id: 'p4',
    name: 'Spicy Inferno',
    description: 'Spicy Italian sausage, jalapeños, fiery red pepper flakes, and a drizzle of hot honey.',
    price: 19.99,
    image: spicyInfernoImg,
    category: 'Signature Pizzas',
    isSpicy: true,
  },
  {
    id: 'p5',
    name: 'Truffle Mushroom',
    description: 'Roasted wild mushrooms, spinach, mozzarella, garlic parmesan sauce, and truffle oil.',
    price: 20.99,
    image: truffleImg,
    category: 'Veggie Pizzas',
    isVegetarian: true,
  },
  {
    id: 'p6',
    name: 'Garden Fresh',
    description: 'Roma tomatoes, red onions, bell peppers, mushrooms, and black olives.',
    price: 16.99,
    image: gardenFreshImg,
    category: 'Veggie Pizzas',
    isVegetarian: true,
  },
  {
    id: 'p7',
    name: 'BBQ Chicken',
    description: 'Grilled chicken, red onions, mozzarella, and fresh cilantro, drizzled with sweet and smoky BBQ sauce.',
    price: 18.99,
    image: bbqChickenImg,
    category: 'Signature Pizzas',
  },
  {
    id: 'p8',
    name: 'Hawaiian Bliss',
    description: 'A controversial classic: juicy pineapple chunks, savory ham, mozzarella, and a robust tomato sauce.',
    price: 16.99,
    image: hawaiianBlissImg,
    category: 'Classic Pizzas',
  },
  {
    id: 'p9',
    name: 'Meat Lovers',
    description: 'A carnivorous dream loaded with pepperoni, sausage, ham, bacon, and ground beef.',
    price: 22.99,
    image: meatLoverImg,
    category: 'Signature Pizzas',
  },
  {
    id: 'p10',
    name: 'Quattro Formaggi',
    description: 'A decadent four-cheese blend of mozzarella, gorgonzola, parmesan, and provolone.',
    price: 18.99,
    image: quattroFormaggiImg,
    category: 'Classic Pizzas',
    isVegetarian: true,
  },
  {
    id: 'p11',
    name: 'Pesto Chicken',
    description: 'Bright green basil pesto sauce, grilled chicken, mozzarella, and cherry tomatoes.',
    price: 19.99,
    image: pestoChickenImg,
    category: 'Signature Pizzas',
  },
  {
    id: 'p12',
    name: 'Vegan Supreme',
    description: 'Plant-based cheese loaded with colorful peppers, olives, mushrooms, and onions.',
    price: 18.99,
    image: veganSupremeImg,
    category: 'Veggie Pizzas',
    isVegetarian: true,
  },
];

export const reviews = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    rating: 5,
    text: 'Absolutely the best pizza in town! The Haven Special is out of this world. Fast delivery and always hot.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 2,
    name: 'Michael Chen',
    rating: 5,
    text: 'Love the truffle mushroom pizza. The crust is perfectly crispy and chewy. Highly recommend!',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 3,
    name: 'Emily Davis',
    rating: 4,
    text: 'Great ambiance for dine-in and the online ordering system is a breeze. Only rating 4 stars because I wish there were more vegan options.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
  },
];

export const faqs = [
  {
    question: 'Do you offer gluten-free crust?',
    answer: 'Yes! We offer a delicious cauliflower-based gluten-free crust for all our medium-sized pizzas at a small additional charge.',
  },
  {
    question: 'What are your delivery hours?',
    answer: 'We deliver from 11:00 AM to 11:00 PM Sunday through Thursday, and 11:00 AM to 1:00 AM on Fridays and Saturdays.',
  },
  {
    question: 'Can I make a reservation for a large group?',
    answer: 'Absolutely. For groups larger than 8 people, please call us directly or use our online reservation form at least 24 hours in advance.',
  },
  {
    question: 'Are your ingredients locally sourced?',
    answer: 'We strive to source our fresh produce from local farmers whenever possible, and our meats come from premium suppliers committed to quality.',
  },
];
