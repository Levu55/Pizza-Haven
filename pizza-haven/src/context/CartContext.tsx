import React, { createContext, useContext, useState, useMemo } from 'react';
import { Pizza } from '../data';

export interface CartItem {
  pizza: Pizza;
  quantity: number;
  size: 'Small' | 'Medium' | 'Large';
}

interface CartContextType {
  items: CartItem[];
  addToCart: (pizza: Pizza, size?: 'Small' | 'Medium' | 'Large', quantity?: number) => void;
  removeFromCart: (pizzaId: string, size: 'Small' | 'Medium' | 'Large') => void;
  updateQuantity: (pizzaId: string, size: 'Small' | 'Medium' | 'Large', quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (pizza: Pizza, size: 'Small' | 'Medium' | 'Large' = 'Medium', quantity: number = 1) => {
    setItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex((i) => i.pizza.id === pizza.id && i.size === size);
      if (existingItemIndex >= 0) {
        const newItems = [...prevItems];
        newItems[existingItemIndex].quantity += quantity;
        return newItems;
      }
      return [...prevItems, { pizza, size, quantity }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (pizzaId: string, size: 'Small' | 'Medium' | 'Large') => {
    setItems((prevItems) => prevItems.filter((i) => !(i.pizza.id === pizzaId && i.size === size)));
  };

  const updateQuantity = (pizzaId: string, size: 'Small' | 'Medium' | 'Large', quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(pizzaId, size);
      return;
    }
    setItems((prevItems) =>
      prevItems.map((i) => (i.pizza.id === pizzaId && i.size === size ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const getPriceMultiplier = (size: 'Small' | 'Medium' | 'Large') => {
    switch (size) {
      case 'Small': return 0.8;
      case 'Medium': return 1;
      case 'Large': return 1.3;
    }
  };

  const cartTotal = useMemo(() => {
    return items.reduce((total, item) => {
      const itemPrice = item.pizza.price * getPriceMultiplier(item.size);
      return total + itemPrice * item.quantity;
    }, 0);
  }, [items]);

  const cartCount = useMemo(() => {
    return items.reduce((count, item) => count + item.quantity, 0);
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
