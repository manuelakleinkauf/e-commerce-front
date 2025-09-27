import { useEffect, useState } from "react";
import { Typography, Box, Grid, TextField, Button } from "@mui/material";
import Footer from "../components/Footer";
import ProductCard from "../components/Card";
import api from "../services/api";

interface Product {
  id: number;
  name: string;
  trade: string;
  model: string;
  year: number;
  price: number;
  specifications: string;
  thumb: string;
  quantity: number;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");

  const fetchProducts = async (query?: string) => {
    try {
      const res = await api.get("/products", {
        params: query ? { name: query } : {},
      });
      setProducts(res.data);
    } catch (err) {
      console.error("Erro ao buscar produtos", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProducts(search);
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ mt: 2 }}>
        Produtos em Destaque
      </Typography>

      <Box
        component="form"
        onSubmit={handleSearch}
        sx={{ display: "flex", gap: 2, mb: 3 }}
      >
        <TextField
          label="Pesquisar por nome"
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ flex: 1 }}
        />
        <Button type="submit" variant="contained">
          Pesquisar
        </Button>
      </Box>

      <Grid container spacing={3}>
        {products.length > 0 ? (
          products.map((product) => (
            <Grid key={product.id}>
              <ProductCard
                name={product.name}
                trade={product.trade}
                model={product.model}
                year={product.year}
                price={product.price}
                specifications={product.specifications}
                thumb={product.thumb}
                quantity={product.quantity}
              />
            </Grid>
          ))
        ) : (
          <Typography variant="body1" sx={{ mt: 2 }}>
            Nenhum produto encontrado
          </Typography>
        )}
      </Grid>

      <Footer />
    </Box>
  );
}
