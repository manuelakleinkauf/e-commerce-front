import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <AppBar
      sx={{
        backgroundColor: "#3A3A3A",
        boxShadow: 2,
      }}
    >
      <Toolbar>
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            flexGrow: 1,
            textDecoration: "none",
            color: "inherit",
            fontWeight: "bold",
          }}
        >
          My E-commerce
        </Typography>
        <Button
          color="inherit"
          component={Link}
          to="/products"
          sx={{ textTransform: "none", mx: 1 }}
        >
          Produtos
        </Button>
        <Button
          color="inherit"
          component={Link}
          to="/users"
          sx={{ textTransform: "none", mx: 1 }}
        >
          Usuários
        </Button>
      </Toolbar>
    </AppBar>
  );
}
