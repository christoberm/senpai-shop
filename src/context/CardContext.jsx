import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const storedCard = localStorage.getItem("card");
    return storedCard ? JSON.parse(storedCard) : [];
  });

  useEffect(() => {
    localStorage.setItem("card", JSON.stringify(cart))
  }, [cart]);

  const addToCart = (product) =>{
    setCart((prev) =>[...prev, {...product, quantity: 1}]);
  };

  const removeFromCart = (id) =>{
    setCart((prev) =>prev.filter((item) => item.id !== id));
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
