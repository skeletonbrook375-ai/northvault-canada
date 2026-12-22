/**
 * NORTHVAULTS CANADA - Building Blocks & Giant Plush Teddy Bears
 * Core Storefront Engine, Variant Swatches, Gallery & COD Checkout (CAD)
 */

const ERA_LABELS = {
  blocks: 'Building Blocks',
  plush: 'Plush Teddy Bears'
};

const PRODUCTS = [
  {
    id: 1,
    sku: 'NV-BB-101',
    era: 'blocks',
    category: 'Classic Bricks',
    specPill: '200 pcs • Ages 3+',
    badge: 'Popular Pick',
    color: 'Multicolour',
    title: '200-Piece Classic Building Blocks Set — Primary Colours',
    subtitle: 'Building Blocks • 200 Interlocking Bricks (Red, Blue, Yellow, Green)',
    priceCAD: 39,
    image: 'images/nv-bb-101-1.jpg',
    gallery: ['images/nv-bb-101-1.jpg', 'images/nv-bb-101-2.jpg', 'images/nv-bb-101-3.jpg'],
    desc: 'A colourful 200-piece assortment of classic interlocking building bricks in bright primary red, blue, yellow, and green. Precision-moulded for a secure clutch that holds firmly during play while staying easy for small hands to assemble and take apart.',
    contents: [
      '200 classic interlocking building bricks in 4 primary colours',
      'Balanced mix of standard rectangular and square bricks',
      'Compatible with standard building-brick baseplates and sets'
    ]
  },
  {
    id: 2,
    sku: 'NV-BB-102',
    era: 'blocks',
    category: 'Educational Blocks',
    specPill: '90 pcs + 50 cards',
    badge: 'Educational Set',
    color: 'Multicolour',
    title: '90-Piece Large Alphabet & Number Learning Blocks with Carry Case',
    subtitle: 'Educational Blocks • 42 Printed A–Z / 0–9 Blocks, 48 Solid Blocks & 50 Cards',
    priceCAD: 49,
    image: 'images/nv-bb-102-1.jpg',
    gallery: ['images/nv-bb-102-1.jpg', 'images/nv-bb-102-2.jpg', 'images/nv-bb-102-3.jpg'],
    desc: 'An all-in-one early learning building set designed for preschoolers and young builders. Includes 42 large printed blocks featuring letters A–Z, numbers 0–9, and colour words, plus 48 solid-colour big blocks and 50 guided activity cards packed inside a portable blue carry case with a built-in baseplate lid.',
    contents: [
      '42 printed large blocks (letters A–Z, numbers 0–9, and 6 colour words)',
      '48 solid-colour large building blocks in assorted shapes',
      '50 double-sided alphabet, number, and build-challenge activity cards',
      'Blue carry case with integrated building baseplate lid'
    ]
  },
  {
    id: 3,
    sku: 'NV-BB-103',
    era: 'blocks',
    category: 'Large Blocks',
    specPill: '97 large pcs',
    badge: 'Portable Case',
    color: 'Multicolour',
    title: '97-Piece Large Building Blocks Set with Orange Carry Case',
    subtitle: 'Large Blocks • 97 Chunky Blocks & Built-In Baseplate Storage Case',
    priceCAD: 45,
    image: 'images/nv-bb-103-1.jpg',
    gallery: ['images/nv-bb-103-1.jpg', 'images/nv-bb-103-2.jpg'],
    desc: 'Bright, chunky large building blocks stored neatly in a sturdy orange carry case whose front panel doubles as a vertical building baseplate. Ideal for spelling names, building letters, hearts, towers, and imaginative shapes at home or on the go.',
    contents: [
      '97 large interlocking building blocks in pastel and bright shades',
      'Orange storage carry case with handle and built-in baseplate front',
      'Smooth rounded edges sized for comfortable grip by young hands'
    ]
  },
  {
    id: 4,
    sku: 'NV-BB-104',
    era: 'blocks',
    category: 'Bulk Brick Pack',
    specPill: '204 large pcs',
    badge: 'Bulk Value',
    color: 'Red / Blue / Yellow / Green',
    title: '204-Piece Large Building Blocks Set — 4 Classic Colours',
    subtitle: 'Bulk Brick Pack • 96 Squares (2×2), 36 Rectangles (2×4), 72 Tall (1×2)',
    priceCAD: 69,
    image: 'images/nv-bb-104-1.jpg',
    gallery: ['images/nv-bb-104-1.jpg', 'images/nv-bb-104-2.jpg', 'images/nv-bb-104-3.jpg'],
    desc: 'A generous 204-piece bulk pack of oversized building blocks in four timeless primary colours (red, blue, yellow, and green). Designed for open-ended family play, classrooms, and playrooms with a balanced ratio of 2×2 squares, 2×4 rectangles, and tall 1×2 pillars.',
    contents: [
      '96 large square blocks (2×2 studs)',
      '36 large rectangular blocks (2×4 studs)',
      '72 tall narrow blocks (1×2 studs)',
      'Four classic primary colours: red, blue, yellow, and green'
    ]
  },
  {
    id: 5,
    sku: 'NV-BB-105',
    era: 'blocks',
    category: 'Bulk Brick Pack',
    specPill: '204 pcs • 12 Colours',
    badge: '12-Colour Pack',
    color: 'Multicolour (12 Colours)',
    title: '204-Piece Large Building Blocks Set — 12 Rainbow Colours',
    subtitle: 'Bulk Brick Pack • 204 Oversized Blocks in 12 Shades incl. Clear Accents',
    priceCAD: 75,
    image: 'images/nv-bb-105-1.jpg',
    gallery: ['images/nv-bb-105-1.jpg', 'images/nv-bb-105-2.jpg', 'images/nv-bb-105-3.jpg'],
    desc: 'Expand creative play with 204 large interlocking building blocks across 12 vivid colours — including red, blue, yellow, green, orange, pink, purple, white, grey, black, brown, and translucent clear bricks. Great for solo builds, sibling projects, and screen-free play.',
    contents: [
      '96 large square blocks (2×2 studs)',
      '36 large rectangular blocks (2×4 studs)',
      '72 tall narrow blocks (1×2 studs)',
      '12 distinct colours including translucent clear accent blocks'
    ]
  },
  {
    id: 6,
    sku: 'NV-TB-201',
    era: 'plush',
    category: 'Giant Plush',
    specPill: '100 cm • 4 Colours',
    badge: '4 Colours',
    color: 'Light Tan',
    title: 'Giant Plush Teddy Bear with Gingham Bow (100 cm / 39")',
    subtitle: 'Signature Giant Plush • 100 cm Tall • 4 Selectable Colours',
    priceCAD: 99,
    image: 'images/nv-tb-201-tan-1.jpg',
    gallery: ['images/nv-tb-201-tan-1.jpg', 'images/nv-tb-201-size.jpg'],
    desc: 'An oversized 100 cm (39-inch) ultra-soft plush teddy bear finished with a classic gingham ribbon bow, embroidered smile, and cuddly plush filling. Available in four timeless colours — Light Tan, Cream White, Soft Pink, and Chestnut Brown — making a memorable birthday, baby-shower, or holiday gift shipped free across Canada.',
    contents: [
      '1 × Giant 100 cm (39") plush teddy bear in your selected colour',
      'Pre-tied gingham check ribbon bow',
      'Soft surface-washable plush outer fabric with polyester fibre fill'
    ],
    variants: [
      {
        id: 'light-tan',
        name: 'Light Tan',
        hex: '#DFC39B',
        sku: 'NV-TB-201-TAN',
        image: 'images/nv-tb-201-tan-1.jpg',
        gallery: ['images/nv-tb-201-tan-1.jpg', 'images/nv-tb-201-size.jpg']
      },
      {
        id: 'cream-white',
        name: 'Cream White',
        hex: '#F6EDE4',
        sku: 'NV-TB-201-CRM',
        image: 'images/nv-tb-201-cream-1.jpg',
        gallery: ['images/nv-tb-201-cream-1.jpg', 'images/nv-tb-201-cream-2.jpg', 'images/nv-tb-201-size.jpg']
      },
      {
        id: 'soft-pink',
        name: 'Soft Pink',
        hex: '#F7B7CE',
        sku: 'NV-TB-201-PNK',
        image: 'images/nv-tb-201-pink-1.jpg',
        gallery: ['images/nv-tb-201-pink-1.jpg', 'images/nv-tb-201-pink-2.jpg', 'images/nv-tb-201-size.jpg']
      },
      {
        id: 'chestnut-brown',
        name: 'Chestnut Brown',
        hex: '#9A4B24',
        sku: 'NV-TB-201-BRN',
        image: 'images/nv-tb-201-brown-1.jpg',
        gallery: ['images/nv-tb-201-brown-1.jpg', 'images/nv-tb-201-brown-2.jpg', 'images/nv-tb-201-size.jpg']
      }
    ]
  },
  {
    id: 7,
    sku: 'NV-TB-202',
    era: 'plush',
    category: 'Gift Edition Plush',
    specPill: '91 cm • Gift Box',
    badge: 'Gift Edition',
    color: 'Crimson Red',
    title: 'Crimson Red Giant Plush Teddy Bear with Ribbon & Heart Gift Box (91 cm / 36")',
    subtitle: 'Gift Edition Plush • 91 cm Tall • Matching Satin Bow & Heart Gift Box',
    priceCAD: 109,
    image: 'images/nv-tb-202-1.jpg',
    gallery: ['images/nv-tb-202-1.jpg', 'images/nv-tb-202-2.jpg'],
    desc: 'A rich crimson-red 91 cm (36-inch) plush teddy bear paired with a red heart-shaped keepsake gift box and white ribbon trim. Crafted with velvety plush fur, white muzzle and paw pads, and a matching sheer red satin neck bow — ideal for anniversaries, holidays, and special celebrations.',
    contents: [
      '1 × 91 cm (36") crimson red giant plush teddy bear',
      'Matching sheer red satin ribbon neck bow',
      'Coordinated red heart-shaped gift box with white ribbon accent'
    ]
  },
  {
    id: 8,
    sku: 'NV-TB-203',
    era: 'plush',
    category: 'Giant Plush',
    specPill: '91 cm (36")',
    badge: 'Soft Plush',
    color: 'Butter Yellow',
    title: 'Butter Yellow Giant Plush Teddy Bear with Satin Ribbon (91 cm / 36")',
    subtitle: 'Ribbon Plush • 91 cm Tall • Warm Butter-Yellow Fur & White Paw Pads',
    priceCAD: 89,
    image: 'images/nv-tb-203-1.jpg',
    gallery: ['images/nv-tb-203-1.jpg', 'images/nv-tb-203-2.jpg'],
    desc: 'A sunny butter-yellow 91 cm (36-inch) plush teddy bear featuring fluffy soft fur, smooth white paw pads, a sweet stitched smile, and a matching sheer yellow ribbon bow. A bright, comforting companion for nurseries, bedrooms, and gifting.',
    contents: [
      '1 × 91 cm (36") butter-yellow giant plush teddy bear',
      'Matching sheer yellow satin ribbon bow',
      'Soft white foot pads & fluffy tail detail'
    ]
  },
  {
    id: 9,
    sku: 'NV-TB-204',
    era: 'plush',
    category: 'Giant Plush',
    specPill: '91 cm (36")',
    badge: 'Nursery Favourite',
    color: 'Cloud Grey',
    title: 'Cloud Grey Giant Plush Teddy Bear with Satin Ribbon (91 cm / 36")',
    subtitle: 'Ribbon Plush • 91 cm Tall • Neutral Cloud-Grey Fur & Sheer Ribbon',
    priceCAD: 89,
    image: 'images/nv-tb-204-1.jpg',
    gallery: ['images/nv-tb-204-1.jpg', 'images/nv-tb-204-2.jpg'],
    desc: 'A soothing cloud-grey 91 cm (36-inch) giant plush teddy bear styled with a matching sheer silver-grey ribbon bow, soft white muzzle and foot pads, and warm stitched features. Its neutral tone pairs effortlessly with modern nurseries and living spaces.',
    contents: [
      '1 × 91 cm (36") cloud-grey giant plush teddy bear',
      'Matching sheer silver-grey satin ribbon bow',
      'Smooth white paw pads & plush stuffed body'
    ]
  }
];

const HERO_SPOTLIGHT_IDS = [6, 2, 7];

function addBusinessDays(start, count) {
  const result = new Date(start.getTime());
  let added = 0;
  while (added < count) {
    result.setDate(result.getDate() + 1);
    const d = result.getDay();
    if (d !== 0 && d !== 6) added += 1;
  }
  return result;
}

function getEstimatedDeliveryRange() {
  const now = new Date();
  const fmt = (d) =>
    d.toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric' });
  const minDate = addBusinessDays(now, 4);
  const maxDate = addBusinessDays(now, 11);
  return `${fmt(minDate)} – ${fmt(maxDate)} (4–11 business days)`;
}

class AppState {
  constructor() {
    this.cart = [];
    this.activeEra = 'all';
    this.activeSort = 'featured';
    this.searchQuery = '';
    this.heroIndex = 0;
    this.selectedVariants = { 6: 'light-tan' };
    this.qvProductId = null;
    this.qvVariantId = null;
    this.qvImgIdx = 0;
    this.init();
  }

  init() {
    this.loadCart();
    this.renderHeroSpotlight();
    this.renderCatalog();
    this.setupEventListeners();
    this.updateCartUI();

    const params = new URLSearchParams(window.location.search);
    const addParam = parseInt(params.get('add'), 10);
    const colorParam = params.get('color') || undefined;
    if (!Number.isNaN(addParam) && PRODUCTS.some((p) => p.id === addParam)) {
      this.addToCart(addParam, colorParam);
      window.history.replaceState({}, '', window.location.pathname + window.location.hash);
    }
  }

  getProductVariant(product, explicitVariantId) {
    if (!product.variants || !product.variants.length) return null;
    const vid = explicitVariantId || this.selectedVariants[product.id] || product.variants[0].id;
    return product.variants.find((v) => v.id === vid) || product.variants[0];
  }

  formatPrice(cadAmount) {
    return `$${Number(cadAmount).toFixed(2)} CAD`;
  }

  renderBoxMedia(imgSrc, altText, isHero = false) {
    const heroClass = isHero ? 'hero-box-display' : '';
    return `
      <div class="real-box-display ${heroClass}">
        <img src="${imgSrc}" alt="${altText.replace(/"/g, '&quot;')}" class="real-box-img" loading="${isHero ? 'eager' : 'lazy'}">
      </div>
    `;
  }

  renderHeroSpotlight() {
    const prodId = HERO_SPOTLIGHT_IDS[this.heroIndex] || 6;
    const product = PRODUCTS.find((p) => p.id === prodId) || PRODUCTS[0];
    const variant = this.getProductVariant(product);
    const imgSrc = variant ? variant.image : product.image;

    const heroBox = document.getElementById('heroVisualBox');
    const heroBadge = document.getElementById('heroBadge');
    const heroTitle = document.getElementById('heroTitle');
    const heroSpecs = document.getElementById('heroSpecs');
    const heroPrice = document.getElementById('heroPrice');
    const heroBtn = document.getElementById('heroActionBtn');
    const tabsEl = document.getElementById('heroSpotlightTabs');

    if (heroBox) heroBox.innerHTML = this.renderBoxMedia(imgSrc, product.title, true);
    if (heroBadge) heroBadge.textContent = product.badge.toUpperCase();
    if (heroTitle) heroTitle.textContent = product.title;
    if (heroSpecs) {
      heroSpecs.innerHTML = `<span>${product.specPill}</span> &bull; <span>${product.category}</span> &bull; <span>In Stock</span>`;
    }
    if (heroPrice) heroPrice.textContent = this.formatPrice(product.priceCAD);
    if (heroBtn) {
      heroBtn.onclick = () => this.openQuickView(product.id);
    }

    if (tabsEl) {
      tabsEl.innerHTML = HERO_SPOTLIGHT_IDS.map((id, idx) => {
        const item = PRODUCTS.find((p) => p.id === id);
        if (!item) return '';
        return `
          <button type="button" class="hero-tab-btn ${idx === this.heroIndex ? 'active' : ''}" onclick="app.setHeroIndex(${idx})">
            <small>${item.specPill}</small>
            <strong>${item.category}</strong>
          </button>
        `;
      }).join('');
    }
  }

  setHeroIndex(idx) {
    this.heroIndex = idx;
    this.renderHeroSpotlight();
  }

  selectCardVariant(productId, variantId, event) {
    if (event) event.stopPropagation();
    this.selectedVariants[productId] = variantId;
    this.renderCatalog();
    if (HERO_SPOTLIGHT_IDS[this.heroIndex] === productId) {
      this.renderHeroSpotlight();
    }
  }

  renderCatalog() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    let items = [...PRODUCTS];

    if (this.activeEra !== 'all') {
      items = items.filter((p) => p.era === this.activeEra);
    }

    if (this.searchQuery.trim() !== '') {
      const q = this.searchQuery.toLowerCase();
      items = items.filter((p) => {
        const varNames = p.variants ? p.variants.map((v) => v.name).join(' ') : '';
        return (
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          varNames.toLowerCase().includes(q)
        );
      });
    }

    if (this.activeSort === 'price-desc') {
      items.sort((a, b) => b.priceCAD - a.priceCAD);
    } else if (this.activeSort === 'price-asc') {
      items.sort((a, b) => a.priceCAD - b.priceCAD);
    }

    if (items.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--text-dim);">
          <h3>No Toys Matching Your Search</h3>
          <p style="margin-top: 8px;">Try clearing your search or selecting 'All Products'.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = items
      .map((p) => {
        const variant = this.getProductVariant(p);
        const activeImg = variant ? variant.image : p.image;
        const activeVariantId = variant ? variant.id : '';
        const pageHref = variant ? `product-${p.id}.html?color=${variant.id}` : `product-${p.id}.html`;
        const eraLabel = ERA_LABELS[p.era] || 'Toys';

        const swatchesHtml =
          p.variants && p.variants.length
            ? `
          <div class="color-swatches-row" onclick="event.stopPropagation()">
            ${p.variants
              .map(
                (v) => `
              <button
                type="button"
                class="swatch-btn ${v.id === activeVariantId ? 'active' : ''}"
                style="background-color: ${v.hex};"
                title="${v.name}"
                aria-label="Select ${v.name}"
                onclick="app.selectCardVariant(${p.id}, '${v.id}', event)"
              ></button>`
              )
              .join('')}
            <span class="swatch-label">${variant ? variant.name : ''}</span>
          </div>`
            : '';

        return `
      <div class="product-card" data-id="${p.id}">
        <div class="card-top-badges">
          <span class="era-badge">${eraLabel}</span>
          <span class="location-badge">Free Canada Shipping</span>
        </div>

        <div class="card-image-box" onclick="app.openQuickView(${p.id})">
          ${this.renderBoxMedia(activeImg, variant ? `${p.title} — ${variant.name}` : p.title)}
          <span class="showcase-overlay-tag">${p.specPill}</span>
        </div>

        <div class="card-body">
          <h3 class="card-title"><a href="${pageHref}" style="color: inherit; text-decoration: none;">${p.title}</a></h3>

          <div class="card-specs-list">
            <span class="spec-pill">${p.badge}</span>
            <span class="spec-pill">Ages 3+</span>
            <span class="spec-pill">In Stock</span>
          </div>

          ${swatchesHtml}

          <p class="card-desc">${p.desc}</p>

          <div class="card-meta-row">
            <div class="meta-col">
              <span>Payment:</span>
              <strong>Cash on Delivery</strong>
            </div>
            <div class="meta-col" style="text-align: right;">
              <span>Shipping:</span>
              <strong>Free ($0 CAD)</strong>
            </div>
          </div>

          <div class="card-footer">
            <div class="card-price-group">
              <div class="c-price">${this.formatPrice(p.priceCAD)}</div>
              <div class="c-cur">No GST/HST &bull; Free shipping</div>
            </div>

            <div class="card-actions">
              <button type="button" class="btn-inspect" onclick="app.openQuickView(${p.id})">Details</button>
              <button type="button" class="btn btn-gold btn-sm" onclick="app.addToCart(${p.id}, '${activeVariantId}')">Add to Cart</button>
            </div>
          </div>
        </div>
      </div>`;
      })
      .join('');
  }

  openQuickView(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const variant = this.getProductVariant(product);
    this.qvProductId = productId;
    this.qvVariantId = variant ? variant.id : null;
    this.qvImgIdx = 0;
    this.renderQuickView();
    document.getElementById('productModal')?.classList.add('open');
  }

  selectQvVariant(variantId) {
    this.qvVariantId = variantId;
    this.qvImgIdx = 0;
    if (this.qvProductId) {
      this.selectedVariants[this.qvProductId] = variantId;
      this.renderCatalog();
    }
    this.renderQuickView();
  }

  selectQvImage(idx) {
    this.qvImgIdx = idx;
    this.renderQuickView();
  }

  renderQuickView() {
    const product = PRODUCTS.find((p) => p.id === this.qvProductId);
    const content = document.getElementById('modalContent');
    if (!product || !content) return;

    const variant = this.getProductVariant(product, this.qvVariantId);
    const gallery = variant ? variant.gallery : product.gallery;
    const activeImg = gallery[this.qvImgIdx] || (variant ? variant.image : product.image);
    const activeSku = variant ? variant.sku : product.sku;
    const activeVariantId = variant ? variant.id : '';
    const pageHref = variant ? `product-${product.id}.html?color=${variant.id}` : `product-${product.id}.html`;

    const thumbsHtml =
      gallery.length > 1
        ? `<div class="thumb-strip">
            ${gallery
              .map(
                (src, i) => `
              <button type="button" class="thumb-btn ${i === this.qvImgIdx ? 'active' : ''}" onclick="app.selectQvImage(${i})" aria-label="View photo ${i + 1}">
                <img src="${src}" alt="">
              </button>`
              )
              .join('')}
           </div>`
        : '';

    const variantPillsHtml =
      product.variants && product.variants.length
        ? `
      <div style="margin: 12px 0 4px;">
        <div style="font-size: 0.78rem; color: var(--text-muted); font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">
          Colour: <span style="color: var(--gold-light);">${variant ? variant.name : ''}</span>
        </div>
        <div class="swatch-pill-row">
          ${product.variants
            .map(
              (v) => `
            <button type="button" class="swatch-pill ${v.id === activeVariantId ? 'active' : ''}" onclick="app.selectQvVariant('${v.id}')">
              <span class="swatch-pill-dot" style="background-color: ${v.hex};"></span>
              <span>${v.name}</span>
            </button>`
            )
            .join('')}
        </div>
      </div>`
        : '';

    content.innerHTML = `
      <div class="quickview-grid">
        <div class="qv-image-box">
          <div style="width: 100%; max-width: 340px;">
            ${this.renderBoxMedia(activeImg, product.title, true)}
          </div>
          ${thumbsHtml}
        </div>

        <div class="qv-details">
          <h3>${product.title}</h3>
          <p style="color: var(--text-dim); font-size: 0.85rem; margin-bottom: 10px;">${product.subtitle} &bull; SKU ${activeSku}</p>

          <div class="qv-price">${this.formatPrice(product.priceCAD)} <span style="font-size: 0.78rem; color: var(--text-muted); font-weight: 500;">&bull; No GST/HST</span></div>

          ${variantPillsHtml}

          <p style="color: #cbd5e1; font-size: 0.9rem; line-height: 1.65; margin-bottom: 14px;">${product.desc}</p>

          <table class="qv-specs-table">
            <tbody>
              <tr>
                <td>What's Included</td>
                <td>${product.contents.join(' • ')}</td>
              </tr>
              <tr>
                <td>Payment</td>
                <td>Cash on Delivery across Canada ($0 upfront, $0 COD fee)</td>
              </tr>
              <tr>
                <td>Shipping</td>
                <td>Free Standard Canada Shipping (1&ndash;3 days handling, 3&ndash;8 days transit)</td>
              </tr>
              <tr>
                <td>Returns</td>
                <td>14-day mail returns to Ottawa, ON ($0 restocking fee; 5-day e-Transfer refund)</td>
              </tr>
            </tbody>
          </table>

          <div style="display: flex; gap: 12px; margin-top: 18px; flex-wrap: wrap;">
            <button type="button" class="btn btn-primary" style="flex: 1;" onclick="app.addToCart(${product.id}, '${activeVariantId}'); app.closeQuickView();">
              Add to Cart &bull; ${this.formatPrice(product.priceCAD)}
            </button>
            <a class="btn btn-secondary" href="${pageHref}">Full Product Page</a>
          </div>
        </div>
      </div>
    `;
  }

  closeQuickView() {
    document.getElementById('productModal')?.classList.remove('open');
  }

  getCartKey(productId, variantId) {
    return `${productId}:${variantId || 'default'}`;
  }

  addToCart(productId, variantId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const variant = this.getProductVariant(product, variantId);
    const resolvedVariantId = variant ? variant.id : '';
    const key = this.getCartKey(productId, resolvedVariantId);

    const existing = this.cart.find((item) => item.key === key);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.cart.push({
        key,
        id: product.id,
        sku: variant ? variant.sku : product.sku,
        title: product.title,
        era: product.era,
        priceCAD: product.priceCAD,
        image: variant ? variant.image : product.image,
        variantId: resolvedVariantId,
        variantName: variant ? variant.name : '',
        quantity: 1
      });
    }
    this.saveCart();
    this.updateCartUI();
    this.openCart();
  }

  removeFromCart(cartKey) {
    this.cart = this.cart.filter((item) => item.key !== cartKey);
    this.saveCart();
    this.updateCartUI();
  }

  updateQuantity(cartKey, delta) {
    const item = this.cart.find((i) => i.key === cartKey);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
      this.removeFromCart(cartKey);
      return;
    }
    this.saveCart();
    this.updateCartUI();
  }

  saveCart() {
    try {
      localStorage.setItem('northvaults_ca_cart_v3', JSON.stringify(this.cart));
    } catch (e) {
      // ignore storage errors
    }
  }

  loadCart() {
    try {
      const saved = localStorage.getItem('northvaults_ca_cart_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          this.cart = parsed.filter((i) => PRODUCTS.some((p) => p.id === i.id));
        }
      }
    } catch (e) {
      this.cart = [];
    }
  }

  openCart() {
    document.getElementById('cartOverlay')?.classList.add('open');
  }

  closeCart() {
    document.getElementById('cartOverlay')?.classList.remove('open');
  }

  getCalculations() {
    const subtotal = this.cart.reduce((sum, item) => sum + item.priceCAD * item.quantity, 0);
    return {
      subtotal,
      shipping: 0,
      tax: 0,
      grandTotal: subtotal
    };
  }

  updateCartUI() {
    const totalCount = this.cart.reduce((sum, i) => sum + i.quantity, 0);
    const cartCountEl = document.getElementById('cartCount');
    const navTotalEl = document.getElementById('cartNavTotal');
    const drawerItemCountEl = document.getElementById('drawerItemCount');
    const container = document.getElementById('cartItemsContainer');

    const { subtotal, grandTotal } = this.getCalculations();

    if (cartCountEl) cartCountEl.textContent = totalCount;
    if (drawerItemCountEl) drawerItemCountEl.textContent = `${totalCount} item${totalCount === 1 ? '' : 's'}`;
    if (navTotalEl) navTotalEl.textContent = this.formatPrice(subtotal);

    const subtotalEl = document.getElementById('cartSubtotal');
    const grandTotalEl = document.getElementById('cartGrandTotal');

    if (subtotalEl) subtotalEl.textContent = this.formatPrice(subtotal);
    if (grandTotalEl) grandTotalEl.textContent = this.formatPrice(grandTotal);

    if (container) {
      if (this.cart.length === 0) {
        container.innerHTML = `
          <div class="empty-cart-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <p>Your cart is empty</p>
            <button type="button" class="btn btn-secondary btn-sm" style="margin-top: 14px;" onclick="app.closeCart()">
              Browse Toys &amp; Plush
            </button>
          </div>
        `;
        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) checkoutBtn.disabled = true;
      } else {
        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) checkoutBtn.disabled = false;

        container.innerHTML = this.cart
          .map(
            (item) => `
          <div class="cart-item-row">
            <div class="cart-item-img">
              <img src="${item.image}" class="cart-mini-box-img" alt="${item.title.replace(/"/g, '&quot;')}">
            </div>
            <div>
              <div class="cart-item-title">${item.title}${item.variantName ? ` — ${item.variantName}` : ''}</div>
              <div class="cart-item-sub">SKU ${item.sku} &bull; Cash on Delivery</div>
              <div style="display: flex; align-items: center; gap: 10px; margin-top: 6px;">
                <button type="button" style="background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); color: #fff; width: 24px; height: 24px; border-radius: 6px; cursor: pointer;" onclick="app.updateQuantity('${item.key}', -1)" aria-label="Decrease quantity">&minus;</button>
                <span style="font-size: 0.82rem; font-weight: 700; color: #fff;">${item.quantity}</span>
                <button type="button" style="background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); color: #fff; width: 24px; height: 24px; border-radius: 6px; cursor: pointer;" onclick="app.updateQuantity('${item.key}', 1)" aria-label="Increase quantity">+</button>
                <span class="cart-item-price" style="margin-top: 0; margin-left: auto;">${this.formatPrice(item.priceCAD * item.quantity)}</span>
              </div>
            </div>
            <button type="button" class="cart-item-remove" onclick="app.removeFromCart('${item.key}')" aria-label="Remove item">
              &times;
            </button>
          </div>`
          )
          .join('');
      }
    }
  }

  openCheckout() {
    if (this.cart.length === 0) return;
    this.closeCart();

    const checkoutModal = document.getElementById('checkoutModal');
    const { subtotal, grandTotal } = this.getCalculations();
    const estRange = getEstimatedDeliveryRange();

    const chkSubtotal = document.getElementById('chkSubtotal');
    const chkFinalTotal = document.getElementById('chkFinalTotal');
    const chkBtnTotal = document.getElementById('chkBtnTotal');
    const chkEstDelivery = document.getElementById('chkEstDelivery');
    const chkItemsList = document.getElementById('chkItemsList');

    if (chkSubtotal) chkSubtotal.textContent = this.formatPrice(subtotal);
    if (chkFinalTotal) chkFinalTotal.textContent = this.formatPrice(grandTotal);
    if (chkBtnTotal) chkBtnTotal.textContent = this.formatPrice(grandTotal);
    if (chkEstDelivery) chkEstDelivery.textContent = estRange;

    if (chkItemsList) {
      chkItemsList.innerHTML = this.cart
        .map(
          (i) => `
        <div class="chk-item-mini-row">
          <span>${i.quantity}x ${i.title}${i.variantName ? ` (${i.variantName})` : ''}</span>
          <span>${this.formatPrice(i.priceCAD * i.quantity)}</span>
        </div>`
        )
        .join('');
    }

    checkoutModal?.classList.add('open');
  }

  closeCheckout() {
    document.getElementById('checkoutModal')?.classList.remove('open');
  }

  async processOrder(e) {
    e.preventDefault();
    if (this.cart.length === 0) return;

    const name = document.getElementById('chkName')?.value.trim() || '';
    const email = document.getElementById('chkEmail')?.value.trim() || '';
    const phone = document.getElementById('chkPhone')?.value.trim() || '';
    const address = document.getElementById('chkAddress')?.value.trim() || '';
    const city = document.getElementById('chkCity')?.value.trim() || '';
    const postal = document.getElementById('chkPostal')?.value.trim() || '';
    const province = document.getElementById('chkProvince')?.value || 'ON';

    const { subtotal, grandTotal } = this.getCalculations();
    const estRange = getEstimatedDeliveryRange();
    const orderRef = 'NV-CA-' + Math.floor(1000000 + Math.random() * 9000000);
    const itemsText = this.cart
      .map(
        (i) =>
          `${i.quantity}x ${i.title}${i.variantName ? ` — ${i.variantName}` : ''} [${i.sku}] (${this.formatPrice(
            i.priceCAD * i.quantity
          )})`
      )
      .join('; ');

    const submitBtn = document.getElementById('submitOrderBtn');
    const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting Order...';
    }

    try {
      const response = await fetch('https://formsubmit.co/ajax/skeletonbrook375@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          _subject: `New NorthVaults COD order ${orderRef}`,
          _template: 'table',
          order_ref: orderRef,
          name,
          email,
          phone,
          address: `${address}, ${city}, ${province} ${postal}, Canada`,
          items: itemsText,
          subtotal: this.formatPrice(subtotal),
          shipping: '$0.00 CAD (Free Standard Canada Shipping)',
          tax: '$0.00 CAD (Small Supplier — No GST/HST)',
          estimated_delivery: estRange,
          total_due_on_delivery: this.formatPrice(grandTotal)
        })
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === 'false' || result.success === false) {
        throw new Error(result.message || 'Submission failed');
      }

      this.closeCheckout();

      const successModal = document.getElementById('successModal');
      const successRef = document.getElementById('successRef');
      const successAmount = document.getElementById('successAmount');
      const successEst = document.getElementById('successEstDelivery');
      const successInstructions = document.getElementById('successPaymentInstructions');

      if (successRef) successRef.textContent = orderRef;
      if (successAmount) successAmount.textContent = this.formatPrice(grandTotal);
      if (successEst) successEst.textContent = estRange;
      if (successInstructions) {
        successInstructions.innerHTML = `
          <strong>Cash on Delivery Instructions:</strong><br>
          Pay exactly <strong>${this.formatPrice(grandTotal)}</strong> upon arrival via Canada Post Collect on Delivery / tracked Canadian courier ($0 shipping, $0 GST/HST, $0 COD fee). We will email your tracking number within 1&ndash;3 business days.
        `;
      }

      document.getElementById('orderForm')?.reset();
      this.cart = [];
      this.saveCart();
      this.updateCartUI();

      successModal?.classList.add('open');
    } catch (err) {
      alert('We could not submit your order right now. Please try again or reach us via the Contact page.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
      }
    }
  }

  closeSuccessModal() {
    document.getElementById('successModal')?.classList.remove('open');
  }

  setupEventListeners() {
    document.getElementById('openCartBtn')?.addEventListener('click', () => this.openCart());
    document.getElementById('closeCartBtn')?.addEventListener('click', () => this.closeCart());
    document.getElementById('cartOverlay')?.addEventListener('click', (e) => {
      if (e.target.id === 'cartOverlay') this.closeCart();
    });

    document.getElementById('closeModalBtn')?.addEventListener('click', () => this.closeQuickView());
    document.getElementById('productModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'productModal') this.closeQuickView();
    });

    const eraChips = document.querySelectorAll('#eraFilterChips .chip');
    eraChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        eraChips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        this.activeEra = chip.dataset.era;
        this.renderCatalog();
      });
    });

    document.getElementById('sortSelect')?.addEventListener('change', (e) => {
      this.activeSort = e.target.value;
      this.renderCatalog();
    });

    document.getElementById('searchInput')?.addEventListener('input', (e) => {
      this.searchQuery = e.target.value;
      this.renderCatalog();
    });

    document.querySelectorAll('.faq-question').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const isActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('active'));
        if (!isActive) item.classList.add('active');
      });
    });
  }

  filterEra(era) {
    this.activeEra = era;
    const chips = document.querySelectorAll('#eraFilterChips .chip');
    chips.forEach((c) => {
      c.classList.toggle('active', c.dataset.era === era);
    });
    this.renderCatalog();
  }
}

let app;
window.addEventListener('DOMContentLoaded', () => {
  app = new AppState();
});
