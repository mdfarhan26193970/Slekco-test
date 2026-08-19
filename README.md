# Slekco — Multi-Brand E-Commerce Marketplace

A full-stack MERN marketplace: a customer storefront, a REST API, and an admin console for running
the catalogue. Six product categories, twelve brands, one cart, one checkout.

The front end holds **no hardcoded product data**. Every product, category, brand facet, order and
message travels over the API — which is why anything you publish in the admin panel appears on the
storefront immediately, with no rebuild and no restart.

```
┌─────────────────┐        ┌──────────────────┐        ┌──────────────┐
│  Storefront     │  REST  │  Express API     │Mongoose│   MongoDB    │
│  React + Vite   │───────▶│  Node.js         │───────▶│   slekco     │
│                 │  JSON  │  JWT · multer    │        │  5 collections│
│  Admin console  │───────▶│                  │        │              │
└─────────────────┘        └──────────────────┘        └──────────────┘
        :5173                      :5000                   :27017
```

---

## Table of contents

1. [Tech stack](#tech-stack)
2. [Quick start](#quick-start)
3. [Design system](#design-system)
4. [Frontend — storefront](#frontend--storefront)
5. [Admin panel](#admin-panel)
6. [Backend — API](#backend--api)
7. [Database](#database)
8. [Where files and data are stored](#where-files-and-data-are-stored)
9. [Folder structure](#folder-structure)
10. [Engineering notes](#engineering-notes)
11. [Deployment](#deployment)
12. [Troubleshooting](#troubleshooting)

---

## Tech stack

### Frontend

| Technology | Version | Why it's here |
| --- | --- | --- |
| **React** | 18.3 | UI library — function components and hooks throughout, no class components |
| **Vite** | 5.3 | Dev server with HMR and the production bundler; also proxies `/api` in development |
| **React Router** | 6.26 | Client-side routing, nested layouts, URL-driven shop filters |
| **Tailwind CSS** | 3.4 | Utility-first styling with a custom token layer in `tailwind.config.js` |
| **PostCSS + Autoprefixer** | 8.4 / 10.4 | Tailwind's build pipeline and vendor prefixing |
| **Context API + hooks** | built-in | State management — no Redux; four small providers cover cart, wishlist, auth and toasts |
| **Fetch API** | built-in | Wrapped once in `api/client.js`; no axios dependency |

Zero UI libraries. Every button, field, drawer, rating and icon is written in-house so the design
stays consistent and the bundle stays small (**~86 KB gzipped JS, ~7.6 KB gzipped CSS**).

### Backend

| Technology | Version | Why it's here |
| --- | --- | --- |
| **Node.js** | 18+ | Runtime, ES modules (`"type": "module"`) |
| **Express** | 4.19 | HTTP server and routing |
| **MongoDB** | 6+ | Document database |
| **Mongoose** | 8.5 | Schemas, validation, virtuals, population, indexes |
| **jsonwebtoken** | 9.0 | Stateless auth tokens |
| **bcryptjs** | 2.4 | Password hashing (10 rounds, via a pre-save hook) |
| **multer** | 1.4 | Multipart image uploads to disk |
| **helmet** | 7.1 | Security headers |
| **cors** | 2.8 | Cross-origin access for a separately hosted client |
| **express-rate-limit** | 7.4 | 300 requests/minute per IP on `/api` |
| **morgan** | 1.10 | Request logging |
| **slugify** | 1.6 | URL-safe slugs for products and categories |
| **dotenv** | 16.4 | Environment configuration |

---

## Quick start

**Requirements:** Node 18 or newer, and MongoDB running locally (or a MongoDB Atlas URI).

```bash
# 1 — install both apps
npm run install:all

# 2 — configure the API
cp server/.env.example server/.env      # Windows: copy server\.env.example server\.env

# 3 — load the demo catalogue
npm run seed                            # 6 categories, 30 products, 2 users

# 4 — run both apps, in two terminals
npm run dev:server                      # http://localhost:5000
npm run dev:client                      # http://localhost:5173
```

You should see `Seeded 6 categories, 30 products, 2 users.` after step 3. If the storefront loads
but shows no category links, step 3 did not run.

### Environment variables

`server/.env`

| Variable | Default | Notes |
| --- | --- | --- |
| `PORT` | `5000` | API port |
| `NODE_ENV` | `development` | Controls stack traces in error responses and log format |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/slekco` | Local or Atlas connection string |
| `JWT_SECRET` | — | **Change this.** Any long random string |
| `JWT_EXPIRES_IN` | `7d` | Token lifetime |
| `CLIENT_URL` | `http://localhost:5173` | CORS allow-list, comma-separated for several origins |

`client/.env` — only needed when the API is not on the same host:

| Variable | Notes |
| --- | --- |
| `VITE_API_URL` | Leave empty in development; Vite proxies `/api` to port 5000 |

### Seeded accounts and codes

| | |
| --- | --- |
| Admin | `admin@slekco.com` / `admin123` |
| Customer | `ananya@example.com` / `test1234` |
| Coupons | `SLEK10` (10% off) · `WELCOME5` (5% off) |
| Free delivery | Orders over ₹999, otherwise ₹49 |

---

## Design system

A marketplace is plural, so the palette is too. **Each category owns an accent colour**, and that
colour follows the category everywhere — the nav dot, the category tile, the hairline that slides
across a product card on hover, the discount badge, the glow behind a hero tile, the tint behind a
product photo. The signature element is the **spectrum rail**: six colour segments under the header,
splitting sections and capping the footer.

| Token | Hex | Used for |
| --- | --- | --- |
| Ink | `#14161A` | Body text, primary buttons, footer, admin sidebar |
| Ink soft / mute | `#3A3F47` / `#6E747E` | Secondary text, metadata |
| Canvas | `#F1F2F6` | Page background |
| Surface | `#FFFFFF` | Cards, inputs, sheets |
| Line / line strong | `#E4E6EB` / `#CFD3DB` | Borders, dividers |
| Brand | `#2F4BF0` | Focus rings, primary hover |
| Electronics | `#2F4BF0` | Category accent |
| Fashion | `#D6246E` | Category accent |
| Home & Living | `#12876F` | Category accent |
| Beauty | `#7A46E0` | Category accent |
| Fitness | `#E08700` | Category accent |
| Accessories | `#0E8FA8` | Category accent |
| Success / danger | `#12876F` / `#D63A2E` | Confirmations, errors |

**Typography**

- **Bricolage Grotesque** — display face, used with restraint for headings and prices
- **Instrument Sans** — body copy and UI
- **IBM Plex Mono** — SKUs, counts, eyebrows, order numbers; the tag-and-label vernacular of a shop floor

**Motion** — 200–500 ms `cubic-bezier(.22,.61,.36,1)` transitions: card lift on hover, image scale,
quick-add bar sliding up, spectrum segments staggering in on load, cart badge popping on change.

**Accessibility floor** — visible keyboard focus on everything, a skip-to-content link, `aria-live`
on toasts and quantity steppers, labelled icon buttons, `aria-invalid` + `aria-describedby` on every
field, and `prefers-reduced-motion` honoured globally.

**Responsive** — mobile-first. Single-column layouts, a slide-over navigation drawer, a bottom-sheet
filter panel, horizontal snap-scrolling product rails, and always-visible add-to-cart buttons on
touch devices (the hover quick-add is desktop-only).

---

## Frontend — storefront

### Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/shop` | Product listing |
| `/product/:slug` | Product details |
| `/cart` | Shopping cart |
| `/checkout` | Checkout |
| `/order/:orderNumber` | Order confirmation |
| `/wishlist` | Saved items |
| `/account` | Sign in / register |
| `/contact` | Contact form |
| `*` | 404 |

### Features by page

**Home**
- Sticky navbar: logo, search, category rail with accent dots, wishlist, account and cart icons with live count badges
- Announcement strip; mobile hamburger drawer and an always-visible mobile search field
- Hero: asymmetric split with three staggered product tiles, each glowing in its category colour, prices pulled live from the API
- Value strip — delivery, returns, verification, support
- Category grid — six tiles, accent-tinted, with live product counts
- Brand rail — typographic chips showing entry price per brand, linking to filtered results
- Trending rail — best sellers by units sold
- Promo banner with coupon code
- New arrivals rail
- Footer: category links, help and company columns, social icons, spectrum rail

**Product listing (`/shop`)**
- Responsive grid — 2 columns on mobile, 4 on desktop
- Full-text search across name, brand, tags and description
- Category filter with live counts, multi-select brand filter, price range (quick ranges + custom min/max), rating filter
- Sorting: newest, most popular, price ascending/descending, top rated
- Removable filter chips and a clear-all action
- Numbered pagination
- **All filters live in the URL** — every filtered view is shareable and the back button behaves correctly
- Desktop sidebar and mobile bottom sheet render the *same* filter component, so they cannot drift apart
- Skeleton loaders while fetching; distinct empty and error states with a retry action

**Product card**
- Photo on an accent-tinted panel, scaling on hover
- Accent hairline sliding across the top on hover
- Discount percentage badge and optional custom badge ("Best seller")
- Wishlist heart, filled when saved, with `aria-pressed`
- Brand and category with accent dot, name clamped to two lines
- Half-star accurate rating with review count
- Price, struck-through MRP
- Quick-add bar sliding up on hover (desktop) / persistent add button (mobile)
- "Back in stock soon" overlay when stock is zero

**Product details**
- Gallery — large image with a thumbnail strip, vertical on desktop, horizontal on mobile
- Breadcrumbs, brand chip linking to brand results, SKU
- Rating, price, MRP, savings percentage
- Highlights checklist, quantity stepper capped at available stock
- Stock signal — "In stock" / "Only N left" / "Out of stock"
- Add to cart, Buy now, wishlist toggle
- Delivery / returns / warranty strip
- Full description and a specifications table
- Related products from the same category or brand
- Sticky purchase column on desktop

**Cart**
- Line items with image, brand, name, per-unit and line totals
- Quantity stepper, remove action, continue-shopping link
- Coupon entry with validation and a remove option
- Summary: subtotal, brand discounts, coupon discount, delivery, total
- "Add ₹X more for free delivery" nudge
- Empty state with a route back into the catalogue
- **Persists in `localStorage`** — closing the tab does not lose the cart

**Checkout**
- Contact and address form with per-field validation (email format, 6-digit PIN, phone characters)
- Payment method choice: cash on delivery, UPI, card
- Order summary with line items
- Posts a real order to the API and redirects to a confirmation page
- Server rejects with a readable message if stock ran out mid-session

**Account**
- Sign in / register toggle, JWT stored in `localStorage`, session restored on reload via `/users/me`
- Admins are redirected to `/admin` on sign in

**Contact**
- Name, email, subject and message with client-side validation, a live character counter, and clear
  error / success states; submissions land in the admin inbox

---

## Admin panel

Sign in at `/account` with an admin account — you are redirected to **`/admin`**, and a black
**Admin** button appears in the storefront header for later.

The console is guarded by `RequireAdmin`: signed-out visitors go to the sign-in page, and customer
accounts get a plain explanation rather than a blank screen. **The server enforces the same rule
independently** — every admin endpoint runs `protect` + `adminOnly`, so the UI guard is convenience,
not security.

Visually it is a deliberately different environment from the shop: dark rail on the left, dense work
surface on the right, same design tokens.

### Dashboard
- Product, order and customer counts, plus lifetime revenue
- Low-stock list (15 or fewer), linking straight to the edit form
- Six most recent orders with status pills
- Unread support message alert

### Products
- Search by name, brand or SKU (debounced)
- Filter by category and by status: all / live / hidden / low stock
- Sort by newest, name, price or stock
- Row actions: publish–hide toggle, edit, delete
- **Shows hidden products too** — the public endpoint never does
- Delete asks for confirmation and explains that hiding is the reversible alternative
- Paginated, 20 per page

### Add / edit product
- **Basics** — name, brand, category dropdown, short description, full description
- **Images** — upload files from your computer *or* paste URLs; thumbnails with the first tagged "Main"; remove any image; at least one required
- **Highlights** — add and remove bullet rows
- **Specifications** — add and remove key/value rows
- **Pricing and stock** — selling price, MRP (with a live "shows as −N%" hint), stock, optional badge
- **Visibility** — live on storefront, featured, trending; comma-separated tags that feed search
- **Live card preview** — see exactly how the product will look on the shop while you type
- Field-level validation with focus moved to the first error

### Categories
- Create, edit and delete
- Accent colour picker — eight presets plus a custom colour input; the chosen colour immediately drives that category across the whole storefront
- Cover image, description, sort order
- Deletion is refused while products still reference the category, with the count in the message

### Orders
- Search by order number, customer name or email; filter by status
- Expand a row for line items, delivery address, payment method and coupon
- Change status inline: placed → packed → shipped → delivered → cancelled
- Marking an order delivered also marks it paid

### Messages
- Contact-form inbox, newest first, unread marked with a dot and a heavier border
- Mark as read; click the address to reply by email

---

## Backend — API

Base URL: `http://localhost:5000/api`. Every response is `{ success, ... }`; errors return
`{ success: false, message, errors? }` with a matching status code.

### Public endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | API index — lists every endpoint |
| `GET` | `/products` | List with `q, category, brand, minPrice, maxPrice, rating, sort, page, limit, featured, trending`; returns items, pagination and brand/price facets |
| `GET` | `/products/trending` | Best sellers by units sold |
| `GET` | `/products/brands` | Brands with product counts and entry price |
| `GET` | `/products/:idOrSlug` | Single product with its category populated |
| `GET` | `/products/:idOrSlug/related` | Same category or brand, top rated first |
| `GET` | `/categories` | Categories with live product counts |
| `GET` | `/categories/:slug` | Single category |
| `POST` | `/orders` | Place an order |
| `GET` | `/orders/:orderNumber` | Order lookup by number |
| `POST` | `/users/register` · `/users/login` | Returns `{ user, token }` |
| `GET` | `/users/me` | Current user (Bearer token) |
| `POST` | `/contact` | Submit a support message |

### Admin endpoints — Bearer token, `role: admin`

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/admin/stats` | Dashboard counts, revenue, low stock, recent orders |
| `GET` | `/admin/products` | Product list including hidden ones, with admin filters |
| `POST` | `/admin/uploads` | Multipart upload, field `images`, up to 6 files → public URLs |
| `POST` `PUT` `DELETE` | `/products` · `/products/:id` | Create, edit, remove a product |
| `POST` `PUT` `DELETE` | `/categories` · `/categories/:id` | Create, edit, remove a category |
| `GET` | `/orders` | All orders, searchable and filterable |
| `PATCH` | `/orders/:id/status` | Move an order through its lifecycle |
| `GET` | `/contact` · `PATCH /contact/:id/read` | Support inbox |
| `GET` | `/orders/mine` | Signed-in user's own orders |

Sorting keys: `newest`, `popular`, `price-asc`, `price-desc`, `rating`.

```bash
curl "http://localhost:5000/api/products?category=fashion&sort=price-asc&limit=4"
curl "http://localhost:5000/api/products/aurex-nova-pro-wireless-headphones"
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@slekco.com","password":"admin123"}'
```

### Security

- Passwords hashed with bcrypt in a Mongoose pre-save hook; `password` is `select: false` so it never leaks into a response
- JWT in the `Authorization: Bearer` header, verified on every protected route
- `helmet` security headers, CORS locked to `CLIENT_URL`, 300 req/min rate limit on `/api`
- **Order totals are recalculated server-side** from live database prices — the client's numbers are never trusted
- Stock is checked before an order is accepted and decremented after
- Uploads restricted by MIME type (JPG, PNG, WebP, AVIF, GIF), 5 MB per file, 6 files per request

---

## Database

MongoDB database `slekco`, five collections.

### `products`

| Field | Type | Notes |
| --- | --- | --- |
| `name` | String | Required |
| `slug` | String | Unique, indexed; generated once from brand + name |
| `sku` | String | Unique, sparse |
| `brand` | String | Required, indexed |
| `category` | ObjectId → `categories` | Required, indexed |
| `shortDescription` / `description` | String | Card line / product page copy |
| `highlights` | [String] | Bullets |
| `specs` | [{ key, value }] | Specification table |
| `images` | [String] | At least one required; URLs, not binaries |
| `price` / `mrp` / `currency` | Number / Number / String | Selling price, struck-through price, `INR` |
| `stock` / `sold` | Number | Inventory and units sold |
| `rating` / `numReviews` / `reviews` | Number / Number / [subdoc] | Ratings |
| `tags` | [String] | Feeds search |
| `badge` | String | e.g. "Best seller" |
| `isFeatured` / `isTrending` / `isActive` | Boolean | Homepage hero, trending rail, published state |
| `createdAt` / `updatedAt` | Date | Automatic |

Virtuals: `discountPercent`, `inStock`. Text index on name, brand, tags, shortDescription.

### `categories`
`name` (unique) · `slug` · `description` · `image` · `accent` (hex) · `icon` · `isActive` ·
`sortOrder` · timestamps · virtual `productCount`

### `users`
`name` · `email` (unique, lowercase) · `password` (bcrypt, hidden) · `phone` ·
`role` (`customer` | `admin`) · `addresses[]` · `wishlist[]` · timestamps

### `orders`
`orderNumber` (`SLK-XXXXXX`) · `user` · `customer{name,email,phone}` ·
`items[{product, name, brand, image, price, quantity}]` · `shippingAddress` ·
`paymentMethod` (`cod`|`card`|`upi`) · `itemsTotal` · `discount` · `shipping` · `total` ·
`couponCode` · `status` (`placed`|`packed`|`shipped`|`delivered`|`cancelled`) · `isPaid` · `paidAt` ·
timestamps

### `messages`
`name` · `email` · `subject` · `message` · `isRead` · timestamps

---

## Where files and data are stored

**Text data → MongoDB.** Everything typed into the admin form becomes a document in `products`,
`categories`, `orders`, `users` or `messages`.

**Images → the filesystem.** The database only stores the URL string.

| Image source | File location | URL stored in `product.images[]` |
| --- | --- | --- |
| Uploaded through the admin panel | `server/uploads/` | `http://localhost:5000/uploads/watch-m3x9k2ab.jpg` |
| Seeded demo products | Unsplash's servers | `https://images.unsplash.com/photo-…` |
| Pasted URL | Wherever you pasted it from | That URL, unchanged |

Uploaded filenames get a timestamp and random suffix, so two files called `image.jpg` never collide.
Express serves the folder read-only via `app.use('/uploads', express.static(...))`.

To inspect: open `server/uploads` in your file manager for the images, and MongoDB Compass on
`mongodb://127.0.0.1:27017` for the data — or just visit `http://localhost:5000/api/products`.

Two things worth knowing: deleting a product removes the document but leaves its image file on disk,
and `server/uploads/*` is gitignored so photos do not travel with the repository.

---

## Folder structure

```
slekco/
├─ package.json                    Root scripts — install, seed, dev, build
├─ README.md
├─ .gitignore
│
├─ server/                         Node.js + Express + MongoDB
│  ├─ .env.example
│  ├─ uploads/                     Admin-uploaded product images
│  └─ src/
│     ├─ index.js                  App bootstrap — helmet, cors, rate limit, static uploads
│     ├─ config/db.js              Mongo connection
│     ├─ models/                   Product · Category · User · Order · Message
│     ├─ controllers/              product · category · order · user · message · admin
│     ├─ routes/                   Thin routers, mounted in routes/index.js
│     ├─ middleware/               asyncHandler · auth (JWT) · error · upload (multer)
│     ├─ utils/token.js            JWT signing
│     └─ seed/                     seed.js + categories.data.js + products.data.js
│
└─ client/                         React + Vite + Tailwind
   ├─ index.html                   Google Fonts, meta, root node
   ├─ vite.config.js               Dev server + /api proxy
   ├─ tailwind.config.js           The design token system
   └─ src/
      ├─ main.jsx                  Provider tree
      ├─ App.jsx                   All routes, storefront and admin
      ├─ index.css                 Tailwind layers, base styles, component classes
      ├─ api/                      client.js (fetch wrapper) + one module per resource
      ├─ components/
      │  ├─ ui/                    Button · Field · Icon · Rating · Drawer · Spectrum ·
      │  │                         Skeleton · StateMessage · QuantityStepper · ProductImage · Badge
      │  ├─ layout/                Navbar · Footer · Layout · Logo · SearchBar
      │  ├─ product/               ProductCard · ProductGrid · ProductRail · FilterPanel ·
      │  │                         SortSelect · Gallery
      │  ├─ home/                  Hero · CategoryGrid · BrandRail · PromoBanner ·
      │  │                         ValueStrip · SectionHead
      │  └─ admin/                 AdminLayout · RequireAdmin · AdminHeader · ConfirmDialog
      ├─ context/                  Catalog · Cart · Wishlist · Auth · Toast
      ├─ hooks/                    useApi · useDebounced · useLocalStorage · useLockBody
      ├─ pages/                    Home · Shop · ProductDetails · Cart · Checkout ·
      │  │                         OrderConfirmation · Wishlist · Account · Contact · NotFound
      │  └─ admin/                 Dashboard · Products · ProductForm · Categories ·
      │                            Orders · Messages
      └─ utils/                    format.js (currency, discounts) · validation.js
```

---

## Engineering notes

**Reusable components.** One `Button` with six variants and four sizes. One `Field` primitive backing
every input, textarea and select, so all forms report errors identically — red border, message below,
`aria-describedby` wired up. One `Icon` component holding the entire inline SVG set, so there is no
icon package in the bundle.

**One filter component, two placements.** `FilterPanel` is rendered in the desktop sidebar and inside
the mobile bottom sheet. They cannot drift apart because they are the same component.

**Request cancellation.** `useApi` aborts in-flight requests when dependencies change, so clicking
filters quickly never renders a stale response over a newer one.

**URL as state.** Shop filters and admin list filters live in the query string. Views are shareable,
the back button works, and a refresh keeps your place.

**Graceful image failure.** `ProductImage` falls back to a tinted monogram in the category's accent
colour if a remote image will not load — no broken-image glyphs.

**Server-side truth.** Order totals, discounts and shipping are recalculated from database prices.
Stock is validated before acceptance. The client cannot change what it pays.

**Stable slugs.** Product slugs are generated once from brand + name and do not change on rename, so
existing links and shared URLs keep working. Delete and recreate if you need a different URL.

**Optimistic-free UI.** Every mutating action confirms from the server before the list refreshes, so
what you see in the admin panel is what is actually in the database.

**Scripts**

| Command | Runs |
| --- | --- |
| `npm run install:all` | Install both apps |
| `npm run seed` | Load demo data (wipes and reloads collections) |
| `npm run dev:server` | API with nodemon |
| `npm run dev:client` | Vite dev server |
| `npm run build` | Production bundle into `client/dist` |
| `npm --prefix server run seed:destroy` | Empty every collection |

---

## Deployment

**API** — set `NODE_ENV=production`, a strong `JWT_SECRET`, a `MONGO_URI` (Atlas works as-is), and
`CLIENT_URL` to your deployed front-end origin. Run `npm start` in `server/`.

**Client** — set `VITE_API_URL` to the full API origin, run `npm run build`, and deploy
`client/dist` to any static host. Configure the host to rewrite unknown paths to `index.html` so
client-side routing works on refresh.

**Images in production** — local disk storage does not survive most container platforms. Swap the
disk storage in `server/src/middleware/upload.js` for S3, Cloudinary or similar; nothing else in the
codebase needs to change, because the rest of the app only ever handles URLs.

---

## Troubleshooting

| Symptom | Cause and fix |
| --- | --- |
| Header shows no category links, hero tiles stay grey | Database is empty — run `npm run seed`. Confirm by checking that `GET /api/categories` returns more than `{"success":true,"items":[]}` |
| Login returns 401 with the seeded credentials | The seed did not run, so the admin user does not exist. Run `npm run seed` |
| "Could not reach the Slekco API" | The API is not running, or is on a different port than the Vite proxy expects |
| `MongoDB connection failed` on startup | MongoDB is not running, or `MONGO_URI` is wrong |
| Uploads fail with 401 | The admin token expired — sign in again |
| Uploads fail with a size message | Files must be under 5 MB each, 6 per request |
| A new product does not appear on the shop | The *Live on storefront* toggle is off — it is a draft. Turn it on, or use the publish toggle in the product list |
| Category will not delete | Products still reference it. Move them to another category first |
