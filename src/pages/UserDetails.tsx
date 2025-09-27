import { useEffect, useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

interface User {
  id: number;
  name: string;
  user_type: string;
}

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    api.get(`/users/${id}`).then((res) => setUser(res.data));
  }, [id]);

  if (!user) return <Typography>Carregando...</Typography>;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Detalhes do Usuario
      </Typography>
      <Typography>ID: {user.id}</Typography>
      <Typography>Nome: {user.name}</Typography>
      <Typography>Perfil: {user.user_type}</Typography>
      <Button
        variant="contained"
        sx={{ mt: 2 }}
        onClick={() => navigate("/users")}
      >
        Voltar
      </Button>
    </Box>
  );
}
