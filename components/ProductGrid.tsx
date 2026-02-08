"use client";

import { useEffect, useState, useContext } from "react";
import { getAllProducts } from "@/lib/api/GetSemuaProduct";
import { ProductCard } from "@/components/UI/ProductCard";
import { SearchContext } from "@/context/SearchContext";

export function ProductGrid() {
    const [products, setProducts] = useState<any[]>([]);
    const { search } = useContext(SearchContext);

    useEffect(() => {
        getAllProducts().then(setProducts);
    }, []);

    const filtered = products.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {filtered.map((p) => (
            <ProductCard key={p._id} product={p} />
            ))}
        </div>

        {filtered.length === 0 && (
            <div className="text-center py-10">
            <p className="text-xs text-gray-500">Produk tidak ditemukan...</p>
            </div>
        )}
        </div>
    );
    }
