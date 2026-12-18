# Velvet Lookbook Template

Interactive fashion lookbook template inspired by high-end Shopify themes.

## Features
- Lookbook with tappable hotspots on models
- Sliding product cards
- Color & size selection
- Cart state with Zustand
- JSON-based data (easy to turn into admin later)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000/lookbook](http://localhost:3000/lookbook)

## Structure
- `/data` - products.json and lookbook.json
- `/components` - Lookbook, Hotspot, ProductCard
- `/lib/store.ts` - Cart store

## Next Steps
- Add real model & product images to `/public`
- Build a simple admin to edit the JSON files
- Add cart drawer UI
