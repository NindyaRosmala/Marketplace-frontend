"use client";

import { useCheckout } from "@/context/CheckoutContext";
import { Button } from "@/components/UI/Button";
import { Trash } from "lucide-react";

export default function CheckoutPage() {
    const { checkoutItems, removeFromCheckout, clearCheckout } = useCheckout();

    if (checkoutItems.length === 0) {
        return (
        <div className="flex flex-col items-center justify-center h-full p-10 text-center text-muted-foreground">
            <p className="text-lg">Keranjang kosong</p>
            <p className="mt-2 text-sm">Tambahkan produk ke checkout untuk melihat di sini.</p>
        </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-6 space-y-8">
        <h1 className="text-3xl font-black italic text-center mb-6">Checkout</h1>

        <div className="space-y-4">
            {checkoutItems.map(({ product, qty }) => (
            <div
                key={product._id}
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center border rounded-xl border-border p-4 bg-card shadow hover:shadow-md transition-shadow"
            >
                <div className="flex-1">
                <p className="font-bold text-lg">{product.name}</p>
                <p className="text-sm text-muted-foreground mt-1">
                    Qty: <span className="font-semibold">{qty}</span> | Stok: <span className="font-semibold">{product.quantity}</span>
                </p>
                </div>

                <Button
                variant="destructive"
                onClick={() => removeFromCheckout(product._id)}
                className="mt-3 sm:mt-0 bg-red-600 hover:bg-red-700 text-white rounded-xl py-2 px-4 flex gap-2 items-center"
                >
                <Trash size={16} />
                Hapus
                </Button>
            </div>
            ))}
        </div>

        <Button
            onClick={() => {
            alert("Checkout berhasil!");
            clearCheckout();
            }}
            className="w-full mt-6 bg-[#E26643] hover:bg-[#E26643]/90 text-white rounded-xl py-4 font-bold shadow-md transition-transform active:scale-95"
        >
            Bayar Sekarang
        </Button>
        </div>
    );
    }
