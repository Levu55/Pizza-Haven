import React from 'react';
import { motion } from 'motion/react';
import { ChefHat, Leaf, Heart } from 'lucide-react';
import woodOvenImg from '../assets/images/wood_oven_1782819813096.jpg';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen">
      
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2000"
            alt="Restaurant Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-dark-900/70" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-serif font-bold text-white mb-6"
          >
            Our Story
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-300"
          >
            A passion for authentic Italian flavors, brought to your neighborhood.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-serif font-bold text-dark-900 mb-6">Tradition meets modern flavor.</h2>
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>
                  Founded in 2010 by the Rossi family, Pizza Haven started as a small neighborhood pizzeria with a simple mission: to serve the most authentic, delicious, and high-quality pizza in the city.
                </p>
                <p>
                  Our dough is prepared fresh daily using a secret family recipe that has been passed down through generations. We believe that great pizza starts with a great foundation, which is why our dough undergoes a slow 48-hour fermentation process for that perfect light, airy, and crisp crust.
                </p>
                <p>
                  Over the years, we've grown, but our commitment to quality has never wavered. Every pizza that comes out of our wood-fired oven is a testament to our love for food and our dedication to our community.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <img src="https://images.unsplash.com/photo-1590846406792-0adc7f928a18?auto=format&fit=crop&q=80&w=600" alt="Pizza making" className="rounded-2xl w-full h-64 object-cover mt-8" />
              <img src={woodOvenImg} alt="Wood fired oven" className="rounded-2xl w-full h-64 object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-dark-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Our Commitment</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">The principles that guide every dish we serve.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-dark-800 p-8 rounded-3xl text-center">
              <div className="w-16 h-16 bg-primary-600/20 text-primary-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <ChefHat className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-4">Master Chefs</h3>
              <p className="text-gray-400 leading-relaxed">Our pizzaiolos are trained in the traditional art of Neapolitan pizza making, ensuring every pie is crafted to perfection.</p>
            </div>
            
            <div className="bg-dark-800 p-8 rounded-3xl text-center">
              <div className="w-16 h-16 bg-primary-600/20 text-primary-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Leaf className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-4">Fresh Ingredients</h3>
              <p className="text-gray-400 leading-relaxed">We source organic, locally grown vegetables and premium Italian imported cheeses and tomatoes for authentic flavor.</p>
            </div>

            <div className="bg-dark-800 p-8 rounded-3xl text-center">
              <div className="w-16 h-16 bg-primary-600/20 text-primary-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-4">Made with Love</h3>
              <p className="text-gray-400 leading-relaxed">We don't just make food; we create experiences. Every dish is prepared with genuine care and passion for our craft.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
