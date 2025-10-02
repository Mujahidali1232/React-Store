import { useState } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
} from '@mui/material';
import { Headphones, Watch, Smartphone, Home as HomeIcon, SlidersHorizontal } from 'lucide-react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import CartDrawer from '../components/CartDrawer';
import Footer from '../components/Footer';

import heroImg from '../assets/Tech_lifestyle_hero_banner_80bbadce.png';
import speakerImg from '../assets/Modern_bluetooth_speaker_product_2269ed73.png';
import headphonesImg from '../assets/Premium_wireless_headphones_product_ebf4e270.png';
import keyboardImg from '../assets/Mechanical_keyboard_product_photo_6310e480.png';
import watchImg from '../assets/Modern_smartwatch_product_image_4cf70fe5.png';
import powerBankImg from '../assets/Portable_power_bank_product_823a031f.png';
import newoneImg from '../assets/newone.jpg';
import newtwoImg from '../assets/newtwo.jpg';

const categories = [
  { name: 'Audio', icon: <Headphones size={40} />, count: 24 },
  { name: 'Wearables', icon: <Watch size={40} />, count: 18 },
  { name: 'Accessories', icon: <Smartphone size={40} />, count: 32 },
  { name: 'Smart Home', icon: <HomeIcon size={40} />, count: 15 },
];

const mockProducts = [
  {
    id: '1',
    name: 'Premium Wireless Bluetooth Speaker',
    price: 129.99,
    salePrice: 99.99,
    onSale: true,
    image: speakerImg,
    rating: 4.5,
    reviewCount: 128,
    stock: 5,
    category: 'Audio',
  },
  {
    id: '2',
    name: 'Wireless Noise-Cancelling Headphones',
    price: 299.99,
    image: headphonesImg,
    rating: 4.8,
    reviewCount: 256,
    stock: 12,
    category: 'Audio',
  },
  {
    id: '3',
    name: 'Mechanical RGB Gaming Keyboard',
    price: 159.99,
    image: keyboardImg,
    rating: 4.6,
    reviewCount: 89,
    stock: 8,
    category: 'Accessories',
  },
  {
    id: '4',
    name: 'Smart Fitness Watch Pro',
    price: 249.99,
    image: watchImg,
    rating: 4.7,
    reviewCount: 342,
    stock: 15,
    category: 'Wearables',
  },
  {
    id: '5',
    name: 'Ultra-Fast Portable Power Bank',
    price: 79.99,
    image: powerBankImg,
    rating: 4.4,
    reviewCount: 156,
    stock: 20,
    category: 'Accessories',
  },
  {
    id: '6',
    name: 'Premium Bluetooth Speaker Mini',
    price: 89.99,
    image: speakerImg,
    rating: 4.3,
    reviewCount: 92,
    stock: 10,
    category: 'Audio',
  },
  {
    id: '7',
    name: 'New Tech Gadget One',
    price: 149.99,
    image: newoneImg,
    rating: 4.5,
    reviewCount: 50,
    stock: 10,
    category: 'Accessories',
  },
  {
    id: '8',
    name: 'New Tech Gadget Two',
    price: 199.99,
    image: newtwoImg,
    rating: 4.7,
    reviewCount: 30,
    stock: 5,
    category: 'Wearables',
  },
];
interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}


interface HomePageProps {
  mode: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function HomePage({ mode, toggleTheme }: HomePageProps) {
  const [cartOpen, setCartOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number[]>([0, 500]);
  const [sortBy, setSortBy] = useState('featured');

  const handleAddToCart = (productId: string) => {
    const product = mockProducts.find((p) => p.id === productId);
    if (!product) return;

    const existingItem = cartItems.find((item) => item.id === productId);
    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCartItems([
        ...cartItems,
        {
          id: product.id,
          name: product.name,
          price: product.salePrice || product.price,
          quantity: 1,
          image: product.image,
        },
      ]);
    }
    setCartOpen(true);
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems(cartItems.filter((item) => item.id !== productId));
  };

  const filteredProducts = mockProducts
    .filter((product) => {
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
        return false;
      }
      const price = product.salePrice || product.price;
      if (price < priceRange[0] || price > priceRange[1]) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') {
        return (a.salePrice || a.price) - (b.salePrice || b.price);
      }
      if (sortBy === 'price-desc') {
        return (b.salePrice || b.price) - (a.salePrice || a.price);
      }
      if (sortBy === 'rating') {
        return (b.rating || 0) - (a.rating || 0);
      }
      return 0;
    });

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        onSearchChange={setSearchQuery}
        onMenuClick={() => setFilterOpen(true)}
        mode={mode}
        toggleTheme={toggleTheme}
      />

      <HeroSection image={heroImg} />

      <Container sx={{ mb: 6 }}>
        <Typography variant="h4" gutterBottom fontWeight={700} data-testid="text-categories-title">
          Shop by Category
        </Typography>
        <Grid container spacing={3}>
          {categories.map((category) => (
            <Grid item xs={12} sm={6} md={3} key={category.name}>
              <CategoryCard
                name={category.name}
                icon={category.icon}
                count={category.count}
                onClick={() => {
                  if (selectedCategories.includes(category.name)) {
                    setSelectedCategories(selectedCategories.filter((c) => c !== category.name));
                  } else {
                    setSelectedCategories([...selectedCategories, category.name]);
                  }
                }}
              />
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container sx={{ mb: 6 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 3,
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Typography variant="h4" fontWeight={700} data-testid="text-products-title">
            Featured Products
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button
              variant="outlined"
              startIcon={<SlidersHorizontal size={20} />}
              onClick={() => setFilterOpen(true)}
              sx={{ display: { md: 'none' } }}
              data-testid="button-filters"
            >
              Filters
            </Button>
            <FormControl sx={{ minWidth: { xs: 150, md: 200 } }}>
              <InputLabel>Sort By</InputLabel>
              <Select
                value={sortBy}
                label="Sort By"
                onChange={(e) => setSortBy(e.target.value)}
                data-testid="select-sort"
              >
                <MenuItem value="featured">Featured</MenuItem>
                <MenuItem value="price-asc">Price: Low to High</MenuItem>
                <MenuItem value="price-desc">Price: High to Low</MenuItem>
                <MenuItem value="rating">Highest Rated</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>

        <Grid container spacing={3}>
          {filteredProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
              <ProductCard {...product} onAddToCart={handleAddToCart} />
            </Grid>
          ))}
        </Grid>

        {filteredProducts.length === 0 && (
          <Typography
            variant="h6"
            color="text.secondary"
            align="center"
            sx={{ my: 8 }}
            data-testid="text-no-products"
          >
            No products found matching your filters
          </Typography>
        )}
      </Container>

      <Footer />

      <FilterSidebar
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        categories={categories.map((c) => c.name)}
        selectedCategories={selectedCategories}
        onCategoryChange={(category, checked) => {
          if (checked) {
            setSelectedCategories([...selectedCategories, category]);
          } else {
            setSelectedCategories(selectedCategories.filter((c) => c !== category));
          }
        }}
        priceRange={priceRange}
        onPriceChange={setPriceRange}
        onClearFilters={() => {
          setSelectedCategories([]);
          setPriceRange([0, 500]);
        }}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={() => alert('Checkout functionality coming soon!')}
      />
    </Box>
  );
}
