"use client";

import { useEffect, useState, useContext } from "react";
import { getAllProducts } from "@/lib/api/GetSemuaProduct";
import { ProductCard } from "@/components/UI/ProductCard";
import { SearchContext } from "@/context/SearchContext";

export default function BuyerDashboard() {
  const [products, setProducts] = useState<any[]>([]);
  const { search } = useContext(SearchContext);

  useEffect(() => {
    getAllProducts().then(setProducts);
  }, []);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="border-l-2 border-gray-300 pl-3">
        <h1 className="text-lg font-medium text-gray-800">Dashboard Buyer</h1>
        <p className="text-xs text-gray-500">Daftar produk tersedia di NindyaStore</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {filtered.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </div>
  );
}