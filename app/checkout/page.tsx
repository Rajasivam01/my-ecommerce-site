import { Button, Container, Grid, TextField, Typography } from "@mui/material";

export default function CheckoutPage() {
  return (
    <Container>
      <Typography variant="h3" component="h1" gutterBottom sx={{ mt: 5, mb: 3 }}>
        Checkout
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Typography variant="h5" gutterBottom>
            Shipping Address
          </Typography>
          <TextField required id="fullName" name="fullName" label="Full name" fullWidth autoComplete="name" sx={{ mb: 2 }} />
          <TextField required id="address1" name="address1" label="Address line 1" fullWidth autoComplete="shipping address-line1" sx={{ mb: 2 }} />
          <TextField id="address2" name="address2" label="Address line 2" fullWidth autoComplete="shipping address-line2" sx={{ mb: 2 }} />
          <TextField required id="city" name="city" label="City" fullWidth autoComplete="shipping address-level2" sx={{ mb: 2 }} />
          <TextField required id="state" name="state" label="State/Province/Region" fullWidth sx={{ mb: 2 }} />
          <TextField required id="zip" name="zip" label="Zip / Postal code" fullWidth autoComplete="shipping postal-code" sx={{ mb: 2 }} />
          <TextField required id="country" name="country" label="Country" fullWidth autoComplete="shipping country" sx={{ mb: 2 }} />
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="h5" gutterBottom>
            Payment method
          </Typography>
          <TextField required id="cardName" label="Name on card" fullWidth autoComplete="cc-name" sx={{ mb: 2 }} />
          <TextField required id="cardNumber" label="Card number" fullWidth autoComplete="cc-number" sx={{ mb: 2 }} />
          <TextField required id="expDate" label="Expiry date" fullWidth autoComplete="cc-exp" sx={{ mb: 2 }} />
          <TextField required id="cvv" label="CVV" helperText="Last three digits on signature strip" fullWidth autoComplete="cc-csc" sx={{ mb: 2 }} />
        </Grid>
        <Grid item xs={12}>
          <Button variant="contained" color="primary" size="large">
            Place your order
          </Button>
        </Grid>
      </Grid>
    </Container>
  );
}
