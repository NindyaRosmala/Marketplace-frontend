export async function deleteProduct(id: string) {
  const token = localStorage.getItem("token");
  const res = await fetch(`https://marketplace-backend-l6qqrg.fly.dev/api/products/${id}`, {
    method: "DELETE",
    headers: { "Authorization": `Bearer ${token}` },
  });

  if (!res.ok) throw new Error("Gagal menghapus produk");
  return res.json();
}