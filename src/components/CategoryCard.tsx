import { Card, CardContent, Typography, Box } from '@mui/material';

interface CategoryCardProps {
  name: string;
  icon: React.ReactNode;
  count: number;
  onClick?: () => void;
}

export default function CategoryCard({ name, icon, count, onClick }: CategoryCardProps) {
  return (
    <Card
      onClick={onClick}
      sx={{
        cursor: 'pointer',
        transition: 'all 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6,
        },
      }}
      data-testid={`card-category-${name.toLowerCase()}`}
    >
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ fontSize: { xs: 32, md: 40 }, color: 'primary.main' }}>{icon}</Box>
          <Box>
            <Typography variant="h6" component="div" data-testid={`text-category-name-${name.toLowerCase()}`}>
              {name}
            </Typography>
            <Typography variant="body2" color="text.secondary" data-testid={`text-category-count-${name.toLowerCase()}`}>
              {count} products
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
