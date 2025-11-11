import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/firebaseConfig";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Grid, List } from "lucide-react";
import { Link } from "react-router-dom";
import { ProductImagesCarousel } from "../../components/ProductsImageCarousel";
import { deleteProduct } from "../../api/products";

export default function AdminProducts() {
  const [products, setProducts] = useState<any[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

  useEffect(() => {
    async function loadProducts() {
      const snapshot = await getDocs(collection(db, "products"));
      setProducts(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    }

    loadProducts();
  }, []);

  return (
    <div className="">
      <div className="flex justify-between items-center mb-6">
        <Link to="/admin/products/new">
        <Button className="cursor-pointer">
          + Novo Produto
        </Button>
        </Link>
        <div className="flex gap-2">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("grid")}
          >
            <Grid className="h-4 w-4" />
          </Button>

          <Button
            variant={viewMode === "table" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("table")}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((p) => (
            <Card key={p.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex justify-between items-center">{p.name}
                  <div className="flex gap-2 items-center">
                  <Link to={`/admin/products/${p.id}`} className="text-sm text-blue-500 hover:underline">
                    Editar
                  </Link>
                  <Button  variant={'ghost'} onClick={() => {
                    deleteProduct(p.id);
                    setProducts(products.filter(prod => prod.id !== p.id));
                  }}>
                    Deletar
                  </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ProductImagesCarousel images={p.images} alt={p.name} />
                <p>Preço: R$ {p.price}</p>
                <p>Estoque: {p.stock}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>Preço</TableHead>
              <TableHead>Estoque</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((p) => (
              <TableRow key={p.id}>
                <TableCell>{p.name}</TableCell>
                <TableCell>R$ {p.price}</TableCell>
                <TableCell>{p.stock}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
