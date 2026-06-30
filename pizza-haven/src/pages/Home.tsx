import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star, Clock, Truck, ShieldCheck, Quote, Award } from 'lucide-react';
import { menuData, reviews, faqs } from '../data';
import { PizzaCard } from '../components/PizzaCard';
import heroPizzaImg from '../assets/images/hero_pizza_1782819743805.jpg';

export const Home: React.FC = () => {
  const featuredPizzas = menuData.slice(0, 10);
  const [rating, setRating] = useState<number>(0);
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const [reviewText, setReviewText] = useState('');
  const [isReviewSubmitted, setIsReviewSubmitted] = useState(false);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating > 0) {
      setIsReviewSubmitted(true);
      // Optional: reset after some time
      setTimeout(() => {
        setIsReviewSubmitted(false);
        setRating(0);
        setReviewText('');
      }, 5000);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroPizzaImg}
            alt="Delicious Pizza"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-900/90 via-dark-900/70 to-transparent" />
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-400/20 text-secondary-400 font-semibold tracking-wide text-sm mb-6 border border-secondary-400/30">
              🔥 The Best Pizza in Town
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif font-bold text-white leading-tight mb-6">
              Fresh, Hot & <br/>
              <span className="text-secondary-400">Handmade Pizza</span><br/>
              Delivered to Your Door
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-xl">
              Experience the authentic taste of Italy with our wood-fired pizzas, made with love, fresh local ingredients, and our secret family dough recipe.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/menu"
                className="px-8 py-4 sm:min-w-[200px] bg-primary-600 text-white rounded-full font-bold text-lg hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/30 flex items-center justify-center relative group"
              >
                <span>Order Now</span>
                <ArrowRight className="w-5 h-5 absolute right-6 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/reservation"
                className="px-8 py-4 bg-white/10 text-white border border-white/20 rounded-full font-bold text-lg hover:bg-white/20 transition-colors backdrop-blur-sm flex items-center justify-center"
              >
                Book a Table
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center p-6"
            >
              <div className="w-16 h-16 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center mb-6">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-3">Fast Delivery</h3>
              <p className="text-gray-500">Hot and fresh pizza delivered to your doorstep within 30 minutes, guaranteed.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center text-center p-6"
            >
              <div className="w-16 h-16 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center mb-6">
                <Truck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-3">Free Shipping</h3>
              <p className="text-gray-500">Enjoy free delivery on all orders over $30. No hidden fees, just great pizza.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center text-center p-6"
            >
              <div className="w-16 h-16 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center mb-6">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-3">Fresh Ingredients</h3>
              <p className="text-gray-500">We source only the finest, freshest ingredients from local farmers for our pizzas.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-serif font-bold text-dark-900 mb-4">Our Signature Pizzas</h2>
              <p className="text-gray-500 max-w-xl">Discover our most loved pizzas, crafted with passion and baked to perfection in our traditional wood-fired oven.</p>
            </div>
            <Link to="/menu" className="hidden sm:flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors">
              View Full Menu <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {featuredPizzas.map((pizza) => (
              <PizzaCard key={pizza.id} pizza={pizza} />
            ))}
          </div>
          <div className="mt-10 sm:hidden flex justify-center">
            <Link to="/menu" className="px-6 py-3 bg-white border border-gray-200 rounded-full font-semibold text-dark-800 shadow-sm">
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-dark-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">What Our Customers Say</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Don't just take our word for it. Here is what pizza lovers have to say about our food and service.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-dark-800 p-8 rounded-3xl relative"
              >
                <Quote className="absolute top-6 right-8 w-12 h-12 text-dark-700 opacity-50" />
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < review.rating ? 'text-secondary-400 fill-secondary-400' : 'text-gray-600'}`} />
                  ))}
                </div>
                <p className="text-gray-300 mb-8 relative z-10 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold">{review.name}</h4>
                    <span className="text-sm text-gray-500">Verified Customer</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Review Submission Form */}
          <div className="mt-16 max-w-2xl mx-auto bg-dark-800 p-8 rounded-3xl relative">
            {isReviewSubmitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-primary-600/20 text-primary-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold font-serif mb-2">Thank You!</h3>
                <p className="text-gray-400">Your review has been successfully submitted.</p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit}>
                <h3 className="text-2xl font-bold font-serif mb-6 text-center">Leave Your Feedback</h3>
                <div className="flex justify-center gap-2 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      onClick={() => setRating(star)}
                      className="focus:outline-none"
                    >
                      <Star
                        className={`w-8 h-8 transition-colors ${
                          star <= (hoveredRating || rating)
                            ? 'text-secondary-400 fill-secondary-400'
                            : 'text-gray-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <div className="mb-6">
                  <textarea
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Tell us about your experience..."
                    className="w-full bg-dark-900 border border-dark-700 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 min-h-[120px] resize-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={rating === 0}
                  className="w-full py-4 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit Review
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Rewards Section */}
      <section className="py-24 bg-primary-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary-500 rounded-full blur-[100px] pointer-events-none" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <div className="w-16 h-16 bg-primary-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-900/50">
              <Award className="w-8 h-8 text-secondary-400" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-6 text-white">Pizza Haven Rewards</h2>
            <p className="text-xl text-gray-200 mb-10 leading-relaxed">
              Earn points on every slice, get exclusive deals, and unlock free pizzas. Sign up today and receive a 50-point bonus on your first order!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-secondary-500 text-dark-900 font-bold rounded-full hover:bg-secondary-400 transition-colors shadow-lg shadow-secondary-500/20 text-lg">
                Join Now for Free
              </button>
              <Link to="/menu" className="px-8 py-4 bg-transparent border-2 border-primary-400 text-white font-bold rounded-full hover:bg-primary-800 transition-colors text-lg">
                View Menu
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-dark-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold text-white mb-6">Join the Pizza Haven Club</h2>
          <p className="text-gray-400 mb-10 text-lg">Subscribe to our newsletter and get a 15% discount on your first online order. Stay updated on special offers and new menu items.</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 rounded-full text-dark-900 focus:outline-none focus:ring-4 focus:ring-primary-400 placeholder:text-gray-400"
              required
            />
            <button type="submit" className="px-8 py-4 bg-dark-900 text-white font-bold rounded-full hover:bg-dark-800 transition-colors whitespace-nowrap">
              Subscribe Now
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};
