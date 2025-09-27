import {
  Box,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Typography,
  IconButton,
  Tooltip,
} from "@mui/material";
import { Edit, Delete, Visibility } from "@mui/icons-material";

interface IProduct {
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

type Props = {
  products: Array<IProduct>;
  onEdit?: (product: IProduct) => void;
  onDelete?: (id: number) => void;
  onView?: (product: IProduct) => void;
};

export default function ProductTable({
  products,
  onEdit,
  onDelete,
  onView,
}: Props) {
  return (
    <Box sx={{ width: "100%", p: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Lista de Produtos
      </Typography>
      <Table sx={{ minWidth: 900, width: "100%" }} size="medium">
        <TableHead>
          <TableRow sx={{ backgroundColor: "#1976d2", height: 60 }}>
            <TableCell
              sx={{ color: "#fff", fontWeight: "bold", fontSize: "1rem" }}
            >
              ID
            </TableCell>
            <TableCell
              sx={{ color: "#fff", fontWeight: "bold", fontSize: "1rem" }}
            >
              Nome
            </TableCell>
            <TableCell
              sx={{ color: "#fff", fontWeight: "bold", fontSize: "1rem" }}
            >
              Preço
            </TableCell>
            <TableCell
              sx={{ color: "#fff", fontWeight: "bold", fontSize: "1rem" }}
            >
              Estoque
            </TableCell>
            <TableCell
              sx={{ color: "#fff", fontWeight: "bold", fontSize: "1rem" }}
              align="center"
            >
              Ações
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((product) => (
            <TableRow
              key={product.id}
              sx={{
                "&:nth-of-type(odd)": { backgroundColor: "#f5f5f5" },
                "&:hover": { backgroundColor: "#e3f2fd" },
                height: 70, // aumenta altura da linha
              }}
            >
              <TableCell sx={{ fontSize: "0.95rem", py: 2 }}>
                {product.id}
              </TableCell>
              <TableCell sx={{ fontSize: "0.95rem", py: 2 }}>
                {product.name}
              </TableCell>
              <TableCell sx={{ fontSize: "0.95rem", py: 2 }}>
                R$ {product.price.toFixed(2)}
              </TableCell>
              <TableCell sx={{ fontSize: "0.95rem", py: 2 }}>
                {product.quantity}
              </TableCell>
              <TableCell align="center" sx={{ py: 2 }}>
                <Tooltip title="Ver detalhes">
                  <IconButton
                    color="info"
                    size="large"
                    onClick={() => onView?.(product)}
                  >
                    <Visibility />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Editar">
                  <IconButton
                    color="primary"
                    size="large"
                    onClick={() => onEdit?.(product)}
                  >
                    <Edit />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Excluir">
                  <IconButton
                    color="error"
                    size="large"
                    onClick={() => onDelete?.(product.id)}
                  >
                    <Delete />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}
