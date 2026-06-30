import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export const CartDrawer: React.FC = () => {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  const getPriceMultiplier = (size: 'Small' | 'Medium' | 'Large') => {
    switch (size) {
      case 'Small': return 0.8;
      case 'Medium': return 1;
      case 'Large': return 1.3;
    }
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-dark-900/60 z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-dark-900 shadow-2xl z-50 flex flex-col border-l border-gray-100"
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-2xl font-serif font-semibold flex items-center gap-2">
                <ShoppingBag className="text-primary-600" />
                Your Order
              </h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
                  <ShoppingBag className="w-16 h-16 opacity-20" />
                  <p>Your cart is empty</p>
                  <button
                    onClick={() => { setIsCartOpen(false); navigate('/menu'); }}
                    className="px-6 py-2 bg-primary-600 text-white rounded-full font-medium hover:bg-primary-700 transition-colors"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                items.map((item) => {
                  const itemPrice = item.pizza.price * getPriceMultiplier(item.size);
                  return (
                    <div key={`${item.pizza.id}-${item.size}`} className="flex gap-4">
                      <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                        <img src={item.pizza.image} alt={item.pizza.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold text-dark-800">{item.pizza.name}</h3>
                            <p className="text-sm text-gray-500">{item.size} Size</p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.pizza.id, item.size)}
                            className="text-gray-400 hover:text-primary-600"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-3 bg-gray-100 rounded-full px-2 py-1">
                            <button
                              onClick={() => updateQuantity(item.pizza.id, item.size, item.quantity - 1)}
                              className="w-6 h-6 flex items-center justify-center bg-white rounded-full shadow-sm hover:text-primary-600"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.pizza.id, item.size, item.quantity + 1)}
                              className="w-6 h-6 flex items-center justify-center bg-white rounded-full shadow-sm hover:text-primary-600"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-semibold text-primary-600">
                            ${(itemPrice * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 bg-gray-50 border-t border-gray-100">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="text-lg font-semibold">${cartTotal.toFixed(2)}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-full font-medium text-lg transition-colors flex justify-center items-center gap-2"
                >
                  Checkout Now <span className="text-primary-200">|</span> ${(cartTotal).toFixed(2)}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
