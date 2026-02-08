"use client";
import { Card } from "@/components/UI/Card";
import { Button } from "@/components/UI/Button";
import { useState } from "react";
import { ShoppingCart, Plus, Minus } from "lucide-react";
import { useRouter } from "next/navigation";


export function ProductCard({ product }: any) {
  const [qty, setQty] = useState(1);
  const router = useRouter();


  return (
    // 'flex flex-col h-full' memastikan kartu memiliki tinggi yang sama dan konten bisa didorong ke bawah
    <Card className="p-4 shadow-sm bg-card flex flex-col h-full rounded-[1.5rem] border border-border">
      {/* Container Gambar */}
      <Card className="overflow-hidden shadow-none border-none bg-muted rounded-2xl flex-shrink-0">
        <div className="h-40 flex items-center justify-center text-xs text-muted-foreground uppercase font-bold italic">
          Gambar Produk
        </div>
      </Card>

      {/* Bagian Konten Teks: 'flex-1' akan mengambil ruang kosong agar tombol terdorong ke bawah */}
      <div className="mt-4 flex flex-col flex-1">
        <h2 className="font-bold text-foreground text-sm uppercase italic line-clamp-1">
          {product.name}
        </h2>
        <p className="text-[11px] text-muted-foreground line-clamp-2 mt-1 leading-relaxed">
          {product.description}
        </p>

        {/* mt-auto memastikan bagian harga dan tombol selalu menempel di bawah kartu */}
        <div className="mt-auto pt-4 space-y-3">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-primary italic">Stok: {product.quantity}</span>
            
          </div>

          <Button
            onClick={() => router.push(`/products/${product._id}`)}
            className="w-full flex gap-2 bg-[#E26643] hover:bg-[#E26643]/90 text-white rounded-xl py-5 font-bold shadow-sm transition-transform active:scale-95"
          >
            Detail
          </Button>

        </div>
      </div>
    </Card>
  );
}