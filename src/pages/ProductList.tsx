import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Typography,
  IconButton,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Paper,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import {
  Add as AddIcon,
  Visibility as VisibilityIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";
import api from "../services/api";

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    const res = await api.get("/products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja excluir este produto?")) {
      await api.delete(`/products/${id}`);
      fetchProducts();
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ mb: 2 }}>
        Lista de Produtos{" "}
      </Typography>
      <Button
        component={Link}
        to="/products/new"
        variant="contained"
        startIcon={<AddIcon />}
        sx={{ mb: 3 }}
      >
        Novo Produto{" "}
      </Button>{" "}
      <TableContainer component={Paper}>
        {" "}
        <Table>
          {" "}
          <TableHead>
            {" "}
            <TableRow>
              {" "}
              <TableCell>Nome</TableCell> <TableCell>Preço</TableCell>{" "}
              <TableCell>Quantidade</TableCell>{" "}
              <TableCell align="center">Ações</TableCell>{" "}
            </TableRow>{" "}
          </TableHead>{" "}
          <TableBody>
            {products.map((p) => (
              <TableRow key={p.id}>
                {" "}
                <TableCell>{p.name}</TableCell>{" "}
                <TableCell>R$ {p.price.toFixed(2)}</TableCell>{" "}
                <TableCell>{p.quantity}</TableCell>{" "}
                <TableCell align="center">
                  <IconButton onClick={() => navigate(`/products/${p.id}`)}>
                    {" "}
                    <VisibilityIcon />{" "}
                  </IconButton>
                  <IconButton
                    onClick={() => navigate(`/products/edit/${p.id}`)}
                  >
                    {" "}
                    <EditIcon />{" "}
                  </IconButton>
                  <IconButton onClick={() => handleDelete(p.id)}>
                    {" "}
                    <DeleteIcon />{" "}
                  </IconButton>{" "}
                </TableCell>{" "}
              </TableRow>
            ))}{" "}
          </TableBody>{" "}
        </Table>{" "}
      </TableContainer>{" "}
    </Box>
  );
}
