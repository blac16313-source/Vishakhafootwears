# Vishakha Footwear — website data

This is a static website. It does **not** use Supabase, Firebase, or any other database.

## Where things live

- `index.html`, `products.html`, `women.html`, `men.html`, `kids.html`, `sports.html`, `about.html`, `contact.html`, `product.html`: page structure and editorial content.
- `styles.css`: all website styling and animations.
- `app.js`: browser-side behaviour and JSON data loader.
- `data/products.json`: product names, categories, photos, descriptions, prices, visibility and display order.
- `data/categories.json`: category names, slugs, visibility and display order.
- `data/site.json`: shop name, tagline, announcement, contact details and homepage settings.

## Adding real products

Edit `data/products.json` and add one object per product:

```json
{
  "id": "unique-product-id",
  "name": "Product name",
  "category": "Women",
  "image": "images/product-name.jpg",
  "description": "Short product description",
  "price": null,
  "badge": "",
  "featured": false,
  "active": true,
  "sortOrder": 21
}
```

Use one of these exact category names unless you also update `data/categories.json`: `Women`, `Men`, `Kids`, `Sports & Casual`.

Put uploaded product photos in the repository's `images/` folder and use a relative path such as `images/product-name.jpg`. Set `active` to `false` to hide a product without deleting it. Use a number for `price`, or `null` to show "Price on enquiry".

## Editing shop details

Edit `data/site.json`. Leave unknown contact fields as `null`; do not publish made-up phone numbers, addresses or opening hours.

## Deployment

Commit changes to the GitHub default branch. Vercel should deploy the new version automatically if its GitHub integration is still connected.

There is no database migration or Supabase dependency for this website. Do not run SQL or change the separate 7 Days Fitness database for Vishakha Footwear.
