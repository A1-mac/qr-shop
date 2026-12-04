# QR Shop

A printable QR code that opens a minimal shop product page. It's a static site with no build step.

- `index.html`: the shop (search, categories, sort, grid/list view, product details, cart)
- `qr.html`: printable QR poster that points to the shop. It has Print and Download PNG buttons.
- `products.js`: shop name and products. Edit this to change what's listed.

The QR code always points to the folder `qr.html` is served from, so open `qr.html` on the
live https site before printing. A code printed from `localhost` won't open on a phone.

To update the live site, commit and push to `main`. GitHub Pages redeploys in about a minute.
