/* ==========================================================
   VFG — procedural fabric-illustration garments.
   Every product is rendered as an SVG silhouette with a light-
   to-dark fabric gradient, an optional colorful pattern
   (stripes/dots), a firm outline, and a drop-shadow — so it
   reads as a physical piece of clothing sitting on top of a
   photo instead of a flat colored card. No external/branded
   image assets are used, so every product can be recolored
   and re-patterned freely.
========================================================== */

const VFG = (() => {
  let uid = 0;

  // Single silhouette path per garment — used both as the fill area
  // (via clipPath) and as the outline stroke.
  const OUTLINES = {
    tee:    "M70 40 L120 20 L150 20 L165 45 L145 62 L132 52 L132 190 L68 190 L68 52 L55 62 L35 45 L50 20 L70 20 Z",
    shirt:  "M68 38 L118 18 L150 18 L172 42 L150 62 L136 50 L136 190 L64 190 L64 50 L50 62 L28 42 L50 18 L82 18 Z",
    jacket: "M62 34 L100 16 L138 34 L172 50 L182 90 L158 100 L150 68 L150 192 L50 192 L50 68 L42 100 L18 90 L28 50 Z",
    trench: "M58 30 L100 14 L142 30 L178 48 L188 96 L162 106 L154 70 L154 130 L164 210 L136 210 L128 130 L120 210 L80 210 L72 130 L64 210 L36 210 L46 130 L46 70 L38 96 L12 86 L22 48 Z",
    dress:  "M74 36 L100 18 L126 36 L138 52 L124 64 L118 50 L118 76 L160 210 L40 210 L82 76 L82 50 L76 64 L62 52 Z",
    jeans:  "M62 20 L138 20 L144 100 L154 210 L118 210 L104 118 L100 118 L86 210 L50 210 L60 100 Z",
    shoe:   "M20 150 Q20 120 55 116 L120 116 Q140 116 152 128 L182 148 Q190 152 188 162 L184 172 L26 172 Q18 172 18 164 Z",
    bag:    "M36 76 L164 76 L152 190 L48 190 Z",
  };

  // Non-clipped decorative details layered on top of the fill for each shape.
  const EXTRAS = {
    tee:    () => `<line x1="100" y1="42" x2="100" y2="190" stroke="rgba(0,0,0,0.16)" stroke-width="2"/>`,
    shirt:  () => `
      <line x1="100" y1="18" x2="100" y2="190" stroke="rgba(0,0,0,0.22)" stroke-width="2"/>
      <circle cx="100" cy="55" r="2.6" fill="rgba(0,0,0,0.4)"/>
      <circle cx="100" cy="85" r="2.6" fill="rgba(0,0,0,0.4)"/>
      <circle cx="100" cy="115" r="2.6" fill="rgba(0,0,0,0.4)"/>
      <circle cx="100" cy="145" r="2.6" fill="rgba(0,0,0,0.4)"/>
      <path d="M100 16 L88 50 L100 74 L112 50 Z" fill="rgba(0,0,0,0.14)"/>`,
    jacket: () => `
      <path d="M100 16 L88 50 L100 74 L112 50 Z" fill="rgba(0,0,0,0.22)"/>
      <line x1="100" y1="74" x2="100" y2="192" stroke="rgba(0,0,0,0.2)" stroke-width="2"/>`,
    trench: () => `
      <path d="M100 14 L88 52 L100 78 L112 52 Z" fill="rgba(0,0,0,0.2)"/>
      <rect x="94" y="90" width="12" height="90" fill="rgba(0,0,0,0.16)"/>
      <circle cx="100" cy="100" r="2.4" fill="rgba(0,0,0,0.4)"/>
      <circle cx="100" cy="122" r="2.4" fill="rgba(0,0,0,0.4)"/>
      <circle cx="100" cy="144" r="2.4" fill="rgba(0,0,0,0.4)"/>`,
    dress:  () => `
      <path d="M100 18 L90 48 L100 66 L110 48 Z" fill="rgba(0,0,0,0.18)"/>
      <line x1="100" y1="76" x2="100" y2="210" stroke="rgba(0,0,0,0.12)" stroke-width="1.6"/>`,
    jeans:  () => `
      <line x1="100" y1="20" x2="100" y2="112" stroke="rgba(0,0,0,0.26)" stroke-width="2"/>
      <rect x="66" y="26" width="68" height="10" fill="rgba(0,0,0,0.18)"/>`,
    shoe:   () => `
      <path d="M55 116 L60 140 L120 140 L120 116 Z" fill="rgba(0,0,0,0.16)"/>
      <path d="M18 164 L188 164 L188 172 Q188 176 184 176 L22 176 Q18 176 18 172 Z" fill="rgba(0,0,0,0.4)"/>
      <line x1="70" y1="122" x2="70" y2="138" stroke="rgba(255,255,255,0.4)" stroke-width="3"/>
      <line x1="88" y1="122" x2="88" y2="138" stroke="rgba(255,255,255,0.4)" stroke-width="3"/>`,
    bag:    (c) => `
      <path d="M60 76 Q60 30 100 30 Q140 30 140 76" fill="none" stroke="${c}" stroke-width="8"/>
      <path d="M36 76 L164 76 L160 100 L40 100 Z" fill="rgba(0,0,0,0.18)"/>
      <rect x="88" y="110" width="24" height="18" rx="3" fill="rgba(0,0,0,0.32)"/>`,
  };

  // Accessory shapes with their own multi-part markup (not a single fillable
  // silhouette) — still get a gradient + drop-shadow via wrapAccessory().
  const ACCESSORY = {
    sunglasses: (c, id) => `
      <path d="M30 100 Q30 82 50 82 L82 82 Q96 82 96 96 L96 108 Q96 82 100 82 Q104 82 104 108 L104 96 Q104 82 118 82 L150 82 Q170 82 170 100 Q170 122 148 122 L128 122 Q110 122 108 104 Q106 96 100 96 Q94 96 92 104 Q90 122 72 122 L52 122 Q30 122 30 100 Z"
        fill="url(#grad-${id})"/>
      <path d="M30 100 Q30 82 50 82 L82 82 Q96 82 96 96 L96 108 Q96 82 100 82 Q104 82 104 108 L104 96 Q104 82 118 82 L150 82 Q170 82 170 100 Q170 122 148 122 L128 122 Q110 122 108 104 Q106 96 100 96 Q94 96 92 104 Q90 122 72 122 L52 122 Q30 122 30 100 Z"
        fill="none" stroke="rgba(0,0,0,0.5)" stroke-width="2"/>
      <ellipse cx="63" cy="102" rx="26" ry="17" fill="rgba(20,24,32,0.82)"/>
      <ellipse cx="137" cy="102" rx="26" ry="17" fill="rgba(20,24,32,0.82)"/>
      <ellipse cx="55" cy="95" rx="8" ry="5" fill="rgba(255,255,255,0.35)"/>
      <ellipse cx="129" cy="95" rx="8" ry="5" fill="rgba(255,255,255,0.35)"/>
      <line x1="14" y1="92" x2="30" y2="98" stroke="${c}" stroke-width="5" stroke-linecap="round"/>
      <line x1="170" y1="98" x2="186" y2="92" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
    necklace: (c, id) => `
      <path d="M20 30 Q100 130 180 30" fill="none" stroke="url(#grad-${id})" stroke-width="7" stroke-linecap="round"/>
      <path d="M20 30 Q100 130 180 30" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="2" stroke-linecap="round"/>
      <circle cx="100" cy="118" r="11" fill="${c}"/>
      <circle cx="100" cy="118" r="5" fill="rgba(255,255,255,0.45)"/>`,
    earrings: (c) => `
      <circle cx="55" cy="40" r="9" fill="${c}"/>
      <path d="M55 49 Q55 90 55 110" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="55" cy="118" r="13" fill="${c}"/>
      <circle cx="145" cy="40" r="9" fill="${c}"/>
      <path d="M145 49 Q145 90 145 110" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="145" cy="118" r="13" fill="${c}"/>
      <circle cx="52" cy="114" r="4" fill="rgba(255,255,255,0.45)"/>
      <circle cx="142" cy="114" r="4" fill="rgba(255,255,255,0.45)"/>`,
    bracelet: (c, id) => `
      <ellipse cx="100" cy="110" rx="80" ry="26" fill="none" stroke="url(#grad-${id})" stroke-width="14"/>
      <ellipse cx="100" cy="110" rx="80" ry="26" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="3"/>`,
    watch: (c, id) => `
      <rect x="70" y="10" width="60" height="34" rx="6" fill="${c}" opacity="0.6"/>
      <rect x="70" y="156" width="60" height="34" rx="6" fill="${c}" opacity="0.6"/>
      <circle cx="100" cy="100" r="52" fill="#12161f" stroke="url(#grad-${id})" stroke-width="10"/>
      <circle cx="100" cy="100" r="40" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="1.5"/>
      <line x1="100" y1="100" x2="100" y2="72" stroke="#EDEAE3" stroke-width="3" stroke-linecap="round"/>
      <line x1="100" y1="100" x2="122" y2="108" stroke="#EDEAE3" stroke-width="3" stroke-linecap="round"/>
      <circle cx="100" cy="100" r="4" fill="${c}"/>`,
  };

  // ---------- color helpers: derive a light/dark fabric gradient from one base color ----------
  function clamp(n) { return Math.max(0, Math.min(255, n)); }
  function hexToRgb(hex) {
    const h = hex.replace('#', '');
    const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
    const num = parseInt(full, 16);
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  }
  function shade(hex, percent) {
    if (!hex.startsWith('#')) return hex; // already rgb()/named, skip
    const { r, g, b } = hexToRgb(hex);
    const amt = Math.round(2.55 * percent);
    return `rgb(${clamp(r + amt)}, ${clamp(g + amt)}, ${clamp(b + amt)})`;
  }

  // ---------- pattern overlay clipped to a silhouette ----------
  function patternMarkup(pattern, patternColor, clipId) {
    const pc = patternColor || 'rgba(255,255,255,0.55)';
    if (pattern === 'stripe') {
      let rects = '';
      for (let y = -10; y < 230; y += 22) rects += `<rect x="0" y="${y}" width="200" height="9" fill="${pc}"/>`;
      return `<g clip-path="url(#${clipId})">${rects}</g>`;
    }
    if (pattern === 'dot') {
      let dots = '';
      let row = 0;
      for (let y = 14; y < 216; y += 24) {
        const offset = (row % 2) ? 14 : 0;
        for (let x = 10 + offset; x < 195; x += 28) dots += `<circle cx="${x}" cy="${y}" r="4.2" fill="${pc}"/>`;
        row++;
      }
      return `<g clip-path="url(#${clipId})">${dots}</g>`;
    }
    return '';
  }

  function svg(shapeKey, color, size = 200, pattern = 'solid', patternColor = null) {
    const id = shapeKey + '-' + (uid++);
    const light = shade(color, 22);
    const dark = shade(color, -26);

    const defs = `
      <defs>
        <clipPath id="clip-${id}"><path d="${OUTLINES[shapeKey] || ''}"/></clipPath>
        <linearGradient id="grad-${id}" x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0" stop-color="${light}"/>
          <stop offset="1" stop-color="${dark}"/>
        </linearGradient>
        <filter id="ds-${id}" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#000" flood-opacity="0.4"/>
        </filter>
      </defs>`;

    if (OUTLINES[shapeKey]) {
      const outlineD = OUTLINES[shapeKey];
      const fill = `<path d="${outlineD}" fill="url(#grad-${id})"/>`;
      const pat = patternMarkup(pattern, patternColor, 'clip-' + id);
      const stroke = `<path d="${outlineD}" fill="none" stroke="rgba(0,0,0,0.5)" stroke-width="2.5"/>`;
      const extra = (EXTRAS[shapeKey] ? EXTRAS[shapeKey](color) : '');
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" width="${size}" height="${size * 1.1}">
        ${defs}<g filter="url(#ds-${id})">${fill}${pat}${stroke}${extra}</g></svg>`;
    }

    // accessory (multi-part) shapes
    const inner = (ACCESSORY[shapeKey] || ACCESSORY.necklace)(color, id);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" width="${size}" height="${size * 1.1}">
      ${defs}<g filter="url(#ds-${id})">${inner}</g></svg>`;
  }

  function dataUrl(shapeKey, color, size = 200, pattern = 'solid', patternColor = null) {
    const markup = svg(shapeKey, color, size, pattern, patternColor);
    return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(markup)));
  }

  // Resolves the best available image for a product: a real photo attached
  // via the browser UI (VF.productImage, set from product.html) takes
  // priority, then a static `image` field set in the catalog data, then
  // there's no photo at all and the caller should fall back to svg()/dataUrl().
  function effectiveImage(product) {
    if (product && product.id && typeof VF !== 'undefined' && VF.productImage) {
      const custom = VF.productImage.get(product.id);
      if (custom) return custom;
    }
    return (product && product.image) || null;
  }

  // Renders a real product photo if one is available (see effectiveImage())
  // and falls back to the procedural illustration otherwise. Use this
  // instead of calling svg()/dataUrl() directly wherever a product
  // thumbnail is shown.
  function thumbHTML(product, size = 200) {
    const img = effectiveImage(product);
    if (img) {
      const alt = (product.name || '').replace(/"/g, '&quot;');
      return `<img src="${img}" alt="${alt}" style="width:${size}px; height:${Math.round(size * 1.1)}px; object-fit:contain;">`;
    }
    return svg(product.garment, product.color, size, product.pattern || 'solid', product.patternColor || null);
  }

  // Returns the best available <img> source for the AR canvas overlay:
  // a real photo if present (see effectiveImage()), otherwise the
  // illustrated SVG data URL.
  function overlaySrc(product, size = 400) {
    const img = effectiveImage(product);
    if (img) return img;
    return dataUrl(product.garment, product.color, size, product.pattern || 'solid', product.patternColor || null);
  }

  return { svg, dataUrl, thumbHTML, overlaySrc, effectiveImage, shapes: [...Object.keys(OUTLINES), ...Object.keys(ACCESSORY)] };
})();
