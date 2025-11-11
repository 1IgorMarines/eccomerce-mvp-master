import { useEffect } from "react";
import { useProductStore } from "../store/useProductStore";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { ShoppingCart } from "lucide-react";
import { ProductImagesCarousel } from "../components/ProductsImageCarousel";

export default function Home() {
  const { products, fetchProducts, loading } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  if (loading) {
    return <p className="text-gray-500 text-center mt-10">Carregando produtos...</p>;
  }

  if (products.length === 0) {
    return <p className="text-gray-500 text-center mt-10">Nenhum produto encontrado.</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Produtos em destaque</h1>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <Card key={p.id} className="hover:shadow-lg transition">
            <CardContent className="p-4 flex flex-col">
              {/* <img
                src={p.image || "https://via.placeholder.com/300"}
                alt={p.name}
                className="w-full h-40 object-cover rounded-md mb-3"
              /> */}
              <ProductImagesCarousel images={p.images} />
              <h2 className="font-semibold text-lg">{p.name}</h2>
              <p className="text-primary font-bold mb-3">
                R$ {Number(p.price).toFixed(2)}
              </p>
              <Button className="mt-auto w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold">
                <ShoppingCart className="h-4 w-4 mr-2" /> Adicionar ao carrinho
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
