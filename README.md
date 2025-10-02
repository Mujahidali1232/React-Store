# MujahidStore - E-Commerce Frontend

A modern, responsive e-commerce frontend built with React, TypeScript, and Material-UI.

## Features

- 🛍️ Product browsing with categories
- 🔍 Search and filter functionality
- 🛒 Shopping cart with real-time updates
- 🌓 Dark/Light theme toggle
- 📱 Fully responsive design
- 🎨 Beautiful Material-UI components

## Tech Stack

- **React** - UI library
- **TypeScript** - Type safety
- **Material-UI (MUI)** - Component library
- **Vite** - Build tool
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 16+ installed on your system

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open your browser and visit `http://localhost:5173`

### Building for Production

To create a production build:

```bash
npm run build
```

The optimized files will be in the `dist` folder.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
mujahidstore-frontend/
├── src/
│   ├── assets/          # Images and static files
│   ├── components/      # Reusable UI components
│   │   ├── Navbar.tsx
│   │   ├── ProductCard.tsx
│   │   ├── CartDrawer.tsx
│   │   ├── FilterSidebar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── CategoryCard.tsx
│   │   └── Footer.tsx
│   ├── pages/          # Page components
│   │   └── HomePage.tsx
│   ├── theme.ts        # MUI theme configuration
│   ├── App.tsx         # Main app component
│   └── main.tsx        # Entry point
├── public/             # Public assets
└── index.html          # HTML template
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features Overview

### Product Categories
- Audio
- Wearables
- Accessories
- Smart Home

### Shopping Cart
- Add/remove items
- Update quantities
- View total price
- Checkout (coming soon)

### Filters
- Category filtering
- Price range slider
- Search functionality
- Sort by price/rating

### Theme
- Light and dark mode support
- Persistent theme preference
- Smooth theme transitions

## Customization

To customize the theme, edit `src/theme.ts`:

```typescript
export const getTheme = (mode: 'light' | 'dark') => createTheme({
  palette: {
    mode,
    primary: {
      main: '#yourColor',
    },
    // ... more customization
  },
});
```

## License

This project is open source and available for personal and commercial use.

## Download as ZIP

To download this project as a ZIP file:

1. Navigate to the project folder
2. Create a zip file:
   ```bash
   zip -r mujahidstore-frontend.zip mujahidstore-frontend/
   ```

Or use your operating system's built-in zip functionality to compress the `mujahidstore-frontend` folder.
