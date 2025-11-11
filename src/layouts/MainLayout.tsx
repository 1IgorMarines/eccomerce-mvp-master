import { Link, Outlet } from "react-router-dom";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { ShoppingCart, User, LogIn } from "lucide-react";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header principal */}
      <header className="bg-primary text-white px-6 py-4 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold">
            TES<span className="text-yellow-300">Shop</span>
          </Link>

          {/* Barra de busca */}
          <div className="flex w-full sm:w-1/2">
            <Input
              placeholder="Buscar produtos..."
              className="rounded-r-none bg-white text-black"
            />
            <Button
              variant="secondary"
              className="rounded-l-none bg-yellow-400 hover:bg-yellow-500 text-black font-semibold"
            >
              Buscar
            </Button>
          </div>

          {/* Ações de usuário */}
          <div className="flex items-center gap-4">
            <Link to="/cart" className="flex items-center gap-1 hover:text-yellow-300">
              <ShoppingCart className="h-5 w-5" />
              <span>Carrinho</span>
            </Link>
            <Link to="/login" className="flex items-center gap-1 hover:text-yellow-300">
              <LogIn className="h-5 w-5" />
              <span>Entrar</span>
            </Link>
            <Link to="/register" className="flex items-center gap-1 hover:text-yellow-300">
              <User className="h-5 w-5" />
              <span>Criar conta</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Menu secundário */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-2 flex flex-wrap gap-4 text-sm">
          <Link to="/" className="hover:text-primary font-medium">
            Início
          </Link>
          <Link to="/categories" className="hover:text-primary font-medium">
            Categorias
          </Link>
          <Link to="/offers" className="hover:text-primary font-medium">
            Ofertas
          </Link>
          <Link to="/dashboard" className="hover:text-primary font-medium">
            Dashboard (admin)
          </Link>
        </div>
      </nav>

      {/* Conteúdo principal */}
      <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
        <Outlet />
      </main>

      {/* Rodapé */}
      <footer className="bg-gray-200 text-center py-4 text-sm text-gray-600">
        © {new Date().getFullYear()} TES Ecommerce — Desenvolvido por Granks
      </footer>
    </div>
  );
}
