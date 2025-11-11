import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "../firebase/firebaseConfig";

const collectionRef = collection(db, "products");

export type ProductData = {
  id: string;
  name: string;
  price: number;
  description: string;
  images?: string[];
  stock: number;
};

export async function getProducts(): Promise<ProductData[]> {
  const snapshot = await getDocs(collectionRef);
  const products: ProductData[] = snapshot.docs.map((d) => ({
    id: d.id,
    name: d.data().name,
    price: d.data().price,
    description: d.data().description,
    images: d.data().images || [],
    stock: d.data().stock,
  }));
  return products;
}

export async function addProduct(data: Omit<ProductData, "id">, imageFiles?: File[]) {
  let imageUrls: string[] = [];

  if (imageFiles && imageFiles.length > 0) {
    const uploadPromises = imageFiles.map(async (file) => {
      const imageRef = ref(storage, `products/${Date.now()}-${file.name}`);
      await uploadBytes(imageRef, file);
      return await getDownloadURL(imageRef);
    });

    imageUrls = await Promise.all(uploadPromises);
  }

  const newProduct = {
    ...data,
    images: imageUrls,
    createdAt: new Date(),
  };

  const docRef = await addDoc(collectionRef, newProduct);
  return { id: docRef.id, ...newProduct };
}

export async function updateProduct(id: string, data: Partial<ProductData>) {
  const docRef = doc(db, "products", id);
  await updateDoc(docRef, data);
}

export async function deleteProduct(id: string) {
  const docRef = doc(db, "products", id);
  await deleteDoc(docRef);
}
