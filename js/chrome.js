/* Renders the shared marketplace header + footer into #vfNav / #vfFoot placeholders */
function vfMountChrome(active) {
  const session = VF.auth.current();
  const nav = document.getElementById('vfNav');
  if (nav) {
    const cats = (typeof VF !== 'undefined' && VF.products) ? VF.products.categories().filter(c => c !== 'All') : [];
    nav.innerHTML = `
      <div class="utility-bar">
        <div class="wrap">
          <span>Free delivery on orders over &#8377;999 &middot; 7-day easy returns</span>
          <span>Try before you buy with AR &#8212; only on VirtuFit</span>
        </div>
      </div>
      <div class="topnav">
        <div class="wrap">
          <a href="index.html" class="brand"><span class="brand-virtu">Virtu</span><span class="brand-fit">Fit</span></a>
          <form class="search-bar" id="vfSearchForm" role="search">
            <input type="text" id="vfSearchInput" placeholder="Search for shirts, dresses, sunglasses, watches...">
            <button type="submit" aria-label="Search">&#8981;</button>
          </form>
          <div class="nav-cta">
            ${session ? `<a href="saved.html" class="btn btn-ghost btn-sm">Wishlist</a>` : ''}
            <a href="cart.html" class="btn btn-ghost btn-sm">Cart${session && VF.cart.count(session.email) ? ' (' + VF.cart.count(session.email) + ')' : ''}</a>
            ${session
              ? `<a href="dashboard.html" class="btn btn-ghost btn-sm">${session.name.split(' ')[0]}</a>
                 <button class="btn btn-primary btn-sm" id="vfLogoutBtn">Log out</button>`
              : `<a href="login.html" class="btn btn-ghost btn-sm">Log in</a>
                 <a href="register.html" class="btn btn-primary btn-sm">Sign up</a>`}
          </div>
        </div>
      </div>
      <div class="category-bar">
        <div class="wrap">
          <a href="products.html" class="${active === 'products' ? 'active' : ''}">All Products</a>
          ${cats.map(c => `<a href="products.html?cat=${encodeURIComponent(c)}">${c}</a>`).join('')}
          <a href="tryon.html" class="${active === 'tryon' ? 'active' : ''}" style="color:var(--brand); font-weight:700;">&#9679; Virtual Try-On</a>
          ${session ? `<a href="history.html" class="${active === 'history' ? 'active' : ''}">Orders</a>` : ''}
        </div>
      </div>`;

    const lo = document.getElementById('vfLogoutBtn');
    if (lo) lo.addEventListener('click', () => { VF.auth.logout(); window.location.href = 'index.html'; });

    const searchForm = document.getElementById('vfSearchForm');
    if (searchForm) searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = document.getElementById('vfSearchInput').value.trim();
      window.location.href = 'products.html' + (q ? '?q=' + encodeURIComponent(q) : '');
    });
  }

  const foot = document.getElementById('vfFoot');
  if (foot) {
    foot.innerHTML = `
      <div class="site-footer">
        <div class="wrap">
          <div class="foot-cols">
            <div>
              <a href="index.html" class="brand" style="margin-bottom:12px; display:inline-flex;"><span class="brand-virtu">Virtu</span><span class="brand-fit">Fit</span></a>
              <p style="font-size:13.5px; max-width:260px;">The marketplace where you try before you buy — point your camera or upload a photo and see any item on your own body before it ships.</p>
            </div>
            <div>
              <h4>Shop</h4>
              <ul>
                <li><a href="products.html">All Products</a></li>
                <li><a href="products.html?cat=Tops">Tops</a></li>
                <li><a href="products.html?cat=Dresses">Dresses</a></li>
                <li><a href="products.html?cat=Footwear">Footwear</a></li>
              </ul>
            </div>
            <div>
              <h4>Account</h4>
              <ul>
                <li><a href="dashboard.html">My Account</a></li>
                <li><a href="cart.html">Cart</a></li>
                <li><a href="history.html">Orders</a></li>
                <li><a href="saved.html">Wishlist &amp; Saved Looks</a></li>
              </ul>
            </div>
            <div>
              <h4>VirtuFit</h4>
              <ul>
                <li><a href="tryon.html">Virtual Try-On</a></li>
                <li><a href="upload.html">Upload / Capture Photo</a></li>
              </ul>
            </div>
          </div>
          <div class="foot-bottom">
            <span>&copy; 2026 VirtuFit &mdash; Advanced E-Commerce, V.S.B. Engineering College</span>
            <span class="foot-mono">AR FIT ENGINE v1.0</span>
          </div>
        </div>
      </div>`;
  }
  return session;
}
