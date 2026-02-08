export async function updateProduct(id: string, data: any) {
  const token = localStorage.getItem("token");
  const res = await fetch(`https://marketplace-backend-l6qqrg.fly.dev/api/products/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Gagal update produk");
  return res.json();
}