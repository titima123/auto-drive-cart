import { useState, useCallback } from "react";
import { Car } from "@/data/cars";

export interface CartItem {
  car: Car;
  quantity: number;
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const addToCart = useCallback((car: Car) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.car.id === car.id);
      if (existing) {
        return prev.map((i) =>
          i.car.id === car.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { car, quantity: 1 }];
    });
    setIsOpen(true);
  }, []);

  const removeFromCart = useCallback((carId: number) => {
    setItems((prev) => prev.filter((i) => i.car.id !== carId));
  }, []);

  const updateQuantity = useCallback((carId: number, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.car.id !== carId));
    } else {
      setItems((prev) =>
        prev.map((i) => (i.car.id === carId ? { ...i, quantity } : i))
      );
    }
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const total = items.reduce((sum, i) => sum + i.car.price * i.quantity, 0);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return {
    items,
    isOpen,
    setIsOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    total,
    count,
  };
}
