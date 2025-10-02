import {
  Drawer,
  Box,
  Typography,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Slider,
  Button,
  IconButton,
  Divider,
} from '@mui/material';
import { Close } from '@mui/icons-material';

interface FilterSidebarProps {
  open: boolean;
  onClose: () => void;
  categories: string[];
  selectedCategories: string[];
  onCategoryChange: (category: string, checked: boolean) => void;
  priceRange: number[];
  onPriceChange: (range: number[]) => void;
  onClearFilters: () => void;
}

export default function FilterSidebar({
  open,
  onClose,
  categories,
  selectedCategories,
  onCategoryChange,
  priceRange,
  onPriceChange,
  onClearFilters,
}: FilterSidebarProps) {
  return (
    <Drawer anchor="left" open={open} onClose={onClose} data-testid="drawer-filter">
      <Box sx={{ width: { xs: '100vw', sm: 300 }, p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" data-testid="text-filter-title">
            Filters
          </Typography>
          <IconButton onClick={onClose} data-testid="button-close-filter">
            <Close />
          </IconButton>
        </Box>

        <Divider sx={{ mb: 3 }} />

        <Typography variant="subtitle1" gutterBottom fontWeight={600}>
          Categories
        </Typography>
        <FormGroup>
          {categories.map((category) => (
            <FormControlLabel
              key={category}
              control={
                <Checkbox
                  checked={selectedCategories.includes(category)}
                  onChange={(e) => onCategoryChange(category, e.target.checked)}
                  data-testid={`checkbox-${category.toLowerCase()}`}
                />
              }
              label={category}
            />
          ))}
        </FormGroup>

        <Divider sx={{ my: 3 }} />

        <Typography variant="subtitle1" gutterBottom fontWeight={600}>
          Price Range
        </Typography>
        <Box sx={{ px: 1, mt: 2 }}>
          <Slider
            value={priceRange}
            onChange={(_, value) => onPriceChange(value as number[])}
            valueLabelDisplay="auto"
            min={0}
            max={500}
            data-testid="slider-price"
          />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
            <Typography variant="body2" data-testid="text-price-min">
              ${priceRange[0]}
            </Typography>
            <Typography variant="body2" data-testid="text-price-max">
              ${priceRange[1]}
            </Typography>
          </Box>
        </Box>

        <Button
          fullWidth
          variant="outlined"
          onClick={onClearFilters}
          sx={{ mt: 3 }}
          data-testid="button-clear-filters"
        >
          Clear Filters
        </Button>
      </Box>
    </Drawer>
  );
}
