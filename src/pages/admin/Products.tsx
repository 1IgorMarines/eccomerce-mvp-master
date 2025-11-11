import { Button } from "../../components/ui/button";
import AdminProducts from "./ProductList";

export default function ProductsAdmin() {

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Produtos</h1>

      <Button onClick={() => alert("Formulário de novo produto em breve!")}>
        + Novo Produto
      </Button>

      <AdminProducts />
    </div>
  );
}
