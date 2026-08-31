/* =====================================================
   ZAM ZAM PERFUMES — APP LOGIC
   ===================================================== */
(function () {
  "use strict";

  const WHATSAPP_NUMBER = "917467080262"; // country code + number, no symbols

  /* ---------------- PRODUCT DATA ---------------- */
  const PRODUCTS = [
    {
      id: "royal-oud", image: "images/royal-oud.jpg", name: "Royal Oud", category: "men", color: "charcoal",
      price: 2499, oldPrice: 3199, rating: 4.8, reviews: 214, badge: "Best Seller", tag: "popular",
      desc: "A bold, resinous oud fragrance layered with smoky leather and warm spice — commanding and unforgettable.",
      type: "Eau de Parfum", sizes: ["50ml", "100ml"],
      notes: { top: "Saffron, Bergamot", middle: "Oud, Rose", base: "Sandalwood, Amber" }
    },
    {
      id: "arabian-musk", image: "images/arabian-musk.jpg", name: "Arabian Musk", category: "attar", color: "amber",
      price: 1299, oldPrice: 1599, rating: 4.7, reviews: 178, badge: "Best Seller", tag: "popular",
      desc: "A traditional white musk attar with a soft, skin-like warmth — subtle, long-lasting and deeply comforting.",
      type: "Concentrated Attar", sizes: ["6ml", "12ml"],
      notes: { top: "White Musk", middle: "Vanilla, Powder", base: "Sandalwood" }
    },
    {
      id: "black-amber", image: "images/black-amber.jpg", name: "Black Amber", category: "luxury", color: "charcoal",
      price: 3499, oldPrice: 4299, rating: 4.9, reviews: 156, badge: "New", tag: "new",
      desc: "An opulent amber composition wrapped in dark spice and smoked vanilla, crafted for evening elegance.",
      type: "Eau de Parfum", sizes: ["50ml", "100ml"],
      notes: { top: "Cardamom, Pepper", middle: "Amber, Labdanum", base: "Vanilla, Musk" }
    },
    {
      id: "white-musk", image: "images/white-musk.jpg", name: "White Musk", category: "women", color: "rose",
      price: 1899, oldPrice: 2299, rating: 4.6, reviews: 132, badge: "", tag: "popular",
      desc: "A clean, luminous musk fragrance with soft floral undertones — elegant for everyday wear.",
      type: "Eau de Parfum", sizes: ["30ml", "50ml"],
      notes: { top: "Pear, Bergamot", middle: "Jasmine, Musk", base: "Cedarwood" }
    },
    {
      id: "blue-ocean", image: "images/blue-ocean.jpg", name: "Blue Ocean", category: "men", color: "blue",
      price: 1799, oldPrice: 2199, rating: 4.5, reviews: 98, badge: "", tag: "new",
      desc: "A crisp aquatic fragrance evoking sea breeze and citrus zest — fresh, energetic and versatile.",
      type: "Eau de Toilette", sizes: ["50ml", "100ml"],
      notes: { top: "Sea Notes, Lemon", middle: "Lavender, Geranium", base: "Musk, Driftwood" }
    },
    {
      id: "sultan-attar", image: "images/sultan-attar.jpg", name: "Sultan Attar", category: "attar", color: "gold",
      price: 1999, oldPrice: 2499, rating: 4.9, reviews: 203, badge: "Best Seller", tag: "popular",
      desc: "A regal blend of oud and rose attar, inspired by Arabian courts — rich, deep and majestic.",
      type: "Concentrated Attar", sizes: ["6ml", "12ml"],
      notes: { top: "Rose", middle: "Oud, Saffron", base: "Musk, Amber" }
    },
    {
      id: "rose-elegance", image: "images/rose-elegance.jpg", name: "Rose Elegance", category: "women", color: "rose",
      price: 2199, oldPrice: 2699, rating: 4.7, reviews: 141, badge: "", tag: "popular",
      desc: "A graceful bouquet of Damask rose and peony with a velvety musk finish — timeless femininity.",
      type: "Eau de Parfum", sizes: ["30ml", "50ml"],
      notes: { top: "Peony, Litchi", middle: "Rose, Peach", base: "Musk, Sandalwood" }
    },
    {
      id: "oud-royale", image: "images/oud-royale.jpg", name: "Oud Royale", category: "luxury", color: "gold",
      price: 4299, oldPrice: 5199, rating: 5.0, reviews: 87, badge: "New", tag: "new",
      desc: "The house's most exclusive creation — aged oud, precious spice and golden amber for the true connoisseur.",
      type: "Extrait de Parfum", sizes: ["50ml", "100ml"],
      notes: { top: "Saffron, Cinnamon", middle: "Oud, Rose", base: "Amber, Oakmoss" }
    },
    {
      id: "woody-storm", image: "images/woody-storm.jpg", name: "Woody Storm", category: "men", color: "charcoal",
      price: 1999, oldPrice: 2499, rating: 4.6, reviews: 112, badge: "", tag: "popular",
      desc: "A rugged woody-spicy fragrance built around cedar and black pepper — confident and grounded.",
      type: "Eau de Parfum", sizes: ["50ml", "100ml"],
      notes: { top: "Black Pepper, Bergamot", middle: "Cedar, Nutmeg", base: "Vetiver, Musk" }
    },
    {
      id: "citrus-steel", image: "images/citrus-steel.jpg", name: "Citrus Steel", category: "men", color: "blue",
      price: 1599, oldPrice: 1999, rating: 4.4, reviews: 76, badge: "New", tag: "new",
      desc: "Sharp citrus over a cool metallic base — an energising fragrance built for daytime wear.",
      type: "Eau de Toilette", sizes: ["50ml", "100ml"],
      notes: { top: "Grapefruit, Mint", middle: "Marine Notes, Ginger", base: "Musk, Ambroxan" }
    },
    {
      id: "midnight-leather", image: "images/midnight-leather.jpg", name: "Midnight Leather", category: "men", color: "charcoal",
      price: 2799, oldPrice: 3399, rating: 4.7, reviews: 94, badge: "Best Seller", tag: "popular",
      desc: "Smoky leather wrapped in dark tobacco and warm spice — an intense fragrance for the evening.",
      type: "Eau de Parfum", sizes: ["50ml", "100ml"],
      notes: { top: "Cardamom, Bergamot", middle: "Leather, Tobacco", base: "Amber, Oud" }
    },
    {
      id: "amber-knight", image: "images/amber-knight.jpg", name: "Amber Knight", category: "men", color: "amber",
      price: 2299, oldPrice: 2799, rating: 4.5, reviews: 68, badge: "", tag: "popular",
      desc: "A warm, spiced amber fragrance with a bold character — equally suited to daily wear and special occasions.",
      type: "Eau de Parfum", sizes: ["50ml", "100ml"],
      notes: { top: "Cinnamon, Orange", middle: "Amber, Clove", base: "Sandalwood, Musk" }
    },
    {
      id: "velvet-orchid", image: "images/velvet-orchid.jpg", name: "Velvet Orchid", category: "women", color: "rose",
      price: 2399, oldPrice: 2899, rating: 4.8, reviews: 121, badge: "Best Seller", tag: "popular",
      desc: "A rich floral-woody fragrance centred on dark orchid and honey — sensual and long-lasting.",
      type: "Eau de Parfum", sizes: ["30ml", "50ml"],
      notes: { top: "Mandarin, Bergamot", middle: "Orchid, Honey", base: "Sandalwood, Vanilla" }
    },
    {
      id: "pink-peony", image: "images/pink-peony.jpg", name: "Pink Peony", category: "women", color: "rose",
      price: 1699, oldPrice: 2099, rating: 4.4, reviews: 83, badge: "New", tag: "new",
      desc: "A fruity-floral fragrance built around peony and red berries — playful and fresh for everyday wear.",
      type: "Eau de Toilette", sizes: ["30ml", "50ml"],
      notes: { top: "Red Berries, Bergamot", middle: "Peony, Freesia", base: "Musk, Cedarwood" }
    },
    {
      id: "jasmine-bloom", image: "images/jasmine-bloom.jpg", name: "Jasmine Bloom", category: "women", color: "gold",
      price: 2099, oldPrice: 2599, rating: 4.6, reviews: 99, badge: "", tag: "popular",
      desc: "A luminous white-floral fragrance centred on jasmine and tuberose — elegant and radiant.",
      type: "Eau de Parfum", sizes: ["30ml", "50ml"],
      notes: { top: "Pear, Ylang-Ylang", middle: "Jasmine, Tuberose", base: "White Musk, Amber" }
    },
    {
      id: "silk-vanilla", image: "images/silk-vanilla.jpg", name: "Silk Vanilla", category: "women", color: "rose",
      price: 1899, oldPrice: 2299, rating: 4.7, reviews: 105, badge: "", tag: "popular",
      desc: "A comforting gourmand fragrance layering warm vanilla with soft musk — smooth and inviting.",
      type: "Eau de Parfum", sizes: ["30ml", "50ml"],
      notes: { top: "Almond, Bergamot", middle: "Vanilla, Praline", base: "Musk, Tonka Bean" }
    },
    {
      id: "mukhallat-gold", image: "images/mukhallat-gold.jpg", name: "Mukhallat Gold", category: "attar", color: "gold",
      price: 2499, oldPrice: 2999, rating: 4.9, reviews: 143, badge: "Best Seller", tag: "popular",
      desc: "A richly blended mukhallat attar layering oud, rose and saffron — deep, opulent and long-wearing.",
      type: "Concentrated Attar", sizes: ["6ml", "12ml"],
      notes: { top: "Saffron", middle: "Oud, Rose", base: "Musk, Amber" }
    },
    {
      id: "oud-mubakhar", image: "images/oud-mubakhar.jpg", name: "Oud Mubakhar", category: "attar", color: "amber",
      price: 2199, oldPrice: 2699, rating: 4.7, reviews: 88, badge: "", tag: "popular",
      desc: "A smoky bakhoor-infused oud attar — intense, traditional, and deeply Arabian in character.",
      type: "Concentrated Attar", sizes: ["6ml", "12ml"],
      notes: { top: "Bakhoor Smoke", middle: "Oud", base: "Amber, Sandalwood" }
    },
    {
      id: "kashmiri-kesar", image: "images/kashmiri-kesar.jpg", name: "Kashmiri Kesar", category: "attar", color: "gold",
      price: 1799, oldPrice: 2199, rating: 4.6, reviews: 71, badge: "New", tag: "new",
      desc: "A delicate saffron attar with honeyed floral undertones — warm, rare, and distinctly Kashmiri.",
      type: "Concentrated Attar", sizes: ["6ml", "12ml"],
      notes: { top: "Saffron", middle: "Rose, Honey", base: "Sandalwood" }
    },
    {
      id: "bakhoor-musk", image: "images/bakhoor-musk.jpg", name: "Bakhoor Musk", category: "attar", color: "amber",
      price: 1599, oldPrice: 1999, rating: 4.5, reviews: 64, badge: "", tag: "popular",
      desc: "A smoky-sweet musk attar inspired by traditional bakhoor blends — warm, comforting, long-lasting.",
      type: "Concentrated Attar", sizes: ["6ml", "12ml"],
      notes: { top: "Bakhoor Smoke", middle: "Musk", base: "Vanilla, Amber" }
    },
    {
      id: "emerald-oud", image: "images/emerald-oud.jpg", name: "Emerald Oud", category: "luxury", color: "gold",
      price: 3999, oldPrice: 4799, rating: 4.9, reviews: 77, badge: "Best Seller", tag: "popular",
      desc: "A rare, aged oud composition finished with green florals — rich, refined and unmistakably premium.",
      type: "Extrait de Parfum", sizes: ["50ml", "100ml"],
      notes: { top: "Green Mandarin", middle: "Oud, Iris", base: "Sandalwood, Musk" }
    },
    {
      id: "diamond-musk", image: "images/diamond-musk.jpg", name: "Diamond Musk", category: "luxury", color: "charcoal",
      price: 3599, oldPrice: 4399, rating: 4.8, reviews: 91, badge: "", tag: "popular",
      desc: "A clean, refined musk fragrance layered with white woods — understated luxury for every day.",
      type: "Extrait de Parfum", sizes: ["50ml", "100ml"],
      notes: { top: "Iris, Bergamot", middle: "White Musk", base: "Cedarwood, Ambroxan" }
    },
    {
      id: "platinum-amber", image: "images/platinum-amber.jpg", name: "Platinum Amber", category: "luxury", color: "gold",
      price: 4499, oldPrice: 5399, rating: 5.0, reviews: 59, badge: "New", tag: "new",
      desc: "An opulent amber fragrance finished with rare resins and warm spice — bold, rich and unforgettable.",
      type: "Extrait de Parfum", sizes: ["50ml", "100ml"],
      notes: { top: "Pink Pepper, Cardamom", middle: "Amber, Labdanum", base: "Oud, Vanilla" }
    },
    {
      id: "golden-saffron", image: "images/golden-saffron.jpg", name: "Golden Saffron", category: "luxury", color: "gold",
      price: 3799, oldPrice: 4599, rating: 4.8, reviews: 82, badge: "", tag: "popular",
      desc: "A luminous saffron-rose composition finished with golden amber — regal, warm and distinctive.",
      type: "Extrait de Parfum", sizes: ["50ml", "100ml"],
      notes: { top: "Saffron", middle: "Rose, Oud", base: "Amber, Musk" }
    }
  ];

  const money = (n) => "₹" + n.toLocaleString("en-IN");
  const discountPct = (price, old) => old ? Math.round(((old - price) / old) * 100) : 0;
  const starRow = (r) => {
    const full = Math.round(r);
    return "★".repeat(full) + "☆".repeat(5 - full);
  };
  const productById = (id) => PRODUCTS.find(p => p.id === id);

  /* Reusable bottle markup with a hanging name tag/chit, like a real perfume/attar bottle */
  function bottleMarkup(color, tagText, opts) {
    opts = opts || {};
    const cls = ["bottle", opts.extraClass || ""].join(" ").trim();
    const onclickAttr = opts.onclick ? ` onclick="${opts.onclick}"` : "";
    return `<div class="${cls}" data-color="${color}"${onclickAttr}>
      <div class="bottle-tag-wrap"><span class="bottle-tag-string"></span><span class="bottle-tag">${tagText}</span></div>
      <div class="bottle-cap"></div>
      <div class="bottle-neck"></div>
      <div class="bottle-ribbon"></div>
      <div class="bottle-body">
        <div class="bottle-liquid"></div>
        <div class="bottle-shine"></div>
        <div class="bottle-shine-sm"></div>
        <div class="bottle-label">ZZ</div>
      </div>
      <div class="bottle-reflection"></div>
    </div>`;
  }

  /*
    Product visual: tries to show a REAL photo first (from the /images folder).
    If the photo file doesn't exist yet, it automatically falls back to the
    CSS bottle graphic — so the site never breaks even before you add photos.
    To use your own photos: put a file named exactly like product.image
    (e.g. "royal-oud.jpg") inside an "images" folder next to index.html.
  */
  function productVisualMarkup(p, opts) {
    opts = opts || {};
    const onclickAttr = opts.onclick ? ` onclick="${opts.onclick}"` : "";
    const extraClass = opts.extraClass || "";
    const fallback = bottleMarkup(p.color, p.name, { extraClass });
    return `<div class="product-visual-wrap ${extraClass}"${onclickAttr}>
      <img class="product-photo" src="${p.image}" alt="${p.name}"
        onerror="this.onerror=null; this.style.display='none'; this.nextElementSibling.style.display='flex'; var t=this.parentElement.querySelector('.photo-name-tag'); if(t) t.style.display='none';">
      <span class="photo-name-tag">Zam Zam · ${p.name}</span>
      <div class="product-photo-fallback" style="display:none;">${fallback}</div>
    </div>`;
  }

  /* ---------------- CART STATE ---------------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem("zz_cart")) || []; } catch (e) { cart = []; }

  function saveCart() {
    localStorage.setItem("zz_cart", JSON.stringify(cart));
    renderCart();
    updateCartCount();
  }

  function addToCart(productId, size, qty) {
    qty = qty || 1;
    const existing = cart.find(i => i.id === productId && i.size === size);
    if (existing) existing.qty += qty;
    else cart.push({ id: productId, size, qty });
    saveCart();
    showToast("Added to your bag");
  }

  function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
  }

  function changeQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    saveCart();
  }

  function cartTotals() {
    let subtotal = 0;
    cart.forEach(item => {
      const p = productById(item.id);
      if (p) subtotal += p.price * item.qty;
    });
    return { subtotal, total: subtotal };
  }

  function updateCartCount() {
    const count = cart.reduce((sum, i) => sum + i.qty, 0);
    document.getElementById("cartCount").textContent = count;
  }

  function renderCart() {
    const wrap = document.getElementById("cartItems");
    const footer = document.getElementById("cartFooter");
    if (!cart.length) {
      wrap.innerHTML = `<div class="cart-empty"><i class="fa-solid fa-bag-shopping"></i>Your bag is empty.<br>Discover a fragrance you'll love.</div>`;
      footer.style.display = "none";
      return;
    }
    footer.style.display = "block";
    wrap.innerHTML = cart.map((item, idx) => {
      const p = productById(item.id);
      if (!p) return "";
      return `
        <div class="cart-item">
          ${productVisualMarkup(p, { extraClass: "cart-visual" })}
          <div class="ci-info">
            <div class="ci-name">${p.name}</div>
            <div class="ci-size">${item.size}</div>
            <div class="ci-price">${money(p.price * item.qty)}</div>
            <div class="ci-qty">
              <button aria-label="Decrease quantity" onclick="ZZ.changeQty(${idx},-1)">−</button>
              <span>${item.qty}</span>
              <button aria-label="Increase quantity" onclick="ZZ.changeQty(${idx},1)">+</button>
            </div>
          </div>
          <button class="ci-remove" onclick="ZZ.removeFromCart(${idx})"><i class="fa-solid fa-trash"></i></button>
        </div>`;
    }).join("");

    const { subtotal, total } = cartTotals();
    document.getElementById("cartSubtotal").textContent = money(subtotal);
    document.getElementById("cartTotal").textContent = money(total);
  }

  function whatsappCheckoutLink() {
    if (!cart.length) return waLink("Hello Zam Zam Perfumes, I'd like to place an order.");
    let lines = ["Hello Zam Zam Perfumes, I'd like to order:"];
    cart.forEach(item => {
      const p = productById(item.id);
      if (p) lines.push(`• ${p.name} (${item.size}) x${item.qty} — ${money(p.price * item.qty)}`);
    });
    const { total } = cartTotals();
    lines.push(`Total: ${money(total)}`);
    return waLink(lines.join("\n"));
  }

  function waLink(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  /* ---------------- PRODUCT CARD RENDERING ---------------- */
  let wishlist = [];
  try { wishlist = JSON.parse(localStorage.getItem("zz_wishlist")) || []; } catch (e) { wishlist = []; }

  function toggleWishlist(id, btn) {
    const idx = wishlist.indexOf(id);
    if (idx > -1) { wishlist.splice(idx, 1); btn.classList.remove("active"); }
    else { wishlist.push(id); btn.classList.add("active"); showToast("Added to wishlist"); }
    localStorage.setItem("zz_wishlist", JSON.stringify(wishlist));
  }

  function productCard(p) {
    const disc = discountPct(p.price, p.oldPrice);
    return `
    <article class="product-card" data-id="${p.id}" data-cat="${p.category}">
      <div class="pc-visual">
        <div class="pc-badges">
          ${p.badge ? `<span class="pc-badge">${p.badge}</span>` : ""}
          ${disc ? `<span class="pc-badge">-${disc}%</span>` : ""}
        </div>
        <button class="wishlist-btn ${wishlist.includes(p.id) ? "active" : ""}" aria-label="Add to wishlist" onclick="ZZ.toggleWishlist('${p.id}', this)">
          <i class="fa-solid fa-heart"></i>
        </button>
        ${productVisualMarkup(p, { onclick: `ZZ.openProduct('${p.id}')` })}
      </div>
      <div class="pc-body">
        <span class="pc-cat">${p.category}</span>
        <h3 class="pc-name" onclick="ZZ.openProduct('${p.id}')">${p.name}</h3>
        <div class="pc-rating">${starRow(p.rating)} <span>(${p.reviews})</span></div>
        <div class="pc-price-row">
          <span class="pc-price">${money(p.price)}</span>
          ${p.oldPrice ? `<span class="pc-old-price">${money(p.oldPrice)}</span>` : ""}
          ${disc ? `<span class="pc-discount">${disc}% OFF</span>` : ""}
        </div>
        <div class="pc-actions">
          <button class="btn btn-ghost" onclick="ZZ.addToCart('${p.id}','${p.sizes[0]}',1)">Add to Cart</button>
          <a class="btn-icon" title="Order on WhatsApp" href="${waLink('Hello, I want to order ' + p.name + ' (' + p.sizes[0] + ') — ' + money(p.price))}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i></a>
        </div>
      </div>
    </article>`;
  }

  function renderBestSellers() {
    const grid = document.getElementById("bestSellerGrid");
    const bestSellers = PRODUCTS.filter(p => p.badge === "Best Seller").concat(
      PRODUCTS.filter(p => p.badge !== "Best Seller")
    ).slice(0, 8);
    grid.innerHTML = bestSellers.map(productCard).join("");
  }

  /* ---------------- SHOP: FILTER + SORT + SEARCH ---------------- */
  let activeCat = "all";
  let activeSort = "popular";
  let activeQuery = "";

  function renderShop() {
    let list = PRODUCTS.slice();

    if (activeCat !== "all") list = list.filter(p => p.category === activeCat);
    if (activeQuery.trim()) {
      const q = activeQuery.trim().toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q)
      );
    }

    switch (activeSort) {
      case "low": list.sort((a, b) => a.price - b.price); break;
      case "high": list.sort((a, b) => b.price - a.price); break;
      case "new": list = list.filter(p => p.tag === "new").concat(list.filter(p => p.tag !== "new")); break;
      default: list.sort((a, b) => b.rating - a.rating);
    }

    const grid = document.getElementById("shopGrid");
    const empty = document.getElementById("shopEmpty");
    const count = document.getElementById("shopCount");

    if (!list.length) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
    } else {
      empty.classList.add("hidden");
      grid.innerHTML = list.map(productCard).join("");
    }
    count.textContent = `Showing ${list.length} of ${PRODUCTS.length} fragrances`;
  }

  function setCategory(cat) {
    activeCat = cat;
    document.querySelectorAll(".filter-chip").forEach(chip => {
      chip.classList.toggle("active", chip.dataset.cat === cat);
    });
    renderShop();
  }

  /* ---------------- PRODUCT MODAL ---------------- */
  let modalState = { productId: null, size: null, qty: 1 };

  function openProduct(id) {
    const p = productById(id);
    if (!p) return;
    modalState = { productId: id, size: p.sizes[0], qty: 1 };
    renderModal();
    document.getElementById("productModalOverlay").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeProduct() {
    document.getElementById("productModalOverlay").classList.remove("open");
    document.body.style.overflow = "";
  }

  function renderModal() {
    const p = productById(modalState.productId);
    if (!p) return;
    const disc = discountPct(p.price, p.oldPrice);
    document.getElementById("pmGrid").innerHTML = `
      <div class="pm-visual">
        ${productVisualMarkup(p, { extraClass: "pm-visual-inner" })}
      </div>
      <div class="pm-info">
        <span class="pm-cat">${p.category} · ${p.type}</span>
        <h2 class="pm-name">${p.name}</h2>
        <div class="pm-rating">${starRow(p.rating)} <span>(${p.reviews} reviews)</span></div>
        <div class="pm-price-row">
          <span class="pm-price">${money(p.price)}</span>
          ${p.oldPrice ? `<span class="pm-old-price">${money(p.oldPrice)}</span>` : ""}
          ${disc ? `<span class="pm-discount">${disc}% OFF</span>` : ""}
        </div>
        <p class="pm-desc">${p.desc}</p>
        <div class="pm-notes">
          <div class="pm-note"><strong>Top Notes</strong>${p.notes.top}</div>
          <div class="pm-note"><strong>Middle Notes</strong>${p.notes.middle}</div>
          <div class="pm-note"><strong>Base Notes</strong>${p.notes.base}</div>
        </div>
        <div class="pm-row">
          <div class="pm-sizes" id="pmSizes">
            ${p.sizes.map(s => `<button class="size-chip ${s === modalState.size ? "active" : ""}" onclick="ZZ.setModalSize('${s}')">${s}</button>`).join("")}
          </div>
          <div class="qty-control">
            <button onclick="ZZ.setModalQty(-1)" aria-label="Decrease quantity">−</button>
            <span id="pmQty">${modalState.qty}</span>
            <button onclick="ZZ.setModalQty(1)" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div class="pm-actions">
          <button class="btn btn-ghost" onclick="ZZ.addToCart('${p.id}', ZZ.getModalSize(), ZZ.getModalQty())">Add to Cart</button>
          <button class="btn btn-gold" onclick="ZZ.buyNow('${p.id}')">Buy Now</button>
          <a class="btn btn-whatsapp" target="_blank" rel="noopener" id="pmWhatsapp">Order on WhatsApp</a>
        </div>
      </div>`;
    updateModalWhatsapp();
  }

  function updateModalWhatsapp() {
    const p = productById(modalState.productId);
    if (!p) return;
    const msg = `Hello Zam Zam Perfumes, I'd like to order:\n• ${p.name} (${modalState.size}) x${modalState.qty} — ${money(p.price * modalState.qty)}`;
    const link = document.getElementById("pmWhatsapp");
    if (link) link.href = waLink(msg);
  }

  function setModalSize(size) {
    modalState.size = size;
    document.querySelectorAll("#pmSizes .size-chip").forEach(c => c.classList.toggle("active", c.textContent === size));
    updateModalWhatsapp();
  }

  function setModalQty(delta) {
    modalState.qty = Math.max(1, modalState.qty + delta);
    document.getElementById("pmQty").textContent = modalState.qty;
    updateModalWhatsapp();
  }

  function buyNow(id) {
    const p = productById(id);
    addToCart(id, modalState.size, modalState.qty);
    closeProduct();
    openCart();
  }

  /* ---------------- CART DRAWER ---------------- */
  function openCart() {
    document.getElementById("cartDrawer").classList.add("open");
    document.getElementById("cartOverlay").classList.add("open");
  }
  function closeCart() {
    document.getElementById("cartDrawer").classList.remove("open");
    document.getElementById("cartOverlay").classList.remove("open");
  }

  /* ---------------- TOAST ---------------- */
  let toastTimer;
  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------------- SEARCH ---------------- */
  function renderSearchResults(query) {
    const box = document.getElementById("searchResults");
    if (!query.trim()) { box.innerHTML = ""; return; }
    const q = query.trim().toLowerCase();
    const matches = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.type.toLowerCase().includes(q)
    );
    if (!matches.length) {
      box.innerHTML = `<div class="search-empty">No fragrances found for "${query}".</div>`;
      return;
    }
    box.innerHTML = matches.map(p => `
      <div class="search-result-item" onclick="ZZ.goToProductFromSearch('${p.id}')">
        ${productVisualMarkup(p, { extraClass: "search-visual" })}
        <div>
          <div style="font-family:var(--font-display); font-size:15px;">${p.name}</div>
          <div style="font-size:12px; opacity:.7; text-transform:capitalize;">${p.category} · ${money(p.price)}</div>
        </div>
      </div>`).join("");
  }

  function goToProductFromSearch(id) {
    document.getElementById("searchPanel").classList.remove("open");
    document.getElementById("searchInput").value = "";
    renderSearchResults("");
    openProduct(id);
  }

  /* ---------------- INFO MODALS (privacy / terms) ---------------- */
  const INFO_CONTENT = {
    privacy: {
      title: "Privacy Policy",
      body: "Zam Zam Perfumes respects your privacy. Information you share with us — such as your name, phone number and message — is used solely to process orders and respond to enquiries. We do not sell or share your information with third parties."
    },
    terms: {
      title: "Terms & Conditions",
      body: "All orders placed through this website or via WhatsApp are subject to availability. Prices are listed in Indian Rupees (₹) and may change without prior notice. Please review your order carefully before confirming on WhatsApp."
    },
    lasting: {
      title: "How To Make Your Fragrance Last All Day",
      body: "Fragrance longevity has less to do with how much you spray and more to do with where and how you apply it. Target pulse points — wrists, neck, behind the ears, and inside the elbows — where body heat helps the scent bloom gradually through the day.<br><br>Moisturised skin holds fragrance far better than dry skin, so apply an unscented lotion first if your skin tends to run dry. Resist the urge to rub your wrists together after spraying; this breaks down the top notes and can dull the scent's opening.<br><br>Store your bottle away from direct sunlight and heat — a cool drawer or cupboard keeps the composition stable for much longer than a sunny windowsill or bathroom shelf. For concentrated attars, a single dab goes a long way and tends to outlast a spray-on perfume by several hours."
    },
    "attar-vs-perfume": {
      title: "Attar vs Perfume: What's The Difference?",
      body: "Attars are traditional, oil-based fragrances — usually alcohol-free — made by distilling natural ingredients like oud, rose, or sandalwood into a concentrated base. Because they're oil-based, attars sit close to the skin, releasing their scent slowly and lasting for many hours without needing a reapplication.<br><br>Perfumes (Eau de Parfum or Eau de Toilette) are alcohol-based and spray-applied, which lets the fragrance project further and evolve faster — you'll often notice distinct top, middle, and base notes emerging in stages over the first hour.<br><br>Neither is 'better' — it comes down to preference. If you want a fragrance that's intimate, long-lasting, and travels with you quietly, an attar suits you. If you prefer a scent that fills the room and changes character through the day, a perfume is the better choice."
    },
    layering: {
      title: "The Art of Layering Fragrances",
      body: "Layering means wearing two fragrances together to create something more personal than either alone. A common approach is pairing an oil-based attar as a base with a lighter perfume on top — the attar anchors the scent close to skin while the perfume adds projection.<br><br>Start with fragrances that share at least one note in common, such as two scents that both feature musk or sandalwood, so they blend rather than compete. Apply the heavier, longer-lasting fragrance first (usually the attar), let it settle for a minute, then layer the lighter perfume over it.<br><br>Keep it simple when you're starting out — two fragrances are usually enough. Test a combination on your skin for a few hours before committing to it for a full day, since scents can shift considerably as they dry down."
    }
  };

  function openInfoModal(key) {
    const data = INFO_CONTENT[key];
    if (!data) return;
    document.getElementById("infoModalBody").innerHTML = `<h2>${data.title}</h2><p>${data.body}</p>`;
    document.getElementById("infoModalOverlay").classList.add("open");
  }
  function closeInfoModal() {
    document.getElementById("infoModalOverlay").classList.remove("open");
  }

  /* ---------------- FAQ ACCORDION ---------------- */
  function initFaq() {
    document.querySelectorAll(".faq-item").forEach(item => {
      const question = item.querySelector(".faq-question");
      question.addEventListener("click", () => {
        const wasOpen = item.classList.contains("open");
        document.querySelectorAll(".faq-item.open").forEach(openItem => openItem.classList.remove("open"));
        if (!wasOpen) item.classList.add("open");
      });
    });
  }

  /* ---------------- SCROLL REVEAL ---------------- */
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    els.forEach(el => obs.observe(el));
  }

  /* ---------------- NAVBAR SCROLL STATE ---------------- */
  function initNavbarScroll() {
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("scrolled", window.scrollY > 40);
    });
  }

  /* ---------------- MOBILE MENU ---------------- */
  function initMobileMenu() {
    const hamburger = document.getElementById("hamburger");
    const menu = document.getElementById("mobileMenu");
    const overlay = document.getElementById("overlay");

    function toggle(open) {
      hamburger.classList.toggle("open", open);
      menu.classList.toggle("open", open);
      overlay.classList.toggle("open", open);
    }
    hamburger.addEventListener("click", () => toggle(!menu.classList.contains("open")));
    overlay.addEventListener("click", () => { toggle(false); closeCart(); });
    menu.querySelectorAll(".mobile-link").forEach(link => {
      link.addEventListener("click", () => {
        toggle(false);
        if (link.dataset.cat) setTimeout(() => setCategory(link.dataset.cat), 300);
      });
    });
  }

  /* ---------------- NAV LINK CATEGORY JUMPING ---------------- */
  function initNavCategoryLinks() {
    document.querySelectorAll(".nav-link[data-cat], .footer-col a[data-cat]").forEach(link => {
      link.addEventListener("click", () => setCategory(link.dataset.cat));
    });
    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
        link.classList.add("active");
      });
    });
  }

  /* ---------------- WHATSAPP LINKS SETUP ---------------- */
  function initWhatsappLinks() {
    const generalLink = waLink("Hello Zam Zam Perfumes, I'd like to know more about your fragrances.");
    ["navWhatsapp", "mobileWhatsapp", "contactWhatsapp", "footerWhatsapp", "floatWhatsapp"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.href = generalLink;
    });
  }

  /* ---------------- CONTACT FORM ---------------- */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get("name");
      const phone = data.get("phone");
      const message = data.get("message");
      const msg = `Hello Zam Zam Perfumes, my name is ${name} (${phone}). ${message}`;
      window.open(waLink(msg), "_blank");
      showToast("Opening WhatsApp to send your message…");
      form.reset();
    });
  }

  /* ---------------- SEARCH PANEL ---------------- */
  function initSearch() {
    const toggle = document.getElementById("searchToggle");
    const panel = document.getElementById("searchPanel");
    const input = document.getElementById("searchInput");
    const closeBtn = document.getElementById("searchClose");

    toggle.addEventListener("click", () => {
      panel.classList.toggle("open");
      if (panel.classList.contains("open")) setTimeout(() => input.focus(), 300);
    });
    closeBtn.addEventListener("click", () => panel.classList.remove("open"));
    input.addEventListener("input", () => renderSearchResults(input.value));
  }

  /* ---------------- SHOP CONTROLS ---------------- */
  function initShopControls() {
    document.querySelectorAll(".filter-chip").forEach(chip => {
      chip.addEventListener("click", () => setCategory(chip.dataset.cat));
    });
    document.querySelectorAll(".explore-btn").forEach(btn => {
      btn.addEventListener("click", () => setCategory(btn.dataset.cat));
    });
    document.getElementById("sortSelect").addEventListener("change", (e) => {
      activeSort = e.target.value;
      renderShop();
    });
  }

  /* ---------------- CART / MODAL EVENT WIRING ---------------- */
  function initCartAndModal() {
    document.getElementById("cartToggle").addEventListener("click", openCart);
    document.getElementById("cartClose").addEventListener("click", closeCart);
    document.getElementById("cartOverlay").addEventListener("click", closeCart);
    document.getElementById("checkoutBtn").addEventListener("click", () => {
      if (!cart.length) { showToast("Your bag is empty"); return; }
      window.open(whatsappCheckoutLink(), "_blank");
    });

    document.getElementById("modalClose").addEventListener("click", closeProduct);
    document.getElementById("productModalOverlay").addEventListener("click", (e) => {
      if (e.target.id === "productModalOverlay") closeProduct();
    });

    document.getElementById("infoModalClose").addEventListener("click", closeInfoModal);
    document.getElementById("infoModalOverlay").addEventListener("click", (e) => {
      if (e.target.id === "infoModalOverlay") closeInfoModal();
    });
    document.querySelectorAll("[data-modal]").forEach(link => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        openInfoModal(link.dataset.modal);
      });
    });
    document.querySelectorAll("[data-article]").forEach(btn => {
      btn.addEventListener("click", () => openInfoModal(btn.dataset.article));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closeProduct(); closeCart(); closeInfoModal(); }
    });
  }

  /* ---------------- PRELOADER ---------------- */
  function initPreloader() {
    window.addEventListener("load", () => {
      setTimeout(() => document.getElementById("preloader").classList.add("done"), 500);
    });
    // fallback in case load event already fired
    setTimeout(() => document.getElementById("preloader").classList.add("done"), 2500);
  }

  /* ---------------- INIT ---------------- */
  function init() {
    renderBestSellers();
    renderShop();
    renderCart();
    updateCartCount();
    initWhatsappLinks();
    initNavbarScroll();
    initMobileMenu();
    initNavCategoryLinks();
    initShopControls();
    initCartAndModal();
    initSearch();
    initContactForm();
    initFaq();
    initReveal();
    initPreloader();
  }

  document.addEventListener("DOMContentLoaded", init);

  /* ---------------- PWA: service worker + install prompt ---------------- */
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }

  let deferredInstallPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById("installAppBtn");
    if (btn) btn.classList.remove("hidden");
  });

  function promptInstallApp() {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.finally(() => {
      deferredInstallPrompt = null;
      const btn = document.getElementById("installAppBtn");
      if (btn) btn.classList.add("hidden");
    });
  }

  /* ---------------- EXPOSE FOR INLINE HANDLERS ---------------- */
  window.ZZ = {
    addToCart, removeFromCart, changeQty, openProduct, closeProduct,
    setModalSize, setModalQty, getModalSize: () => modalState.size, getModalQty: () => modalState.qty,
    buyNow, toggleWishlist, goToProductFromSearch, promptInstallApp
  };
})();
