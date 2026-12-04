# QR Shop

A printable QR code that opens a minimal shop product page. It's a static site with no build step.

- `index.html`: the shop (search, categories, sort, grid/list view, product details, cart)
- `qr.html`: printable QR poster that points to the shop. It has Print and Download PNG buttons.
- `products.js`: shop name and products. Edit this to change what's listed.

The QR code always points to the folder `qr.html` is served from, so open `qr.html` on the
live https site before printing. A code printed from `localhost` won't open on a phone.

Prices are in Tanzanian shillings (TZS), set by `currency` in `products.js`.

To update the live site, commit and push to `main`. GitHub Pages redeploys in about a minute.
After editing `products.js`, bump the `?v=` number on its `<script>` tag in `index.html` and `qr.html`
(e.g. `products.js?v=3`) so phones don't show a cached copy.
