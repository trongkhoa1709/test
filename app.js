const PRODUCTS = [
  {
    id: "blazer-linen-y-nhien",
    name: "Áo Blazer Linen Dáng Suông",
    category: "ao-khoac",
    categoryLabel: "Áo khoác & Blazer",
    price: 1690000,
    comparePrice: 1950000,
    tag: "Bán chạy",
    isNew: false,
    image: "assets/images/blazer-linen.jpg",
    colors: [
      { name: "Be Yến Mạch", hex: "#DDD3C4" },
      { name: "Nâu Espresso", hex: "#4A3B32" }
    ],
    sizes: ["S", "M", "L", "XL"],
    material: "70% Linen Bỉ tự nhiên, 30% Cotton hữu cơ, lót lụa mỏng thoáng khí.",
    care: "Giặt khô hoặc giặt tay nước lạnh, ủi hơi ở nhiệt độ thấp.",
    description: "Phom blazer hai khuy nhẹ vai, dễ phối cùng áo sơ mi lụa hoặc áo thun tối giản cho ngày đi làm và dạo phố."
  },
  {
    id: "ao-so-mi-lua-tam",
    name: "Áo Sơ Mi Lụa Tằm Cổ Đức",
    category: "ao",
    categoryLabel: "Áo sơ mi & Len",
    price: 980000,
    comparePrice: null,
    tag: "Mới",
    isNew: true,
    image: "assets/images/ao-so-mi.jpg",
    colors: [
      { name: "Trắng Ngà", hex: "#F4EFE6" },
      { name: "Cát Ấm", hex: "#D5C5B2" }
    ],
    sizes: ["S", "M", "L"],
    material: "100% Lụa tằm Bảo Lộc mềm mượt, thấm hút tốt.",
    care: "Giặt tay nhẹ với nước mát, phơi trong bóng râm.",
    description: "Thiết kế cổ đức thanh thoát với hàng nút xà cừ tự nhiên, tạo độ rủ mềm mại theo từng chuyển động."
  },
  {
    id: "quan-tay-ong-suong",
    name: "Quần Tây Ống Suông Ly Đôi",
    category: "quan-vay",
    categoryLabel: "Quần tây & Chân váy",
    price: 1150000,
    comparePrice: 1320000,
    tag: "Bán chạy",
    isNew: false,
    image: "assets/images/quan-tay.jpg",
    colors: [
      { name: "Xám Than", hex: "#444649" },
      { name: "Đen Tuyền", hex: "#1B1B1B" }
    ],
    sizes: ["S", "M", "L", "XL"],
    material: "Len pha sợi Viscose cao cấp chống nhăn, giữ phom đứng cả ngày.",
    care: "Giặt máy chế độ nhẹ trong túi giặt, không vắt xoắn.",
    description: "Cạp cao tôn dáng kết hợp hai đường ly trước tinh tế giúp kéo dài tỷ lệ đôi chân tự nhiên."
  },
  {
    id: "dam-midi-chu-a",
    name: "Đầm Midi Cổ Vuông Tối Giản",
    category: "dam",
    categoryLabel: "Đầm thiết kế",
    price: 1490000,
    comparePrice: null,
    tag: "Giới hạn",
    isNew: true,
    image: "assets/images/dam-midi.jpg",
    colors: [
      { name: "Đen Cổ Điển", hex: "#1C1B1A" },
      { name: "Xanh Ô Liu", hex: "#5A614A" }
    ],
    sizes: ["S", "M", "L"],
    material: "Vải Tencel pha Linen đứng phom nhẹ, có lót lụa habotai bên trong.",
    care: "Giặt tay nước lạnh, treo bằng móc bản to.",
    description: "Đường cắt chữ A ôm nhẹ phần eo và xòe mềm qua bắp chân, phù hợp từ công sở đến buổi tối hẹn hò."
  },
  {
    id: "ao-khoac-trench-camel",
    name: "Áo Khoác Trench Dáng Dài",
    category: "ao-khoac",
    categoryLabel: "Áo khoác & Blazer",
    price: 2490000,
    comparePrice: 2890000,
    tag: "Signature",
    isNew: true,
    image: "assets/images/ao-khoac-trench.jpg",
    colors: [
      { name: "Vàng Camel", hex: "#C29B70" },
      { name: "Be Sáng", hex: "#DFD5C6" }
    ],
    sizes: ["S", "M", "L"],
    material: "Cotton Gabardine dệt chặt, chống thấm nhẹ và cản gió tốt.",
    care: "Giặt khô chuyên nghiệp để giữ lớp xử lý bề mặt vải.",
    description: "Thiết kế hai hàng khuy cổ điển kèm đai thắt eo rời, điểm nhấn không thể thiếu cho tủ đồ Thu – Đông."
  },
  {
    id: "set-phoi-thu-dong",
    name: "Set Phối Blazer & Quần Suông",
    category: "ao-khoac",
    categoryLabel: "Áo khoác & Blazer",
    price: 2590000,
    comparePrice: 2840000,
    tag: "Lookbook",
    isNew: true,
    image: "assets/images/hero.jpg",
    colors: [
      { name: "Be Ấm / Kem", hex: "#D9CCBC" },
      { name: "Nâu / Trắng Ngà", hex: "#8A7765" }
    ],
    sizes: ["S", "M", "L"],
    material: "Combo gồm Áo Blazer Linen Bỉ và Quần Suông Lụa Crepe cao cấp.",
    care: "Giặt khô hoặc giặt tay nước lạnh để giữ độ rủ tự nhiên.",
    description: "Bộ phối hoàn chỉnh từ chiến dịch Thu – Đông 2026, tiết kiệm hơn khi mua trọn bộ với tông màu trung tính đồng điệu."
  },
  {
    id: "chan-vay-midi-xep-ly",
    name: "Chân Váy Midi Xếp Ly Nhuyễn",
    category: "quan-vay",
    categoryLabel: "Quần tây & Chân váy",
    price: 990000,
    comparePrice: 1180000,
    tag: null,
    isNew: false,
    image: "assets/images/chan-vay.jpg",
    colors: [
      { name: "Kem Ngà", hex: "#EFEAE0" },
      { name: "Nâu Tro", hex: "#766C62" }
    ],
    sizes: ["S", "M", "L"],
    material: "Voan lụa hai lớp dập ly nhiệt bền nếp.",
    care: "Giặt tay nhẹ nhàng, không ủi trực tiếp lên nếp ly.",
    description: "Từng nếp ly nhỏ tạo độ bay bổng tự nhiên, dễ kết hợp cùng áo len dệt kim hoặc sơ mi lụa."
  },
  {
    id: "tui-tote-da-minimal",
    name: "Túi Tote Da Bò Phom Đứng",
    category: "phu-kien",
    categoryLabel: "Phụ kiện da",
    price: 2150000,
    comparePrice: null,
    tag: "Thủ công",
    isNew: false,
    image: "assets/images/tui-da.jpg",
    colors: [
      { name: "Nâu Espresso", hex: "#3B2820" },
      { name: "Đen Mờ", hex: "#1F1E1D" }
    ],
    sizes: ["One Size"],
    material: "100% Da bò full-grain thuộc thảo mộc, lót vải canvas dày dặn.",
    care: "Lau bằng khăn mềm khô, dưỡng ẩm da định kỳ 3 tháng/lần.",
    description: "Đựng vừa laptop 14 inch cùng vật dụng cá nhân, đường may tay chắc chắn với khóa nam châm ẩn tinh gọn."
  }
];

const FREE_SHIPPING_THRESHOLD = 999000;
const SHIPPING_FEE = 30000;
const PROMO_CODES = {
  SAC10: { type: "percent", value: 0.1, label: "Giảm 10%" },
  FREESHIP: { type: "shipping", value: SHIPPING_FEE, label: "Miễn phí vận chuyển" }
};

const state = {
  category: "all",
  sort: "featured",
  search: "",
  wishlistOnly: false,
  wishlist: JSON.parse(localStorage.getItem("sac_wishlist") || "[]"),
  cart: JSON.parse(localStorage.getItem("sac_cart") || "[]"),
  promoCode: localStorage.getItem("sac_promo") || "",
  activeProductId: null,
  selectedColor: null,
  selectedSize: null
};

const els = {
  productGrid: document.getElementById("productGrid"),
  emptyState: document.getElementById("emptyState"),
  activeFilterBar: document.getElementById("activeFilterBar"),
  activeFilterText: document.getElementById("activeFilterText"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  emptyResetBtn: document.getElementById("emptyResetBtn"),
  sortSelect: document.getElementById("sortSelect"),
  filterPills: document.getElementById("filterPills"),
  stripCards: document.querySelectorAll(".strip-card"),
  searchToggleBtn: document.getElementById("searchToggleBtn"),
  searchDrawer: document.getElementById("searchDrawer"),
  searchInput: document.getElementById("searchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  wishlistFilterBtn: document.getElementById("wishlistFilterBtn"),
  wishlistCount: document.getElementById("wishlistCount"),
  cartCount: document.getElementById("cartCount"),
  drawerCartCount: document.getElementById("drawerCartCount"),
  openCartBtn: document.getElementById("openCartBtn"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartBackdrop: document.getElementById("cartBackdrop"),
  cartItems: document.getElementById("cartItems"),
  cartFooter: document.getElementById("cartFooter"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  cartDiscount: document.getElementById("cartDiscount"),
  discountRow: document.getElementById("discountRow"),
  appliedPromoCode: document.getElementById("appliedPromoCode"),
  cartShipping: document.getElementById("cartShipping"),
  cartTotal: document.getElementById("cartTotal"),
  shippingProgressText: document.getElementById("shippingProgressText"),
  shippingProgressFill: document.getElementById("shippingProgressFill"),
  promoForm: document.getElementById("promoForm"),
  promoInput: document.getElementById("promoInput"),
  promoFeedback: document.getElementById("promoFeedback"),
  productModalBackdrop: document.getElementById("productModalBackdrop"),
  productModalBody: document.getElementById("productModalBody"),
  closeProductModal: document.getElementById("closeProductModal"),
  checkoutBtn: document.getElementById("checkoutBtn"),
  checkoutModalBackdrop: document.getElementById("checkoutModalBackdrop"),
  closeCheckoutModal: document.getElementById("closeCheckoutModal"),
  checkoutForm: document.getElementById("checkoutForm"),
  checkoutContent: document.getElementById("checkoutContent"),
  checkoutSuccess: document.getElementById("checkoutSuccess"),
  checkoutItemCount: document.getElementById("checkoutItemCount"),
  checkoutFinalTotal: document.getElementById("checkoutFinalTotal"),
  orderCode: document.getElementById("orderCode"),
  orderSummaryDetails: document.getElementById("orderSummaryDetails"),
  continueShoppingBtn: document.getElementById("continueShoppingBtn"),
  newsletterForm: document.getElementById("newsletterForm"),
  newsletterEmail: document.getElementById("newsletterEmail"),
  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  closeMobileNavBtn: document.getElementById("closeMobileNavBtn"),
  mobileNavOverlay: document.getElementById("mobileNavOverlay"),
  toast: document.getElementById("toast")
};

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

function formatVND(amount) {
  return new Intl.NumberFormat("vi-VN").format(amount) + "₫";
}

let toastTimer;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.remove("show");
  }, 2600);
}

function saveState() {
  localStorage.setItem("sac_wishlist", JSON.stringify(state.wishlist));
  localStorage.setItem("sac_cart", JSON.stringify(state.cart));
  localStorage.setItem("sac_promo", state.promoCode);
}

function getFilteredProducts() {
  let list = [...PRODUCTS];

  if (state.category !== "all") {
    list = list.filter((p) => p.category === state.category);
  }

  if (state.wishlistOnly) {
    list = list.filter((p) => state.wishlist.includes(p.id));
  }

  if (state.search.trim()) {
    const q = state.search.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  switch (state.sort) {
    case "newest":
      list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
      break;
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    default:
      break;
  }

  return list;
}

function syncCategoryControls() {
  els.filterPills.querySelectorAll(".pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === state.category);
  });
  els.stripCards.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === state.category);
  });
  els.wishlistFilterBtn.classList.toggle("active", state.wishlistOnly);
}

function renderActiveFilterBanner(count) {
  const parts = [];
  if (state.wishlistOnly) parts.push("Danh sách yêu thích");
  if (state.category !== "all") {
    const found = PRODUCTS.find((p) => p.category === state.category);
    if (found) parts.push(found.categoryLabel);
  }
  if (state.search.trim()) parts.push(`Từ khóa: "${state.search.trim()}"`);

  if (parts.length > 0) {
    els.activeFilterBar.hidden = false;
    els.activeFilterText.textContent = `Đang hiển thị ${count} sản phẩm (${parts.join(" • ")})`;
  } else {
    els.activeFilterBar.hidden = true;
  }
}

function renderProducts() {
  const items = getFilteredProducts();
  syncCategoryControls();
  renderActiveFilterBanner(items.length);

  if (items.length === 0) {
    els.productGrid.innerHTML = "";
    els.emptyState.hidden = false;
    return;
  }

  els.emptyState.hidden = true;
  els.productGrid.innerHTML = items
    .map((product) => {
      const isWished = state.wishlist.includes(product.id);
      const quickSizes = product.sizes
        .map(
          (size) =>
            `<button class="quick-size-btn" data-action="quick-add" data-id="${product.id}" data-size="${size}">${size}</button>`
        )
        .join("");

      const colorDots = product.colors
        .map((c) => `<span class="color-dot" style="background:${c.hex}" title="${c.name}"></span>`)
        .join("");

      return `
        <article class="product-card" data-id="${product.id}">
          <div class="product-media">
            <img src="${product.image}" alt="${product.name}" loading="lazy" data-action="open-modal" data-id="${product.id}">
            ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
            <button class="wish-btn ${isWished ? "active" : ""}" data-action="toggle-wish" data-id="${product.id}" aria-label="Yêu thích ${product.name}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="${isWished ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8">
                <path d="M12 20.5s-7.5-4.7-9.5-9C.9 8.1 3 4.5 6.8 4.5c2.1 0 3.9 1.1 5.2 2.8 1.3-1.7 3.1-2.8 5.2-2.8 3.8 0 5.9 3.6 4.3 7-2 4.3-9.5 9-9.5 9z"></path>
              </svg>
            </button>
            <div class="quick-add-bar" aria-label="Thêm nhanh theo size">
              ${quickSizes}
            </div>
          </div>
          <div class="product-info">
            <div class="product-meta-row">
              <span class="product-category">${product.categoryLabel}</span>
              <div class="color-dots">${colorDots}</div>
            </div>
            <h3 class="product-title" data-action="open-modal" data-id="${product.id}">${product.name}</h3>
            <div class="product-price-row">
              <span class="price-current">${formatVND(product.price)}</span>
              ${product.comparePrice ? `<span class="price-compare">${formatVND(product.comparePrice)}</span>` : ""}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function toggleWishlist(productId) {
  const index = state.wishlist.indexOf(productId);
  if (index >= 0) {
    state.wishlist.splice(index, 1);
    showToast("Đã bỏ khỏi danh sách yêu thích");
  } else {
    state.wishlist.push(productId);
    showToast("Đã lưu vào danh sách yêu thích");
  }
  saveState();
  updateHeaderBadges();
  renderProducts();
}

function addToCart(productId, size, colorName, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const chosenSize = size || product.sizes[0];
  const chosenColor = colorName || product.colors[0].name;
  const key = `${product.id}__${chosenSize}__${chosenColor}`;

  const existing = state.cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      key,
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: chosenSize,
      color: chosenColor,
      qty
    });
  }

  saveState();
  updateHeaderBadges();
  renderCart();
  showToast(`Đã thêm "${product.name}" (Size ${chosenSize})`);
}

function updateCartItemQty(key, delta) {
  const item = state.cart.find((i) => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.key !== key);
  }
  saveState();
  updateHeaderBadges();
  renderCart();
}

function removeCartItem(key) {
  state.cart = state.cart.filter((i) => i.key !== key);
  saveState();
  updateHeaderBadges();
  renderCart();
}

function calculateTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  let shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  let discount = 0;

  const promo = PROMO_CODES[state.promoCode];
  if (promo && subtotal > 0) {
    if (promo.type === "percent") {
      discount = Math.round(subtotal * promo.value);
    } else if (promo.type === "shipping") {
      shipping = 0;
    }
  }

  const total = Math.max(0, subtotal - discount + shipping);
  return { subtotal, shipping, discount, total, totalQty };
}

function updateHeaderBadges() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  els.cartCount.textContent = totalQty;
  els.drawerCartCount.textContent = totalQty;
  els.wishlistCount.textContent = state.wishlist.length;
}

function renderCart() {
  const { subtotal, shipping, discount, total, totalQty } = calculateTotals();

  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  els.shippingProgressFill.style.width = `${progress}%`;

  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    els.shippingProgressText.innerHTML = "Đơn hàng của bạn đã được <strong>miễn phí vận chuyển</strong>!";
  } else {
    const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
    els.shippingProgressText.innerHTML = `Mua thêm <strong>${formatVND(remaining)}</strong> để được miễn phí vận chuyển`;
  }

  if (state.cart.length === 0) {
    els.cartItems.innerHTML = `
      <div class="cart-empty">
        <p>Giỏ hàng của bạn đang trống.</p>
        <button class="btn btn-outline" id="emptyCartShopBtn">Khám phá bộ sưu tập</button>
      </div>
    `;
    els.cartFooter.hidden = true;
    return;
  }

  els.cartFooter.hidden = false;
  els.cartItems.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <div class="cart-item-top">
            <span class="cart-item-title">${item.name}</span>
            <button class="remove-item-btn" data-action="remove-cart" data-key="${item.key}" aria-label="Xóa sản phẩm">&times;</button>
          </div>
          <p class="cart-item-variant">Màu: ${item.color} &bull; Size: ${item.size}</p>
          <div class="cart-item-bottom">
            <div class="qty-control">
              <button data-action="dec-qty" data-key="${item.key}" aria-label="Giảm số lượng">&minus;</button>
              <span>${item.qty}</span>
              <button data-action="inc-qty" data-key="${item.key}" aria-label="Tăng số lượng">+</button>
            </div>
            <strong>${formatVND(item.price * item.qty)}</strong>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  els.cartSubtotal.textContent = formatVND(subtotal);
  els.cartShipping.textContent = shipping === 0 ? "Miễn phí" : formatVND(shipping);
  els.cartTotal.textContent = formatVND(total);

  if (discount > 0) {
    els.discountRow.hidden = false;
    els.appliedPromoCode.textContent = state.promoCode;
    els.cartDiscount.textContent = `-${formatVND(discount)}`;
  } else {
    els.discountRow.hidden = true;
  }

  els.checkoutItemCount.textContent = `${totalQty} sản phẩm`;
  els.checkoutFinalTotal.textContent = formatVND(total);
}

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  state.activeProductId = product.id;
  state.selectedColor = product.colors[0].name;
  state.selectedSize = product.sizes[0];

  els.productModalBody.innerHTML = `
    <div class="modal-img-wrap">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="modal-details">
      <span class="eyebrow">${product.categoryLabel}</span>
      <h2 id="modalProductTitle">${product.name}</h2>
      <div class="modal-price">
        <span>${formatVND(product.price)}</span>
        ${product.comparePrice ? `<span class="price-compare" style="margin-left:8px">${formatVND(product.comparePrice)}</span>` : ""}
      </div>
      <p class="modal-desc">${product.description}</p>

      <div class="option-group">
        <div class="option-label">
          <span>Màu sắc: <strong id="modalSelectedColor">${state.selectedColor}</strong></span>
        </div>
        <div class="option-chips" id="modalColorChips">
          ${product.colors
            .map(
              (c, idx) =>
                `<button class="chip ${idx === 0 ? "selected" : ""}" data-color="${c.name}">${c.name}</button>`
            )
            .join("")}
        </div>
      </div>

      <div class="option-group">
        <div class="option-label">
          <span>Kích cỡ: <strong id="modalSelectedSize">${state.selectedSize}</strong></span>
          <button type="button" class="text-btn" id="toggleSizeGuideBtn">Bảng size</button>
        </div>
        <div class="option-chips" id="modalSizeChips">
          ${product.sizes
            .map(
              (s, idx) =>
                `<button class="chip ${idx === 0 ? "selected" : ""}" data-size="${s}">${s}</button>`
            )
            .join("")}
        </div>
      </div>

      <div class="size-guide-box" id="sizeGuideBox" hidden>
        <table>
          <thead>
            <tr><th>Size</th><th>Chiều cao</th><th>Cân nặng</th><th>Vòng ngực / eo</th></tr>
          </thead>
          <tbody>
            <tr><td>S</td><td>152–160 cm</td><td>44–50 kg</td><td>82–86 / 64–68 cm</td></tr>
            <tr><td>M</td><td>158–166 cm</td><td>50–56 kg</td><td>86–90 / 68–72 cm</td></tr>
            <tr><td>L</td><td>163–172 cm</td><td>56–63 kg</td><td>90–94 / 72–77 cm</td></tr>
            <tr><td>XL</td><td>168–176 cm</td><td>63–70 kg</td><td>94–98 / 77–82 cm</td></tr>
          </tbody>
        </table>
      </div>

      <button class="btn btn-primary btn-full" id="modalAddToCartBtn">
        Thêm vào giỏ hàng &bull; ${formatVND(product.price)}
      </button>

      <div class="modal-spec-list">
        <div><strong>Chất liệu:</strong> ${product.material}</div>
        <div><strong>Bảo quản:</strong> ${product.care}</div>
        <div><strong>Giao hàng:</strong> Đổi size miễn phí trong 30 ngày.</div>
      </div>
    </div>
  `;

  els.productModalBackdrop.hidden = false;
}

function closeProductModal() {
  els.productModalBackdrop.hidden = true;
}

function openCart() {
  renderCart();
  els.cartBackdrop.hidden = false;
}

function closeCart() {
  els.cartBackdrop.hidden = true;
}

function openCheckout() {
  if (state.cart.length === 0) return;
  closeCart();
  els.checkoutContent.hidden = false;
  els.checkoutSuccess.hidden = true;
  els.checkoutModalBackdrop.hidden = false;
}

function closeCheckout() {
  els.checkoutModalBackdrop.hidden = true;
}

function resetFilters() {
  state.category = "all";
  state.search = "";
  state.wishlistOnly = false;
  state.sort = "featured";
  els.searchInput.value = "";
  els.sortSelect.value = "featured";
  renderProducts();
}

/* Event Listeners */
els.filterPills.addEventListener("click", (e) => {
  const btn = e.target.closest(".pill");
  if (!btn) return;
  state.category = btn.dataset.category;
  state.wishlistOnly = false;
  renderProducts();
});

els.stripCards.forEach((card) => {
  card.addEventListener("click", () => {
    state.category = card.dataset.category;
    state.wishlistOnly = false;
    renderProducts();
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });
});

els.sortSelect.addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderProducts();
});

els.searchToggleBtn.addEventListener("click", () => {
  els.searchDrawer.hidden = !els.searchDrawer.hidden;
  if (!els.searchDrawer.hidden) {
    els.searchInput.focus();
  }
});

els.clearSearchBtn.addEventListener("click", () => {
  els.searchDrawer.hidden = true;
  state.search = "";
  els.searchInput.value = "";
  renderProducts();
});

els.searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderProducts();
});

els.wishlistFilterBtn.addEventListener("click", () => {
  state.wishlistOnly = !state.wishlistOnly;
  renderProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});

els.resetFiltersBtn.addEventListener("click", resetFilters);
els.emptyResetBtn.addEventListener("click", resetFilters);

els.productGrid.addEventListener("click", (e) => {
  const target = e.target.closest("[data-action]");
  if (!target) return;
  const { action, id, size } = target.dataset;

  if (action === "toggle-wish") {
    toggleWishlist(id);
  } else if (action === "quick-add") {
    addToCart(id, size);
    openCart();
  } else if (action === "open-modal") {
    openProductModal(id);
  }
});

els.productModalBody.addEventListener("click", (e) => {
  const colorBtn = e.target.closest("#modalColorChips .chip");
  if (colorBtn) {
    state.selectedColor = colorBtn.dataset.color;
    document.getElementById("modalSelectedColor").textContent = state.selectedColor;
    document.querySelectorAll("#modalColorChips .chip").forEach((b) => b.classList.remove("selected"));
    colorBtn.classList.add("selected");
    return;
  }

  const sizeBtn = e.target.closest("#modalSizeChips .chip");
  if (sizeBtn) {
    state.selectedSize = sizeBtn.dataset.size;
    document.getElementById("modalSelectedSize").textContent = state.selectedSize;
    document.querySelectorAll("#modalSizeChips .chip").forEach((b) => b.classList.remove("selected"));
    sizeBtn.classList.add("selected");
    return;
  }

  if (e.target.id === "toggleSizeGuideBtn") {
    const box = document.getElementById("sizeGuideBox");
    box.hidden = !box.hidden;
    return;
  }

  if (e.target.id === "modalAddToCartBtn") {
    addToCart(state.activeProductId, state.selectedSize, state.selectedColor, 1);
    closeProductModal();
    openCart();
  }
});

els.closeProductModal.addEventListener("click", closeProductModal);
els.productModalBackdrop.addEventListener("click", (e) => {
  if (e.target === els.productModalBackdrop) closeProductModal();
});

els.openCartBtn.addEventListener("click", openCart);
els.closeCartBtn.addEventListener("click", closeCart);
els.cartBackdrop.addEventListener("click", (e) => {
  if (e.target === els.cartBackdrop) closeCart();
});

els.cartItems.addEventListener("click", (e) => {
  if (e.target.id === "emptyCartShopBtn") {
    closeCart();
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
    return;
  }
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const { action, key } = btn.dataset;
  if (action === "inc-qty") updateCartItemQty(key, 1);
  if (action === "dec-qty") updateCartItemQty(key, -1);
  if (action === "remove-cart") removeCartItem(key);
});

els.promoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const code = els.promoInput.value.trim().toUpperCase();
  els.promoFeedback.hidden = false;

  if (!code) {
    state.promoCode = "";
    els.promoFeedback.classList.remove("error");
    els.promoFeedback.textContent = "Đã gỡ mã giảm giá.";
  } else if (PROMO_CODES[code]) {
    state.promoCode = code;
    els.promoFeedback.classList.remove("error");
    els.promoFeedback.textContent = `Áp dụng thành công mã ${code} (${PROMO_CODES[code].label})`;
  } else {
    els.promoFeedback.classList.add("error");
    els.promoFeedback.textContent = "Mã không hợp lệ. Gợi ý: SAC10 hoặc FREESHIP";
  }

  saveState();
  renderCart();
});

els.checkoutBtn.addEventListener("click", openCheckout);
els.closeCheckoutModal.addEventListener("click", closeCheckout);
els.checkoutModalBackdrop.addEventListener("click", (e) => {
  if (e.target === els.checkoutModalBackdrop) closeCheckout();
});

els.checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const payment = document.querySelector('input[name="paymentMethod"]:checked').value;
  const { total } = calculateTotals();

  const randomCode = "#SAC-" + Math.floor(100000 + Math.random() * 900000);
  els.orderCode.textContent = randomCode;

  const itemsList = state.cart
    .map((item) => `<li>${item.name} (${item.color}, Size ${item.size}) &times; ${item.qty}</li>`)
    .join("");

  els.orderSummaryDetails.innerHTML = `
    <p style="margin:0 0 8px"><strong>Người nhận:</strong> ${escapeHtml(name)} (${escapeHtml(phone)})</p>
    <p style="margin:0 0 8px"><strong>Địa chỉ:</strong> ${escapeHtml(address)}</p>
    <p style="margin:0 0 8px"><strong>Thanh toán:</strong> ${payment === "COD" ? "Thanh toán khi nhận hàng" : "Chuyển khoản VietQR"}</p>
    <p style="margin:0 0 6px"><strong>Sản phẩm:</strong></p>
    <ul style="margin:0 0 10px;padding-left:18px">${itemsList}</ul>
    <p style="margin:0"><strong>Tổng thanh toán:</strong> ${formatVND(total)}</p>
  `;

  state.cart = [];
  state.promoCode = "";
  els.promoInput.value = "";
  els.promoFeedback.hidden = true;
  saveState();
  updateHeaderBadges();
  renderCart();

  els.checkoutContent.hidden = true;
  els.checkoutSuccess.hidden = false;
  els.checkoutForm.reset();
});

els.continueShoppingBtn.addEventListener("click", () => {
  closeCheckout();
});

els.newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = els.newsletterEmail.value.trim();
  if (!email) return;
  showToast(`Đã đăng ký nhận ưu đãi với ${email} — Mã của bạn: SAC10`);
  els.newsletterForm.reset();
});

els.mobileMenuBtn.addEventListener("click", () => {
  els.mobileNavOverlay.hidden = false;
});

els.closeMobileNavBtn.addEventListener("click", () => {
  els.mobileNavOverlay.hidden = true;
});

els.mobileNavOverlay.addEventListener("click", (e) => {
  if (e.target === els.mobileNavOverlay || e.target.classList.contains("mobile-nav-link")) {
    els.mobileNavOverlay.hidden = true;
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeProductModal();
    closeCart();
    closeCheckout();
    els.mobileNavOverlay.hidden = true;
  }
});

/* Initial render */
if (state.promoCode && PROMO_CODES[state.promoCode]) {
  els.promoInput.value = state.promoCode;
}
updateHeaderBadges();
renderProducts();
renderCart();
