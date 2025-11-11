import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { addDoc, collection, doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase/firebaseConfig";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { Button } from "../../components/ui/button";
import { Label } from "../../components/ui/label";
import { compressImage } from "../../utils/compressImage";
import { useForm } from "react-hook-form";
import { X } from "lucide-react";

type ProductFormData = {
  name: string;
  price: number;
  stock: number;
  description: string;
};

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductFormData>({
    defaultValues: {
      name: "",
      price: 0,
      stock: 0,
      description: "",
    },
  });

  useEffect(() => {
    async function fetchProduct() {
      if (!id) return;
      try {
        const ref = doc(db, "products", id);
        const snapshot = await getDoc(ref);
        if (snapshot.exists()) {
          const data = snapshot.data();
          reset({
            name: data.name,
            price: data.price,
            stock: data.stock,
            description: data.description,
          });
          setImages(data.images || []);
        } else {
          console.warn("Produto não encontrado!");
          navigate("/admin/products");
        }
      } catch (err) {
        console.error("Erro ao carregar produto:", err);
      }
    }

    fetchProduct();
  }, [id, reset, navigate]);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;

    if (images.length >= 3) {
      alert("Você pode enviar no máximo 3 imagens.");
      return;
    }

    const compressed = await Promise.all(
      Array.from(files).map((file) => compressImage(file))
    );

    setImages((prev) => [...prev, ...compressed].slice(0, 3));
  }

  function handleRemoveImage(index: number) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  async function onSubmit(data: ProductFormData) {
    setLoading(true);
    try {
      if (id) {
        const refDoc = doc(db, "products", id);
        await updateDoc(refDoc, { ...data, images });
      } else {
        await addDoc(collection(db, "products"), { ...data, images });
      }
      navigate("/admin/products");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">
        {id ? "Editar produto" : "Novo produto"}
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div>
          <Label htmlFor="name">Nome</Label>
          <Input
            id="name"
            placeholder="Nome do produto"
            {...register("name", {
              required: "Nome é obrigatório",
              minLength: { value: 3, message: "Mínimo 3 caracteres" },
            })}
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
        </div>

        <div>
          <Label htmlFor="price">Preço</Label>
          <Input
            id="price"
            type="number"
            step="0.01"
            placeholder="Preço"
            {...register("price", {
              required: "Preço é obrigatório",
              min: { value: 0, message: "Preço deve ser positivo" },
            })}
          />
          {errors.price && <p className="text-red-500 text-sm">{errors.price.message}</p>}
        </div>

        <div>
          <Label htmlFor="stock">Estoque</Label>
          <Input
            id="stock"
            type="number"
            placeholder="Quantidade em estoque"
            {...register("stock", {
              required: "Estoque é obrigatório",
              min: { value: 0, message: "Estoque não pode ser negativo" },
            })}
          />
          {errors.stock && <p className="text-red-500 text-sm">{errors.stock.message}</p>}
        </div>

        <div>
          <Label htmlFor="description">Descrição</Label>
          <Textarea
            id="description"
            placeholder="Descrição do produto"
            {...register("description", {
              required: "Descrição é obrigatória",
              minLength: { value: 10, message: "Descrição muito curta" },
            })}
          />
          {errors.description && (
            <p className="text-red-500 text-sm">{errors.description.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="images">Imagens (máx: 3)</Label>
          <Input type="file" multiple accept="image/*" onChange={handleFileChange} />

          {images.length > 0 && (
            <div className="grid grid-cols-3 gap-2 mt-3">
              {images.map((img, idx) => (
                <div key={idx} className="relative group">
                  <img
                    src={img}
                    alt={`preview-${idx}`}
                    className="rounded-md object-cover w-full h-24 border"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
                    title="Remover imagem"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <Button type="submit" disabled={loading}>
          {loading ? "Salvando..." : id ? "Salvar alterações" : "Criar produto"}
        </Button>
      </form>
    </div>
  );
}
