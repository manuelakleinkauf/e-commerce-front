import { Card, CardContent, CardMedia, Typography } from "@mui/material";

interface ProductProps {
  name: string;
  trade: string;
  model: string;
  year: number;
  price: number;
  specifications: string;
  thumb: string;
  quantity: number;
}

export default function ProductCard({
  name,
  trade,
  model,
  year,
  price,
  specifications,
  thumb,
  quantity,
}: ProductProps) {
  return (
    <Card
      sx={{
        maxWidth: 300,
        borderRadius: 3,
        boxShadow: 3,
        transition: "transform 0.2s",
        "&:hover": { transform: "scale(1.05)", boxShadow: 6 },
      }}
    >
      <CardMedia component="img" height="180" image={thumb} alt={name} />
      <CardContent>
        <Typography variant="h6" fontWeight="bold" gutterBottom noWrap>
          {name} - {model}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {specifications}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Marca: {trade} | Ano: {year}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Estoque: {quantity}
        </Typography>
        <Typography variant="h6" color="#1E90FF" mt={1}>
          R$ {price.toFixed(2)}
        </Typography>
      </CardContent>
    </Card>
  );
}
