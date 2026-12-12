# AMIGOS Coffee — Website

Responsive React + Vite website for AMIGOS Coffee, styled around the official black-and-gold logo.

## Run locally

1. Install Node.js (LTS).
2. Open this `amigos-final` folder in VS Code.
3. Open Terminal and run `npm install`.
4. Run `npm run dev`.
5. Open the local URL Vite prints (usually `http://localhost:5173`).

## Included

- Responsive desktop and mobile layout with mobile navigation
- Official AMIGOS logo in the header and footer
- Cinematic coffee hero image and café photo gallery
- Homepage menu preview and a complete, continuously stacked menu with live search
- Menu prices from the supplied printed menu
- Café story, location section, and the supplied Google Maps embed
- Google Maps directions link
- SEO title, description, social preview metadata, and favicon
- Reduced-motion support

## Business details to confirm before publishing

Edit `src/config.js` and add the verified phone number, WhatsApp number, Instagram URL, and opening hours. The supplied Google Maps embed and place reference are already included. Do not publish until the business contact details and all menu prices have been checked by the café.

## Build for deployment

Run `npm run build`. The production website will be generated in `dist/`. You can deploy the `dist/` folder to Netlify or Vercel.

## Not connected

Online ordering, reservations, digital loyalty cards, payments, and customer accounts are not implemented.
