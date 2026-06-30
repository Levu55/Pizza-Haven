import React from 'react';
import { motion } from 'motion/react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: 1,
    title: 'The Secret Behind Our 48-Hour Fermented Dough',
    excerpt: 'Discover why good things come to those who wait, especially when it comes to crafting the perfect pizza crust.',
    date: 'Oct 15, 2024',
    author: 'Chef Mario',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 2,
    title: 'Top 5 Wine Pairings for Your Favorite Pizzas',
    excerpt: 'Elevate your dining experience with our sommelier’s guide to matching wine with our signature pizzas.',
    date: 'Oct 02, 2024',
    author: 'Sarah Jenkins',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 3,
    title: 'Why We Source Our Tomatoes from San Marzano',
    excerpt: 'A deep dive into the rich volcanic soil of Mount Vesuvius and why it produces the world’s best tomatoes.',
    date: 'Sep 28, 2024',
    author: 'Chef Mario',
    image: 'https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?auto=format&fit=crop&q=80&w=800',
  },
];

export const Blog: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-dark-900 mb-6">Latest News & Articles</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">Stay updated with the latest happenings at Pizza Haven, culinary tips from our chefs, and deeper dives into our ingredients.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 group flex flex-col"
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {post.date}</span>
                  <span className="flex items-center gap-1"><User className="w-4 h-4" /> {post.author}</span>
                </div>
                <h2 className="text-2xl font-serif font-bold text-dark-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {post.title}
                </h2>
                <p className="text-gray-600 mb-6 flex-1">
                  {post.excerpt}
                </p>
                <Link to="#" className="inline-flex items-center gap-2 font-bold text-primary-600 hover:text-primary-700 transition-colors">
                  Read More <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </div>
  );
};
