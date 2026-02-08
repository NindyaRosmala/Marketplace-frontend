export async function createProduct(data: { name: string; description: string; quantity: number }) {
  const token = localStorage.getItem("token");
  const res = await fetch("https://marketplace-backend-l6qqrg.fly.dev/api/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Gagal menambah produk");
  return res.json();
}