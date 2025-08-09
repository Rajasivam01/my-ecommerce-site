import { Container, Grid, Typography } from "@mui/material";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";

export default function ProductsPage() {
  return (
    <Container>
      <Typography variant="h2" component="h1" gutterBottom align="center" sx={{ mt: 5, mb: 5 }}>
        All Products
      </Typography>
      <Grid container spacing={4}>
        {products.map((product) => (
          <Grid item key={product.id} xs={12} sm={6} md={4}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
