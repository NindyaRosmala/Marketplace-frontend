"use client";
import { useProducts } from "@/context/ProductContext";
import { ProductCard } from "@/components/UI/ProductCard";
import { useSearchParams } from "next/navigation";
import { Product } from "@/lib/api/GetSemuaProduct";

export function ProductKatalog() {
  const { products } = useProducts(); // ambil langsung dari context
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.toLowerCase() || "";

  const filteredProducts = products.filter((p: Product) =>
    p.name.toLowerCase().includes(query) ||
    p.description.toLowerCase().includes(query)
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
        {filteredProducts.map((p: Product) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-24 border border-dashed border-border rounded-[2rem] bg-card/50">
          <p className="text-muted-foreground font-medium">
            Memuat Produk...
          </p>
        </div>
      )}
    </div>
  );
}
