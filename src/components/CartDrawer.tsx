import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider,
} from '@mui/material';
import { Close, Delete } from '@mui/icons-material';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem?: (id: string) => void;
  onCheckout?: () => void;
}

export default function CartDrawer({
  open,
  onClose,
  items,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <Drawer anchor="right" open={open} onClose={onClose} data-testid="drawer-cart">
      <Box sx={{ width: { xs: '100vw', sm: 400 }, p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" data-testid="text-cart-title">
            Shopping Cart
          </Typography>
          <IconButton onClick={onClose} data-testid="button-close-cart">
            <Close />
          </IconButton>
        </Box>

        <Divider sx={{ mb: 2 }} />

        {items.length === 0 ? (
          <Typography color="text.secondary" align="center" sx={{ my: 4 }} data-testid="text-empty-cart">
            Your cart is empty
          </Typography>
        ) : (
          <>
            <List sx={{ flexGrow: 1, overflow: 'auto' }}>
              {items.map((item) => (
                <ListItem
                  key={item.id}
                  secondaryAction={
                    <IconButton
                      edge="end"
                      onClick={() => onRemoveItem?.(item.id)}
                      data-testid={`button-remove-${item.id}`}
                    >
                      <Delete />
                    </IconButton>
                  }
                  data-testid={`item-cart-${item.id}`}
                >
                  <ListItemAvatar>
                    <Avatar src={item.image} variant="rounded" sx={{ width: 60, height: 60 }} />
                  </ListItemAvatar>
                  <ListItemText
                    primary={item.name}
                    secondary={
                      <>
                        <Typography component="span" variant="body2" color="text.primary">
                          ${item.price.toFixed(2)}
                        </Typography>
                        {' × ' + item.quantity}
                      </>
                    }
                    sx={{ ml: 2 }}
                  />
                </ListItem>
              ))}
            </List>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h6">Total:</Typography>
              <Typography variant="h6" data-testid="text-cart-total">
                ${total.toFixed(2)}
              </Typography>
            </Box>

            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={onCheckout}
              data-testid="button-checkout"
            >
              Checkout
            </Button>
          </>
        )}
      </Box>
    </Drawer>
  );
}
