"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser, LoginData } from "@/lib/api/login";
import { Button } from "@/components/UI/Button";
import { LogIn } from "lucide-react";

export default function SignInPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  // 1. TAMBAHKAN STATE ROLE DISINI
  const [role, setRole] = useState<"buyer" | "seller">("buyer"); 
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      // 2. MASUKKAN ROLE KE DALAM DATA (Ini yang bikin error merah tadi)
      const data: LoginData = { 
        username: username.trim(), 
        password: password.trim(),
        role: role 
      };
      
      const response = await loginUser(data);
      localStorage.setItem("token", response.token);
      localStorage.setItem("role", response.user.role);

      router.push(response.user.role === "buyer" ? "/dashboard/buyer" : "/dashboard/seller");
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm p-8 rounded-[1.5rem] bg-card border border-border shadow-sm">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-foreground">Sign In</h1>
          <p className="text-sm text-muted-foreground mt-1 text-primary">Masuk ke akun Marketplace kamu</p>
        </div>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            className="w-full border border-input bg-background p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            required
          />
          <input
            className="w-full border border-input bg-background p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
          />

          {/* 3. TAMBAHKAN DROPDOWN ROLE AGAR USER BISA PILIH */}
          <select 
            className="w-full border border-input bg-background p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer"
            value={role} 
            onChange={(e) => setRole(e.target.value as "buyer" | "seller")}
          >
            <option value="buyer">Buyer (Pembeli)</option>
            <option value="seller">Seller (Penjual)</option>
          </select>

          {error && <p className="text-red-500 text-xs font-medium bg-red-50 p-2 rounded-lg text-center">{error}</p>}
          
          <Button type="submit" className="w-full py-6 rounded-xl font-bold flex gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
            <LogIn className="w-4 h-4" />
            Sign In
          </Button>
        </form>
      </div>
    </div>
  );
}