import { create } from "zustand";
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../api/products";

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  description: string;
  images?: string[];
}

interface ProductStore {
  products: Product[];
  loading: boolean;
  fetchProducts: () => Promise<void>;
  createProduct: (data: Omit<Product, "id">, images?: File[]) => Promise<void>;
  editProduct: (id: string, data: Partial<Product>) => Promise<void>;
  removeProduct: (id: string) => Promise<void>;
}

export const useProductStore = create<ProductStore>((set) => ({
  products: [],
  loading: false,

  fetchProducts: async () => {
    set({ loading: true });
    const products = await getProducts();
    set({ products, loading: false });
  },

  createProduct: async (data, images) => {
    set({ loading: true });
    const product = await addProduct(data, images);
    set((state) => ({
      products: [...state.products, product],
      loading: false,
    }));
  },

  editProduct: async (id, data) => {
    set({ loading: true });
    await updateProduct(id, data);
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...p, ...data } : p
      ),
      loading: false,
    }));
  },

  removeProduct: async (id) => {
    set({ loading: true });
    await deleteProduct(id);
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
      loading: false,
    }));
  },
}));
