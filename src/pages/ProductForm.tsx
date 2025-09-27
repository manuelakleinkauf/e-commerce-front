import { useEffect, useState } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    trade: "",
    model: "",
    year: "",
    price: "",
    specifications: "",
    quantity: "",
  });

  useEffect(() => {
    if (id) {
      api.get(`/products/${id}`).then((res) => setForm(res.data));
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (id) {
      await api.put(`/products/${id}`, form);
    } else {
      await api.post("/products", form);
    }
    navigate("/products");
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 400 }}>
      {" "}
      <Typography variant="h5" gutterBottom>
        {id ? "Editar Produto" : "Novo Produto"}{" "}
      </Typography>
      {Object.keys(form).map((key) => (
        <TextField
          key={key}
          name={key}
          label={key}
          value={(form as any)[key]}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 2 }}
        />
      ))}{" "}
      <Button type="submit" variant="contained">
        Salvar{" "}
      </Button>{" "}
    </Box>
  );
}
