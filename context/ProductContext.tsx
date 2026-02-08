"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import { Product } from "@/lib/api/GetSemuaProduct";

interface ProductContextType {
    products: Product[];
    setProducts: (products: Product[]) => void;
    }

    const ProductContext = createContext<ProductContextType | undefined>(undefined);

    export function ProductProvider({ children }: { children: ReactNode }) {
    const [products, setProducts] = useState<Product[]>([]);

    return (
        <ProductContext.Provider value={{ products, setProducts }}>
        {children}
        </ProductContext.Provider>
    );
    }

    export const useProducts = () => {
    const context = useContext(ProductContext);
    if (!context) throw new Error("useProducts must be used inside ProductProvider");
    return context;
    };
