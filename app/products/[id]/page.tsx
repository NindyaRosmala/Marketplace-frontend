"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useProducts } from "@/context/ProductContext";
import { useUser } from "@/context/UserContext";
import { useCheckout } from "@/context/CheckoutContext";
import { getAllProducts } from "@/lib/api/GetSemuaProduct";
import { Plus, Minus, ShoppingCart, Trash } from "lucide-react";
import { Button } from "@/components/UI/Button";

export default function ProductDetailPage() {
    const { id } = useParams();
    const router = useRouter();
    const { type, setType } = useUser();
    const { products, setProducts } = useProducts();
    const { addToCheckout } = useCheckout();
    const [qty, setQty] = useState(1);
    const [hydrated, setHydrated] = useState(false);

    // hydrate client
    useEffect(() => setHydrated(true), []);

    // ambil role dari localStorage kalau belum ada
    useEffect(() => {
        if (!type) {
        const savedType = localStorage.getItem("role") as "buyer" | "seller" | null;
        if (savedType) setType(savedType);
        }
    }, [type, setType]);

    // fallback fetch produk kalau belum ada
    useEffect(() => {
        if (!products.find((p) => p._id === id)) {
        getAllProducts().then(setProducts);
        }
    }, [id, products, setProducts]);

    if (!hydrated || !type) return null;

    const product = products.find((p) => p._id === id);
    if (!product) {
        return (
        <div className="p-10 text-center">
            <p className="text-muted-foreground">Produk tidak ditemukan</p>
            <button onClick={() => router.back()} className="mt-4 underline">
            Kembali
            </button>
        </div>
        );
    }

    const handleDelete = async () => {
        if (!confirm(`Apakah Anda yakin ingin menghapus "${product.name}"?`)) return;
        try {
        const token = localStorage.getItem("token");
        const res = await fetch(
            `https://marketplace-backend-l6qqrg.fly.dev/api/products/${product._id}`,
            {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            }
        );

        if (!res.ok) throw new Error("Gagal menghapus produk!");

        alert("Produk berhasil dihapus!");
        setProducts(products.filter((p) => p._id !== product._id));
        router.push("/dashboard/seller");
        } catch (err) {
        alert(err instanceof Error ? err.message : "Terjadi kesalahan");
        }
    };

    const handleCheckout = () => {
        addToCheckout(product, qty);
        alert(`${qty} item "${product.name}" berhasil ditambahkan ke checkout!`);
        router.push("/checkout");
    };

    return (
        <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div className="h-64 bg-muted rounded-2xl flex items-center justify-center italic">
            Gambar Produk
        </div>

        <h1 className="text-3xl font-black italic">{product.name}</h1>
        <p className="text-muted-foreground">{product.description}</p>

        <div className="flex justify-between text-sm font-bold">
            <span>Seller: {product.seller}</span>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-border">
            <div className="flex items-center gap-3 bg-secondary px-3 py-2 rounded-full border border-border">
            <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="hover:text-primary transition-colors"
            >
                <Minus size={16} />
            </button>

            <span className="font-bold w-6 text-center">{qty}</span>

            <button
                onClick={() => setQty((q) => Math.min(product.quantity, q + 1))}
                className="hover:text-primary transition-colors"
            >
                <Plus size={16} />
            </button>
            </div>

            <span className="text-sm text-muted-foreground">
            Stok tersedia: <b>{product.quantity}</b>
            </span>
        </div>

        {type === "buyer" ? (
            <Button onClick={handleCheckout} className="w-full mt-6 flex gap-2 bg-[#E26643] hover:bg-[#E26643]/90 text-white rounded-xl py-6 font-bold shadow-sm transition-transform active:scale-95">
            <ShoppingCart size={18} />
            Checkout
            </Button>
        ) : (
            <Button onClick={handleDelete} variant="destructive" className="w-full mt-6 flex gap-2 bg-red-600 hover:bg-red-700 text-white rounded-xl py-6 font-bold shadow-sm transition-transform active:scale-95">
            <Trash size={18} />
            Hapus Produk
            </Button>
        )}
        </div>
    );
    }
