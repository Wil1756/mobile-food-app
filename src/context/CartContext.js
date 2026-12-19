import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';

const CartContext = createContext(null);

const lineKey = (restaurantId, dishName) => `${restaurantId}::${dishName}`;

// Points: 1 point per UGX 1,000 spent. 1 point = UGX 100 off.
export const POINT_VALUE_UGX = 100;

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [points, setPoints] = useState(0);
  const [lastOrder, setLastOrder] = useState(null);

  const addItem = useCallback((business, dish) => {
    const key = lineKey(business.id, dish.name);
    setItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          restaurantId: business.id,
          restaurantName: business.name,
          deliveryFee: business.deliveryFee || 0,
          deliveryTime: business.deliveryTime || '25–35 min',
          district: business.district,
          name: dish.name,
          price: dish.price,
          image: dish.image,
          qty: 1,
        },
      ];
    });
  }, []);

  const setQty = useCallback((key, qty) => {
    setItems((prev) => {
      if (qty <= 0) return prev.filter((item) => item.key !== key);
      return prev.map((item) => (item.key === key ? { ...item, qty } : item));
    });
  }, []);

  const removeItem = useCallback((key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const countFor = useCallback(
    (restaurantId, dishName) => {
      const key = lineKey(restaurantId, dishName);
      const found = items.find((item) => item.key === key);
      return found ? found.qty : 0;
    },
    [items]
  );

  const totals = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = items.reduce((sum, item) => sum + item.qty * item.price, 0);
    const fees = new Map();
    items.forEach((item) => fees.set(item.restaurantId, item.deliveryFee));
    const deliveryFee = Array.from(fees.values()).reduce((sum, fee) => sum + fee, 0);
    return { itemCount, subtotal, deliveryFee, total: subtotal + deliveryFee };
  }, [items]);

  const placeOrder = useCallback(
    ({ name, phone, address, mode, redeemPoints = 0 }) => {
      const { subtotal, deliveryFee, itemCount } = totals;
      const delivery = mode === 'pickup' ? 0 : deliveryFee;
      const beforeDiscount = subtotal + delivery;
      const redeem = Math.max(
        0,
        Math.min(points, redeemPoints, Math.floor(beforeDiscount / POINT_VALUE_UGX))
      );
      const discount = redeem * POINT_VALUE_UGX;
      const grandTotal = beforeDiscount - discount;
      const earned = Math.floor(grandTotal / 1000);
      const orderNumber = `NJ-${Math.floor(100000 + Math.random() * 900000)}`;
      const order = {
        orderNumber,
        items,
        itemCount,
        subtotal,
        deliveryFee: delivery,
        discount,
        redeemed: redeem,
        total: grandTotal,
        earned,
        customer: { name, phone, address, mode },
        placedAt: new Date().toISOString(),
      };
      setPoints((prev) => prev - redeem + earned);
      setLastOrder(order);
      setItems([]);
      return order;
    },
    [totals, items, points]
  );

  const value = useMemo(
    () => ({
      items,
      points,
      lastOrder,
      addItem,
      setQty,
      removeItem,
      clearCart,
      countFor,
      totals,
      placeOrder,
    }),
    [items, points, lastOrder, addItem, setQty, removeItem, clearCart, countFor, totals, placeOrder]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
