"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Product } from "@/lib/api/GetSemuaProduct";

interface CheckoutItem {
  product: Product;
  qty: number;
}

interface CheckoutContextType {
  checkoutItems: CheckoutItem[];
  addToCheckout: (product: Product, qty: number) => void;
  removeFromCheckout: (productId: string) => void;
  clearCheckout: () => void;
}

const CheckoutContext = createContext<CheckoutContextType | undefined>(undefined);

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [checkoutItems, setCheckoutItems] = useState<CheckoutItem[]>([]);

  const addToCheckout = (product: Product, qty: number) => {
    setCheckoutItems(prev => {
      const existing = prev.find(item => item.product._id === product._id);
      if (existing) {
        return prev.map(item =>
          item.product._id === product._id
            ? { ...item, qty: item.qty + qty }
            : item
        );
      } else {
        return [...prev, { product, qty }];
      }
    });
  };

  const removeFromCheckout = (productId: string) => {
    setCheckoutItems(prev => prev.filter(item => item.product._id !== productId));
  };

  const clearCheckout = () => setCheckoutItems([]);

  return (
    <CheckoutContext.Provider
      value={{ checkoutItems, addToCheckout, removeFromCheckout, clearCheckout }}
    >
      {children}
    </CheckoutContext.Provider>
  );
}

export const useCheckout = () => {
  const context = useContext(CheckoutContext);
  if (!context) throw new Error("useCheckout must be used inside CheckoutProvider");
  return context;
};
