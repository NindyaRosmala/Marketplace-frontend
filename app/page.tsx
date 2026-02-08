"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/UI/Button";
import { Sparkles, LogIn, UserPlus } from "lucide-react";

export default function MainPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex items-center justify-center bg-background p-4">
      {/* Card dibuat lebih ramping dengan max-w-md */}
      <div className="text-center max-w-md w-full p-8 rounded-[1.5rem] bg-card shadow-sm border border-border">
        
        {/* Ikon diperkecil agar proporsional */}
        <div className="flex justify-center mb-5">
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>

        {/* Ukuran teks diturunkan sedikit agar lebih rapi */}
        <h1 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight text-foreground">
          Welcome to<br />
          <span className="text-primary font-extrabold">Marketplace</span>
        </h1>

        <p className="text-muted-foreground text-sm md:text-base mb-8 px-4">
          Sign in, pick your role, and start exploring.
        </p>

        {/* Ukuran tombol lebih standar (px-6 py-2) */}
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Button
            onClick={() => router.push("/sign-in")}
            className="px-6 py-2.5 rounded-lg font-medium flex items-center justify-center gap-2"
          >
            <LogIn className="w-4 h-4" />
            Sign In
          </Button>

          <Button
            onClick={() => router.push("/sign-up")}
            variant="outline"
            className="px-6 py-2.5 rounded-lg font-medium border-primary text-primary hover:bg-primary/5 flex items-center justify-center gap-2"
          >
            <UserPlus className="w-4 h-4" />
            Sign Up
          </Button>
        </div>
      </div>
    </main>
  );
}