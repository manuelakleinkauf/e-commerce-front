import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Typography, Box } from "@mui/material";
import api from "../services/api";

interface Product {
  id: number;
  name: string;
  trade: string;
  model: string;
  year: number;
  price: number;
  specifications: string;
  quantity: number;
}

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <Typography>Carregando...</Typography>;

  return (
    <Box>
      {" "}
      <Typography variant="h4">{product.name}</Typography>{" "}
      <Typography>Marca: {product.trade}</Typography>{" "}
      <Typography>Modelo: {product.model}</Typography>{" "}
      <Typography>Ano: {product.year}</Typography>{" "}
      <Typography>Preço: R$ {product.price}</Typography>{" "}
      <Typography>Especificações: {product.specifications}</Typography>{" "}
      <Typography>Estoque: {product.quantity}</Typography>{" "}
    </Box>
  );
}
