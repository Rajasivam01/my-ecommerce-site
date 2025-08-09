'use client';

import { products } from '@/lib/data';
import { Box, Button, Container, Grid, Typography } from '@mui/material';
import { useParams } from 'next/navigation';
import Image from 'next/image';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return <Typography>Product not found</Typography>;
  }

  return (
    <Container>
      <Grid container spacing={4} sx={{ mt: 5 }}>
        <Grid item xs={12} md={6}>
          <Image src={product.image} alt={product.name} width={500} height={500} style={{ width: '100%', height: 'auto' }} />
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="h3" component="h1" gutterBottom>
            {product.name}
          </Typography>
          <Typography variant="h5" component="p" gutterBottom>
            ${product.price.toFixed(2)}
          </Typography>
          <Typography variant="body1" component="p" gutterBottom>
            {product.description}
          </Typography>
          <Box sx={{ mt: 3 }}>
            <Button variant="contained" color="primary">
              Add to Cart
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
