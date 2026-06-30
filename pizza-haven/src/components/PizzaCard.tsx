import React, { useState } from 'react';
import { Pizza } from '../data';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';
import { Plus, Flame, Leaf } from 'lucide-react';
import { clsx } from 'clsx';

export const PizzaCard: React.FC<{ pizza: Pizza }> = ({ pizza }) => {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<'Small' | 'Medium' | 'Large'>('Medium');

  const getPriceMultiplier = (size: 'Small' | 'Medium' | 'Large') => {
    switch (size) {
      case 'Small': return 0.8;
      case 'Medium': return 1;
      case 'Large': return 1.3;
    }
  };

  const currentPrice = pizza.price * getPriceMultiplier(selectedSize);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group flex flex-col"
    >
      <div className="relative h-48 sm:h-56 rounded-2xl overflow-hidden mb-4 bg-gray-100">
        <img
          src={pizza.image}
          alt={pizza.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          {pizza.isSpicy && (
            <span className="bg-primary-600 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-md">
              <Flame className="w-3 h-3" /> Spicy
            </span>
          )}
          {pizza.isVegetarian && (
            <span className="bg-green-600 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-md">
              <Leaf className="w-3 h-3" /> Veg
            </span>
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-serif text-xl font-bold text-dark-800 line-clamp-1">{pizza.name}</h3>
        </div>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-1">
          {pizza.description}
        </p>

        <div className="flex gap-2 mb-4 bg-gray-50 p-1 rounded-full">
          {['Small', 'Medium', 'Large'].map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size as any)}
              className={clsx(
                'flex-1 text-xs font-medium py-1.5 rounded-full transition-colors',
                selectedSize === size
                  ? 'bg-white text-dark-900 shadow-sm'
                  : 'text-gray-500 hover:text-dark-900'
              )}
            >
              {size[0]}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <span className="text-xl font-bold text-dark-900">
            ${currentPrice.toFixed(2)}
          </span>
          <button
            onClick={() => addToCart(pizza, selectedSize, 1)}
            className="w-10 h-10 bg-dark-900 text-white rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors shadow-md"
            aria-label="Add to cart"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
