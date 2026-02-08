const BASE_URL = "https://marketplace-backend-l6qqrg.fly.dev/api/auth/login";

export interface LoginData {
  username: string;
  password: string;
  role: "buyer" | "seller"; // Ditambahkan sesuai info terbaru backend
}

export interface LoginResponse {
  token: string;
  user: {
    username: string;
    email: string;
    role: "buyer" | "seller";
  };
}

export async function loginUser(data: LoginData): Promise<LoginResponse> {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Login gagal: ${errorText}`);
  }

  return res.json();
}