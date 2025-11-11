import { useCartStore } from "../store/useCartStore";
import { Button } from "./ui/button";

export default function ProductCard({ product }: any) {
  const addToCart = useCartStore((s) => s.addToCart);

  return (
    <div className="border rounded-lg p-4 shadow-sm">
      <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded-md" />
      <h3 className="font-semibold mt-2">{product.name}</h3>
      <p className="text-sm text-gray-500">R$ {product.price.toFixed(2)}</p>
      <Button className="w-full mt-2" onClick={() => addToCart(product)}>
        Adicionar
      </Button>
    </div>
  );
}
