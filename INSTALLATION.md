# MujahidStore Frontend - Installation Guide

This is a standalone React + TypeScript + Material-UI e-commerce frontend.

## Quick Start

### Step 1: Download the Project

You can download this project in several ways:

**Option A: Using Replit's Download Feature**
1. In Replit, click the three dots menu (⋮) in the Files panel
2. Click "Download as zip" on the `mujahidstore-frontend` folder

**Option B: Download from Workspace**
The archive file `mujahidstore-frontend.tar.gz` is available in the workspace root.

**Option C: Clone/Copy Manually**
Copy all files from the `mujahidstore-frontend` folder to your local machine.

### Step 2: Extract (if downloaded as archive)

```bash
# For .tar.gz files
tar -xzf mujahidstore-frontend.tar.gz

# For .zip files
unzip mujahidstore-frontend.zip
```

### Step 3: Install Dependencies

Navigate to the project folder and install dependencies:

```bash
cd mujahidstore-frontend
npm install
```

This will install:
- React 19
- Material-UI (MUI) 5
- Emotion (for styling)
- Lucide React (for icons)
- TypeScript
- Vite (build tool)

### Step 4: Run the Development Server

```bash
npm run dev
```

The application will start at `http://localhost:5173`

### Step 5: Build for Production

When ready to deploy:

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## Project Features

✅ **Complete E-Commerce Frontend**
- Product catalog with filtering and search
- Shopping cart functionality
- Category browsing
- Dark/Light theme toggle
- Fully responsive design

✅ **Tech Stack**
- React 19 with TypeScript
- Material-UI (MUI) components
- Vite for fast development
- Modern ES6+ JavaScript

✅ **No Backend Required**
- All data is managed in-memory
- Perfect for showcasing or prototyping
- Easy to integrate with any backend API

## Customization

### Change Branding
- Update the title in `index.html`
- Modify the store name in `src/components/Navbar.tsx`
- Update theme colors in `src/theme.ts`

### Add More Products
Edit the `mockProducts` array in `src/pages/HomePage.tsx`

### Modify Categories
Edit the `categories` array in `src/pages/HomePage.tsx`

### Update Product Images
Place new images in `src/assets/` and import them in `HomePage.tsx`

## Deployment

You can deploy this frontend to:

- **Vercel**: `vercel deploy`
- **Netlify**: `netlify deploy`
- **GitHub Pages**: Build and push the `dist` folder
- **Any static hosting**: Upload the `dist` folder contents

## Need Help?

1. Check the main `README.md` for detailed documentation
2. Review component files in `src/components/`
3. Material-UI docs: https://mui.com
4. Vite docs: https://vitejs.dev

---

**MujahidStore** - Built with ❤️ using React, TypeScript, and Material-UI
