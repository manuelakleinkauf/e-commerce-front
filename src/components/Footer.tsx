import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        width: "100%",
        backgroundColor: "#f8f8f8",
        borderTop: "1px solid #e0e0e0",
        py: 2,
        px: 2,
        textAlign: "center",
        position: "fixed",
        bottom: 0,
        left: 0,
      }}
    >
      <Typography variant="body2" color="text.secondary">
        © {new Date().getFullYear()} My E-commerce Site. Todos os direitos
        reservados.
      </Typography>
    </Box>
  );
}
