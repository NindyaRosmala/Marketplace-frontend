const BASE_URL = "https://marketplace-backend-l6qqrg.fly.dev/api/auth/register";

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  role: "buyer" | "seller";
}

export async function registerUser(data: RegisterData) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Register gagal: ${errorText}`);
  }

  return res.json();
}
