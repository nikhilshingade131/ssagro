import { Grid, Container, Typography, Box } from "@mui/material";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

const style = {
  pro:{
    display: "flex",
    alignItems: { xs: "center", sm: "flex-start" },   // center only on xs
    justifyContent: { xs: "center", sm: "flex-start" }, // center only on xs
    textAlign: { xs: "center", sm: "left" },
  },
  our:{
    fontWeight: "700",                     // bold
    mb: 4,               // responsive margin top
    fontSize: { xs: "1.8rem", sm: "2.4rem", md: "3rem" }, // responsive font size
    color: "red",                     // greenish color
    textAlign: { xs: "center", sm: "left" },
    textTransform: "uppercase",
    letterSpacing: "1.5px",
    textShadow: "1px 1px 4px rgba(0,0,0,0.1)"
  }
}

export default function Products() {
  return (
  <Box sx={{width:"100%", mt: 0 ,background: "linear-gradient(160deg, #d4f0ddff, #f3fab2ff)",padding:"10px 30px 60px 30px" }}>
    <Typography variant="h4" sx={style.our}> Our Products </Typography>

    <Grid container spacing={3} sx={style.pro}>
      {products.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <ProductCard product={p} />
          </Grid>
      ))}
    </Grid>
  </Box>
  );
}
