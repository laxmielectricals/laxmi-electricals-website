# Laxmi Electricals — Apple-Inspired Catalog & WhatsApp Store

A clean, zero-dependency static website designed for **Laxmi Electricals** with studio product photography, variant pricing, a multi-item Quote Bag, and direct 1-tap WhatsApp ordering.

## Quick Customization (Before Hosting)
1. **Set Your WhatsApp Number, Address & Hours**:
   Open `config.js` and edit `whatsappNumber` (format: `91` + your 10-digit mobile number, e.g. `"919876543210"`), `phoneDisplay`, `address`, and `hours`.
2. **Edit Products & Prices**:
   Open `data/products.js` to add/update products, variants, MRP, selling price, or replace photos in `images/`.

## 100% Free Hosting Options (Zero Cost)
Because this is a pure static HTML/CSS/JS site (no backend or build step needed), you can host it free forever on any of these:

1. **Netlify Drop (Fastest — 30 seconds, no Git needed)**
   - Go to [app.netlify.com/drop](https://app.netlify.com/drop)
   - Drag and drop the entire `laxmi-electricals-apple` folder.
   - Your site goes live immediately on a free `https://....netlify.app` link!

2. **GitHub Pages (100% Free)**
   - Create a free GitHub repository, upload all files in this folder.
   - Go to **Settings → Pages → Source: `main` branch (`/(root)`) → Save**.

3. **Vercel / Cloudflare Pages (100% Free)**
   - Connect your GitHub repo or upload directly via dashboard (`Framework Preset: Other`, `Build Command: none`, `Output Directory: .`).

## Local Preview
```bash
python3 -m http.server 4175
```
Open `http://localhost:4175`.
