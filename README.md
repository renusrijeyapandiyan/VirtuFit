# VirtuFit — a marketplace with AR try-on built in

A working prototype of VirtuFit as a real online marketplace (in the spirit of
Meesho/Amazon) — search, categories, deals, product detail pages, reviews,
cart and checkout — with one feature none of those have: point your camera
or upload a photo, and any product drops onto your real body automatically.

```
virtufit/
├── index.html        Home — hero, category rail, deals, trending
├── products.html     Shop — search, sidebar filters, sort, discount pricing
├── product.html       Product detail — price/offers, sizes, reviews, related items
├── login.html / register.html
├── dashboard.html     My Account hub
├── upload.html        Upload/capture your photo + body profile
├── tryon.html          Virtual Try-On (camera or photo, real body tracking)
├── cart.html           Cart + checkout
├── history.html        Order history
├── saved.html          Wishlist + saved try-on looks
├── css/style.css      Design system (see tokens below)
├── js/store.js         Data layer: auth, catalog, cart, orders, reviews, fit engine
├── js/garments.js      Procedural garment illustrations + AR overlay renderer
├── js/chrome.js        Shared marketplace header/footer
└── backend/            Reference Node/Express + MongoDB backend (optional, see below)
```

## Run it (30 seconds)

Camera access needs the page served over `http://`, not opened as a `file://`
path. From inside the `virtufit` folder:

```bash
python3 -m http.server 8080
# or: npx serve .
```

Then open **http://localhost:8080**.

## What's here

- **Home** — hero banner, a category rail (Tops, Dresses, Footwear, Eyewear, Jewelry, Watches, Bags…), a "Deals of the day" strip with a live countdown, and a trending grid.
- **Shop** (`products.html`) — a real sidebar: category checkboxes, price bands, minimum star rating, plus a sort dropdown (popularity, price, rating, discount) and the header search bar.
- **Product detail page** (`product.html`) — this didn't exist before and is the biggest structural addition: price with strikethrough MRP and discount %, bank-offer/EMI/delivery-date lines, a size selector wired to the fit engine, Add to Cart / Buy Now, a specs table, customer reviews, and a related-products rail. The **"Try It On"** button is the loud, on-brand CTA every card and detail page carries — the thing a normal marketplace can't do.
- **Try-On** (`tryon.html`) — live camera or your saved photo, real body detection (MoveNet, via TensorFlow.js) that finds your shoulders/hips/wrists/eyes and auto-places the item, with drag-to-move, scroll-to-resize, and a visible status badge that tells you exactly why auto-fit isn't available if it isn't (blocked network, WebGL issue, etc.) rather than failing silently.
- **Cart → checkout → order history** — quantities, a saved delivery address, and a real "Place order" flow that shows up in Order History afterward.
- **Wishlist & saved looks** — bookmark products, and every AR try-on you save gets its own gallery with delete.

## The catalog

23 products across 9 categories (Tops, Outerwear, Dresses, Bottoms, Footwear,
Eyewear, Jewelry, Watches, Bags), each with a deterministic rating, review
count, units-sold figure, and MRP/discount — the same product always shows
the same numbers on reload, no server needed. A handful carry "New" or
"Bestseller" flags. Reviews on the product page are generated from a small
mock-review pool, seeded per product so they're stable too.

## Real photos vs. illustrations — an honest note

Every product is a procedural SVG illustration (see `js/garments.js`) —
colored, shaded, and patterned to read as real fabric, and also used as the
literal AR overlay in Try-On. I can't embed real product photography here;
that's someone else's copyrighted work, and this build has no
image-generation tool to manufacture a photorealistic substitute.

**The easy way to add your own:** open any product's detail page and click
**"Use a real photo for this item"** — pick a file, done. It replaces the
illustration everywhere that product shows up (catalog, cart, and the actual
AR overlay), with no code editing, stored right in your browser. There's a
matching **Remove** button if you change your mind.

**The permanent way:** if you want a photo baked into the catalog data
itself (so it ships with the project rather than living in one browser),
`assets/products/` and the `image` field in `js/store.js` do that — full
instructions in `assets/products/README.txt`.

Either way, for the AR overlay to look right, a transparent-background
cutout works far better than a plain photo with a background.

## How the AR try-on works

MoveNet (via TensorFlow.js, loaded from a CDN) detects real body keypoints
from your camera or photo and positions each product based on whichever
points its category needs — shoulders for tops, hips for bottoms, eyes for
sunglasses, wrist for watches, and so on. If the tracking model can't load
(blocked network, no WebGL, etc.), the status badge says exactly why, and a
smaller static fallback placement plus manual drag/scroll-to-resize takes
over — nothing silently breaks.

**Manual calibration (no internet dependency).** On a saved photo, click
**Calibrate manually** and drag six dots onto your shoulders, hips, and
ankles once. From those six points VirtuFit estimates the rest (eyes, ears,
nose, wrists) using normal body proportions, builds the exact same keypoint
data structure the AI model produces, and feeds it through the identical
placement math — so every product auto-fits from then on, with zero
dependency on any CDN, WebGL, or network condition. It's saved per account
and reused automatically next time you're in photo mode, and you can
re-calibrate any time from the same button.

## Tech stack

| Layer | Choice | Purpose |
|---|---|---|
| Frontend | HTML, CSS, vanilla JS | No build step, runs anywhere |
| Body tracking | TensorFlow.js + MoveNet | In-browser pose detection for auto-fit |
| Rendering | HTML5 Canvas | Composites camera/photo + garment overlay |
| Garment art | Procedural SVG | Colored/shaded/patterned illustrations, no image assets needed |
| Data (prototype) | `localStorage` | Accounts, cart, orders, wishlist, reviews-ready catalog — zero setup |
| Reference backend | Node.js, Express, MongoDB Atlas, JWT | Shown in `backend/` for when you're ready to go past the prototype |

## Wiring up the real backend (optional)

```bash
cd backend
npm install
cp .env.example .env   # fill in MONGO_URI + JWT_SECRET
npm run dev
```

Then swap the `VF.auth` / `VF.cart` / `VF.orders` calls in each page for
`fetch()` calls to `/api/auth/*`, `/api/products`, and `/api/tryon/*` — the
data shapes already line up.
