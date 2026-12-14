# ÉLORA — The Art of Timeless Fashion

A luxury fashion e-commerce front end built with React, Vite, Tailwind CSS and Lucide icons.

## Features
- Home (hero, collections, bestsellers, brand story, campaign gallery, reviews, newsletter)
- Shop with category filters, price filter, sorting and search (`#/shop?q=…`)
- Product detail with gallery, size/colour selection, wishlist, add to bag
- Cart drawer, wishlist (localStorage), demo checkout with validation
- Scroll-reveal animations, page transitions, fully responsive, accessible

## Structure
- `src/pages/` — one file per screen
- `src/components/` — Navbar, Footer, CartDrawer, ProductCard, Reveal, Toast
- `src/context/StoreContext.jsx` — cart + wishlist state (localStorage)
- `src/data/products.js` — catalogue data (Unsplash placeholder photography)

## Run
```bash
npm install
npm run dev      # local dev server
npm run build    # production build
```

Note: cart/wishlist data is stored in the browser (localStorage) only — there is no backend. Replace Unsplash image URLs in `src/data/products.js` with brand photography for production.