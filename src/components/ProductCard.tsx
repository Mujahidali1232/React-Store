import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  Rating,
} from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  salePrice?: number;
  onSale?: boolean;
  image: string;
  rating?: number;
  reviewCount?: number;
  stock?: number;
  onAddToCart?: (id: string) => void;
}

export default function ProductCard({
  id,
  name,
  price,
  salePrice,
  onSale,
  image,
  rating = 0,
  reviewCount = 0,
  stock = 0,
  onAddToCart,
}: ProductCardProps) {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6,
        },
      }}
      data-testid={`card-product-${id}`}
    >
      <Box sx={{ position: 'relative', height: { xs: 200, md: 240 } }}>
        <CardMedia
          component="img"
          image={image}
          alt={name}
          sx={{
            height: '100%',
            width: '100%',
            objectFit: 'cover'
          }}
        />
        {onSale && (
          <Chip
            label="Sale"
            color="error"
            size="small"
            sx={{ position: 'absolute', top: 12, right: 12 }}
            data-testid={`chip-sale-${id}`}
          />
        )}
        {stock <= 5 && stock > 0 && (
          <Chip
            label={`Only ${stock} left`}
            color="warning"
            size="small"
            sx={{ position: 'absolute', top: 12, left: 12 }}
            data-testid={`chip-stock-${id}`}
          />
        )}
      </Box>

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="div" data-testid={`text-name-${id}`}>
          {name}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Rating value={rating} precision={0.5} readOnly size="small" />
          <Typography variant="body2" color="text.secondary" data-testid={`text-reviews-${id}`}>
            ({reviewCount})
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
          {onSale && salePrice ? (
            <>
              <Typography
                variant="h6"
                color="error"
                fontWeight="bold"
                data-testid={`text-saleprice-${id}`}
              >
                ${salePrice.toFixed(2)}
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ textDecoration: 'line-through' }}
                data-testid={`text-originalprice-${id}`}
              >
                ${price.toFixed(2)}
              </Typography>
            </>
          ) : (
            <Typography variant="h6" fontWeight="bold" data-testid={`text-price-${id}`}>
              ${price.toFixed(2)}
            </Typography>
          )}
        </Box>
      </CardContent>

      <CardActions>
        <Button
          fullWidth
          variant="contained"
          startIcon={<ShoppingCart />}
          onClick={() => onAddToCart?.(id)}
          disabled={stock === 0}
          data-testid={`button-addtocart-${id}`}
        >
          {stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </Button>
      </CardActions>
    </Card>
  );
}
