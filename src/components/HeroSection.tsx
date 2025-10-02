import { Box, Container, Typography, Button } from '@mui/material';

interface HeroSectionProps {
  image: string;
}

export default function HeroSection({ image }: HeroSectionProps) {
  return (
    <Box
      sx={{
        position: 'relative',
        height: { xs: 300, md: 400 },
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        mb: 4,
      }}
      data-testid="hero-section"
    >
      <Container>
        <Typography
          variant="h2"
          component="h1"
          sx={{
            color: 'white',
            fontWeight: 700,
            mb: 2,
            fontSize: { xs: '2rem', md: '3rem' },
          }}
          data-testid="text-hero-title"
        >
          Hyderabad Bazaar
        </Typography>
        <Typography
          variant="h5"
          sx={{
            color: 'white',
            mb: 3,
            fontSize: { xs: '1rem', md: '1.5rem' },
          }}
          data-testid="text-hero-subtitle"
        >
          Discover the Latest Tech & Gadgets
        </Typography>
        <Button
          variant="contained"
          size="large"
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            color: 'primary.main',
            '&:hover': {
              backgroundColor: 'white',
            },
          }}
          data-testid="button-shop-now"
        >
          Shop Now
        </Button>
      </Container>
    </Box>
  );
}
