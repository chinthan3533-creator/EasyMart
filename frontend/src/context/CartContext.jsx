import { createContext, useContext, useEffect, useMemo, useState } from "react";
import API from "../api/axios";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);

  const fetchCart = async () => {
    if (!user) {
      setCart({ items: [] });
      return;
    }

    setLoading(true);
    try {
      const { data } = await API.get("/cart");
      setCart(data);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    const { data } = await API.post("/cart", { productId, quantity });
    setCart(data);
  };

  const updateQuantity = async (productId, quantity) => {
    const { data } = await API.put(`/cart/${productId}`, { quantity });
    setCart(data);
  };

  const removeFromCart = async (productId) => {
    const { data } = await API.delete(`/cart/${productId}`);
    setCart(data);
  };

  useEffect(() => {
    fetchCart();
  }, [user]);

  const cartCount = cart.items.reduce((total, item) => total + item.quantity, 0);

  const value = useMemo(
    () => ({
      cart,
      cartCount,
      loading,
      fetchCart,
      addToCart,
      updateQuantity,
      removeFromCart
    }),
    [cart, cartCount, loading]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
