import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const StoreContext = createContext(null);

const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => load('elora-cart', []));
  const [wishlist, setWishlist] = useState(() => load('elora-wishlist', []));
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try { localStorage.setItem('elora-cart', JSON.stringify(cart)); } catch { /* storage full */ }
  }, [cart]);
  useEffect(() => {
    try { localStorage.setItem('elora-wishlist', JSON.stringify(wishlist)); } catch { /* storage full */ }
  }, [wishlist]);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast(null), 2600);
  };

  const addToCart = (product, size, color) => {
    setCart((prev) => {
      const key = `${product.id}-${size}-${color}`;
      const existing = prev.find((l) => l.key === key);
      if (existing) {
        return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l));
      }
      return [...prev, {
        key,
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        size,
        color,
        qty: 1,
      }];
    });
    showToast(`${product.name} added to your bag`);
  };

  const removeFromCart = (key) => setCart((prev) => prev.filter((l) => l.key !== key));
  const updateQty = (key, delta) =>
    setCart((prev) =>
      prev
        .map((l) => (l.key === key ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0)
    );

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
      return exists ? prev.filter((p) => p.id !== product.id) : [...prev, { id: product.id, name: product.name, price: product.price, image: product.images[0] }];
    });
  };

  const cartCount = cart.reduce((s, l) => s + l.qty, 0);
  const cartTotal = cart.reduce((s, l) => s + l.qty * l.price, 0);

  const value = useMemo(
    () => ({
      cart, wishlist, cartOpen, toast, cartCount, cartTotal,
      setCartOpen, addToCart, removeFromCart, updateQty, toggleWishlist, showToast,
    }),
    [cart, wishlist, cartOpen, toast, cartCount, cartTotal]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
};