
import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface CartVariant {
  style?: string;
  size?: string;
}

export interface CartItem {
  id: string; // Unique ID for the cart entry (to handle same product with different variants)
  productId: string;
  quantity: number;
  variant?: CartVariant;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (productId: string, quantity: number, variant?: CartVariant) => void;
  removeFromCart: (cartId: string) => void;
  clearCart: () => void; // New
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (productId: string, quantity: number, variant?: CartVariant) => {
    setCartItems(prev => {
      // Check if exact same item (product + variant) exists
      const existingItemIndex = prev.findIndex(item => 
        item.productId === productId && 
        JSON.stringify(item.variant) === JSON.stringify(variant)
      );

      if (existingItemIndex > -1) {
        // Update quantity of existing item
        const newItems = [...prev];
        newItems[existingItemIndex].quantity += quantity;
        return newItems;
      }

      // Add new item with unique ID
      const newItem: CartItem = {
        id: Math.random().toString(36).substr(2, 9),
        productId,
        quantity,
        variant
      };
      return [...prev, newItem];
    });
  };

  const removeFromCart = (cartId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== cartId));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // Calculate total items count
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, cartCount }}>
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
