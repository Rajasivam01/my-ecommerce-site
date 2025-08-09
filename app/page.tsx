import { Button, Container, Grid, Typography } from "@mui/material";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";
import Link from "next/link";

export default function Home() {
  const featuredProducts = products.slice(0, 3);

  return (
    <Container>
      <Typography variant="h2" component="h1" gutterBottom align="center" sx={{ mt: 5, mb: 5 }}>
        Welcome to Gemini Store
      </Typography>
      <Typography variant="h5" component="p" align="center" gutterBottom>
        Discover our exclusive collection of products.
      </Typography>
      <Grid container spacing={4} sx={{ mt: 5 }}>
        {featuredProducts.map((product) => (
          <Grid item key={product.id} xs={12} sm={6} md={4}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
      <Grid container justifyContent="center" sx={{ mt: 5, mb: 5 }}>
        <Button variant="contained" color="primary" component={Link} href="/products">
          Shop All Products
        </Button>
      </Grid>
    </Container>
  );
}
