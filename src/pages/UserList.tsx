import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  IconButton,
} from "@mui/material";
import {
  Visibility as VisibilityIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

interface User {
  id: number;
  name: string;
  user_type: string;
}

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const navigate = useNavigate();

  const fetchUsers = async () => {
    const res = await api.get("/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja excluir este usuario?")) {
      await api.delete(`/users/${id}`);
      fetchUsers();
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Lista de Usuarios
      </Typography>

      <Button
        component={Link}
        to="/users/new"
        variant="contained"
        sx={{ mb: 2 }}
      >
        Novo Usuario
      </Button>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Nome</TableCell>
            <TableCell>Perfil</TableCell>
            <TableCell>Acoes</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((u) => (
            <TableRow key={u.id}>
              <TableCell>{u.name}</TableCell>
              <TableCell>{u.user_type}</TableCell>
              <TableCell align="center">
                <IconButton onClick={() => navigate(`/users/${u.id}`)}>
                  {" "}
                  <VisibilityIcon />{" "}
                </IconButton>
                <IconButton onClick={() => navigate(`/users/edit/${u.id}`)}>
                  {" "}
                  <EditIcon />{" "}
                </IconButton>
                <IconButton onClick={() => handleDelete(u.id)}>
                  {" "}
                  <DeleteIcon />{" "}
                </IconButton>{" "}
              </TableCell>{" "}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}
