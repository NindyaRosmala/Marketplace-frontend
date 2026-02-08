import { createProduct } from "./CreateProduct";
import { updateProduct } from "./UpdateSemuaProduct";
import { deleteProduct } from "./DeleteProduct";
import { getAllProducts } from "./GetSemuaProduct";

// Gabungkan semua aksi produk ke dalam satu export
export const ProductActions = {
  create: createProduct,
  update: updateProduct,
  delete: deleteProduct,
  getAll: getAllProducts,
};