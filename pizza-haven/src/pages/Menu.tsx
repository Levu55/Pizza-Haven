import React, { useState, useMemo } from 'react';
import { menuData } from '../data';
import { PizzaCard } from '../components/PizzaCard';
import { Search, SlidersHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx } from 'clsx';

export const Menu: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'recommended' | 'price_low' | 'price_high'>('recommended');

  const categories = ['All', 'Classic Pizzas', 'Signature Pizzas', 'Veggie Pizzas'];

  const filteredPizzas = useMemo(() => {
    let result = menuData;

    // Filter by category
    if (activeCategory !== 'All') {
      result = result.filter(pizza => pizza.category === activeCategory);
    }

    // Filter by search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(pizza => 
        pizza.name.toLowerCase().includes(q) || 
        pizza.description.toLowerCase().includes(q)
      );
    }

    // Sort
    result = [...result].sort((a, b) => {
      if (sortBy === 'price_low') return a.price - b.price;
      if (sortBy === 'price_high') return b.price - a.price;
      return 0; // recommended order (original array order)
    });

    return result;
  }, [searchQuery, activeCategory, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50 pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-dark-900 mb-6">Our Menu</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">Explore our wide selection of hand-crafted pizzas, baked to perfection in our traditional wood-fired oven.</p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-sm border border-gray-100 mb-10">
          <div className="flex flex-col lg:flex-row gap-6 justify-between items-center">
            
            {/* Search */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search pizzas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
              />
            </div>

            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 w-full lg:w-auto scrollbar-hide">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={clsx(
                    'px-6 py-2.5 rounded-full font-medium whitespace-nowrap transition-colors',
                    activeCategory === category
                      ? 'bg-dark-900 text-white'
                      : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                  )}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-3 w-full lg:w-auto">
              <SlidersHorizontal className="w-5 h-5 text-gray-400 hidden sm:block" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full lg:w-auto bg-gray-50 border border-gray-200 text-dark-800 rounded-full px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none cursor-pointer font-medium"
              >
                <option value="recommended">Recommended</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
              </select>
            </div>
            
          </div>
        </div>

        {/* Results */}
        {filteredPizzas.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {filteredPizzas.map((pizza) => (
              <PizzaCard key={pizza.id} pizza={pizza} />
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-20">
            <h3 className="text-2xl font-serif font-bold text-dark-800 mb-2">No pizzas found</h3>
            <p className="text-gray-500">We couldn't find any pizzas matching your search.</p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
              className="mt-6 px-6 py-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
