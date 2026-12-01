/* ==========================================================================
   MAISON VERA — Pure Vanilla JavaScript (Zero Frameworks / Zero Build Step)
   Works offline directly from file:// or any static web server.
   ========================================================================== */

(function () {
  const KEYS = {
    PRODUCTS: 'mv_static_products_v1',
    CART: 'mv_static_cart_v1',
    WISHLIST: 'mv_static_wishlist_v1',
    USER: 'mv_static_user_v1',
    USERS: 'mv_static_users_v1',
    ORDERS: 'mv_static_orders_v1',
  };

  const DEFAULT_PRODUCTS = [
    {
      id: 'prod-1',
      name: 'Celeste Bias-Cut Silk Slip Dress',
      category: 'Dresses',
      collection: 'lumiere-silk',
      price: 285,
      compareAt: 340,
      sizes: ['XS', 'S', 'M', 'L'],
      colors: ['Champagne', 'Ivory', 'Espresso'],
      image: 'images/hero-banner.jpg',
      stock: 14,
      badge: 'Bestseller',
      featured: true,
      description:
        'Cut on the bias from luminous 22-momme mulberry silk, the Celeste slip dress skims the figure with delicate rouleau straps and a fluid ankle-grazing hem.',
      care: '100% Mulberry Silk. Dry clean only; steam lightly on reverse.',
    },
    {
      id: 'prod-2',
      name: 'Margaux Double-Breasted Linen Blazer',
      category: 'Outerwear',
      collection: 'parisian-tailoring',
      price: 320,
      compareAt: null,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: ['Oatmeal', 'Warm Sand'],
      image: 'images/prod-linen-blazer.jpg',
      stock: 18,
      badge: 'New Arrival',
      featured: true,
      description:
        'Tailored from breathable Belgian flax linen with structured shoulders, horn buttons, and a relaxed elongated silhouette ideal from studio to dinner.',
      care: '100% Belgian Linen, cupro lining. Dry clean recommended.',
    },
    {
      id: 'prod-3',
      name: 'Sienne Belted Camel Wool Trench',
      category: 'Outerwear',
      collection: 'parisian-tailoring',
      price: 460,
      compareAt: 520,
      sizes: ['XS', 'S', 'M', 'L'],
      colors: ['Camel', 'Espresso'],
      image: 'images/prod-camel-trench.jpg',
      stock: 9,
      badge: 'Limited',
      featured: true,
      description:
        'Our signature three-season trench crafted in brushed Italian virgin wool blend with storm flaps, deep welt pockets, and a waist-cinching tie belt.',
      care: '80% Virgin Wool, 20% Polyamide. Specialist dry clean.',
    },
    {
      id: 'prod-4',
      name: 'Solène Ribbed Cashmere Turtleneck',
      category: 'Tops & Knitwear',
      collection: 'atelier-cashmere',
      price: 245,
      compareAt: null,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: ['Ivory', 'Heathered Taupe'],
      image: 'images/prod-cashmere-knit.jpg',
      stock: 22,
      badge: 'Bestseller',
      featured: true,
      description:
        'Spun from Grade-A Inner Mongolian cashmere in an architectural fisherman rib, featuring dropped shoulders and a cozy fold-over collar.',
      care: '100% Grade-A Cashmere. Hand wash cold, dry flat.',
    },
    {
      id: 'prod-5',
      name: 'Élodie Sunburst Pleated Midi Skirt',
      category: 'Bottoms',
      collection: 'lumiere-silk',
      price: 195,
      compareAt: null,
      sizes: ['XS', 'S', 'M', 'L'],
      colors: ['Espresso', 'Champagne'],
      image: 'images/prod-pleated-skirt.jpg',
      stock: 16,
      badge: 'New Arrival',
      featured: true,
      description:
        'Knife-pleated satin crepe that catches the light with every step, finished with a concealed side zip and smooth grosgrain waistband.',
      care: '100% Recycled Matte Satin. Gentle cold hand wash.',
    },
    {
      id: 'prod-6',
      name: 'Paloma Sculptural Leather Tote',
      category: 'Accessories',
      collection: 'atelier-cashmere',
      price: 390,
      compareAt: null,
      sizes: ['One Size'],
      colors: ['Cognac', 'Noir'],
      image: 'images/prod-leather-bag.jpg',
      stock: 11,
      badge: 'Atelier Edit',
      featured: true,
      description:
        'Hand-stitched in Florence from vegetable-tanned full-grain calfskin with brushed brass hardware and an interior suede zip pouch.',
      care: '100% Full-Grain Italian Leather. Condition seasonally.',
    },
    {
      id: 'prod-7',
      name: 'Camille Draped Satin Evening Dress',
      category: 'Dresses',
      collection: 'lumiere-silk',
      price: 540,
      compareAt: null,
      sizes: ['XS', 'S', 'M', 'L'],
      colors: ['Champagne', 'Espresso'],
      image: 'images/prod-pleated-skirt.jpg',
      stock: 7,
      badge: 'Limited',
      featured: false,
      description:
        'An asymmetrical cowl-neck column silhouette crafted from fluid liquid satin for gallery openings and twilight celebrations.',
      care: '100% Mulberry Silk Satin. Specialist dry clean only.',
    },
    {
      id: 'prod-8',
      name: 'Aurélie Tailored Wide-Leg Trousers',
      category: 'Bottoms',
      collection: 'parisian-tailoring',
      price: 230,
      compareAt: 275,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: ['Oatmeal', 'Espresso'],
      image: 'images/prod-linen-blazer.jpg',
      stock: 15,
      badge: null,
      featured: false,
      description:
        'High-waisted pleated trousers with an elongated drape that pairs effortlessly with silk camisoles or fine cashmere knits.',
      care: '72% Virgin Wool, 28% Silk. Dry clean only.',
    },
  ];

  const DEFAULT_ORDERS = [
    {
      id: 'ord-1042',
      orderNumber: 'MV-2026-1042',
      date: new Date(Date.now() - 86400000 * 5).toISOString(),
      status: 'Delivered',
      clientName: 'Claire Moreau',
      email: 'claire@maisonvera.com',
      address: '24 Rue Saint-Honoré, Paris, France',
      payment: 'Card •••• 4242',
      total: 285,
      items: [
        {
          id: 'prod-1',
          name: 'Celeste Bias-Cut Silk Slip Dress',
          image: 'images/hero-banner.jpg',
          size: 'S',
          color: 'Champagne',
          qty: 1,
          price: 285,
        },
      ],
    },
  ];

  const read = (k, fallback) => {
    try {
      const raw = localStorage.getItem(k);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };
  const write = (k, val) => localStorage.setItem(k, JSON.stringify(val));

  if (!localStorage.getItem(KEYS.PRODUCTS)) write(KEYS.PRODUCTS, DEFAULT_PRODUCTS);
  if (!localStorage.getItem(KEYS.ORDERS)) write(KEYS.ORDERS, DEFAULT_ORDERS);

  const getProducts = () => read(KEYS.PRODUCTS, DEFAULT_PRODUCTS);
  const getCart = () => read(KEYS.CART, []);
  const getWishlist = () => read(KEYS.WISHLIST, []);
  const getUser = () => read(KEYS.USER, null);
  const getOrders = () => read(KEYS.ORDERS, DEFAULT_ORDERS);

  const toast = (msg) => {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2800);
  };

  const syncHeader = () => {
    const cartCount = getCart().reduce((s, i) => s + i.qty, 0);
    const wishCount = getWishlist().length;
    const user = getUser();

    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = cartCount;
    });
    document.querySelectorAll('[data-wishlist-count]').forEach((el) => {
      el.textContent = wishCount;
    });
    document.querySelectorAll('[data-user-link]').forEach((el) => {
      if (user) {
        el.textContent = user.name.split(' ')[0];
        el.title = `Signed in as ${user.email}`;
      } else {
        el.textContent = 'Sign In';
      }
    });

    const wishSet = new Set(getWishlist());
    document.querySelectorAll('[data-wish]').forEach((btn) => {
      const id = btn.getAttribute('data-wish');
      const saved = wishSet.has(id);
      btn.classList.toggle('saved', saved);
      btn.textContent = saved ? '♥' : '♡';
    });
  };

  const addToCart = (productId, size, color, qty = 1) => {
    const product = getProducts().find((p) => p.id === productId);
    if (!product) return;
    const chosenSize = size || product.sizes[0] || 'S';
    const chosenColor = color || product.colors[0] || 'Ivory';
    const cart = getCart();
    const existing = cart.find(
      (c) => c.id === product.id && c.size === chosenSize && c.color === chosenColor
    );
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        image: product.image,
        price: Number(product.price),
        size: chosenSize,
        color: chosenColor,
        qty,
      });
    }
    write(KEYS.CART, cart);
    syncHeader();
    toast(`${product.name} (${chosenSize}) added to your bag.`);
  };

  const toggleWishlist = (productId) => {
    const list = getWishlist();
    const exists = list.includes(productId);
    const next = exists ? list.filter((x) => x !== productId) : [...list, productId];
    write(KEYS.WISHLIST, next);
    syncHeader();
    toast(exists ? 'Removed from wishlist.' : 'Saved to your wishlist.');
  };

  const productCardHTML = (p) => {
    const wishSaved = getWishlist().includes(p.id);
    return `
      <article class="product-card">
        <div class="product-media">
          <a href="product.html?id=${encodeURIComponent(p.id)}">
            <img src="${p.image}" alt="${p.name}" loading="lazy" />
          </a>
          <div class="product-top-bar">
            ${p.badge ? `<span class="pill">${p.badge}</span>` : '<span></span>'}
            <button type="button" class="wishlist-btn ${wishSaved ? 'saved' : ''}" data-wish="${p.id}" aria-label="Save to wishlist">
              ${wishSaved ? '♥' : '♡'}
            </button>
          </div>
          <div class="product-quick-actions">
            <button type="button" class="btn btn-primary btn-sm" style="flex:1" data-quick-add="${p.id}">Add to Bag</button>
            <a href="product.html?id=${encodeURIComponent(p.id)}" class="btn btn-outline btn-sm">Details</a>
          </div>
        </div>
        <div class="product-meta">
          <div>
            <p class="product-cat">${p.category}</p>
            <h3 class="product-title"><a href="product.html?id=${encodeURIComponent(p.id)}">${p.name}</a></h3>
          </div>
          <div class="product-price">
            $${Number(p.price).toFixed(0)}
            ${p.compareAt ? `<span class="product-compare">$${Number(p.compareAt).toFixed(0)}</span>` : ''}
          </div>
        </div>
      </article>
    `;
  };

  // Global delegated handlers for quick-add and wishlist buttons
  document.addEventListener('click', (e) => {
    const quickBtn = e.target.closest('[data-quick-add]');
    if (quickBtn) {
      addToCart(quickBtn.getAttribute('data-quick-add'));
    }
    const wishBtn = e.target.closest('[data-wish]');
    if (wishBtn) {
      toggleWishlist(wishBtn.getAttribute('data-wish'));
      if (document.getElementById('wishlist-grid')) renderWishlistPage();
    }
  });

  // ------------------------------------------------------------------------
  // HOME PAGE (refresh featured grid if admin edited catalog)
  // ------------------------------------------------------------------------
  const featuredGrid = document.querySelector('[data-featured-grid]');
  if (featuredGrid) {
    const featured = getProducts().filter((p) => p.featured).slice(0, 6);
    featuredGrid.innerHTML = featured.map(productCardHTML).join('');
  }

  // ------------------------------------------------------------------------
  // SHOP PAGE
  // ------------------------------------------------------------------------
  const shopGrid = document.getElementById('shop-grid');
  if (shopGrid) {
    const params = new URLSearchParams(window.location.search);
    let state = {
      cat: params.get('category') || 'All',
      col: params.get('collection') || 'all',
      size: 'All',
      maxPrice: 600,
      sort: 'featured',
      q: '',
    };

    const searchInput = document.getElementById('shop-search');
    const colSelect = document.getElementById('shop-collection');
    const sortSelect = document.getElementById('shop-sort');
    const priceRange = document.getElementById('shop-price');
    const priceVal = document.getElementById('shop-price-val');
    const countEl = document.getElementById('shop-count');

    if (colSelect) colSelect.value = state.col;

    const renderShop = () => {
      document.querySelectorAll('#category-pills .filter-pill').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-cat') === state.cat);
      });
      document.querySelectorAll('#size-chips .size-chip').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-size') === state.size);
      });

      const q = state.q.trim().toLowerCase();
      let list = getProducts().filter((p) => {
        if (state.cat !== 'All' && p.category !== state.cat) return false;
        if (state.col !== 'all' && p.collection !== state.col) return false;
        if (state.size !== 'All' && !(p.sizes || []).includes(state.size)) return false;
        if (Number(p.price) > state.maxPrice) return false;
        if (q) {
          const hay = `${p.name} ${p.description} ${p.category} ${(p.colors || []).join(' ')}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
      if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);

      countEl.textContent = list.length;
      if (list.length === 0) {
        shopGrid.innerHTML = `
          <div class="surface-card" style="grid-column:1/-1; text-align:center; padding:48px 20px">
            <h2 style="font-size:28px">No matching garments found</h2>
            <p class="muted" style="margin-top:8px">Try adjusting your category, size, or price filter.</p>
          </div>`;
      } else {
        shopGrid.innerHTML = list.map(productCardHTML).join('');
      }
    };

    document.querySelectorAll('#category-pills .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cat = btn.getAttribute('data-cat');
        renderShop();
      });
    });

    document.querySelectorAll('#size-chips .size-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.size = btn.getAttribute('data-size');
        renderShop();
      });
    });

    searchInput?.addEventListener('input', (e) => {
      state.q = e.target.value;
      renderShop();
    });
    colSelect?.addEventListener('change', (e) => {
      state.col = e.target.value;
      renderShop();
    });
    sortSelect?.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderShop();
    });
    priceRange?.addEventListener('input', (e) => {
      state.maxPrice = Number(e.target.value);
      priceVal.textContent = `$${state.maxPrice}`;
      renderShop();
    });
    document.getElementById('reset-filters')?.addEventListener('click', () => {
      state = { cat: 'All', col: 'all', size: 'All', maxPrice: 600, sort: 'featured', q: '' };
      if (searchInput) searchInput.value = '';
      if (colSelect) colSelect.value = 'all';
      if (sortSelect) sortSelect.value = 'featured';
      if (priceRange) priceRange.value = '600';
      if (priceVal) priceVal.textContent = '$600';
      renderShop();
    });

    renderShop();
  }

  // ------------------------------------------------------------------------
  // PRODUCT DETAIL PAGE
  // ------------------------------------------------------------------------
  const detailRoot = document.getElementById('product-detail-root');
  if (detailRoot) {
    const id = new URLSearchParams(window.location.search).get('id') || 'prod-1';
    const product = getProducts().find((p) => p.id === id) || getProducts()[0];
    let qty = 1;

    document.getElementById('detail-img').src = product.image;
    document.getElementById('detail-img').alt = product.name;
    document.getElementById('detail-cat').textContent = `${product.category} · ${product.collection.replace('-', ' ')}`;
    document.getElementById('detail-name').textContent = product.name;
    document.getElementById('detail-price').textContent = `$${Number(product.price).toFixed(2)}`;
    const compareEl = document.getElementById('detail-compare');
    if (product.compareAt) {
      compareEl.style.display = 'inline';
      compareEl.textContent = `$${Number(product.compareAt).toFixed(2)}`;
    } else {
      compareEl.style.display = 'none';
    }
    document.getElementById('detail-stock').textContent =
      product.stock > 0 ? `${product.stock} in atelier stock` : 'Sold Out';
    document.getElementById('detail-desc').textContent = product.description;
    document.getElementById('detail-care').textContent = product.care;

    document.getElementById('detail-colors').innerHTML = product.colors
      .map(
        (c, i) => `
      <label class="option-radio">
        <input type="radio" name="color" value="${c}" ${i === 0 ? 'checked' : ''} />
        <span>${c}</span>
      </label>`
      )
      .join('');

    document.getElementById('detail-sizes').innerHTML = product.sizes
      .map(
        (s, i) => `
      <label class="option-radio">
        <input type="radio" name="size" value="${s}" ${i === 0 ? 'checked' : ''} />
        <span>${s}</span>
      </label>`
      )
      .join('');

    const qtySpan = document.getElementById('detail-qty');
    document.getElementById('qty-minus').addEventListener('click', () => {
      qty = Math.max(1, qty - 1);
      qtySpan.textContent = qty;
    });
    document.getElementById('qty-plus').addEventListener('click', () => {
      qty += 1;
      qtySpan.textContent = qty;
    });

    document.getElementById('detail-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const size = document.querySelector('input[name="size"]:checked')?.value;
      const color = document.querySelector('input[name="color"]:checked')?.value;
      addToCart(product.id, size, color, qty);
    });

    const wishBtn = document.getElementById('detail-wish-btn');
    const syncDetailWish = () => {
      const saved = getWishlist().includes(product.id);
      wishBtn.textContent = saved ? '♥ Saved' : '♡ Save';
    };
    syncDetailWish();
    wishBtn.addEventListener('click', () => {
      toggleWishlist(product.id);
      syncDetailWish();
    });
  }

  // ------------------------------------------------------------------------
  // WISHLIST PAGE
  // ------------------------------------------------------------------------
  function renderWishlistPage() {
    const grid = document.getElementById('wishlist-grid');
    if (!grid) return;
    const savedIds = getWishlist();
    const saved = getProducts().filter((p) => savedIds.includes(p.id));
    if (saved.length === 0) {
      grid.innerHTML = `
        <div class="surface-card" style="grid-column:1/-1; text-align:center; padding:56px 24px">
          <h2 style="font-size:30px">Your wishlist is empty</h2>
          <p class="muted" style="margin-top:8px">Tap the heart icon on any piece in the boutique to save it here.</p>
          <div style="margin-top:22px"><a href="shop.html" class="btn btn-primary btn-sm">Browse Boutique</a></div>
        </div>`;
    } else {
      grid.innerHTML = saved.map(productCardHTML).join('');
    }
  }
  renderWishlistPage();

  // ------------------------------------------------------------------------
  // CART PAGE
  // ------------------------------------------------------------------------
  const cartContainer = document.getElementById('cart-items-container');
  const renderCartPage = () => {
    if (!cartContainer) return;
    const cart = getCart();
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const shipping = subtotal === 0 || subtotal >= 250 ? 0 : 18;
    const total = subtotal + shipping;

    document.getElementById('cart-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('cart-shipping').textContent =
      shipping === 0 ? 'Complimentary' : `$${shipping.toFixed(2)}`;
    document.getElementById('cart-total').textContent = `$${total.toFixed(2)}`;
    document.getElementById('shipping-note').textContent =
      subtotal >= 250
        ? 'You unlocked complimentary express shipping!'
        : `Add $${Math.max(0, 250 - subtotal).toFixed(0)} more for complimentary express shipping.`;

    if (cart.length === 0) {
      cartContainer.innerHTML = `
        <div class="surface-card" style="text-align:center; padding:52px 24px">
          <h2 style="font-size:28px">Your bag is currently empty</h2>
          <p class="muted" style="margin-top:8px">Explore our silk dresses, tailored blazers, and cashmere knits.</p>
          <div style="margin-top:22px"><a href="shop.html" class="btn btn-primary btn-sm">Shop Boutique</a></div>
        </div>`;
      return;
    }

    cartContainer.innerHTML = cart
      .map(
        (item, idx) => `
      <div class="cart-item-row">
        <img src="${item.image}" alt="${item.name}" />
        <div style="flex:1">
          <div style="display:flex; justify-content:space-between; gap:12px">
            <div>
              <h3 style="font-size:21px">${item.name}</h3>
              <p class="muted" style="font-size:13px">Size ${item.size} · ${item.color}</p>
            </div>
            <button type="button" class="muted" data-remove-cart="${idx}" style="font-size:12px">Remove</button>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px">
            <div class="qty-stepper">
              <button type="button" data-qty-delta="${idx}:-1">−</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-delta="${idx}:1">+</button>
            </div>
            <strong>$${(item.price * item.qty).toFixed(2)}</strong>
          </div>
        </div>
      </div>`
      )
      .join('');
  };

  if (cartContainer) {
    renderCartPage();
    cartContainer.addEventListener('click', (e) => {
      const rem = e.target.closest('[data-remove-cart]');
      if (rem) {
        const cart = getCart();
        cart.splice(Number(rem.getAttribute('data-remove-cart')), 1);
        write(KEYS.CART, cart);
        syncHeader();
        renderCartPage();
      }
      const deltaBtn = e.target.closest('[data-qty-delta]');
      if (deltaBtn) {
        const [idx, delta] = deltaBtn.getAttribute('data-qty-delta').split(':').map(Number);
        const cart = getCart();
        if (cart[idx]) {
          cart[idx].qty += delta;
          if (cart[idx].qty <= 0) cart.splice(idx, 1);
          write(KEYS.CART, cart);
          syncHeader();
          renderCartPage();
        }
      }
    });
  }

  // ------------------------------------------------------------------------
  // CHECKOUT PAGE
  // ------------------------------------------------------------------------
  const checkoutForm = document.getElementById('checkout-form');
  if (checkoutForm) {
    const cart = getCart();
    const user = getUser();
    if (user) {
      document.getElementById('co-name').value = user.name;
      document.getElementById('co-email').value = user.email;
    }

    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const shipping = subtotal === 0 || subtotal >= 250 ? 0 : 18;
    const total = subtotal + shipping;

    document.getElementById('co-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('co-shipping').textContent =
      shipping === 0 ? 'Complimentary' : `$${shipping.toFixed(2)}`;
    document.getElementById('co-total').textContent = `$${total.toFixed(2)}`;

    const itemsBox = document.getElementById('checkout-items');
    itemsBox.innerHTML =
      cart.length === 0
        ? '<p class="muted" style="font-size:13px">Your bag is empty. <a href="shop.html" style="color:var(--terracotta); text-decoration:underline">Browse boutique</a></p>'
        : cart
            .map(
              (i) => `
          <div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid rgba(217,195,169,0.4); font-size:13px">
            <span>${i.name} (${i.size}) × ${i.qty}</span>
            <strong>$${(i.price * i.qty).toFixed(2)}</strong>
          </div>`
            )
            .join('');

    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (getCart().length === 0) {
        toast('Your shopping bag is empty.');
        return;
      }
      const order = {
        id: `ord-${Date.now()}`,
        orderNumber: `MV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        date: new Date().toISOString(),
        status: 'Processing',
        clientName: document.getElementById('co-name').value.trim(),
        email: document.getElementById('co-email').value.trim(),
        address: `${document.getElementById('co-street').value.trim()}, ${document.getElementById('co-city').value.trim()}, ${document.getElementById('co-country').value.trim()}`,
        payment: document.querySelector('input[name="payment"]:checked')?.value || 'Card',
        total,
        items: getCart(),
      };
      const orders = getOrders();
      write(KEYS.ORDERS, [order, ...orders]);
      write(KEYS.CART, []);
      syncHeader();
      toast(`Order ${order.orderNumber} confirmed!`);
      setTimeout(() => {
        window.location.href = 'orders.html';
      }, 650);
    });
  }

  // ------------------------------------------------------------------------
  // ORDERS PAGE
  // ------------------------------------------------------------------------
  const ordersList = document.getElementById('orders-list');
  if (ordersList) {
    const orders = getOrders();
    ordersList.innerHTML = orders
      .map(
        (o) => `
      <article class="order-card">
        <div class="order-card-head">
          <div style="display:flex; gap:28px; flex-wrap:wrap; font-size:13px">
            <div><span class="eyebrow" style="color:var(--taupe)">Order Number</span><p style="font-weight:600">${o.orderNumber}</p></div>
            <div><span class="eyebrow" style="color:var(--taupe)">Date</span><p>${new Date(o.date).toLocaleDateString()}</p></div>
            <div><span class="eyebrow" style="color:var(--taupe)">Total</span><p style="font-weight:600">$${Number(o.total).toFixed(2)}</p></div>
          </div>
          <span class="pill pill-dark">${o.status}</span>
        </div>
        <div class="order-card-body">
          ${(o.items || [])
            .map(
              (item) => `
            <div class="cart-item-row">
              <img src="${item.image}" alt="${item.name}" />
              <div style="flex:1">
                <h3 style="font-size:20px">${item.name}</h3>
                <p class="muted" style="font-size:13px">Size ${item.size} · ${item.color} · Qty ${item.qty}</p>
              </div>
              <strong>$${(item.price * item.qty).toFixed(2)}</strong>
            </div>`
            )
            .join('')}
          <p class="muted" style="font-size:12px; padding-top:10px">
            Shipping to <strong>${o.clientName}</strong> — ${o.address} · ${o.payment}
          </p>
        </div>
      </article>`
      )
      .join('');
  }

  // ------------------------------------------------------------------------
  // LOGIN / REGISTER PAGE
  // ------------------------------------------------------------------------
  const authForm = document.getElementById('auth-form');
  if (authForm) {
    let mode = 'login';
    const currentUser = getUser();
    const authCard = document.getElementById('auth-card');

    if (currentUser) {
      authCard.innerHTML = `
        <div style="text-align:center">
          <p class="eyebrow">Signed In</p>
          <h1 style="font-size:34px; margin-top:8px">${currentUser.name}</h1>
          <p class="muted" style="margin-top:6px">${currentUser.email} · Role: ${currentUser.role}</p>
          <div style="margin-top:24px; display:flex; gap:10px; justify-content:center; flex-wrap:wrap">
            <a href="${currentUser.role === 'admin' ? 'admin.html' : 'orders.html'}" class="btn btn-primary btn-sm">
              ${currentUser.role === 'admin' ? 'Open Admin Dashboard' : 'View Order History'}
            </a>
            <button type="button" id="signout-btn" class="btn btn-outline btn-sm">Sign Out</button>
          </div>
        </div>`;
      document.getElementById('signout-btn').addEventListener('click', () => {
        localStorage.removeItem(KEYS.USER);
        window.location.reload();
      });
    } else {
      const tabLogin = document.getElementById('tab-login');
      const tabReg = document.getElementById('tab-register');
      const nameWrap = document.getElementById('register-name-wrap');
      const heading = document.getElementById('auth-heading');
      const submitBtn = document.getElementById('auth-submit-btn');

      tabLogin.addEventListener('click', () => {
        mode = 'login';
        tabLogin.classList.add('active');
        tabReg.classList.remove('active');
        nameWrap.style.display = 'none';
        heading.textContent = 'Welcome Back';
        submitBtn.textContent = 'Sign In';
      });

      tabReg.addEventListener('click', () => {
        mode = 'register';
        tabReg.classList.add('active');
        tabLogin.classList.remove('active');
        nameWrap.style.display = 'block';
        heading.textContent = 'Create Account';
        submitBtn.textContent = 'Join Maison Véra';
      });

      authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('auth-email').value.trim();
        const name =
          document.getElementById('auth-name').value.trim() ||
          email.split('@')[0];
        const role = email.toLowerCase().includes('admin') ? 'admin' : 'customer';
        write(KEYS.USER, { name, email, role });
        toast(mode === 'login' ? `Welcome back, ${name}.` : `Account created for ${name}.`);
        setTimeout(() => {
          window.location.href = role === 'admin' ? 'admin.html' : 'index.html';
        }, 550);
      });

      document.getElementById('demo-customer-btn').addEventListener('click', () => {
        write(KEYS.USER, {
          name: 'Claire Moreau',
          email: 'claire@maisonvera.com',
          role: 'customer',
        });
        toast('Signed in as Claire Moreau.');
        setTimeout(() => (window.location.href = 'orders.html'), 450);
      });

      document.getElementById('demo-admin-btn').addEventListener('click', () => {
        write(KEYS.USER, {
          name: 'Véra Laurent (Admin)',
          email: 'admin@maisonvera.com',
          role: 'admin',
        });
        toast('Signed in as Boutique Admin.');
        setTimeout(() => (window.location.href = 'admin.html'), 450);
      });
    }
  }

  // ------------------------------------------------------------------------
  // ADMIN DASHBOARD PAGE
  // ------------------------------------------------------------------------
  const adminProductsBody = document.getElementById('admin-products-body');
  if (adminProductsBody) {
    const renderAdmin = () => {
      const products = getProducts();
      const orders = getOrders();
      const revenue = orders.reduce((s, o) => s + Number(o.total || 0), 0);
      const lowStock = products.filter((p) => Number(p.stock) <= 10).length;

      document.getElementById('kpi-revenue').textContent = `$${revenue.toFixed(2)}`;
      document.getElementById('kpi-orders').textContent = orders.length;
      document.getElementById('kpi-products').textContent = products.length;
      document.getElementById('kpi-low').textContent = lowStock;

      adminProductsBody.innerHTML = products
        .map(
          (p) => `
        <tr>
          <td>
            <div style="display:flex; align-items:center; gap:12px">
              <img src="${p.image}" alt="${p.name}" class="table-thumb" />
              <strong>${p.name}</strong>
            </div>
          </td>
          <td>${p.category}</td>
          <td>$${Number(p.price).toFixed(2)}</td>
          <td><span class="pill ${p.stock <= 10 ? 'pill-terracotta' : 'pill-sage'}">${p.stock} left</span></td>
          <td>${(p.sizes || []).join(', ')}</td>
          <td style="text-align:right">
            <button type="button" class="btn btn-outline btn-sm" data-adm-edit="${p.id}">Edit</button>
            <button type="button" class="btn btn-terracotta btn-sm" data-adm-del="${p.id}">Delete</button>
          </td>
        </tr>`
        )
        .join('');

      document.getElementById('admin-orders-body').innerHTML = orders
        .map(
          (o) => `
        <tr>
          <td><strong>${o.orderNumber}</strong></td>
          <td>${o.clientName}</td>
          <td>${(o.items || []).length} piece(s)</td>
          <td><strong>$${Number(o.total).toFixed(2)}</strong></td>
          <td>
            <select class="select-pill" data-order-status="${o.id}">
              ${['Processing', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled']
                .map(
                  (st) =>
                    `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`
                )
                .join('')}
            </select>
          </td>
        </tr>`
        )
        .join('');
    };

    const form = document.getElementById('admin-product-form');
    const cancelBtn = document.getElementById('adm-cancel-edit');
    const formTitle = document.getElementById('admin-form-title');

    const resetForm = () => {
      form.reset();
      document.getElementById('adm-id').value = '';
      formTitle.textContent = 'Publish New Garment';
      cancelBtn.style.display = 'none';
    };

    cancelBtn.addEventListener('click', resetForm);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('adm-id').value;
      const products = getProducts();
      const payload = {
        name: document.getElementById('adm-name').value.trim(),
        category: document.getElementById('adm-cat').value,
        price: Number(document.getElementById('adm-price').value),
        stock: Number(document.getElementById('adm-stock').value),
        collection: document.getElementById('adm-col').value,
        image: document.getElementById('adm-img').value,
        description: document.getElementById('adm-desc').value.trim(),
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['Ivory', 'Champagne'],
        care: '100% Natural Atelier Fibers. Dry clean recommended.',
        badge: 'New Arrival',
        featured: true,
      };

      if (id) {
        const next = products.map((p) => (p.id === id ? { ...p, ...payload } : p));
        write(KEYS.PRODUCTS, next);
        toast(`Updated "${payload.name}".`);
      } else {
        const created = { id: `prod-${Date.now()}`, ...payload };
        write(KEYS.PRODUCTS, [created, ...products]);
        toast(`Published "${payload.name}".`);
      }
      resetForm();
      renderAdmin();
    });

    adminProductsBody.addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-adm-edit]');
      if (editBtn) {
        const p = getProducts().find((x) => x.id === editBtn.getAttribute('data-adm-edit'));
        if (!p) return;
        document.getElementById('adm-id').value = p.id;
        document.getElementById('adm-name').value = p.name;
        document.getElementById('adm-cat').value = p.category;
        document.getElementById('adm-price').value = p.price;
        document.getElementById('adm-stock').value = p.stock;
        document.getElementById('adm-col').value = p.collection;
        document.getElementById('adm-img').value = p.image;
        document.getElementById('adm-desc').value = p.description;
        formTitle.textContent = `Edit "${p.name}"`;
        cancelBtn.style.display = 'inline-flex';
        form.scrollIntoView({ behavior: 'smooth' });
      }

      const delBtn = e.target.closest('[data-adm-del]');
      if (delBtn) {
        const id = delBtn.getAttribute('data-adm-del');
        if (!window.confirm('Remove this garment from the catalog?')) return;
        write(
          KEYS.PRODUCTS,
          getProducts().filter((p) => p.id !== id)
        );
        toast('Garment removed from catalog.');
        renderAdmin();
      }
    });

    document.getElementById('admin-orders-body').addEventListener('change', (e) => {
      const sel = e.target.closest('[data-order-status]');
      if (!sel) return;
      const ordId = sel.getAttribute('data-order-status');
      const next = getOrders().map((o) =>
        o.id === ordId ? { ...o, status: sel.value } : o
      );
      write(KEYS.ORDERS, next);
      toast(`Order updated to ${sel.value}.`);
    });

    renderAdmin();
  }

  syncHeader();
})();
