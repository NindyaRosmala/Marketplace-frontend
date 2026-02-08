"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser, RegisterData } from "@/lib/api/register";
import { loginUser } from "@/lib/api/login";
import { Button } from "@/components/UI/Button";
import { UserPlus } from "lucide-react";

export default function SignUpPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<RegisterData["role"]>("buyer");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setError(null);
    setLoading(true);

    const cleanUsername = username.trim();
    const cleanEmail = email.trim();
    const cleanPassword = password.trim();

    // 1. Validasi lokal
    if (!cleanUsername || !cleanEmail || !cleanPassword) {
      setError("Semua kolom harus diisi!");
      setLoading(false);
      return;
    }

    try {
      // 2. Proses Register (Kirim 4 data: uname, email, pass, role)
      await registerUser({
        username: cleanUsername,
        email: cleanEmail,
        password: cleanPassword, // Dikirim sebagai String untuk enkripsi BE
        role: role
      });

      // 3. Notifikasi Berhasil
      alert("Akun berhasil ditambahkan! Menghubungkan ke dashboard...");

      // 4. Proses Auto Login (Kirim 3 data: uname, pass, role)
      const loginResponse = await loginUser({ 
        username: cleanUsername, 
        password: cleanPassword,
        role: role 
      });
      
      // 5. Simpan Session
      localStorage.setItem("token", loginResponse.token);
      localStorage.setItem("role", loginResponse.user.role);

      // 6. Redirect otomatis berdasarkan role
      router.push(loginResponse.user.role === "buyer" ? "/dashboard/buyer" : "/dashboard/seller");
      
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 text-center">
      <div className="w-full max-w-sm p-8 rounded-[1.5rem] bg-card border border-border shadow-sm">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-foreground">Sign Up</h1>
          <p className="text-sm text-muted-foreground mt-1 text-primary">Daftar akun baru di Marketplace</p>
        </div>

        <div className="flex flex-col gap-4 text-left">
          <input 
            className="w-full border border-input bg-background p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            placeholder="Username" 
          />
          <input 
            className="w-full border border-input bg-background p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="Email" 
            type="email"
          />
          <input 
            className="w-full border border-input bg-background p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="Password" 
          />
          <select 
            className="w-full border border-input bg-background p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer"
            value={role} 
            onChange={(e) => setRole(e.target.value as RegisterData["role"])}
          >
            <option value="buyer">Buyer (Pembeli)</option>
            <option value="seller">Seller (Penjual)</option>
          </select>
          
          {error && <p className="text-red-500 text-xs font-medium text-center p-2 bg-red-50 rounded-lg">{error}</p>}

          <Button 
            className="w-full py-6 rounded-xl font-bold flex gap-2 mt-2 bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={handleRegister} 
            disabled={loading}
          >
            <UserPlus className="w-4 h-4" />
            {loading ? "Registering..." : "Sign Up"}
          </Button>
        </div>
      </div>
    </div>
  );
}