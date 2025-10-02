import { Box, Container, Typography, Link, Grid } from '@mui/material';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 6,
        px: 2,
        mt: 'auto',
        backgroundColor: (theme) =>
          theme.palette.mode === 'light' ? theme.palette.grey[200] : theme.palette.grey[900],
      }}
      data-testid="footer"
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom data-testid="text-footer-brand">
               Hyderabad Bazaar
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Your trusted destination for premium tech products and gadgets.
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom>
              Quick Links
            </Typography>
            <Link href="#" color="text.secondary" display="block" sx={{ mb: 1 }}>
              About Us
            </Link>
            <Link href="#" color="text.secondary" display="block" sx={{ mb: 1 }}>
              Contact
            </Link>
            <Link href="#" color="text.secondary" display="block">
              FAQ
            </Link>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom>
              Customer Service
            </Typography>
            <Link href="#" color="text.secondary" display="block" sx={{ mb: 1 }}>
              Shipping Info
            </Link>
            <Link href="#" color="text.secondary" display="block" sx={{ mb: 1 }}>
              Returns
            </Link>
            <Link href="#" color="text.secondary" display="block">
              Privacy Policy
            </Link>
          </Grid>
        </Grid>
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 4 }}>
          © {new Date().getFullYear()} MujahidStore. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}
