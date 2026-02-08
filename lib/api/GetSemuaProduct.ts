export interface Product {
  id: string;
  name: string;
  description: string;
  quantity: number;
}

export async function getAllProducts(): Promise<Product[]> {
  const res = await fetch("https://marketplace-backend-l6qqrg.fly.dev/api/products");

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Gagal ambil produk: ${errorText}`);
  }

  return res.json();
}
