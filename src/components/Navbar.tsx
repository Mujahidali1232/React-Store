import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  InputBase,
  Box,
  useTheme,
  alpha,
} from '@mui/material';
import {
  ShoppingCart,
  Search,
  Person,
  Favorite,
  Menu as MenuIcon,
  Brightness4,
  Brightness7,
} from '@mui/icons-material';

interface NavbarProps {
  cartCount?: number;
  onCartClick?: () => void;
  onSearchChange?: (value: string) => void;
  onMenuClick?: () => void;
  mode: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function Navbar({
  cartCount = 0,
  onCartClick,
  onSearchChange,
  onMenuClick,
  mode,
  toggleTheme,
}: NavbarProps) {
  const theme = useTheme();

  return (
    <AppBar position="sticky" color="default" elevation={1}>
      <Toolbar sx={{ gap: 2 }}>
        <IconButton
          edge="start"
          color="inherit"
          aria-label="menu"
          onClick={onMenuClick}
          sx={{ display: { md: 'none' } }}
          data-testid="button-mobile-menu"
        >
          <MenuIcon />
        </IconButton>

<Typography
  variant="h6"
  component="div"
  sx={{
    fontWeight: 700,
    cursor: 'pointer',
    fontSize: '1.5rem', // Adjust font size
    background: 'linear-gradient(45deg, #070707ff, #ffab40)', // Gradient background
    WebkitBackgroundClip: 'text', // Ensures gradient applies to text
    color: 'transparent', // Makes text color transparent for the gradient to show
    transition: 'all 0.3s ease-in-out', // Smooth transition for hover effects
    '&:hover': {
      transform: 'scale(1.05)', // Slight zoom on hover
      textShadow: '0px 4px 6px rgba(0, 0, 0, 0.2)', // Adding shadow for a glowing effect
      color: '#4b4742ff', // Change text color on hover
    },
    letterSpacing: '1px', // Slight spacing between letters for a cleaner look
  }}
  data-testid="link-home"
>
  Hyderabad Bazaar
</Typography>


        <Box
          sx={{
            display: { xs: 'none', md: 'flex' },
            flexGrow: 1,
            maxWidth: 400,
            position: 'relative',
            borderRadius: 1,
            backgroundColor: alpha(theme.palette.common.black, 0.05),
            '&:hover': {
              backgroundColor: alpha(theme.palette.common.black, 0.08),
            },
          }}
        >
          <Box
            sx={{
              padding: theme.spacing(0, 2),
              height: '100%',
              position: 'absolute',
              pointerEvents: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Search />
          </Box>
          <InputBase
            placeholder="Search products…"
            onChange={(e) => onSearchChange?.(e.target.value)}
            sx={{
              color: 'inherit',
              width: '100%',
              '& .MuiInputBase-input': {
                padding: theme.spacing(1, 1, 1, 0),
                paddingLeft: `calc(1em + ${theme.spacing(4)})`,
              },
            }}
            data-testid="input-search"
          />
        </Box>

        <Box sx={{ flexGrow: 1, display: { md: 'none' } }} />

        <IconButton
          color="inherit"
          sx={{ display: { xs: 'none', md: 'inline-flex' } }}
          data-testid="button-wishlist"
        >
          <Favorite />
        </IconButton>

        <IconButton color="inherit" onClick={toggleTheme} data-testid="button-theme-toggle">
          {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
        </IconButton>

        <IconButton color="inherit" onClick={onCartClick} data-testid="button-cart">
          <Badge badgeContent={cartCount} color="error">
            <ShoppingCart />
          </Badge>
        </IconButton>

        <IconButton color="inherit" data-testid="button-user">
          <Person />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
