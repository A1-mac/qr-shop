// Sample shop data. Edit this file to change the shop name or products.
window.SHOP = {
  name: "Quiet Goods",
  tagline: "Everyday objects, made well.",
  currency: "$"
};

// tint: background colour of the product tile
window.PRODUCTS = [
  { id: 1,  name: "Stoneware Bowl",        cat: "Kitchen",    price: 24,  stock: 18, rating: 4.8, tint: "#efe7dc", desc: "Hand-glazed stoneware, 16 cm. Dishwasher and microwave safe." },
  { id: 2,  name: "Oak Serving Board",     cat: "Kitchen",    price: 42,  stock: 7,  rating: 4.6, tint: "#ece3d3", desc: "Solid oak with a leather hanging loop. Oiled, not varnished." },
  { id: 3,  name: "Linen Tea Towels (2)",  cat: "Kitchen",    price: 18,  stock: 0,  rating: 4.5, tint: "#e8ebe4", desc: "Stonewashed European linen. Gets softer with every wash." },
  { id: 4,  name: "Pour-Over Set",         cat: "Coffee",     price: 58,  oldPrice: 72, stock: 11, rating: 4.9, tint: "#e6e1db", desc: "Glass carafe and ceramic dripper for two cups." },
  { id: 5,  name: "House Blend Beans",     cat: "Coffee",     price: 16,  stock: 40, rating: 4.7, tint: "#e9dfd6", desc: "Medium roast, 250 g. Notes of cocoa, cherry and toffee." },
  { id: 6,  name: "Double-Wall Cup",       cat: "Coffee",     price: 22,  stock: 3,  rating: 4.4, tint: "#e3e7ea", desc: "Borosilicate glass, 250 ml. Keeps drinks hot, hands cool." },
  { id: 7,  name: "Paper Table Lamp",      cat: "Home",       price: 89,  stock: 6,  rating: 4.8, tint: "#f1ece2", desc: "Washi paper shade on a beech base. Warm, diffused light." },
  { id: 8,  name: "Wool Throw",            cat: "Home",       price: 120, oldPrice: 145, stock: 9, rating: 4.9, tint: "#e5e2dd", desc: "Merino blend, 130 × 180 cm. Woven in Portugal." },
  { id: 9,  name: "Ceramic Vase",          cat: "Home",       price: 36,  stock: 14, rating: 4.6, tint: "#e9e4e7", desc: "Matte white with a raw clay base, 22 cm tall." },
  { id: 10, name: "Dot Grid Notebook",     cat: "Stationery", price: 14,  stock: 52, rating: 4.7, tint: "#e4e8ef", desc: "A5, 160 pages of 100 gsm paper. Lays flat." },
  { id: 11, name: "Brass Pen",             cat: "Stationery", price: 32,  stock: 2,  rating: 4.8, tint: "#ede6d6", desc: "Solid brass body that darkens with age. Takes standard refills." },
  { id: 12, name: "Desk Tray",             cat: "Stationery", price: 28,  stock: 0,  rating: 4.3, tint: "#e6e6e3", desc: "Powder-coated steel tray for pens, keys and clips." },
  { id: 13, name: "Olive Oil Soap",        cat: "Bath",       price: 9,   stock: 64, rating: 4.6, tint: "#e6ebe2", desc: "Cold-process bar, unscented. Made in small batches." },
  { id: 14, name: "Waffle Bath Towel",     cat: "Bath",       price: 46,  stock: 12, rating: 4.7, tint: "#ebe7e1", desc: "Organic cotton, light and quick to dry." },
  { id: 15, name: "Canvas Tote",           cat: "Outdoor",    price: 26,  stock: 21, rating: 4.5, tint: "#e8e3d8", desc: "Heavy 16 oz canvas with an inside pocket." },
  { id: 16, name: "Enamel Camp Mug",       cat: "Outdoor",    price: 15,  stock: 4,  rating: 4.4, tint: "#e2e6e5", desc: "Steel with enamel coating, 350 ml. Good on a stove." }
];
