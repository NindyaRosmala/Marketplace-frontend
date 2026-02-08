"use client";

import { ProductGrid } from "@/components/ProductGrid";
import { useUser } from "@/context/UserContext";
import { Button } from "@/components/UI/Button";
import { Plus } from "lucide-react";
import { AddProductDrawer } from "@/components/UI/AddProductsDrawer";
import { useState } from "react";

export default function KatalogPage() {
  const { type } = useUser();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Katalog Produk</h1>

        {/* Tombol tambah produk hanya untuk seller */}
        {type === "seller" && (
          <Button
            onClick={() => setIsDrawerOpen(true)}
            className="bg-blue-600 text-white h-10 px-4 rounded-md text-sm font-normal flex items-center gap-2"
          >
            <Plus size={16} /> Tambah Produk
          </Button>
        )}
      </div>

      <ProductGrid />

      {/* Drawer hanya untuk seller */}
      {type === "seller" && (
        <AddProductDrawer
          open={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          onSuccess={() => window.location.reload()} // atau panggil refresh state
        />
      )}
    </div>
  );
}
