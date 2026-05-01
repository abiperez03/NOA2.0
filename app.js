/* ═══════════════════════════════════════════════════════════
   NOA JEWELRY — app.js
   Los productos se guardan en localStorage y persisten
   entre sesiones. Acceso admin: ?admin o Ctrl+Shift+A
═══════════════════════════════════════════════════════════ */
"use strict";

// ── Estado ─────────────────────────────────────────────────
let cart = loadFromStorage("noa_cart", []).filter((c) => c && c.key && c.id);
let orders = loadFromStorage("noa_orders", []);
let currentFilter = "";
let currentMaterial = "";
let editingProductId = null;
let selectedPayment = "transfer";
let detailProduct = null;
let carouselIndex = 0;
let selectedColor = null;
let selectedSize = null;
let calYear = new Date().getFullYear();
let calMonth = new Date().getMonth();
let currentOrderFilter = "";

const FORMSPREE_ID = 'mdapaqoj';

const CAT_LABELS = {
  aretes: "Aretes",
  anillos: "Anillos",
  pulseras: "Pulseras",
  collares: "Collares",
  relojes: "Relojes",
  caballero: "Caballero",
  otros: 'Otros',
};
const MAT_LABELS = {
  "acero-316l": "Acero 316L",
  "acero-316": "Acero 316",
  "acero-304": "Acero 304",
};
const MONTHS_ES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

// ── Init ───────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  initStoreInfo();
  renderProducts();
  renderTrending();
  renderCart();
  initFilters();
  initSearch();
  initNavButtons();
  renderCalendar();
  renderNextDates();
});

/* ═══════════════════════════════════════════════════════════
   UTILS
═══════════════════════════════════════════════════════════ */
function loadFromStorage(key, fallback) {
  try {
    const r = localStorage.getItem(key);
    return r ? JSON.parse(r) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

// Guardar productos en localStorage 
function saveProducts() {
  saveToStorage("noa_products", PRODUCTS);
}

function fmt(n) {
  return "$" + Number(n).toLocaleString("es-MX") + " MXN";
}

/* ═══════════════════════════════════════════════════════════
   STORE INFO
═══════════════════════════════════════════════════════════ */
function initStoreInfo() {
  const fc = document.getElementById("footerContact");
  if (fc)
    fc.innerHTML = `
    <li><a href="https://wa.me/${STORE_INFO.whatsapp}" target="_blank">
      <i class="bi bi-whatsapp me-1"></i>+${STORE_INFO.whatsapp}</a></li>
    <li><a href="mailto:${STORE_INFO.email}">
      <i class="bi bi-envelope me-1"></i>${STORE_INFO.email}</a></li>
    <li><a href="#">
      <i class="bi bi-instagram me-1"></i>${STORE_INFO.instagram}</a></li>
    <li class="mt-1"><i class="bi bi-geo-alt me-1"></i>${STORE_INFO.city}</li>`;

  const cp = document.getElementById("footerCopy");
  if (cp)
    cp.textContent = `© ${new Date().getFullYear()} ${STORE_INFO.name}. Todos los derechos reservados.`;

  const tc = document.getElementById("transferCard");
  if (tc)
    tc.innerHTML = `
    <p><strong>Banco:</strong> ${STORE_INFO.bank}</p>
    <p><strong>Titular:</strong> ${STORE_INFO.holder}</p>
    <p><strong>CLABE:</strong> ${STORE_INFO.clabe}</p>
    <p><strong>Tarjeta:</strong> ${STORE_INFO.card}</p>`;

  const cw = document.getElementById("cashWALink");
  if (cw)
    cw.href = `https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent("Hola! Me interesa hacer un pedido en NOA Jewelry y pagar en efectivo.")}`;
}

/* ═══════════════════════════════════════════════════════════
   CATÁLOGO
═══════════════════════════════════════════════════════════ */
function renderProducts(search = "") {
  const grid = document.getElementById("productGrid");
  const noRes = document.getElementById("noResults");
  if (!grid) return;

  let list = PRODUCTS.filter((p) => p.active);
  if (currentFilter) list = list.filter((p) => p.category === currentFilter);
  if (currentMaterial)
    list = list.filter((p) => p.material === currentMaterial);
  if (search.trim()) {
    const q = search.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.description || "").toLowerCase().includes(q) ||
        (CAT_LABELS[p.category] || "").toLowerCase().includes(q),
    );
  }

  if (!list.length) {
    grid.innerHTML = "";
    noRes.classList.remove("d-none");
    return;
  }
  noRes.classList.add("d-none");
  grid.innerHTML = list.map((p) => productCardHTML(p)).join("");
}

function productCardHTML(p) {
  const img =
    p.images && p.images[0]
      ? p.images[0]
      : "https://via.placeholder.com/400x500/f2ede6/b8963e?text=NOA";
  return `
    <div class="col-6 col-md-4 col-lg-3">
      <div class="product-card" onclick="openDetail(${p.id})">
        <div class="product-img">
          <img src="${img}" alt="${p.name}" loading="lazy"
               onerror="this.src='https://via.placeholder.com/400x500/f2ede6/b8963e?text=NOA'"/>
          ${p.trending ? '<span class="product-trending-badge">Tendencia</span>' : ""}
          <span class="product-material-badge">${MAT_LABELS[p.material] || p.material}</span>
          <div class="add-quick-btn"><i class="bi bi-eye me-1"></i>Ver detalles</div>
        </div>
        <div class="product-info">
          <p class="product-cat">${CAT_LABELS[p.category] || p.category}</p>
          <p class="product-name">${p.name}</p>
          <p class="product-price">${fmt(p.price)}</p>
        </div>
      </div>
    </div>`;
}

/* ═══════════════════════════════════════════════════════════
   TENDENCIAS
═══════════════════════════════════════════════════════════ */
function renderTrending() {
  const grid = document.getElementById("trendingGrid");
  if (!grid) return;
  const list = PRODUCTS.filter((p) => p.active && p.trending);
  grid.innerHTML = list.length
    ? list.map((p) => productCardHTML(p)).join("")
    : `<div class="col-12 text-center text-muted py-4">No hay productos en tendencia aún.</div>`;
}

/* ═══════════════════════════════════════════════════════════
   FILTROS
═══════════════════════════════════════════════════════════ */
function initFilters() {
  document.querySelectorAll(".cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".cat-pill")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.cat;
      renderProducts(document.getElementById("searchInput")?.value || "");
    });
  });
  document.querySelectorAll(".mat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".mat-pill")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentMaterial = btn.dataset.mat;
      renderProducts(document.getElementById("searchInput")?.value || "");
    });
  });
}

function filterCat(cat) {
  currentFilter = cat;
  document
    .querySelectorAll(".cat-pill")
    .forEach((b) => b.classList.toggle("active", b.dataset.cat === cat));
  renderProducts();
  document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  closeMobile();
}

function filterMat(mat) {
  currentMaterial = mat;
  document
    .querySelectorAll(".mat-pill")
    .forEach((b) => b.classList.toggle("active", b.dataset.mat === mat));
  renderProducts();
  document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
}

/* ═══════════════════════════════════════════════════════════
   BÚSQUEDA
═══════════════════════════════════════════════════════════ */
function initSearch() {
  const input = document.getElementById("searchInput");
  const toggleBtn = document.getElementById("searchToggleBtn");
  const navSearch = document.getElementById("navSearch");
  if (!input) return;
  toggleBtn?.addEventListener("click", () => {
    navSearch.classList.toggle("open");
    if (navSearch.classList.contains("open"))
      setTimeout(() => input.focus(), 300);
    else {
      input.value = "";
      renderProducts();
    }
  });
  input.addEventListener("input", () => renderProducts(input.value));
}

function closeSearch() {
  document.getElementById("navSearch").classList.remove("open");
  document.getElementById("searchInput").value = "";
  renderProducts();
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ═══════════════════════════════════════════════════════════
   NAVBAR
═══════════════════════════════════════════════════════════ */
function initNavButtons() {
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  menuBtn?.addEventListener("click", () => {
    menuBtn.classList.toggle("open");
    mobileMenu.classList.toggle("open");
  });
  document.getElementById("cartBtn")?.addEventListener("click", openCart);
}

function closeMobile() {
  document.getElementById("menuBtn")?.classList.remove("open");
  document.getElementById("mobileMenu")?.classList.remove("open");
}

/* ═══════════════════════════════════════════════════════════
   CALENDARIO
═══════════════════════════════════════════════════════════ */
function renderCalendar() {
  const title = document.getElementById("calMonthTitle");
  const grid = document.getElementById("calGrid");
  if (!title || !grid) return;

  title.textContent = `${MONTHS_ES[calMonth]} ${calYear}`;

  const today = new Date();
  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const fmtShort = (date) =>
    date.toLocaleDateString("es-MX", { day: "numeric", month: "long" });

  let html = "";
  for (let i = 0; i < firstDay; i++)
    html += `<div class="cal-day empty"></div>`;

  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(calYear, calMonth, d);
    const isCutoff = d === 1 || d === 15;
    const isToday = date.toDateString() === today.toDateString();

    let cls = "cal-day";
    let tooltip = "";

    if (isCutoff) {
      // Calcular fecha de entrega estimada (+21 días)
      const delivery = new Date(date);
      delivery.setDate(delivery.getDate() + 21);
      cls += " cutoff-day";
      tooltip = `Cierre · Entrega est. ${fmtShort(delivery)}`;
    }
    if (isToday) cls += " today";

    html += `<div class="${cls}" ${tooltip ? `data-tip="${tooltip}"` : ""}>${d}</div>`;
  }
  grid.innerHTML = html;
}

function changeMonth(dir) {
  calMonth += dir;
  if (calMonth < 0) {
    calMonth = 11;
    calYear--;
  }
  if (calMonth > 11) {
    calMonth = 0;
    calYear++;
  }
  renderCalendar();
}

function renderNextDates() {
  const container = document.getElementById("nextDatesContainer");
  if (!container) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dates = [];
  let y = today.getFullYear(),
    m = today.getMonth();

  while (dates.length < 4) {
    for (const d of [1, 15]) {
      const cutoff = new Date(y, m, d);
      if (cutoff >= today) {
        const delivery = new Date(cutoff);
        delivery.setDate(delivery.getDate() + 21);
        dates.push({ cutoff, delivery });
        if (dates.length >= 4) break;
      }
    }
    m++;
    if (m > 11) {
      m = 0;
      y++;
    }
  }

  const fmtD = (date) =>
    date.toLocaleDateString("es-MX", { day: "numeric", month: "long" });
  container.innerHTML = dates
    .map(
      (item, idx) => `
    <div class="col-6 col-lg-3">
      <div class="next-date-card cutoff">
        <div class="date-label">Cierre #${idx + 1}</div>
        <div class="date-val">${fmtD(item.cutoff)}</div>
        <div class="date-info">→ Entrega ~${fmtD(item.delivery)}</div>
      </div>
    </div>`,
    )
    .join("");
}

/* ═══════════════════════════════════════════════════════════
   MODAL DETALLE
═══════════════════════════════════════════════════════════ */
function openDetail(productId) {
  const p = PRODUCTS.find((x) => x.id === productId && x.active);
  if (!p) return;
  detailProduct = p;
  carouselIndex = 0;
  selectedColor = null;
  selectedSize = null;

  document.getElementById("detailCategory").textContent =
    CAT_LABELS[p.category] || p.category;
  document.getElementById("detailName").textContent = p.name;
  document.getElementById("detailPrice").textContent = fmt(p.price);
  document.getElementById("detailMaterial").textContent =
    MAT_LABELS[p.material] || p.material;
  document.getElementById("detailDesc").textContent = p.description || "";

  const images =
    p.images && p.images.length
      ? p.images
      : ["https://via.placeholder.com/500x600/f2ede6/b8963e?text=NOA"];
  const track = document.getElementById("detailCarouselTrack");
  track.style.transform = "translateX(0)";
  track.innerHTML = images
    .map(
      (src) =>
        `<img src="${src}" alt="${p.name}" style="min-width:100%;flex-shrink:0"
          onerror="this.src='https://via.placeholder.com/500x600/f2ede6/b8963e?text=NOA'"/>`,
    )
    .join("");

  const dots = document.getElementById("carouselDots");
  dots.innerHTML = images
    .map(
      (_, i) =>
        `<button class="carousel-dot ${i === 0 ? "active" : ""}" onclick="goToSlide(${i})"></button>`,
    )
    .join("");
  const show = images.length > 1;
  document.getElementById("carouselPrev").style.display = show ? "" : "none";
  document.getElementById("carouselNext").style.display = show ? "" : "none";
  dots.style.display = show ? "" : "none";

  const colorsRow = document.getElementById("detailColorsRow");
  const colorsEl = document.getElementById("detailColors");
  if (p.colors && p.colors.length) {
    colorsEl.innerHTML = p.colors
      .map(
        (c) =>
          `<button class="color-chip" onclick="selectColor('${c}',this)">${c}</button>`,
      )
      .join("");
    colorsRow.classList.remove("d-none");
  } else {
    colorsRow.classList.add("d-none");
  }

  const sizesRow = document.getElementById("detailSizesRow");
  const sizesEl = document.getElementById("detailSizes");
  if (p.sizes && p.sizes.length) {
    sizesEl.innerHTML = p.sizes
      .map(
        (s) =>
          `<button class="size-chip" onclick="selectSize('${s}',this)">${s}</button>`,
      )
      .join("");
    sizesRow.classList.remove("d-none");
  } else {
    sizesRow.classList.add("d-none");
  }

  const waMsg = encodeURIComponent(
    `Hola! Me interesa "${p.name}" (${fmt(p.price)}) de NOA Jewelry. ¿Tienen disponibilidad?`,
  );
  document.getElementById("detailWABtn").href =
    `https://wa.me/${STORE_INFO.whatsapp}?text=${waMsg}`;

  openModal("detailModal", "detailBackdrop");
}

function closeDetail() {
  closeModal("detailModal", "detailBackdrop");
  detailProduct = null;
}
function slideCarousel(dir) {
  if (!detailProduct) return;
  const n = (detailProduct.images || []).length;
  carouselIndex = (carouselIndex + dir + n) % n;
  updateCarousel();
}
function goToSlide(idx) {
  carouselIndex = idx;
  updateCarousel();
}
function updateCarousel() {
  document.getElementById("detailCarouselTrack").style.transform =
    `translateX(-${carouselIndex * 100}%)`;
  document
    .querySelectorAll(".carousel-dot")
    .forEach((d, i) => d.classList.toggle("active", i === carouselIndex));
}
function selectColor(color, el) {
  selectedColor = color;
  document
    .querySelectorAll(".color-chip")
    .forEach((c) => c.classList.remove("selected"));
  el.classList.add("selected");
}
function selectSize(size, el) {
  selectedSize = size;
  document
    .querySelectorAll(".size-chip")
    .forEach((s) => s.classList.remove("selected"));
  el.classList.add("selected");
}
function addToCartFromDetail() {
  if (!detailProduct) return;
  addToCart(detailProduct.id, selectedColor, selectedSize);
  closeDetail();
}

/* ═══════════════════════════════════════════════════════════
   CARRITO
═══════════════════════════════════════════════════════════ */
function addToCart(productId, color = null, size = null) {
  const p = PRODUCTS.find((x) => x.id === productId && x.active);
  if (!p) return;
  const key = `${productId}|${color || ""}|${size || ""}`;
  const existing = cart.find((c) => c.key === key);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({
      key,
      id: p.id,
      name: p.name,
      price: p.price,
      image: (p.images && p.images[0]) || "",
      color,
      size,
      qty: 1,
    });
  }
  saveToStorage("noa_cart", cart);
  renderCart();
  pulseDot();
  openCart();
}

function changeQty(key, delta) {
  const item = cart.find((c) => c.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((c) => c.key !== key);
  saveToStorage("noa_cart", cart);
  renderCart();
}

function removeItem(key) {
  cart = cart.filter((c) => c.key !== key);
  saveToStorage("noa_cart", cart);
  renderCart();
}

function renderCart() {
  const body = document.getElementById("cartBody");
  const foot = document.getElementById("cartFoot");
  const dot = document.getElementById("cartDot");
  if (!body) return;

  const totalQty = cart.reduce((s, c) => s + c.qty, 0);
  const totalPrice = cart.reduce((s, c) => s + c.price * c.qty, 0);

  dot.classList.toggle("show", totalQty > 0);

  if (!cart.length) {
    body.innerHTML = `<div class="cart-empty-msg"><i class="bi bi-bag"></i><p>Tu carrito está vacío</p></div>`;
    foot.innerHTML = "";
    return;
  }

  body.innerHTML = cart
    .map((item) => {
      if (!item || !item.key) return ""; // protección contra items corruptos
      const meta = [item.color, item.size].filter(Boolean).join(" · ");
      const k = String(item.key).replace(/'/g, "\\'");
      return `
      <div class="cart-row">
        <img class="cart-row-img" src="${item.image}" alt="${item.name}"
             onerror="this.src='https://via.placeholder.com/58x72/f2ede6/b8963e?text=NOA'"/>
        <div class="cart-row-info">
          <p class="cart-row-name">${item.name}</p>
          ${meta ? `<p class="cart-row-meta">${meta}</p>` : ""}
          <p class="cart-row-price">${fmt(item.price)}</p>
          <div class="qty-row">
            <button class="qty-btn" onclick="changeQty('${k}',-1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty('${k}',1)">+</button>
          </div>
        </div>
        <button class="cart-row-del" onclick="removeItem('${k}')"><i class="bi bi-x-lg"></i></button>
      </div>`;
    })
    .join("");

  foot.innerHTML = `
    <div class="cart-total-row">
      <span class="cart-total-label">Total</span>
      <span class="cart-total-amt">${fmt(totalPrice)}</span>
    </div>
    <p class="free-shipping-note mb-2"><i class="bi bi-truck me-1"></i>Entrega gratis en Teopisca · ~3 semanas</p>
    <button class="btn-noa dark w-100" onclick="openCheckout()">
      <i class="bi bi-lock me-2"></i>Proceder al Pago
    </button>`;
}

function pulseDot() {
  const d = document.getElementById("cartDot");
  d.style.transform = "scale(1.6)";
  setTimeout(() => (d.style.transform = ""), 300);
}
function openCart() {
  document.getElementById("cartPanel").classList.add("open");
  document.getElementById("cartOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  document.getElementById("cartPanel").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

/* ═══════════════════════════════════════════════════════════
   CHECKOUT
═══════════════════════════════════════════════════════════ */
function openCheckout() {
  closeCart();
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  document.getElementById("summaryItems").innerHTML = cart
    .map((item) => {
      const meta = [item.color, item.size].filter(Boolean).join(" · ");
      return `
      <div class="summary-line">
        <span>${item.name}${meta ? ` <small style="color:var(--muted)">${meta}</small>` : ""} ×${item.qty}</span>
        <span>${fmt(item.price * item.qty)}</span>
      </div>`;
    })
    .join("");
  document.getElementById("summaryTotal").textContent = fmt(total);
  selectPayment("transfer");
  setConfirmLoading(false);
  document.getElementById("formspreeStatus").classList.add("d-none");
  openModal("checkoutModal", "checkoutBackdrop");
}

function closeCheckout() {
  closeModal("checkoutModal", "checkoutBackdrop");
}

function selectPayment(method) {
  selectedPayment = method;
  document
    .getElementById("payOptTransfer")
    .classList.toggle("active", method === "transfer");
  document
    .getElementById("payOptCash")
    .classList.toggle("active", method === "cash");
  document
    .getElementById("panelTransfer")
    .classList.toggle("d-none", method !== "transfer");
  document
    .getElementById("panelCash")
    .classList.toggle("d-none", method !== "cash");
  document.getElementById("confirmText").textContent =
    method === "cash" ? "Confirmar — Pago en Efectivo" : "Confirmar Pedido";
}

function setConfirmLoading(loading) {
  document.getElementById("confirmBtn").disabled = loading;
  document
    .getElementById("confirmSpinner")
    .classList.toggle("d-none", !loading);
  if (loading)
    document.getElementById("confirmText").textContent = "Enviando...";
}

async function confirmOrder() {
  const fields = ["f_name", "f_email", "f_phone", "f_address"];
  let valid = true;
  fields.forEach((id) => {
    const el = document.getElementById(id);
    const empty = !el.value.trim();
    el.classList.toggle("invalid", empty);
    if (empty) {
      valid = false;
      el.addEventListener("input", () => el.classList.remove("invalid"), {
        once: true,
      });
    }
  });
  if (!valid || !cart.length) return;

  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const orderId =
    "NOA-" +
    new Date().getFullYear() +
    "-" +
    String(orders.length + 1).padStart(4, "0");
  const order = {
    id: orderId,
    date: new Date().toLocaleString("es-MX"),
    payment: selectedPayment,
    customer: {
      name: document.getElementById("f_name").value.trim(),
      email: document.getElementById("f_email").value.trim(),
      phone: document.getElementById("f_phone").value.trim(),
      address: document.getElementById("f_address").value.trim(),
      notes: document.getElementById("f_notes").value.trim(),
    },
    items: JSON.parse(JSON.stringify(cart)),
    total,
    status: "pending",
  };

  const itemsSummary = order.items
    .map((i) => {
      const m = [i.color, i.size].filter(Boolean).join("/");
      return `${i.name}${m ? "(" + m + ")" : ""} x${i.qty}=${fmt(i.price * i.qty)}`;
    })
    .join(" | ");

  setConfirmLoading(true);
  let emailOk = true;
  if (FORMSPREE_ID !== "TU_ID_FORMSPREE") {
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          _subject: `🛍 Nuevo pedido ${orderId} — NOA Jewelry`,
          numero_pedido: orderId,
          fecha: order.date,
          metodo_pago:
            selectedPayment === "transfer" ? "Transferencia" : "Efectivo",
          nombre: order.customer.name,
          email: order.customer.email,
          telefono: order.customer.phone,
          direccion: order.customer.address,
          notas: order.customer.notes || "—",
          productos: itemsSummary,
          total: fmt(total),
        }),
      });
      emailOk = res.ok;
    } catch {
      emailOk = false;
    }
  }
  setConfirmLoading(false);

  if (FORMSPREE_ID !== "TU_ID_FORMSPREE") {
    const st = document.getElementById("formspreeStatus");
    st.classList.remove("d-none", "ok", "err");
    st.textContent = emailOk
      ? "✓ Confirmación enviada por email"
      : "⚠ No se envió el email, pero tu pedido fue registrado.";
    st.classList.add(emailOk ? "ok" : "err");
  }

  orders.push(order);
  saveToStorage("noa_orders", orders);
  cart = [];
  saveToStorage("noa_cart", cart);
  renderCart();
  clearForm();
  closeCheckout();

  document.getElementById("successMsg").innerHTML =
    `Pedido <strong>${orderId}</strong> · ${selectedPayment === "transfer" ? "Transferencia" : "Efectivo"} · <strong>${fmt(total)}</strong>`;

  if (selectedPayment === "transfer") {
    document.getElementById("successTransferBlock").classList.remove("d-none");
    document.getElementById("successCashBlock").classList.add("d-none");
    document.getElementById("successWA").href =
      `https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent(`Hola! Mi pedido ${orderId} por ${fmt(total)}. Adjunto comprobante.`)}`;
  } else {
    document.getElementById("successTransferBlock").classList.add("d-none");
    document.getElementById("successCashBlock").classList.remove("d-none");
    document.getElementById("successCashWA").href =
      `https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent(`Hola! Mi pedido ${orderId} por ${fmt(total)}. Quiero pagar en efectivo, ¿cómo coordinamos?`)}`;
  }
  setTimeout(() => openModal("successModal", "successBackdrop"), 350);
}

function closeSuccess() {
  closeModal("successModal", "successBackdrop");
}
function clearForm() {
  ["f_name", "f_email", "f_phone", "f_address", "f_notes"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.value = "";
      el.classList.remove("invalid");
    }
  });
  document.getElementById("formspreeStatus").classList.add("d-none");
}

/* ═══════════════════════════════════════════════════════════
   MODAL HELPERS
═══════════════════════════════════════════════════════════ */
function openModal(id, bdId) {
  document.getElementById(bdId).classList.add("open");
  document.getElementById(id).classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeModal(id, bdId) {
  document.getElementById(bdId).classList.remove("open");
  document.getElementById(id).classList.remove("open");
  document.body.style.overflow = "";
}

/* ═══════════════════════════════════════════════════════════
   ADMIN — Login
═══════════════════════════════════════════════════════════ */
function openAdmin(e) {
  e.preventDefault();
  openModal("adminLoginModal", "adminLoginBackdrop");
  setTimeout(() => document.getElementById("adminPassInput")?.focus(), 300);
}
function closeAdminLogin() {
  closeModal("adminLoginModal", "adminLoginBackdrop");
  document.getElementById("adminPassInput").value = "";
  document.getElementById("adminError").classList.add("d-none");
}
function checkAdminPass() {
  if (document.getElementById("adminPassInput").value === ADMIN_PASSWORD) {
    closeAdminLogin();
    enterAdmin();
  } else {
    document.getElementById("adminError").classList.remove("d-none");
    document.getElementById("adminPassInput").value = "";
  }
}
function enterAdmin() {
  document.getElementById("shopView").classList.add("d-none");
  document.getElementById("adminView").classList.remove("d-none");
  renderAdminProducts();
  renderAdminOrders();
}
function exitAdmin() {
  document.getElementById("shopView").classList.remove("d-none");
  document.getElementById("adminView").classList.add("d-none");
  renderProducts();
  renderTrending();
}
function switchTab(tabName, btn) {
  document
    .querySelectorAll(".admin-tab")
    .forEach((t) => t.classList.add("d-none"));
  document
    .querySelectorAll(".admin-tab-btn")
    .forEach((b) => b.classList.remove("active"));
  document.getElementById("tab-" + tabName).classList.remove("d-none");
  btn.classList.add("active");
}

/* ═══════════════════════════════════════════════════════════
   ADMIN — Productos (con guardado en localStorage)
═══════════════════════════════════════════════════════════ */
function renderAdminProducts() {
  const tbody = document.getElementById("adminProductBody");
  if (!tbody) return;
  if (!PRODUCTS.length) {
    tbody.innerHTML = `<tr><td colspan="8" class="text-center p-4 text-muted">Sin productos. Agrega el primero.</td></tr>`;
    return;
  }
  tbody.innerHTML = PRODUCTS.map((p) => {
    const img = (p.images && p.images[0]) || "";
    return `
      <tr>
        <td><img class="product-thumb" src="${img}" alt="${p.name}"
                 onerror="this.src='https://via.placeholder.com/42x52/f2ede6/b8963e?text=NOA'"/></td>
        <td><strong style="font-size:.82rem">${p.name}</strong></td>
        <td><span class="badge-cat">${CAT_LABELS[p.category] || p.category}</span></td>
        <td style="font-size:.75rem;color:var(--muted)">${MAT_LABELS[p.material] || p.material}</td>
        <td style="color:var(--gold);font-size:.85rem">${fmt(p.price)}</td>
        <td>
          <label class="toggle-label">
            <input type="checkbox" ${p.trending ? "checked" : ""} onchange="toggleTrending(${p.id},this.checked)"/>
            <span class="toggle-switch"></span>
          </label>
        </td>
        <td>
          <label class="toggle-label">
            <input type="checkbox" ${p.active ? "checked" : ""} onchange="toggleActive(${p.id},this.checked)"/>
            <span class="toggle-switch"></span>
          </label>
        </td>
        <td>
          <button class="action-btn" onclick="openProductForm(${p.id})"><i class="bi bi-pencil"></i></button>
          <button class="action-btn danger" onclick="deleteProduct(${p.id})"><i class="bi bi-trash"></i></button>
        </td>
      </tr>`;
  }).join("");
}

function openProductForm(productId = null) {
  editingProductId = productId;
  const card = document.getElementById("productFormCard");
  card.classList.remove("d-none");
  card.scrollIntoView({ behavior: "smooth", block: "start" });
  if (productId) {
    const p = PRODUCTS.find((x) => x.id === productId);
    if (!p) return;
    document.getElementById("formTitle").textContent = "Editar Producto";
    document.getElementById("af_name").value = p.name;
    document.getElementById("af_price").value = p.price;
    document.getElementById("af_category").value = p.category;
    document.getElementById("af_material").value = p.material || "";
    document.getElementById("af_images").value = (p.images || []).join("\n");
    document.getElementById("af_colors").value = (p.colors || []).join(", ");
    document.getElementById("af_sizes").value = (p.sizes || []).join(", ");
    document.getElementById("af_desc").value = p.description || "";
    document.getElementById("af_active").checked = p.active;
    document.getElementById("af_trending").checked = p.trending || false;
  } else {
    document.getElementById("formTitle").textContent = "Nuevo Producto";
    [
      "af_name",
      "af_price",
      "af_images",
      "af_colors",
      "af_sizes",
      "af_desc",
    ].forEach((id) => {
      document.getElementById(id).value = "";
    });
    document.getElementById("af_category").value = "";
    document.getElementById("af_material").value = "";
    document.getElementById("af_active").checked = true;
    document.getElementById("af_trending").checked = false;
  }
}

function closeProductForm() {
  document.getElementById("productFormCard").classList.add("d-none");
  editingProductId = null;
}

function saveProduct() {
  const name = document.getElementById("af_name").value.trim();
  const price = parseFloat(document.getElementById("af_price").value);
  const category = document.getElementById("af_category").value;
  const material = document.getElementById("af_material").value;
  if (!name || !price || !category || !material) {
    alert("Completa: nombre, precio, categoría y material.");
    return;
  }
  const images = document
    .getElementById("af_images")
    .value.split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  const colors = document
    .getElementById("af_colors")
    .value.split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const sizesRaw = document
    .getElementById("af_sizes")
    .value.split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const sizes = sizesRaw.length ? sizesRaw : null;
  const desc = document.getElementById("af_desc").value.trim();
  const active = document.getElementById("af_active").checked;
  const trending = document.getElementById("af_trending").checked;

  if (editingProductId) {
    const idx = PRODUCTS.findIndex((p) => p.id === editingProductId);
    if (idx !== -1) {
      PRODUCTS[idx] = {
        ...PRODUCTS[idx],
        name,
        price,
        category,
        material,
        images,
        colors,
        sizes,
        description: desc,
        active,
        trending,
      };
    }
  } else {
    const maxId = PRODUCTS.reduce((m, p) => Math.max(m, p.id), 0);
    PRODUCTS.push({
      id: maxId + 1,
      name,
      price,
      category,
      material,
      images,
      colors,
      sizes,
      description: desc,
      active,
      trending,
    });
  }

  // ★ Guardar en localStorage ★
  saveProducts();
  closeProductForm();
  renderAdminProducts();
  showAdminToast(
    editingProductId
      ? "✓ Producto actualizado y guardado"
      : "✓ Producto agregado y guardado",
  );
  editingProductId = null;
}

function deleteProduct(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p || !confirm(`¿Eliminar "${p.name}"?`)) return;
  PRODUCTS.splice(
    PRODUCTS.findIndex((x) => x.id === id),
    1,
  );
  saveProducts(); // ★ Guardar en localStorage ★
  renderAdminProducts();
  showAdminToast("✓ Producto eliminado");
}

function toggleActive(id, val) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (p) {
    p.active = val;
    saveProducts(); // ★ Guardar en localStorage ★
    showAdminToast(val ? "✓ Visible" : "✓ Oculto");
  }
}

function toggleTrending(id, val) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (p) {
    p.trending = val;
    saveProducts(); // ★ Guardar en localStorage ★
    showAdminToast(val ? "✓ En Tendencias" : "✓ Fuera de Tendencias");
  }
}

// ★ Resetear productos al catálogo base del código ★
function resetProductsToBase() {
  if (
    !confirm(
      "¿Resetear el catálogo? Se perderán todos los cambios del admin y se restaurarán los productos del código.",
    )
  )
    return;
  // Cargar PRODUCTS_BASE fresco
  PRODUCTS.length = 0;
  JSON.parse(JSON.stringify(PRODUCTS_BASE)).forEach((p) => PRODUCTS.push(p));
  saveProducts();
  renderAdminProducts();
  showAdminToast("✓ Catálogo restaurado al estado original");
}

/* ═══════════════════════════════════════════════════════════
   ADMIN — Pedidos
═══════════════════════════════════════════════════════════ */
function renderAdminOrders(statusFilter = "") {
  currentOrderFilter = statusFilter;
  const container = document.getElementById("ordersContainer");
  if (!container) return;
  let list = [...orders].reverse();
  if (statusFilter) list = list.filter((o) => o.status === statusFilter);
  if (!list.length) {
    container.innerHTML = `<div class="text-center text-muted py-5">
      <i class="bi bi-inbox d-block mb-2" style="font-size:2.5rem"></i>
      ${statusFilter ? "Sin pedidos con este estado." : "Aún no hay pedidos."}
    </div>`;
    return;
  }
  const badges = {
    pending: ["badge-pending", "Sin pagar"],
    paid: ["badge-paid", "Pagado"],
    shipped: ["badge-shipped", "Enviado"],
    delivered: ["badge-delivered", "Entregado"],
    cancelled: ["badge-cancelled", "Cancelado"],
  };
  container.innerHTML = list
    .map((order) => {
      const [bc, bl] = badges[order.status] || ["badge-pending", order.status];
      return `
      <div class="order-card">
        <div class="order-card-head">
          <div>
            <span class="order-num">${order.id}</span>
            <span class="order-date ms-2">${order.date}</span>
            <span class="ms-2" style="font-size:.75rem">${order.payment === "cash" ? "💵 Efectivo" : "🏦 Transferencia"}</span>
          </div>
          <span class="order-status-badge ${bc}">${bl}</span>
        </div>
        <div class="order-card-body">
          <ul class="order-items-list">
            ${order.items
              .map((i) => {
                const m = [i.color, i.size].filter(Boolean).join("/");
                return `<li>${i.name}${m ? " (" + m + ")" : ""} ×${i.qty} — ${fmt(i.price * i.qty)}</li>`;
              })
              .join("")}
          </ul>
          <div class="order-customer">
            <strong>${order.customer.name}</strong> · ${order.customer.phone}<br/>
            ${order.customer.address}
            ${order.customer.notes ? `<br/><em>"${order.customer.notes}"</em>` : ""}
          </div>
          <div class="order-total">${fmt(order.total)}</div>
          <div class="order-actions">
            <select class="status-select" onchange="updateOrderStatus('${order.id}',this.value)">
              <option value="pending"   ${order.status === "pending" ? "selected" : ""}>Sin pagar</option>
              <option value="paid"      ${order.status === "paid" ? "selected" : ""}>Pagado ✓</option>
              <option value="shipped"   ${order.status === "shipped" ? "selected" : ""}>Enviado</option>
              <option value="delivered" ${order.status === "delivered" ? "selected" : ""}>Entregado</option>
              <option value="cancelled" ${order.status === "cancelled" ? "selected" : ""}>Cancelado</option>
            </select>
            <a href="https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent("Hola " + order.customer.name + ", te contactamos de NOA Jewelry sobre tu pedido " + order.id)}"
               target="_blank" class="action-btn"><i class="bi bi-whatsapp me-1"></i>WA</a>
            <button class="action-btn danger" onclick="deleteOrder('${order.id}')"><i class="bi bi-trash"></i></button>
          </div>
        </div>
      </div>`;
    })
    .join("");
}

function filterOrders(status, btn) {
  document
    .querySelectorAll(".status-pill")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderAdminOrders(status);
}
function updateOrderStatus(orderId, status) {
  const o = orders.find((x) => x.id === orderId);
  if (o) {
    o.status = status;
    saveToStorage("noa_orders", orders);
    renderAdminOrders(currentOrderFilter);
    showAdminToast("✓ Estado actualizado");
  }
}
function deleteOrder(orderId) {
  if (!confirm("¿Eliminar este pedido?")) return;
  orders = orders.filter((o) => o.id !== orderId);
  saveToStorage("noa_orders", orders);
  renderAdminOrders(currentOrderFilter);
  showAdminToast("✓ Pedido eliminado");
}

function showAdminToast(msg) {
  document.getElementById("adminToast")?.remove();
  const t = document.createElement("div");
  t.id = "adminToast";
  t.textContent = msg;
  Object.assign(t.style, {
    position: "fixed",
    bottom: "1.5rem",
    right: "1rem",
    left: window.innerWidth > 480 ? "auto" : "1rem",
    background: "var(--dark)",
    color: "#fff",
    padding: ".8rem 1.25rem",
    fontSize: ".85rem",
    zIndex: "9999",
    borderLeft: "3px solid var(--gold)",
    textAlign: "center",
    minWidth: window.innerWidth > 480 ? "220px" : "auto",
  });
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2500);
}

/* ── Accesos rápidos al admin ──────────────────────── */
if (window.location.search.includes("admin")) {
  document.addEventListener("DOMContentLoaded", () =>
    openAdmin({ preventDefault: () => {} }),
  );
}
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.shiftKey && e.key === "A") {
    document.getElementById("adminView").classList.contains("d-none")
      ? openAdmin({ preventDefault: () => {} })
      : exitAdmin();
  }
});
