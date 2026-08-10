/* ==========================================================
   VirtuFit — client-side data layer
   This is a front-end demo: "backend" is simulated with
   localStorage so the whole prototype runs with zero server
   setup. Swap VF.auth / VF.db calls for real Firebase Auth +
   MongoDB/Firestore calls when wiring up the real backend
   (see README.md for the mapping).
========================================================== */

const VF = (() => {
  const KEYS = {
    USERS: 'vf_users',
    SESSION: 'vf_session',
    PROFILE: 'vf_profile_',   // + email
    PHOTO: 'vf_photo_',       // + email  (base64 upload/capture)
    LOOKS: 'vf_looks_',       // + email  (saved try-on results)
    WISHLIST: 'vf_wishlist_', // + email
    CART: 'vf_cart_',         // + email
    ORDERS: 'vf_orders_',     // + email
    ADDRESS: 'vf_address_',   // + email
    PRODUCT_IMAGE: 'vf_product_image_', // + productId (real photo override)
    CALIBRATION: 'vf_calib_', // + email (manually placed body points, per saved photo)
  };

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function write(key, val) { localStorage.setItem(key, JSON.stringify(val)); }

  // -------- naive hash, demo purposes only (NOT secure) --------
  function hash(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) { h = (Math.imul(31, h) + str.charCodeAt(i)) | 0; }
    return 'h' + Math.abs(h).toString(36) + str.length;
  }

  // ---------------------- AUTH ----------------------
  const auth = {
    register(name, email, password) {
      const users = read(KEYS.USERS, {});
      email = email.trim().toLowerCase();
      if (users[email]) return { ok: false, error: 'An account with this email already exists.' };
      users[email] = { name, email, pass: hash(password), created: Date.now() };
      write(KEYS.USERS, users);
      return { ok: true };
    },
    login(email, password) {
      const users = read(KEYS.USERS, {});
      email = email.trim().toLowerCase();
      const u = users[email];
      if (!u || u.pass !== hash(password)) return { ok: false, error: 'Incorrect email or password.' };
      write(KEYS.SESSION, { email, name: u.name });
      return { ok: true };
    },
    guest() {
      write(KEYS.SESSION, { email: 'guest@virtufit.app', name: 'Guest', guest: true });
      return { ok: true };
    },
    logout() { localStorage.removeItem(KEYS.SESSION); },
    current() { return read(KEYS.SESSION, null); },
    requireLogin(redirectTo = 'login.html') {
      const s = auth.current();
      if (!s) { window.location.href = redirectTo; return null; }
      return s;
    }
  };

  // ---------------------- PROFILE (body data for fit engine) ----------------------
  const profile = {
    get(email) { return read(KEYS.PROFILE + email, null); },
    set(email, data) { write(KEYS.PROFILE + email, data); }
  };

  // ---------------------- PHOTO ----------------------
  const photo = {
    get(email) { return read(KEYS.PHOTO + email, null); },
    set(email, dataUrl) { write(KEYS.PHOTO + email, dataUrl); },
    remove(email) { localStorage.removeItem(KEYS.PHOTO + email); }
  };

  // ---------------------- DELIVERY ADDRESS ----------------------
  const address = {
    get(email) { return read(KEYS.ADDRESS + email, null); },
    set(email, text) { write(KEYS.ADDRESS + email, text); }
  };

  // ---------------------- REAL PRODUCT PHOTO OVERRIDES ----------------------
  // Lets a real photo (uploaded right in the browser, no code editing) stand
  // in for a product's illustration everywhere it appears — catalog cards,
  // cart, and the actual AR try-on overlay. See garments.js effectiveImage().
  const productImage = {
    get(productId) { return read(KEYS.PRODUCT_IMAGE + productId, null); },
    set(productId, dataUrl) { write(KEYS.PRODUCT_IMAGE + productId, dataUrl); },
    remove(productId) { localStorage.removeItem(KEYS.PRODUCT_IMAGE + productId); }
  };

  // ---------------------- MANUAL CALIBRATION ----------------------
  // A one-time "drag these dots onto your shoulders/hips/ankles" fallback
  // for auto-fit that doesn't depend on any external AI model loading —
  // feeds the exact same placement math the AI body-tracking uses.
  const calibration = {
    get(email) { return read(KEYS.CALIBRATION + email, null); }, // {keypoints, srcW, srcH}
    set(email, data) { write(KEYS.CALIBRATION + email, data); },
    remove(email) { localStorage.removeItem(KEYS.CALIBRATION + email); }
  };

  // ---------------------- LOOKS (saved try-ons) ----------------------
  const looks = {
    all(email) { return read(KEYS.LOOKS + email, []); },
    add(email, look) {
      const arr = looks.all(email);
      arr.unshift({ id: 'lk_' + Date.now(), ts: Date.now(), ...look });
      write(KEYS.LOOKS + email, arr);
    },
    remove(email, id) {
      write(KEYS.LOOKS + email, looks.all(email).filter(l => l.id !== id));
    },
    clear(email) { write(KEYS.LOOKS + email, []); }
  };

  // ---------------------- WISHLIST ----------------------
  const wishlist = {
    all(email) { return read(KEYS.WISHLIST + email, []); },
    toggle(email, productId) {
      let arr = wishlist.all(email);
      if (arr.includes(productId)) arr = arr.filter(p => p !== productId);
      else arr.push(productId);
      write(KEYS.WISHLIST + email, arr);
      return arr.includes(productId);
    },
    has(email, productId) { return wishlist.all(email).includes(productId); }
  };

  // ---------------------- CART ----------------------
  const cart = {
    all(email) { return read(KEYS.CART + email, []); }, // [{productId, size, qty}]
    add(email, productId, size, qty = 1) {
      const arr = cart.all(email);
      const existing = arr.find(i => i.productId === productId && i.size === size);
      if (existing) existing.qty += qty;
      else arr.push({ productId, size, qty });
      write(KEYS.CART + email, arr);
    },
    setQty(email, productId, size, qty) {
      let arr = cart.all(email);
      if (qty <= 0) { arr = arr.filter(i => !(i.productId === productId && i.size === size)); }
      else {
        const it = arr.find(i => i.productId === productId && i.size === size);
        if (it) it.qty = qty;
      }
      write(KEYS.CART + email, arr);
    },
    remove(email, productId, size) {
      write(KEYS.CART + email, cart.all(email).filter(i => !(i.productId === productId && i.size === size)));
    },
    clear(email) { write(KEYS.CART + email, []); },
    count(email) { return cart.all(email).reduce((n, i) => n + i.qty, 0); },
    total(email) {
      return cart.all(email).reduce((sum, i) => {
        const p = products.byId(i.productId);
        return sum + (p ? p.price * i.qty : 0);
      }, 0);
    }
  };

  // ---------------------- ORDERS / HISTORY ----------------------
  const orders = {
    all(email) { return read(KEYS.ORDERS + email, []); },
    place(email, address) {
      const items = cart.all(email).map(i => {
        const p = products.byId(i.productId);
        return { productId: i.productId, name: p ? p.name : 'Item', price: p ? p.price : 0, size: i.size, qty: i.qty };
      });
      const total = items.reduce((s, i) => s + i.price * i.qty, 0);
      const order = {
        id: 'VF' + Date.now().toString(36).toUpperCase(),
        ts: Date.now(),
        items, total, address: address || 'Saved address',
        status: 'Confirmed',
      };
      const arr = orders.all(email);
      arr.unshift(order);
      write(KEYS.ORDERS + email, arr);
      cart.clear(email);
      return order;
    }
  };

  // ---------------------- PRODUCT CATALOG ----------------------
  // garment: shape rendered by garments.js (procedural fabric illustration,
  // no external/branded image assets). color/pattern/patternColor combine
  // into a real-cloth look (gradient shading + stripes/dots + drop-shadow).
  // anchor = default relative AR placement for this product's category
  // {x, y, scale} — sunglasses default near the eyes, necklaces near the
  // collar, shoes near the floor, etc. Still fully draggable/resizable by
  // the shopper on the Try-On page.
  const PRODUCTS = [
    // ---- Tops ----
    { id: 'p01', name: 'Classic Oxford Button-Down', cat: 'Tops', price: 1899, garment: 'shirt', color: '#3E6FD9', pattern: 'stripe', patternColor: 'rgba(255,255,255,0.6)', sizes: ['XS','S','M','L','XL'], fit: 'Tailored', material: 'Cotton poplin, blue stripe', anchor: { x:0.5, y:0.46, scale:0.95 } },
    { id: 'p02', name: 'Everyday Crew-Neck Tee',      cat: 'Tops', price: 999,  garment: 'tee', color: '#E0432B', pattern: 'solid', sizes: ['S','M','L','XL'], fit: 'Regular', material: '100% cotton, brick red', anchor: { x:0.5, y:0.46, scale:0.9 } },
    { id: 'p03', name: 'Ribbed Knit Long Sleeve',     cat: 'Tops', price: 1299, garment: 'tee', color: '#1F7A5C', pattern: 'dot', patternColor: 'rgba(255,255,255,0.5)', sizes: ['S','M','L'], fit: 'Regular', material: 'Cotton-rib knit, dotted', anchor: { x:0.5, y:0.46, scale:0.9 } },
    { id: 'p03b', name: 'Sunshine Polo Shirt',        cat: 'Tops', price: 1499, garment: 'shirt', color: '#E8A93A', pattern: 'solid', sizes: ['S','M','L','XL'], fit: 'Regular', material: 'Pique cotton, mustard', anchor: { x:0.5, y:0.46, scale:0.95 } },

    // ---- Outerwear ----
    { id: 'p04', name: 'Utility Overshirt Jacket',    cat: 'Outerwear', price: 3499, garment: 'jacket', color: '#7A6A43', pattern: 'solid', sizes: ['S','M','L','XL'], fit: 'Relaxed', material: 'Brushed twill, olive', anchor: { x:0.5, y:0.48, scale:1.05 } },
    { id: 'p05', name: 'Double-Breasted Trench Coat', cat: 'Outerwear', price: 6299, garment: 'trench', color: '#C7A467', pattern: 'solid', sizes: ['S','M','L'], fit: 'Structured', material: 'Water-resistant cotton, camel', anchor: { x:0.5, y:0.55, scale:1.3 } },
    { id: 'p06', name: 'Tailored Navy Blazer',        cat: 'Outerwear', price: 5499, garment: 'jacket', color: '#1D2A44', pattern: 'solid', sizes: ['S','M','L','XL'], fit: 'Structured', material: 'Wool blend, navy', anchor: { x:0.5, y:0.48, scale:1.05 } },
    { id: 'p07', name: 'Olive Field Jacket',          cat: 'Outerwear', price: 4899, garment: 'trench', color: '#4B5C33', pattern: 'solid', sizes: ['S','M','L','XL'], fit: 'Relaxed', material: 'Cotton canvas, olive', anchor: { x:0.5, y:0.52, scale:1.2 } },

    // ---- Dresses ----
    { id: 'p08', name: 'Wrap Midi Dress',    cat: 'Dresses', price: 4299, garment: 'dress', color: '#B2273B', pattern: 'solid', sizes: ['XS','S','M','L'], fit: 'Fitted', material: 'Crepe, deep red', anchor: { x:0.5, y:0.55, scale:1.25 } },
    { id: 'p09', name: 'Cobalt Polka-Dot Dress',  cat: 'Dresses', price: 3899, garment: 'dress', color: '#2560A8', pattern: 'dot', patternColor: 'rgba(255,255,255,0.65)', sizes: ['S','M','L'], fit: 'A-Line', material: 'Cotton poplin, polka dot', anchor: { x:0.5, y:0.55, scale:1.25 } },
    { id: 'p10', name: 'Champagne Slip Dress',  cat: 'Dresses', price: 3599, garment: 'dress', color: '#D9B25C', pattern: 'solid', sizes: ['XS','S','M'], fit: 'Fitted', material: 'Satin, champagne', anchor: { x:0.5, y:0.55, scale:1.2 } },
    { id: 'p10b', name: 'Emerald Wrap Dress', cat: 'Dresses', price: 4099, garment: 'dress', color: '#1F7A5C', pattern: 'solid', sizes: ['S','M','L'], fit: 'Fitted', material: 'Crepe, emerald', anchor: { x:0.5, y:0.55, scale:1.25 } },

    // ---- Bottoms ----
    { id: 'p11', name: 'Slim Straight Jeans',  cat: 'Bottoms', price: 2699, garment: 'jeans', color: '#31456E', pattern: 'solid', sizes: ['28','30','32','34','36'], fit: 'Slim', material: 'Stretch denim, indigo', anchor: { x:0.5, y:0.68, scale:1.1 } },
    { id: 'p12', name: 'Tapered Khaki Chinos', cat: 'Bottoms', price: 2299, garment: 'jeans', color: '#B79A6E', pattern: 'solid', sizes: ['28','30','32','34'], fit: 'Tapered', material: 'Cotton twill, khaki', anchor: { x:0.5, y:0.68, scale:1.1 } },
    { id: 'p12b', name: 'Black Slim Trousers', cat: 'Bottoms', price: 2599, garment: 'jeans', color: '#1C1F26', pattern: 'solid', sizes: ['28','30','32','34','36'], fit: 'Slim', material: 'Cotton stretch, black', anchor: { x:0.5, y:0.68, scale:1.1 } },

    // ---- Footwear ----
    { id: 'p13', name: 'Suede Chelsea Boots',   cat: 'Footwear', price: 3999, garment: 'shoe', color: '#6B4A30', pattern: 'solid', sizes: ['6','7','8','9','10','11'], fit: 'True to size', material: 'Suede leather, tan', anchor: { x:0.5, y:0.93, scale:0.75 } },
    { id: 'p14', name: 'Minimal White Sneakers', cat: 'Footwear', price: 3299, garment: 'shoe', color: '#F2F2EC', pattern: 'solid', sizes: ['6','7','8','9','10','11'], fit: 'True to size', material: 'Leather upper, white', anchor: { x:0.5, y:0.93, scale:0.75 } },
    { id: 'p14b', name: 'Crimson Running Shoes', cat: 'Footwear', price: 3799, garment: 'shoe', color: '#C4342B', pattern: 'solid', sizes: ['6','7','8','9','10','11'], fit: 'True to size', material: 'Knit mesh, crimson', anchor: { x:0.5, y:0.93, scale:0.75 } },

    // ---- Eyewear ----
    { id: 'p15', name: 'Polarized Aviator Sunglasses', cat: 'Eyewear', price: 1799, garment: 'sunglasses', color: '#2B2E36', sizes: ['One Size'], fit: 'One size fits most', material: 'Gunmetal frame, polarized lens', anchor: { x:0.5, y:0.24, scale:0.42 } },
    { id: 'p16', name: 'Round Tortoise Sunglasses',    cat: 'Eyewear', price: 1599, garment: 'sunglasses', color: '#7A4A25', sizes: ['One Size'], fit: 'One size fits most', material: 'Acetate frame, tortoise', anchor: { x:0.5, y:0.24, scale:0.42 } },

    // ---- Jewelry ----
    { id: 'p17', name: 'Layered Gold-Plated Necklace', cat: 'Jewelry', price: 1299, garment: 'necklace', color: '#D9B45C', sizes: ['One Size'], fit: 'Adjustable chain', material: 'Gold-plated brass', anchor: { x:0.5, y:0.35, scale:0.42 } },
    { id: 'p18', name: 'Pearl Drop Earrings',          cat: 'Jewelry', price: 899,  garment: 'earrings', color: '#EDE7DA', sizes: ['One Size'], fit: 'One size fits most', material: 'Freshwater pearl, silver hook', anchor: { x:0.5, y:0.29, scale:0.34 } },
    { id: 'p19', name: 'Chain-Link Bracelet',          cat: 'Jewelry', price: 799,  garment: 'bracelet', color: '#C7CBD6', sizes: ['One Size'], fit: 'Adjustable', material: 'Stainless steel', anchor: { x:0.68, y:0.6, scale:0.3 } },

    // ---- Watches ----
    { id: 'p20', name: 'Leather Strap Chronograph',  cat: 'Watches', price: 4599, garment: 'watch', color: '#4A3524', sizes: ['One Size'], fit: 'Adjustable strap', material: 'Leather strap, steel case', anchor: { x:0.66, y:0.58, scale:0.38 } },
    { id: 'p21', name: 'Steel Bracelet Watch',        cat: 'Watches', price: 5299, garment: 'watch', color: '#8E97A6', sizes: ['One Size'], fit: 'Adjustable strap', material: 'Stainless steel', anchor: { x:0.66, y:0.58, scale:0.38 } },

    // ---- Bags ----
    { id: 'p22', name: 'Structured Leather Tote',   cat: 'Bags', price: 3799, garment: 'bag', color: '#6E4A2E', sizes: ['One Size'], fit: 'One size', material: 'Full-grain leather, cognac', anchor: { x:0.74, y:0.63, scale:0.7 } },
    { id: 'p23', name: 'Nautical Stripe Canvas Bag', cat: 'Bags', price: 1999, garment: 'bag', color: '#26456B', pattern: 'stripe', patternColor: 'rgba(255,255,255,0.65)', sizes: ['One Size'], fit: 'One size', material: 'Cotton canvas, navy stripe', anchor: { x:0.74, y:0.63, scale:0.66 } },
  ];

  // "New"/"Bestseller" flags for a curated subset — every product still
  // gets its own MRP/discount below regardless of whether it's flagged.
  const BADGE_OVERRIDES = {
    p02: { badge: 'New' },
    p14b: { badge: 'New' },
    p20: { badge: 'New' },
    p09: { badge: 'Bestseller' },
    p11: { badge: 'Bestseller' },
    p05: { badge: 'Bestseller' },
  };
  // Deterministic rating / review-count / units-sold / MRP+discount per
  // product (stable across reloads, no localStorage needed) — gives the
  // shop the strikethrough-MRP, discount %, and social-proof numbers real
  // marketplaces show on almost every listing.
  PRODUCTS.forEach((p) => {
    let h = 0;
    for (let i = 0; i < p.id.length; i++) h = (Math.imul(31, h) + p.id.charCodeAt(i)) | 0;
    const rand = Math.abs(h);
    p.rating = Math.round((3.9 + (rand % 100) / 100 * 1.1) * 10) / 10; // 3.9–5.0
    p.reviewCount = 18 + (rand % 240);
    p.sold = 40 + (rand % 960);
    const discountPct = 10 + (rand % 5) * 8; // 10 / 18 / 26 / 34 / 42
    p.mrp = Math.round((p.price / (1 - discountPct / 100)) / 10) * 10;
    p.discountPct = Math.round((1 - p.price / p.mrp) * 100);
    Object.assign(p, BADGE_OVERRIDES[p.id] || {});
  });

  const products = {
    all() { return PRODUCTS; },
    byId(id) { return PRODUCTS.find(p => p.id === id); },
    byCategory(cat) { return cat && cat !== 'All' ? PRODUCTS.filter(p => p.cat === cat) : PRODUCTS; },
    categories() { return ['All', ...Array.from(new Set(PRODUCTS.map(p => p.cat)))]; },
    // categories that get a real numeric-size fit recommendation (as opposed
    // to "one size" accessories, which skip the BMI-style size engine)
    isSized(product) { return product.sizes[0] !== 'One Size'; }
  };

  // ---------------------- FIT ENGINE (demo rule-based recommender) ----------------------
  const fit = {
    // returns { size, confidence } from height(cm)/weight(kg)/bodyType
    recommend(productSizes, heightCm, weightKg, bodyType) {
      if (productSizes[0] === 'One Size') return { size: 'One Size', confidence: 99 };
      const bmi = weightKg / Math.pow(heightCm / 100, 2);
      const order = productSizes;
      let idx = Math.round(((bmi - 17) / (32 - 17)) * (order.length - 1));
      idx = Math.max(0, Math.min(order.length - 1, idx));
      if (bodyType === 'Athletic') idx = Math.min(order.length - 1, idx + 1);
      if (bodyType === 'Slim') idx = Math.max(0, idx - 1);
      const confidence = Math.max(62, 96 - Math.abs(bmi - 22) * 2.4);
      return { size: order[idx], confidence: Math.round(confidence) };
    },
    recommendedProducts(profileData) {
      if (!profileData) return products.all().slice(0, 6);
      const { style } = profileData;
      let list = products.all();
      if (style && style !== 'Any') list = list.filter(p => matchesStyle(p, style));
      return list.length ? list.slice(0, 8) : products.all().slice(0, 8);
    }
  };
  function matchesStyle(p, style) {
    const map = {
      'Minimal': ['Tops','Bottoms','Eyewear'],
      'Structured': ['Outerwear','Watches','Bags'],
      'Streetwear': ['Tops','Footwear','Outerwear'],
      'Feminine': ['Dresses','Jewelry'],
    };
    return (map[style] || []).includes(p.cat);
  }

  // ---------------------- REVIEWS (deterministic mock content) ----------------------
  const REVIEW_POOL = [
    { name: 'Ananya R.', text: 'Fits exactly as expected and the fabric feels better than the price suggests.', stars: 5 },
    { name: 'Kabir M.', text: 'Good quality, though it runs slightly large — I\u2019d size down.', stars: 4 },
    { name: 'Priya S.', text: 'Tried it on with the virtual try-on first and the size recommendation was spot on.', stars: 5 },
    { name: 'Rahul V.', text: 'Solid everyday piece. The color is a touch different in person but still nice.', stars: 4 },
    { name: 'Meera K.', text: 'Loved it enough to order a second colorway.', stars: 5 },
    { name: 'Arjun T.', text: 'Decent for the price — stitching could be a little more refined.', stars: 3 },
    { name: 'Divya N.', text: 'Comfortable and true to the description. Would buy again.', stars: 5 },
    { name: 'Sanjay P.', text: 'Delivery was quick and the product matched the photos.', stars: 4 },
  ];
  const reviews = {
    forProduct(product) {
      let h = 0;
      for (let i = 0; i < product.id.length; i++) h = (Math.imul(31, h) + product.id.charCodeAt(i)) | 0;
      const start = Math.abs(h) % REVIEW_POOL.length;
      const out = [];
      for (let i = 0; i < 3; i++) out.push(REVIEW_POOL[(start + i) % REVIEW_POOL.length]);
      return out;
    }
  };

  function toast(msg) {
    let el = document.getElementById('vfToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'vfToast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  return { auth, profile, photo, address, productImage, calibration, looks, wishlist, cart, orders, products, fit, reviews, toast };
})();
