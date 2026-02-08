"use client";

import { useState } from "react";
import { Drawer } from "./Drawer";
import { Input } from "./Input";
import { Button } from "./Button";
import { createProduct } from "@/lib/api/CreateProduct";
import { PackagePlus } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void; // Untuk refresh katalog setelah tambah data
}

export function AddProductDrawer({ open, onClose, onSuccess }: Props) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await createProduct({ 
        name, 
        description, 
        quantity: Number(quantity) 
      });
      alert("Produk NindyaStore berhasil ditambahkan!");
      onSuccess(); // Memanggil refresh data
      onClose();   // Tutup drawer
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Drawer open={open} onClose={onClose} title="Input Produk Baru">
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-bold italic">Nama Produk</label>
          <Input 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="Contoh: Sepatu Sneakers" 
            className="rounded-xl bg-muted/30 border-none"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold italic">Deskripsi</label>
          <Input 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            placeholder="Jelaskan detail produkmu..." 
            className="rounded-xl bg-muted/30 border-none"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold italic">Jumlah Stok</label>
          <Input 
            type="number" 
            value={quantity} 
            onChange={(e) => setQuantity(Number(e.target.value))} 
            className="rounded-xl bg-muted/30 border-none"
          />
        </div>
        
        <Button 
          onClick={handleSubmit} 
          disabled={loading}
          className="w-full py-7 rounded-2xl font-black italic bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 gap-2 mt-4"
        >
          <PackagePlus className="h-5 w-5" />
          {loading ? "MENYIMPAN..." : "SIMPAN PRODUK"}
        </Button>
      </div>
    </Drawer>
  );
}