import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu as MenuIcon, X, MapPin, Phone } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'motion/react';
import logoImg from '../assets/images/pizza_haven_logo_1782820452781.jpg';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About Us', path: '/about' },
    { name: 'Reservation', path: '/reservation' },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="hidden md:flex justify-between items-center px-8 py-2 bg-dark-900 text-gray-300 text-sm">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2 hover:text-primary-400 transition-colors cursor-pointer">
            <MapPin className="w-4 h-4" /> 123 Pizza Street, Foodville
          </span>
          <span className="flex items-center gap-2 hover:text-primary-400 transition-colors cursor-pointer">
            <Phone className="w-4 h-4" /> (555) 123-4567
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-secondary-400 font-medium">Open Now: 11:00 AM - 11:00 PM</span>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={clsx(
          'sticky top-0 z-40 w-full transition-all duration-300',
          isScrolled ? 'bg-dark-900/80 backdrop-blur-md shadow-sm border-b border-gray-100 py-4' : 'bg-transparent py-6'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src={logoImg} 
              alt="Pizza Haven Logo" 
              className="w-10 h-10 rounded-lg object-cover shadow-sm group-hover:scale-105 transition-transform duration-300" 
            />
            <span className="font-serif text-2xl font-bold text-dark-900 tracking-tight">
              Pizza <span className="text-secondary-400">Haven</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={clsx(
                  'text-sm font-medium transition-colors hover:text-primary-600',
                  location.pathname === link.path ? 'text-primary-600' : 'text-gray-600'
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/menu"
              className="px-6 py-2.5 bg-primary-600 text-white text-sm font-semibold rounded-full hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/30 flex items-center justify-center text-center"
            >
              Order Online
            </Link>
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-dark-800 hover:text-primary-600 transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-primary-600 text-white text-xs font-bold rounded-full flex items-center justify-center translate-x-1 -translate-y-1">
                  {cartCount}
                </span>
              )}
            </button>
          </nav>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-dark-800"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-primary-600 text-white text-xs font-bold rounded-full flex items-center justify-center translate-x-1 -translate-y-1">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 text-dark-800"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-50 bg-dark-900 md:hidden flex flex-col"
          >
            <div className="p-4 flex justify-between items-center border-b border-gray-100">
              <span className="font-serif text-2xl font-bold text-dark-900">Pizza <span className="text-secondary-400">Haven</span></span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            <nav className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-2xl font-serif text-dark-800 hover:text-primary-600"
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-8">
                <Link
                  to="/menu"
                  className="block w-full py-4 text-center bg-primary-600 text-white font-semibold rounded-full text-lg"
                >
                  Order Online
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
