
import React, { useState, useContext, createContext, useEffect } from "react";

export const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("carrito_completo");
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Error al recuperar el carrito:", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("carrito_completo", JSON.stringify(cart));
  }, [cart]);

  // Priorizar el ID real de Firestore.
  const getId = (item) =>
    (item?.firebaseId || item?.id || "0").toString();

  const addToCart = (product, quantity) => {
    const idUnificado = getId(product);

    setCart((prev) => {
      const existe = prev.find(
        (item) => getId(item) === idUnificado
      );

      if (existe) {
        return prev.map((item) =>
          getId(item) === idUnificado
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...prev, { ...product, quantity }];
    });
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;

    setCart((prev) =>
      prev.map((item) =>
        getId(item) === id.toString()
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const eliminarProducto = (id) => {
    setCart((prev) =>
      prev.filter((item) => getId(item) !== id.toString())
    );
  };

  const getCartQuantity = () =>
    cart.reduce((acc, item) => acc + item.quantity, 0);

  const getCartTotal = () =>
    cart.reduce((acc, item) => acc + item.precio * item.quantity, 0);

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        eliminarProducto,
        updateQuantity,
        getCartTotal,
        getCartQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
