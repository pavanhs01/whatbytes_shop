# Whatbytes Shop

Whatbytes Shop is a responsive e-commerce demo built with Next.js. It includes a 30-product catalog, search and filters, product detail galleries, a cart and checkout flow, and browser-stored demo accounts and orders.

## Deployment

**Vercel deployment URL:** _Paste your deployed Vercel URL here._

## Features

- **Catalog:** 30 products across Clothing, Electronics, and Home (10 per category).
- **Gallery-first order:** the default catalog order ranks products by available gallery photos and color galleries; ties keep their existing order.
- **Search and filters:** search by product name, brand, or category; filter by category, brand, and price (up to $1,000). Filter state is stored in shareable URL query parameters.
- **Sort options:** featured, price low-to-high, price high-to-low, and highest-rated.
- **Product details:** product photography, carousel where multiple photos are available, color selection where supported, quantity selection, ratings, and reviews.
- **Cart:** add products, update quantities, remove items, and view totals in the cart page or slide-out drawer.
- **Checkout:** validated delivery details, cash on delivery or demo card selection, order confirmation, and generated order reference.
- **Accounts:** register, sign in, edit a profile, and view orders placed while signed in.
- **Contact form:** client-side validation and confirmation feedback.
- Responsive layout, keyboard-accessible controls, accessible validation feedback, and reduced-motion support for the cart drawer.

## Catalog

### Clothing

- Northwind Men's Relaxed-Fit Cotton Crew Neck T-Shirt — $29
- Northwind Slim Leather Bifold Wallet with 6 Card Slots — $49
- Northwind Classic Denim Jacket – Mid-Weight, Button-Front, Chest Pockets — $89
- Kiprun Jogflow 150 Breathe Men's Running Shoes – Breathable Mesh — $99
- Northwind Ribbed Merino Wool Beanie – Warm Winter Knit Cap — $25
- Stride Canvas Low-Top Sneakers – Vulcanised Rubber Sole, Cotton Lining — $79
- House of Blanks 12 oz Cotton Fleece Pullover Hoodie – Heather Grey — $69
- Troubadour Apex Compact Backpack 4.0 – 16L Laptop Daypack — $129
- Solace Polarized Sunglasses for Men & Women – UV400 Protection — $149
- Northwind Cotton Crew Socks – Pack of 3 Pairs, Reinforced Heel & Toe — $19

### Electronics

- Sonic Wireless Over-Ear Headphones with Active Noise Cancellation, 30-Hour Battery — $219
- Apple Watch SE GPS (44 mm) with Midnight Sport Band — $349
- AgfaPhoto Realishot DC9200 Compact Camera – 24 MP, 4K, 10× Optical Zoom — $799
- Sonic True Wireless Earbuds with Charging Case & Touch Controls — $149
- realme 9 4G Smartphone – 108MP Triple Camera, 90Hz Super AMOLED — $999
- Vertex 2.4GHz Wireless Mouse – Silent Click, Rechargeable — $39
- Vertex Full-Size Mechanical Gaming Keyboard with Backlit Keys — $159
- Sonic Portable Bluetooth Speaker, IP67 Waterproof, 360° Sound — $129
- Vertex Adjustable Aluminium Laptop Stand – Ergonomic Riser, Foldable — $59
- Pulse 10,000mAh Power Bank with USB-C Fast Charging — $49

### Home

- Hearth Knitted Throw Blanket – Soft, Lightweight, for Sofa & Bed — $59
- Hearth LED Desk Lamp with Touch Dimmer & 3 Colour Modes — $69
- Hearth Handmade Ceramic Vase for Flowers & Dried Stems — $44
- Hearth Stoneware Coffee Mug Set of 4 – Microwave & Dishwasher Safe — $36
- Hearth Silent Quartz Wall Clock – 30 cm Minimal Design — $45
- Hearth Matte Ceramic Plant Pot with Drainage Hole & Saucer — $26
- Forge 5-Piece Stainless Steel Kitchen Knife Set with Wooden Block — $189
- Hearth Soy Wax Scented Candle – Sandalwood, 40-Hour Burn Time — $24
- Yogamatters Eco Everyday Yoga Mat – Ocean Green — $42
- Trailblaze Insulated Steel Water Bottle, 750 ml – Keeps Cold for 24 Hours — $34

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Catalog, search, filters, and sorting |
| `/product/[id]` | Product details, image gallery, ratings, and reviews |
| `/cart` | Cart contents and totals |
| `/checkout` | Delivery form, demo payment choice, and order confirmation |
| `/login` | Sign in or create a demo account |
| `/account` | Edit profile and view saved orders |
| `/about` | Project information |
| `/contact` | Client-side contact form |

Product detail routes are statically generated from the catalog. Unknown product IDs show a not-found page.

## Tech stack

- Next.js 16.5.1 App Router
- React 19
- Tailwind CSS 3.4
- lucide-react
- JavaScript modules and React Context
- Node.js built-in test runner

No environment variables or external API credentials are required.

## Getting started

Requires Node.js 20.9.0 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Available scripts:

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm start        # Serve the production build (run build first)
npm test         # Run the Node.js test suite
```

## Data and demo behavior

- Product, image, price, rating, and review data are defined in `lib/products.js` and `lib/reviews.js`.
- Product photos load from remote image URLs in the catalog, so viewing them requires an internet connection.
- The cart, accounts, session, and signed-in users' order history use browser `localStorage`. Data is local to that browser and is not synchronized to a server.
- The card payment choice is a demo and does not charge a card. Cash on delivery is also available.
- The contact form validates and confirms submission in the browser; it does not send email or call a backend.

## Project structure

```text
app/
  layout.js                  Root layout and providers
  page.js                    Catalog, filters, and sorting
  about/page.js              About page
  account/page.js            Profile and order history
  cart/page.js               Cart page
  checkout/page.js           Checkout and confirmation
  contact/page.js            Contact form
  login/page.js              Sign-in and registration
  product/[id]/page.js       Product detail and reviews
components/
  Header.js, Footer.js       Site navigation
  FilterSidebar.js           Category, brand, and price filters
  ProductGrid.js             Product listing grid
  ProductCard.js             Product cards
  ProductDetailGallery.js    Product images, carousel, and color choices
  ProductDetailActions.js    Quantity and add-to-cart actions
  CartDrawer.js               Slide-out cart
  SortSelect.js               Catalog sorting control
  Toaster.js                  Toast display
context/
  AuthContext.js             Demo accounts and orders
  CartContext.js             Cart state and persistence
  ToastContext.js            Toast notifications
lib/
  auth.js                    Account/profile validation and password hashing
  cart.js                    Cart reducer and quantity rules
  checkout.js                Checkout validation and order references
  products.js                Catalog, filtering, and sorting
  reviews.js                 Product reviews and rating helpers
  toast.js                   Toast state helpers
tests/                        Node.js unit tests
public/                       Static assets, including the logo
```

## Tests

Run all tests with:

```bash
npm test
```

The suite covers catalog data and filtering, cart behavior, checkout validation, account validation, reviews, and toast handling.

## Deploying to Vercel

1. Push the project to a Git provider such as GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Keep the detected Next.js settings and deploy. No environment variables are required for this demo.
4. Paste the deployment URL into the **Vercel deployment URL** field near the top of this README.
