"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Drawer } from "./Drawer";
import { Input } from "./Input";
import { Button } from "./Button";
import { createProduct } from "@/lib/api/CreateProduct";
import { PackagePlus } from "lucide-react";
import { useProducts } from "@/context/ProductContext";

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AddProductDrawer({ open, onClose, onSuccess }: Props) {
  const router = useRouter();
  const { products, setProducts } = useProducts();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState<number | "">("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const newProduct = await createProduct({
        name,
        description,
        quantity: Number(quantity),
      });

      // update global state products
      setProducts([...products, newProduct]);

      alert("Produk berhasil ditambahkan!");
      onSuccess();
      onClose();

      // langsung navigasi ke halaman detail produk baru
      router.push(`/products/${newProduct._id}`);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Drawer open={open} onClose={onClose} title="Tambah Produk Baru">
      <div className="space-y-8">
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wide font-semibold text-foreground">
            Nama Produk
          </label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Sepatu Sneakers"
            className="h-11 rounded-xl bg-background border border-border focus:ring-2 focus:ring-primary focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wide font-semibold text-foreground">
            Deskripsi Produk
          </label>
          <Input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Jelaskan detail produkmu..."
            className="h-11 rounded-xl bg-background border border-border focus:ring-2 focus:ring-primary focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wide font-semibold text-foreground">
            Jumlah Stok
          </label>
          <Input
            type="number"
            value={quantity}
            onChange={(e) =>
              setQuantity(e.target.value === "" ? "" : Number(e.target.value))
            }
            placeholder="0"
            className="h-11 rounded-xl bg-background border border-border focus:ring-2 focus:ring-primary focus:outline-none"
          />
        </div>

        <Button
          onClick={handleSubmit}
          disabled={loading || !name || !description}
          className="w-full h-14 rounded-2xl font-black italic flex items-center justify-center gap-3 bg-primary text-primary-foreground shadow-md hover:bg-primary/90 active:scale-[0.98] transition"
        >
          <PackagePlus className="h-5 w-5" />
          {loading ? "MENYIMPAN..." : "SIMPAN PRODUK"}
        </Button>
      </div>
    </Drawer>
  );
}
