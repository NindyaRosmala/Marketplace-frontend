"use client";

import { useState, useEffect, useContext } from "react";
import { getAllProducts } from "@/lib/api/GetSemuaProduct";
import { ProductCard } from "@/components/UI/ProductCard";
import { AddProductDrawer } from "@/components/UI/AddProductsDrawer";
import { SearchContext } from "@/context/SearchContext";
import { Button } from "@/components/UI/Button";
import { Plus } from "lucide-react";

export default function SellerDashboard() {
  const [products, setProducts] = useState<any[]>([]);
  const { search } = useContext(SearchContext);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const loadData = () => {
    getAllProducts().then(setProducts);
  };

  useEffect(() => {
    loadData();
  }, []);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center bg-gray-50 p-6 rounded-lg border border-gray-200">
        <div>
          <h1 className="text-lg font-medium text-gray-800">Dashboard Seller</h1>
          <p className="text-xs text-gray-500">Kelola stok produk anda</p>
        </div>

        <Button 
          onClick={() => setIsDrawerOpen(true)}
          className="bg-blue-600 text-white h-10 px-4 rounded-md text-sm font-normal flex items-center gap-2"
        >
          <Plus size={16} />
          Tambah Produk
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {filtered.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>

      <AddProductDrawer 
        open={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        onSuccess={loadData} 
      />
    </div>
  );
}