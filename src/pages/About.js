import { Container, Typography } from "@mui/material";

export default function About() {
  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        About Us
      </Typography>
      <Typography variant="body1" color="text.secondary">
        AgroMart is dedicated to bringing farm-fresh products directly to you.
        We support local farmers and provide organic, high-quality crops at
        affordable prices.
      </Typography>
    </Container>
  );
}
