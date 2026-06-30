import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from 'lucide-react';
import logoImg from '../assets/images/pizza_haven_logo_1782820452781.jpg';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-900 text-gray-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3 group">
              <img 
                src={logoImg} 
                alt="Pizza Haven Logo" 
                className="w-10 h-10 rounded-lg object-cover shadow-sm group-hover:scale-105 transition-transform duration-300" 
              />
              <span className="font-serif text-2xl font-bold text-white tracking-tight">
                Pizza <span className="text-secondary-400">Haven</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Serving the best hand-tossed, wood-fired pizza since 2010. Made with love, fresh ingredients, and a passion for great food.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg text-white font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="hover:text-primary-400 transition-colors">Our Story</Link></li>
              <li><Link to="/menu" className="hover:text-primary-400 transition-colors">Menu & Ordering</Link></li>
              <li><Link to="/reservation" className="hover:text-primary-400 transition-colors">Table Reservation</Link></li>
              <li><Link to="/blog" className="hover:text-primary-400 transition-colors">Blog & News</Link></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Special Offers</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg text-white font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-600 shrink-0" />
                <span>123 Pizza Street, Foodville, FV 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-600 shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-600 shrink-0" />
                <span>www.PizzaHaven123@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="font-serif text-lg text-white font-semibold mb-6">Opening Hours</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex justify-between items-center border-b border-dark-800 pb-2">
                <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary-600" /> Mon - Thu</span>
                <span>11:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between items-center border-b border-dark-800 pb-2">
                <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary-600" /> Fri - Sat</span>
                <span>11:00 AM - 1:00 AM</span>
              </li>
              <li className="flex justify-between items-center border-b border-dark-800 pb-2">
                <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary-600" /> Sunday</span>
                <span>11:00 AM - 11:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-dark-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Pizza Haven. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
