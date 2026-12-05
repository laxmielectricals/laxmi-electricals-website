(function () {
  "use strict";

  const CONFIG = window.SHOP_CONFIG || {};
  const PRODUCTS = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
  const STORAGE_KEY = "laxmi_electricals_quote_bag_v1";

  const PAGE_SIZE = 24;
  const DEFAULT_CATEGORY = document.body.dataset.defaultCategory || "All";
  const ALLOWED_CATEGORIES = document.body.dataset.allowedCategories
    ? document.body.dataset.allowedCategories.split(",").map((s) => s.trim()).filter(Boolean)
    : null;

  const state = {
    category: DEFAULT_CATEGORY,
    series: "All",
    search: "",
    sort: "featured",
    visibleLimit: PAGE_SIZE,
    selectedVariants: {}, // { productId: variantIndex }
    bag: loadBag(),
    modalProductId: null,
    modalQty: 1
  };

  // Initialize default variant index (0) for each product
  PRODUCTS.forEach((p) => {
    state.selectedVariants[p.id] = 0;
  });

  // DOM References
  const productGrid = document.getElementById("productGrid");
  const emptyState = document.getElementById("emptyState");
  const catalogSearch = document.getElementById("catalogSearch");
  const navSearchInput = document.getElementById("navSearchInput");
  const catalogSort = document.getElementById("catalogSort");
  const categoryPills = document.getElementById("categoryPills");
  const seriesPills = document.getElementById("seriesPills");
  const catalogFooterBar = document.getElementById("catalogFooterBar");
  const catalogCountLabel = document.getElementById("catalogCountLabel");
  const showMoreBtn = document.getElementById("showMoreBtn");

  const searchToggleBtn = document.getElementById("searchToggleBtn");
  const navSearchTray = document.getElementById("navSearchTray");
  const closeSearchBtn = document.getElementById("closeSearchBtn");

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNavDrawer = document.getElementById("mobileNavDrawer");

  const bagCount = document.getElementById("bagCount");
  const openBagBtn = document.getElementById("openBagBtn");
  const footerBagBtn = document.getElementById("footerBagBtn");
  const bagBackdrop = document.getElementById("bagBackdrop");
  const closeBagBtn = document.getElementById("closeBagBtn");
  const bagItems = document.getElementById("bagItems");
  const bagFooter = document.getElementById("bagFooter");
  const bagTotal = document.getElementById("bagTotal");
  const checkoutWhatsappBtn = document.getElementById("checkoutWhatsappBtn");
  const clearBagBtn = document.getElementById("clearBagBtn");

  const modalBackdrop = document.getElementById("productModalBackdrop");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalMediaStage = document.getElementById("modalMediaStage");
  const modalImage = document.getElementById("modalImage");
  const modalBadge = document.getElementById("modalBadge");
  const modalBrand = document.getElementById("modalBrand");
  const modalTitle = document.getElementById("modalTitle");
  const modalTagline = document.getElementById("modalTagline");
  const modalDescription = document.getElementById("modalDescription");
  const modalVariants = document.getElementById("modalVariants");
  const modalPrice = document.getElementById("modalPrice");
  const modalMrp = document.getElementById("modalMrp");
  const modalQtyMinus = document.getElementById("modalQtyMinus");
  const modalQtyPlus = document.getElementById("modalQtyPlus");
  const modalQtyValue = document.getElementById("modalQtyValue");
  const modalSpecs = document.getElementById("modalSpecs");
  const modalWhatsappBtn = document.getElementById("modalWhatsappBtn");
  const modalAddBagBtn = document.getElementById("modalAddBagBtn");

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  // =========================================================================
  // HELPERS
  // =========================================================================
  function formatCurrency(amount) {
    const symbol = CONFIG.currency || "₹";
    const rounded = Math.round(Number(amount || 0) * 100) / 100;
    return symbol + rounded.toLocaleString("en-IN", { maximumFractionDigits: 2 });
  }

  function loadBag() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveBag() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.bag));
    } catch {
      // Ignore storage quota issues in private browsing
    }
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id) || null;
  }

  function getSelectedVariant(product) {
    const idx = state.selectedVariants[product.id] || 0;
    return product.variants[idx] || product.variants[0];
  }

  function openWhatsAppUrl(message) {
    const phone = (CONFIG.whatsappNumber || "919876543210").replace(/\D/g, "");
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function buildSingleProductMessage(product, variant, qty = 1) {
    const total = variant.price * qty;
    const itemLines = variant.skuName
      ? [
          `• *Product:* ${variant.skuName}`,
          `• *Brand:* ${product.brand}`
        ]
      : [
          `• *Product:* ${product.name}`,
          `• *Brand:* ${product.brand}`,
          `• *Variant:* ${variant.label}`
        ];
    return [
      `Hello *${CONFIG.shopName || "Laxmi Electricals"}*,`,
      `I would like to order / enquire about:`,
      ``,
      ...itemLines,
      `• *Quantity:* ${qty}`,
      `• *Listed Price:* ${formatCurrency(variant.price)} each (Total: ${formatCurrency(total)})`,
      ``,
      `Please confirm availability and final price.`
    ].join("\n");
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  // =========================================================================
  // HYDRATE SHOP CONFIG
  // =========================================================================
  function hydrateShopInfo() {
    document.querySelectorAll("[data-shop-name]").forEach((el) => {
      el.textContent = CONFIG.shopName || "Laxmi Electricals";
    });
    document.querySelectorAll("[data-shop-address]").forEach((el) => {
      el.textContent = CONFIG.address || "";
    });
    document.querySelectorAll("[data-shop-hours]").forEach((el) => {
      el.textContent = CONFIG.hours || "";
    });
    document.querySelectorAll("[data-shop-phone]").forEach((el) => {
      el.textContent = CONFIG.phoneDisplay || "";
    });
    document.querySelectorAll("[data-shop-email]").forEach((el) => {
      el.textContent = CONFIG.email || "";
    });
    document.querySelectorAll("[data-delivery-note]").forEach((el) => {
      if (CONFIG.deliveryNote) el.textContent = CONFIG.deliveryNote;
    });
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  // =========================================================================
  // FILTERING, SORTING & CATALOG RENDERING
  // =========================================================================
  function getFilteredProducts() {
    const query = state.search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (ALLOWED_CATEGORIES && !ALLOWED_CATEGORIES.includes(p.category)) {
        return false;
      }
      const catMatch =
        state.category === "All" ||
        p.category === state.category ||
        p.series === state.category;
      if (!catMatch) return false;
      if (state.category === "Switches" && state.series !== "All" && p.series !== state.series) {
        return false;
      }
      if (!query) return true;
      const haystack = [
        p.name,
        p.brand,
        p.series || "",
        p.category,
        p.tagline,
        ...p.variants.map((v) => `${v.label} ${v.skuName || ""}`)
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });

    if (state.sort === "price-asc") {
      list = [...list].sort(
        (a, b) => getSelectedVariant(a).price - getSelectedVariant(b).price
      );
    } else if (state.sort === "price-desc") {
      list = [...list].sort(
        (a, b) => getSelectedVariant(b).price - getSelectedVariant(a).price
      );
    }

    return list;
  }

  function renderCatalog() {
    const items = getFilteredProducts();
    productGrid.innerHTML = "";

    if (items.length === 0) {
      emptyState.hidden = false;
      if (catalogFooterBar) catalogFooterBar.hidden = true;
      return;
    }
    emptyState.hidden = true;

    const visibleItems = items.slice(0, state.visibleLimit);
    if (catalogFooterBar && catalogCountLabel && showMoreBtn) {
      catalogFooterBar.hidden = false;
      catalogCountLabel.textContent = `Showing ${visibleItems.length} of ${items.length} products`;
      const remaining = items.length - visibleItems.length;
      showMoreBtn.hidden = remaining <= 0;
      if (remaining > 0) {
        showMoreBtn.textContent = `Show ${Math.min(PAGE_SIZE, remaining)} More (${remaining} remaining)`;
      }
    }

    const fragment = document.createDocumentFragment();

    visibleItems.forEach((product) => {
      const activeIdx = state.selectedVariants[product.id] || 0;
      const variant = product.variants[activeIdx] || product.variants[0];
      const savingsPct =
        variant.mrp && variant.mrp > variant.price
          ? Math.round(((variant.mrp - variant.price) / variant.mrp) * 100)
          : 0;

      const card = document.createElement("article");
      card.className = `product-card${product.cardTheme === "dark" ? " is-dark-stage" : ""}`;

      // Stage
      const stage = document.createElement("div");
      stage.className = `product-stage${product.stageContain ? " is-contain" : ""}`;
      stage.addEventListener("click", () => openProductModal(product.id));

      const img = document.createElement("img");
      img.src = variant.image || product.image;
      img.alt = variant.skuName || product.name;
      img.loading = "lazy";
      stage.appendChild(img);

      if (product.badge) {
        const badge = document.createElement("span");
        badge.className = "product-badge";
        badge.textContent = product.badge;
        stage.appendChild(badge);
      }

      // Body
      const body = document.createElement("div");
      body.className = "product-body";

      const brand = document.createElement("p");
      brand.className = "product-brand";
      brand.textContent = product.brand;

      const title = document.createElement("h3");
      title.className = "product-title";
      title.textContent = product.name;
      title.addEventListener("click", () => openProductModal(product.id));

      const tagline = document.createElement("p");
      tagline.className = "product-tagline";
      tagline.textContent = product.tagline;

      const variantWrap = document.createElement("div");
      variantWrap.className = "variant-pills";
      product.variants.forEach((v, idx) => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = `variant-pill${idx === activeIdx ? " active" : ""}`;
        if (v.colorHex) {
          const dot = document.createElement("span");
          dot.className = "color-dot";
          dot.style.backgroundColor = v.colorHex;
          pill.appendChild(dot);
        }
        pill.appendChild(document.createTextNode(v.label));
        pill.addEventListener("click", () => {
          state.selectedVariants[product.id] = idx;
          renderCatalog();
        });
        variantWrap.appendChild(pill);
      });

      const priceRow = document.createElement("div");
      priceRow.className = "product-price-row";

      const priceGroup = document.createElement("div");
      const currentPrice = document.createElement("span");
      currentPrice.className = "price-current";
      currentPrice.textContent = formatCurrency(variant.price);
      priceGroup.appendChild(currentPrice);

      if (variant.mrp && variant.mrp > variant.price) {
        const mrpEl = document.createElement("span");
        mrpEl.className = "price-mrp";
        mrpEl.textContent = formatCurrency(variant.mrp);
        priceGroup.appendChild(mrpEl);
      }
      priceRow.appendChild(priceGroup);

      if (savingsPct > 0) {
        const saveTag = document.createElement("span");
        saveTag.className = "save-tag";
        saveTag.textContent = `Save ${savingsPct}%`;
        priceRow.appendChild(saveTag);
      }

      const actions = document.createElement("div");
      actions.className = "product-actions";

      const waBtn = document.createElement("button");
      waBtn.type = "button";
      waBtn.className = "btn-card-wa";
      waBtn.textContent = "WhatsApp Order";
      waBtn.addEventListener("click", () => {
        openWhatsAppUrl(buildSingleProductMessage(product, variant, 1));
      });

      const bagBtn = document.createElement("button");
      bagBtn.type = "button";
      bagBtn.className = "btn-card-bag";
      bagBtn.textContent = "+ Bag";
      bagBtn.addEventListener("click", () => {
        addToBag(product.id, activeIdx, 1);
      });

      actions.appendChild(waBtn);
      actions.appendChild(bagBtn);

      body.appendChild(brand);
      body.appendChild(title);
      body.appendChild(tagline);
      body.appendChild(variantWrap);
      body.appendChild(priceRow);
      body.appendChild(actions);

      card.appendChild(stage);
      card.appendChild(body);
      fragment.appendChild(card);
    });

    productGrid.appendChild(fragment);
  }

  function setCategory(category) {
    state.category = category;
    state.series = "All";
    state.visibleLimit = PAGE_SIZE;
    if (categoryPills) {
      categoryPills.querySelectorAll(".cat-pill").forEach((pill) => {
        const isMatch = pill.dataset.category === category;
        pill.classList.toggle("active", isMatch);
        pill.setAttribute("aria-selected", String(isMatch));
      });
    }
    if (seriesPills) {
      seriesPills.hidden = category !== "Switches";
      seriesPills.querySelectorAll(".series-pill").forEach((pill) => {
        pill.classList.toggle("active", pill.dataset.series === "All");
      });
    }
    renderCatalog();
  }

  function setSeries(series) {
    state.series = series;
    state.visibleLimit = PAGE_SIZE;
    if (seriesPills) {
      seriesPills.querySelectorAll(".series-pill").forEach((pill) => {
        pill.classList.toggle("active", pill.dataset.series === series);
      });
    }
    renderCatalog();
  }

  // =========================================================================
  // QUOTE BAG DRAWER
  // =========================================================================
  function addToBag(productId, variantIdx, qty = 1) {
    const product = getProductById(productId);
    if (!product) return;
    const variant = product.variants[variantIdx] || product.variants[0];

    const existing = state.bag.find(
      (item) => item.productId === productId && item.variantLabel === variant.label
    );

    if (existing) {
      existing.qty += qty;
    } else {
      state.bag.push({
        productId,
        name: product.name,
        brand: product.brand,
        image: variant.image || product.image,
        variantLabel: variant.label,
        skuName: variant.skuName || "",
        price: variant.price,
        qty
      });
    }

    saveBag();
    renderBag();
    showToast(`Added "${product.name}" to Quote Bag`);
  }

  function updateBagItemQty(index, delta) {
    const item = state.bag[index];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.bag.splice(index, 1);
    }
    saveBag();
    renderBag();
  }

  function renderBag() {
    const totalCount = state.bag.reduce((sum, item) => sum + item.qty, 0);
    if (totalCount > 0) {
      bagCount.hidden = false;
      bagCount.textContent = String(totalCount);
    } else {
      bagCount.hidden = true;
    }

    bagItems.innerHTML = "";

    if (state.bag.length === 0) {
      const empty = document.createElement("div");
      empty.className = "bag-empty";
      empty.innerHTML =
        "<p>Your Quote Bag is empty.</p><p>Add multiple electrical items to send one combined WhatsApp order list.</p>";
      bagItems.appendChild(empty);
      bagFooter.hidden = true;
      return;
    }

    bagFooter.hidden = false;
    let totalAmount = 0;

    state.bag.forEach((item, idx) => {
      const lineTotal = item.price * item.qty;
      totalAmount += lineTotal;

      const row = document.createElement("div");
      row.className = "bag-item";

      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.name;

      const info = document.createElement("div");

      const title = document.createElement("p");
      title.className = "bag-item-title";
      title.textContent = item.name;

      const variant = document.createElement("p");
      variant.className = "bag-item-variant";
      variant.textContent = `${item.variantLabel} • ${formatCurrency(item.price)} each`;

      const bottom = document.createElement("div");
      bottom.className = "bag-item-bottom";

      const stepper = document.createElement("div");
      stepper.className = "qty-stepper";

      const minusBtn = document.createElement("button");
      minusBtn.type = "button";
      minusBtn.textContent = "−";
      minusBtn.setAttribute("aria-label", "Decrease quantity");
      minusBtn.addEventListener("click", () => updateBagItemQty(idx, -1));

      const qtySpan = document.createElement("span");
      qtySpan.textContent = String(item.qty);

      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.textContent = "+";
      plusBtn.setAttribute("aria-label", "Increase quantity");
      plusBtn.addEventListener("click", () => updateBagItemQty(idx, 1));

      stepper.appendChild(minusBtn);
      stepper.appendChild(qtySpan);
      stepper.appendChild(plusBtn);

      const priceEl = document.createElement("span");
      priceEl.className = "bag-item-price";
      priceEl.textContent = formatCurrency(lineTotal);

      bottom.appendChild(stepper);
      bottom.appendChild(priceEl);

      info.appendChild(title);
      info.appendChild(variant);
      info.appendChild(bottom);

      row.appendChild(img);
      row.appendChild(info);
      bagItems.appendChild(row);
    });

    bagTotal.textContent = formatCurrency(totalAmount);
  }

  function openBag() {
    renderBag();
    bagBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeBag() {
    bagBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  // =========================================================================
  // QUICK VIEW PRODUCT MODAL
  // =========================================================================
  function openProductModal(productId) {
    const product = getProductById(productId);
    if (!product) return;

    state.modalProductId = productId;
    state.modalQty = 1;
    renderModalContent();
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function renderModalContent() {
    const product = getProductById(state.modalProductId);
    if (!product) return;

    const activeIdx = state.selectedVariants[product.id] || 0;
    const variant = product.variants[activeIdx] || product.variants[0];

    modalMediaStage.classList.toggle("is-dark", product.cardTheme === "dark");
    modalMediaStage.classList.toggle("is-contain", Boolean(product.stageContain));
    modalImage.src = variant.image || product.image;
    modalImage.alt = variant.skuName || product.name;
    modalBadge.textContent = product.badge || "";
    modalBadge.hidden = !product.badge;
    modalBrand.textContent = product.brand;
    modalTitle.textContent = product.name;
    modalTagline.textContent = product.tagline;
    modalDescription.textContent = product.description;

    modalVariants.innerHTML = "";
    product.variants.forEach((v, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `variant-pill${idx === activeIdx ? " active" : ""}`;
      if (v.colorHex) {
        const dot = document.createElement("span");
        dot.className = "color-dot";
        dot.style.backgroundColor = v.colorHex;
        btn.appendChild(dot);
      }
      btn.appendChild(document.createTextNode(v.label));
      btn.addEventListener("click", () => {
        state.selectedVariants[product.id] = idx;
        renderModalContent();
        renderCatalog();
      });
      modalVariants.appendChild(btn);
    });

    modalPrice.textContent = formatCurrency(variant.price * state.modalQty);
    if (variant.mrp && variant.mrp > variant.price) {
      modalMrp.textContent = formatCurrency(variant.mrp * state.modalQty);
      modalMrp.hidden = false;
    } else {
      modalMrp.hidden = true;
    }
    modalQtyValue.textContent = String(state.modalQty);

    modalSpecs.innerHTML = "";
    (product.specs || []).forEach((spec) => {
      const li = document.createElement("li");
      li.textContent = spec;
      modalSpecs.appendChild(li);
    });
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    state.modalProductId = null;
    document.body.style.overflow = "";
  }

  // =========================================================================
  // EVENT WIRING
  // =========================================================================
  function bindEvents() {
    // Category pills
    if (categoryPills) {
      categoryPills.addEventListener("click", (e) => {
        const btn = e.target.closest(".cat-pill");
        if (!btn) return;
        setCategory(btn.dataset.category);
      });
    }

    // Switch series sub-filter pills
    if (seriesPills) {
      seriesPills.addEventListener("click", (e) => {
        const btn = e.target.closest(".series-pill");
        if (!btn) return;
        setSeries(btn.dataset.series);
      });
    }

    // Show more pagination button
    if (showMoreBtn) {
      showMoreBtn.addEventListener("click", () => {
        state.visibleLimit += PAGE_SIZE;
        renderCatalog();
      });
    }

    // Navbar & Footer category links
    document.querySelectorAll("[data-nav-category]").forEach((link) => {
      link.addEventListener("click", () => {
        setCategory(link.dataset.navCategory);
        mobileNavDrawer.hidden = true;
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Hero jump filter buttons
    document.querySelectorAll("[data-filter-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setCategory(btn.dataset.filterJump);
        document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
      });
    });

    // Quick WhatsApp CTA buttons on Hero & Bento cards
    document.querySelectorAll("[data-quick-whatsapp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const product = getProductById(btn.dataset.quickWhatsapp);
        if (!product) return;
        const variant = getSelectedVariant(product);
        openWhatsAppUrl(buildSingleProductMessage(product, variant, 1));
      });
    });

    // Open Quick View modal buttons on Hero & Bento cards
    document.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openProductModal(btn.dataset.openModal);
      });
    });

    // Search inputs (synced)
    function handleSearch(value) {
      state.search = value;
      state.visibleLimit = PAGE_SIZE;
      if (catalogSearch && catalogSearch.value !== value) catalogSearch.value = value;
      if (navSearchInput && navSearchInput.value !== value) navSearchInput.value = value;
      renderCatalog();
    }

    if (catalogSearch) {
      catalogSearch.addEventListener("input", (e) => handleSearch(e.target.value));
    }
    if (navSearchInput) {
      navSearchInput.addEventListener("input", (e) => {
        handleSearch(e.target.value);
      });
      navSearchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const catalogEl = document.getElementById("catalog");
          if (catalogEl) catalogEl.scrollIntoView({ behavior: "smooth" });
          if (navSearchTray) navSearchTray.hidden = true;
        }
      });
    }

    // Sort
    if (catalogSort) {
      catalogSort.addEventListener("change", (e) => {
        state.sort = e.target.value;
        state.visibleLimit = PAGE_SIZE;
        renderCatalog();
      });
    }

    // Reset filters
    const resetFiltersBtn = document.getElementById("resetFiltersBtn");
    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener("click", () => {
        state.category = DEFAULT_CATEGORY;
        state.series = "All";
        state.search = "";
        state.sort = "featured";
        state.visibleLimit = PAGE_SIZE;
        if (catalogSearch) catalogSearch.value = "";
        if (navSearchInput) navSearchInput.value = "";
        if (catalogSort) catalogSort.value = "featured";
        setCategory(DEFAULT_CATEGORY);
      });
    }

    // Search Tray toggle
    searchToggleBtn.addEventListener("click", () => {
      const isHidden = navSearchTray.hidden;
      navSearchTray.hidden = !isHidden;
      searchToggleBtn.setAttribute("aria-expanded", String(isHidden));
      if (isHidden) navSearchInput.focus();
    });

    closeSearchBtn.addEventListener("click", () => {
      navSearchTray.hidden = true;
      searchToggleBtn.setAttribute("aria-expanded", "false");
    });

    // Mobile Menu toggle
    mobileMenuBtn.addEventListener("click", () => {
      const isHidden = mobileNavDrawer.hidden;
      mobileNavDrawer.hidden = !isHidden;
      mobileMenuBtn.setAttribute("aria-expanded", String(isHidden));
    });

    // Modal controls
    closeModalBtn.addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
    modalQtyMinus.addEventListener("click", () => {
      if (state.modalQty > 1) {
        state.modalQty -= 1;
        renderModalContent();
      }
    });
    modalQtyPlus.addEventListener("click", () => {
      state.modalQty += 1;
      renderModalContent();
    });
    modalWhatsappBtn.addEventListener("click", () => {
      const product = getProductById(state.modalProductId);
      if (!product) return;
      const variant = getSelectedVariant(product);
      openWhatsAppUrl(buildSingleProductMessage(product, variant, state.modalQty));
    });
    modalAddBagBtn.addEventListener("click", () => {
      const product = getProductById(state.modalProductId);
      if (!product) return;
      const activeIdx = state.selectedVariants[product.id] || 0;
      addToBag(product.id, activeIdx, state.modalQty);
      closeModal();
    });

    // Bag controls
    openBagBtn.addEventListener("click", openBag);
    footerBagBtn.addEventListener("click", openBag);
    closeBagBtn.addEventListener("click", closeBag);
    bagBackdrop.addEventListener("click", (e) => {
      if (e.target === bagBackdrop) closeBag();
    });

    clearBagBtn.addEventListener("click", () => {
      state.bag = [];
      saveBag();
      renderBag();
    });

    checkoutWhatsappBtn.addEventListener("click", () => {
      if (state.bag.length === 0) return;
      let total = 0;
      const lines = state.bag.map((item, idx) => {
        const lineSum = item.price * item.qty;
        total += lineSum;
        const label = item.skuName ? `*${item.skuName}*` : `*${item.name}* (${item.variantLabel})`;
        return `${idx + 1}. ${label} × ${item.qty} = ${formatCurrency(lineSum)}`;
      });
      const msg = [
        `Hello *${CONFIG.shopName || "Laxmi Electricals"}*,`,
        `I would like to order / request a quote for the following items:`,
        ``,
        ...lines,
        ``,
        `*Estimated Total:* ${formatCurrency(total)}`,
        `Please share availability and final bill.`
      ].join("\n");
      openWhatsAppUrl(msg);
    });

    // General WhatsApp inquiry triggers
    const sendGeneralInquiry = () => {
      const msg = `Hello *${CONFIG.shopName || "Laxmi Electricals"}*, I would like to enquire about electrical products and prices.`;
      openWhatsAppUrl(msg);
    };
    document.getElementById("generalWhatsappBtn").addEventListener("click", sendGeneralInquiry);
    document.getElementById("floatingWaBtn").addEventListener("click", sendGeneralInquiry);
    document.getElementById("footerWhatsappBtn").addEventListener("click", sendGeneralInquiry);
    const heroWaBtn = document.getElementById("heroWhatsappBtn");
    if (heroWaBtn) heroWaBtn.addEventListener("click", sendGeneralInquiry);

    // Escape key closes overlays
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!modalBackdrop.hidden) closeModal();
        if (!bagBackdrop.hidden) closeBag();
        if (!navSearchTray.hidden) navSearchTray.hidden = true;
      }
    });
  }

  // Boot
  hydrateShopInfo();
  if (DEFAULT_CATEGORY !== "All") {
    setCategory(DEFAULT_CATEGORY);
  } else {
    renderCatalog();
  }
  renderBag();
  bindEvents();
})();
