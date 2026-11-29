// Content comes from the API in app/api/, which reads SQLite (seeded from data/seed.sql).

// Rows that list a collection, keyed by element id
const collections = { "best-row": "best-seller", "landing-row": "just-landing" };
// ponytail: the six tabs from the design, as category slugs. Their labels come from /api/categories.
const tabs = ["fruits-vegetables", "frozen-seafoods", "raw-meats", "coffees-teas", "pet-foods", "milks-dairies"];
// Category names by slug, filled by loadCategories()
const names = {};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const money = (n) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
// API text goes into innerHTML, so escape it
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

async function api(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`${path} answered ${res.status}`);
  return res.json();
}

// ponytail: cart lives in memory and resets on reload, add localStorage if it must persist.
const cart = { count: 10, total: 3490.59 };

function cardHTML(p) {
  const saving = p.was ? Math.round(((p.was - p.price) / p.was) * 100) : 0;
  return `
    <article class="card" data-price="${p.price}">
      ${saving ? `<span class="sale">Save ${saving}%</span>` : ""}
      <button class="heart" type="button" aria-pressed="false" aria-label="Add ${esc(p.name)} to wishlist">♥</button>
      <span class="pic" role="img" aria-label="${esc(p.name)}">${esc(p.emoji)}</span>
      <div class="brand">${esc(p.brand)}</div>
      <button class="name" type="button">${esc(p.name)}</button>
      <div class="stars" role="img" aria-label="Rated ${p.rating} out of 5">${"★".repeat(p.rating)}${"☆".repeat(5 - p.rating)}<small>(${p.reviews})</small></div>
      <small>${esc(p.unit)}</small>
      <div class="price${p.was ? " deal" : ""}">${money(p.price)}${p.was ? `<s>${money(p.was)}</s>` : ""}</div>
      ${p.stock ? `<div class="sold"><progress max="${p.stock}" value="${p.sold}" aria-label="Amount sold"></progress>Sold: ${p.sold}/${p.stock}</div>` : ""}
      <div class="buy">
        <div class="qty">
          <button type="button" data-step="-1" aria-label="Decrease quantity">−</button>
          <output>1</output>
          <button type="button" data-step="1" aria-label="Increase quantity">+</button>
          <span class="line-total">Total: ${money(p.price)}</span>
        </div>
        <button class="btn-yellow" type="button" data-add>Add To Cart</button>
      </div>
    </article>`;
}

// items is null when the request failed
function fillRow(row, items, empty) {
  row.innerHTML = items?.map(cardHTML).join("") || `<p class="empty">${items ? empty : "Couldn't load products. Please refresh the page."}</p>`;
  $(".card", row)?.classList.add("active");
  row.scrollLeft = 0;
  syncArrows(row);
}

async function loadRow(row, path, empty = "No products in this category yet.") {
  row.dataset.path = path;
  const items = await api(path).catch(() => null);
  // A later tab click replaced this request, so drop its answer
  if (row.dataset.path === path) fillRow(row, items, empty);
}

function syncArrows(row) {
  const [prev, next] = $$(`.arrows[data-row="${row.id}"] button`);
  if (!prev) return;
  prev.disabled = row.scrollLeft <= 1;
  next.disabled = row.scrollLeft + row.clientWidth >= row.scrollWidth - 1;
}

function setActive(card) {
  if (!card || card.classList.contains("active")) return;
  $(".card.active", card.parentElement)?.classList.remove("active");
  card.classList.add("active");
}

function setQty(card, qty) {
  $("output", card).textContent = qty;
  $(".line-total", card).textContent = `Total: ${money(qty * Number(card.dataset.price))}`;
}

function updateCart() {
  $("#cart-count").textContent = cart.count;
  $("#cart-total").textContent = money(cart.total);
}

async function loadCategories() {
  const categories = await api("/api/categories");
  for (const { slug, name } of categories) names[slug] = name;

  const row = $("#categories");
  row.innerHTML = categories
    .map((c) => `<a href="?category=${encodeURIComponent(c.slug)}"><span aria-hidden="true">${esc(c.emoji)}</span>${esc(c.name)}</a>`)
    .join("");
  syncArrows(row);

  $("#search-category").insertAdjacentHTML("beforeend", categories.map((c) => `<option value="${esc(c.slug)}">${esc(c.name)}</option>`).join(""));

  $$(".tabs").forEach((box) => {
    const row = document.getElementById(box.dataset.row);
    box.innerHTML = ["", ...tabs]
      .map((slug) => `<button type="button" data-category="${slug}" aria-pressed="${!slug}">${slug ? esc(names[slug]) : "All"}</button>`)
      .join("");
    box.addEventListener("click", (e) => {
      const tab = e.target.closest("button");
      if (!tab) return;
      $$("button", box).forEach((b) => b.setAttribute("aria-pressed", b === tab));
      loadRow(row, `/api/products?${new URLSearchParams({ collection: collections[row.id], category: tab.dataset.category })}`);
    });
  });
}

// The search form submits to /?q=&category=, so results survive a reload and work with the back button
function search() {
  const params = new URLSearchParams(location.search);
  const q = params.get("q")?.trim() ?? "";
  const category = params.get("category") ?? "";
  if (!q && !category) return;

  $("#search-input").value = q;
  $("#search-category").value = category;
  $("#results-title").textContent = [q ? `Results for “${q}”` : "All products", names[category] ? `in ${names[category]}` : ""].join(" ").trim();
  $("#results").hidden = false;
  loadRow($("#results-row"), `/api/products?${new URLSearchParams({ q, category, limit: 50 })}`, "No products match your search.");
}

async function loadPromotions() {
  const { slides, banner, brands } = await api("/api/promotions");
  const art = (b) => `<span class="art" role="img" aria-label="${esc(b.alt)}">${esc(b.emoji)}</span>`;
  const text = (s) => esc(s).replaceAll("\n", "<br>");

  $("#slider").insertAdjacentHTML("afterbegin", slides.map((s, i) => `
    <article class="slide"${i ? " hidden" : ""}>
      <div>
        <h1>${esc(s.title)}</h1>
        <p>${text(s.text)}</p>
        <a class="btn-white" href="${esc(s.href)}">Shop Now</a>
      </div>
      ${art(s)}
    </article>`).join(""));
  $("#promo").innerHTML = `<h2>${esc(banner.title)}</h2><p>${text(banner.text)}</p><a class="btn-white" href="${esc(banner.href)}">Shop Now</a>${art(banner)}`;

  const row = $("#brands");
  row.innerHTML = brands
    .map((b) => `<a href="${esc(b.href)}"><span class="tile ${esc(b.color)}" aria-hidden="true">${esc(b.emoji)}</span><small>${esc(b.brand)}</small>${esc(b.title)}</a>`)
    .join("");
  syncArrows(row);

  // Hero slider
  const slideEls = $$(".slide");
  $(".dots").innerHTML = slideEls.map((_, i) => `<button type="button" aria-label="Slide ${i + 1}"${i ? "" : ' aria-current="true"'}></button>`).join("");
  const dots = $$(".dots button");
  dots.forEach((dot, i) => {
    dot.onclick = () => {
      slideEls.forEach((slide, j) => (slide.hidden = i !== j));
      dots.forEach((d, j) => (i === j ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current")));
    };
  });
}

async function loadDeals() {
  const deals = await api("/api/deals").catch(() => null);
  fillRow($("#saver-row"), deals?.items, "No deals today.");
  if (!deals) return;

  // Countdown to when the deals end
  const end = new Date(deals.expiresAt);
  const tick = () => {
    const seconds = Math.max(0, Math.floor((end - Date.now()) / 1000));
    const parts = [seconds / 3600, (seconds % 3600) / 60, seconds % 60];
    $("#countdown").textContent = parts.map((n) => String(Math.floor(n)).padStart(2, "0")).join(":");
  };
  tick();
  setInterval(tick, 1000);
}

// Arrows
$$(".arrows").forEach((box) => {
  const row = document.getElementById(box.dataset.row);
  box.innerHTML = `
    <button type="button" aria-label="Scroll back">‹</button>
    <button type="button" aria-label="Scroll forward">›</button>`;
  const [prev, next] = $$("button", box);
  prev.onclick = () => row.scrollBy({ left: -row.clientWidth / 2 });
  next.onclick = () => row.scrollBy({ left: row.clientWidth / 2 });
  row.addEventListener("scroll", () => syncArrows(row), { passive: true });
  addEventListener("resize", () => syncArrows(row));
});

// One expanded card per row, following the pointer or keyboard focus
document.addEventListener("pointerover", (e) => setActive(e.target.closest(".card")));
document.addEventListener("focusin", (e) => setActive(e.target.closest(".card")));

document.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;

  const step = e.target.closest("[data-step]");
  if (step) setQty(card, Math.max(1, Number($("output", card).textContent) + Number(step.dataset.step)));

  if (e.target.closest("[data-add]")) {
    const qty = Number($("output", card).textContent);
    cart.count += qty;
    cart.total += qty * Number(card.dataset.price);
    updateCart();
    setQty(card, 1);
  }

  const heart = e.target.closest(".heart");
  if (heart) {
    heart.setAttribute("aria-pressed", heart.getAttribute("aria-pressed") !== "true");
    $("#wish-count").textContent = $$('.heart[aria-pressed="true"]').length;
  }
});

// Load the page content
for (const [id, collection] of Object.entries(collections)) loadRow(document.getElementById(id), `/api/products?collection=${collection}`);
loadDeals();
loadPromotions().catch(console.error);
// search() still runs if categories fail, its title just leaves out the category name
loadCategories().catch(console.error).finally(search);

// Signup
// ponytail: no backend, so nothing is sent or stored. Post to a real endpoint when one exists.
const confirmInput = $("#signup-confirm");
confirmInput.addEventListener("input", () => confirmInput.setCustomValidity(""));
$("#signup").addEventListener("submit", (e) => {
  e.preventDefault();
  if (confirmInput.value !== $("#signup-password").value) {
    confirmInput.setCustomValidity("Passwords do not match");
    confirmInput.reportValidity();
    return;
  }
  e.target.reset();
  $("#signup-status").textContent = "Thanks! Your 15% off is on its way.";
});
