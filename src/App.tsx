import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import AdminProducts from "./pages/admin/ProductList";
import ProductForm from "./pages/admin/NewPoductForm";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
           <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/products/new" element={<ProductForm />} />
        <Route path="/admin/products/:id" element={<ProductForm />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
