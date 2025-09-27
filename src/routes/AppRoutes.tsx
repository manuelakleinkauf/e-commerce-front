import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import ProductList from "../pages/ProductList";
import ProductDetails from "../pages/ProductDetails";
import ProductForm from "../pages/ProductForm";
import UserList from "../pages/UserList";
import UserDetails from "../pages/UserDetails";
import UserForm from "../pages/UserForm";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/products/:id" element={<ProductDetails />} />
      <Route path="/products/new" element={<ProductForm />} />
      <Route path="/products/edit/:id" element={<ProductForm />} />
      <Route path="/users" element={<UserList />} />
      <Route path="/users/:id" element={<UserDetails />} />
      <Route path="/users/new" element={<UserForm />} />
      <Route path="/users/edit/:id" element={<UserForm />} />{" "}
    </Routes>
  );
}
