import { useEffect, useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

export default function UserForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [userType, setUserType] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (id) {
      api.get(`/users/${id}`).then((res) => {
        setName(res.data.name);
        setUserType(res.data.user_type);
        setPassword(res.data.password);
      });
    }
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { name, user_type: userType, password };

    if (id) {
      await api.put(`/users/${id}`, payload);
    } else {
      await api.post("/users", payload);
    }
    navigate("/users");
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        {id ? "Editar Usuario" : "Novo Usuario"}
      </Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
          sx={{ mb: 2 }}
        />
        <TextField
          label="Perfil"
          value={userType}
          onChange={(e) => setUserType(e.target.value)}
          fullWidth
          sx={{ mb: 2 }}
        />
        <TextField
          label="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          fullWidth
          sx={{ mb: 2 }}
        />
        <Button type="submit" variant="contained">
          Salvar
        </Button>
      </form>
    </Box>
  );
}
