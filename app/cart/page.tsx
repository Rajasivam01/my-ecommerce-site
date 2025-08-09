import { Button, Container, Divider, Grid, Typography } from "@mui/material";
import Link from "next/link";

export default function CartPage() {
  // Dummy cart data
  const cartItems = [
    { id: '1', name: 'Classic White T-Shirt', price: 29.99, quantity: 2, image: 'https://via.placeholder.com/150' },
    { id: '2', name: 'Slim-Fit Denim Jeans', price: 89.99, quantity: 1, image: 'https://via.placeholder.com/150' },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <Container>
      <Typography variant="h3" component="h1" gutterBottom sx={{ mt: 5, mb: 3 }}>
        Shopping Cart
      </Typography>
      {cartItems.length === 0 ? (
        <Typography>Your cart is empty.</Typography>
      ) : (
        <Grid container spacing={2}>
          <Grid item xs={12} md={8}>
            {cartItems.map((item) => (
              <div key={item.id}>
                <Grid container spacing={2} alignItems="center" sx={{ mb: 2 }}>
                  <Grid item xs={3}>
                    <img src={item.image} alt={item.name} style={{ width: '100%' }} />
                  </Grid>
                  <Grid item xs={5}>
                    <Typography variant="h6">{item.name}</Typography>
                    <Typography>Quantity: {item.quantity}</Typography>
                  </Grid>
                  <Grid item xs={2}>
                    <Typography>${(item.price * item.quantity).toFixed(2)}</Typography>
                  </Grid>
                  <Grid item xs={2}>
                    <Button variant="outlined" color="secondary">Remove</Button>
                  </Grid>
                </Grid>
                <Divider sx={{ mb: 2 }} />
              </div>
            ))}
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="h5" gutterBottom>
              Order Summary
            </Typography>
            <Typography>Subtotal: ${subtotal.toFixed(2)}</Typography>
            <Button variant="contained" color="primary" fullWidth sx={{ mt: 2 }} component={Link} href="/checkout">
              Proceed to Checkout
            </Button>
          </Grid>
        </Grid>
      )}
    </Container>
  );
}
