import React, { useState, useContext, createContext, useEffect } from 'react';

export const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart debe ser usado dentro de un CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("carrito_completo");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  
  useEffect(() => {
    localStorage.setItem("carrito_completo", JSON.stringify(cart));
  }, [cart]);

  
  const addToCart = (product, quantity) => {
  
    const itemInCart = cart.find(item => item.id === product.id);
    
    if (itemInCart) {
  
      const updatedCart = cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
      setCart(updatedCart);
    } else {
      
      setCart(prevCart => [...prevCart, { ...product, quantity }]);
    }
  };

  
  const clearCart = () => {
    setCart([]);
  };

  
  const eliminarProducto = (id) => {
    
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  
  const getCartQuantity = () => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  };

  
  const getCartTotal = () => {
    return cart.reduce((acc, item) => acc + item.precio * item.quantity, 0);
  };

  
  return (
    <CartContext.Provider value={{ cart, addToCart, clearCart, eliminarProducto, getCartQuantity, getCartTotal }}>
      {children} 
    </CartContext.Provider>
  );
};