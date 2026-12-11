# Local Business Site Kit

A polished, mobile-first website demo for a neighbourhood food business. It is built as a starter that can be adapted for cafés, tiffin services, bakeries, and other local businesses.

**Live demo:** https://rishi-codes24.github.io/local-business-site-kit/  
**Portfolio:** https://rishi-codes24.github.io/portfolio/

> The business name, address, hours, menu, prices, and food photos in this demo are examples. Replace them with client-approved information before publishing for a real business. This is a front-end demo and does not process payments or send orders to a restaurant system.

## What it demonstrates

- Responsive layout for mobile, tablet, and desktop
- Filterable sample menu and interactive order basket
- WhatsApp order message, enabled after adding the business number
- Central business settings in `site-config.js`
- Static hosting with GitHub Pages and GitHub Actions
- No framework, database, or paid service required

## Preview

The demo includes a landing page, menu cards, a short brand story, location and hours sections, and a floating order basket. Replace the sample images and copy with assets the business has permission to use.

## Run locally

Open `index.html` in a browser. For a local development server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customise for a business

1. Edit `site-config.js`: business name, address, opening hours, currency, and WhatsApp number.
2. Edit the `menuItems` array in `app.js`: real menu names, descriptions, prices, image URLs, and categories.
3. Replace the images with photos supplied by the client or images they have permission to use.
4. Update the page title and description in `index.html`.
5. Check the site on a phone and laptop, and test the WhatsApp order with the business owner before launch.

WhatsApp number format: country code plus number, digits only (for example, `919876543210`). Keep it blank until the real business approves the number to display.

## Deploy

The included GitHub Actions workflow publishes the root folder to GitHub Pages whenever changes are pushed to `main`. In the repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** once.

## Project status

This is a portfolio and client-demo starter. It has no backend, customer database, payment processing, delivery tracking, or admin dashboard.

## License

MIT. See [LICENSE](LICENSE).
