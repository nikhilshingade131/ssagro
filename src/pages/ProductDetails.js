import { useParams } from "react-router-dom";
import { Container, Typography, Card, CardMedia, CardContent } from "@mui/material";
import products from "../data/products";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <Container sx={{ mt: 5 }}>
        <Typography variant="h5" color="error">
          Product not found!
        </Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Card sx={{ maxWidth: 600, mx: "auto", borderRadius: 3, boxShadow: 5 }}>
        <CardMedia
          component="img"
          height="300"
          image={product.image}
          alt={product.name}
        />
        <CardContent>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            {product.name}
          </Typography>
          <Typography variant="h6" color="green" gutterBottom>
            {product.price}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {product.description}
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
}
