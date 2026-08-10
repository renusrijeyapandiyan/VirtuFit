Put your own real product photos in this folder, then point to them from
js/store.js — that's the whole integration.

WHY THIS FOLDER IS EMPTY
------------------------
I can't add real product photography for you here — anything pulled from
the web (stock sites, other retailers, search results) is someone else's
copyrighted work, and I can't legally embed it in an app you'll use or
share. What I *can* do is make the app use YOUR photos automatically the
moment you add them, with zero other code changes.

HOW TO ADD ONE
--------------
1. Get a product photo you have the rights to use — your own photography,
   something you've purchased/licensed, or a royalty-free stock photo
   whose license permits this kind of use (e.g. Unsplash/Pexels-style
   generic product/fashion shots, not a specific brand's copyrighted
   listing photo).
2. Save it into this folder, e.g. assets/products/oxford-shirt.png
3. Open js/store.js, find the matching product in the PRODUCTS array, and
   add one line:

     { id: 'p01', name: 'Classic Oxford Button-Down', ...,
       image: 'assets/products/oxford-shirt.png' }

That's it — the catalog, cart, dashboard, saved looks, and the Try-On
picker will all show your real photo instead of the illustration.

FOR BEST AR TRY-ON RESULTS
---------------------------
The Try-On page uses the same `image` file as the actual overlay that gets
placed on your body. A plain rectangular photo (garment + background) will
look like a floating rectangle when overlaid — the same problem as a flat
illustration, just photographic instead of drawn.

For it to look like a real cutout sitting on the body:
- Use a photo with a **transparent background** (PNG or WebP with alpha) —
  a "ghost mannequin" or flat-lay product cutout, which is the standard
  format real e-commerce sites use for exactly this reason.
- Framing should roughly match the garment's natural proportions (e.g. a
  top framed shoulders-to-hem, not a full head-to-toe fashion shoot),
  since the auto-placement sizes the overlay based on the detected body
  part it belongs to (shoulders for tops, hips for bottoms, etc.).
- Use a local file in this folder rather than an external URL. Canvas
  operations like "Save this look" (`canvas.toDataURL()`) will throw a
  security error on a cross-origin image that lacks proper CORS headers —
  local files served from the same site avoid that entirely.

If you only have a normal photo (with background), it'll still show up
correctly in the catalog/cart/wishlist thumbnails — just expect it to look
like a photo card floating over your body in the AR view rather than a
seamless cutout, until you have a transparent version.
