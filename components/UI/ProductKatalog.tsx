"use client";

import { useEffect, useState } from "react";
import { getAllProducts, Product } from "@/lib/api/GetSemuaProduct";
import { ProductCard } from "@/components/UI/ProductCard";
import { useSearchParams } from "next/navigation";

export function ProductKatalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.toLowerCase() || "";

  useEffect(() => {
    async function load() {
      try {
        const data = await getAllProducts();
        setProducts(data);
      } catch (err) {
        console.error("Gagal load produk:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(query) || 
    p.description.toLowerCase().includes(query)
  );

  if (loading) return (
    <div className="flex h-64 items-center justify-center font-bold italic text-primary animate-pulse text-xl">
      LOADING NINDYASTORE...
    </div>
  );

  return (
    <div className="space-y-8 p-4">
      <div className="border-l-4 border-primary pl-4">
        <h1 className="text-3xl font-black italic uppercase tracking-tighter text-foreground">
          Katalog Produk
        </h1>
        <p className="text-muted-foreground text-sm mt-1">Jelajahi berbagai pilihan produk terbaik kami</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-24 border border-dashed border-border rounded-[2rem] bg-card/50">
          <p className="text-muted-foreground font-medium">
            Produk <span className="text-primary font-bold italic">"{query}"</span> tidak ditemukan.
          </p>
        </div>
      )}
    </div>
  );
}