// Names and prices are best guesses: the source screenshot is too blurry to read them exactly.
const products = {
  "saver-row": [
    { brand: "Brand Name", name: "Karlbeck's Beer 350ml x 24 Pieces", emoji: "🍺", rating: 5, reviews: 12, unit: "24 pieces", price: 39.0, sold: 70, soldLabel: "Sold: 35/50" },
    { brand: "Meat Brand", name: "British Beef Mince (10% Fat)", emoji: "🥩", rating: 4, reviews: 8, unit: "500g", price: 18.5, was: 22.5, badge: "Save 18%", sold: 30, soldLabel: "Sold: 25/100" },
    { brand: "Farmart", name: "Farmart Farmhouse Soft White", emoji: "🍞", rating: 4, reviews: 5, unit: "800g", price: 12.7, sold: 50, soldLabel: "Sold: 8/20" },
    { brand: "Brand Name", name: "Blood Oranges, Sweet & Juicy", emoji: "🍊", rating: 5, reviews: 9, unit: "1kg", price: 12.2, sold: 65, soldLabel: "Sold: 65/100" },
    { brand: "Farmart", name: "Organic Hass Avocado", emoji: "🥑", rating: 4, reviews: 6, unit: "2 pieces", price: 6.9, sold: 40, soldLabel: "Sold: 20/50" },
  ],
  "best-row": [
    { brand: "Brand Name", name: "Tuna Steak Marinated", emoji: "🐟", cat: "Frozen Seafoods", rating: 5, reviews: 11, unit: "1kg", price: 18.2 },
    { brand: "Farmart", name: "British Beef Mince Upgrade (10% Fat)", emoji: "🥓", cat: "Raw Meats", rating: 5, reviews: 6, unit: "500g", price: 39.0 },
    { brand: "MartFury", name: "US Yellow Melon Yellow", emoji: "🍋", cat: "Fruits & Vegetables", rating: 5, reviews: 12, unit: "1pc", price: 5.9, was: 8.1, badge: "Save 27%" },
    { brand: "Farmart", name: "Spiced Snacks 6 Variety Pack", emoji: "🍟", rating: 4, reviews: 3, unit: "150g", price: 12.3, was: 17.5, badge: "Save 30%" },
    { brand: "Farmart", name: "Chestnut Coffee", emoji: "\u2615\uFE0F", cat: "Coffee & Teas", rating: 5, reviews: 14, unit: "Fully sugar-free", price: 28.0 },
    { brand: "Brand Name", name: "Canned Rice With Tofu", emoji: "🍛", rating: 5, reviews: 12, unit: "1 box", price: 12.14, was: 16.5, badge: "Save 26%" },
    { brand: "Farmart", name: "Whole Fresh Milk", emoji: "🥛", cat: "Milks & Dairies", rating: 4, reviews: 7, unit: "1L", price: 3.4 },
    { brand: "MartFury", name: "Salmon Cat Food", emoji: "🐈", cat: "Pet Foods", rating: 4, reviews: 5, unit: "400g", price: 7.5 },
  ],
  "landing-row": [
    { brand: "Farmart", name: "Sliced Ham Platter", emoji: "🍖", cat: "Raw Meats", rating: 5, reviews: 4, unit: "300g", price: 14.5 },
    { brand: "Farmart", name: "Ready Meal Lasagne", emoji: "🍱", rating: 4, reviews: 9, unit: "400g", price: 8.2 },
    { brand: "Brand Name", name: "Craft Lager Bottle", emoji: "🍾", rating: 4, reviews: 3, unit: "330ml", price: 4.5 },
    { brand: "Brand Name", name: "Wild Flower Honey", emoji: "🍯", rating: 5, reviews: 15, unit: "250g", price: 9.9, was: 12.5, badge: "Save 20%" },
    { brand: "Farmart", name: "Dairy Cream Carton", emoji: "🧈", cat: "Milks & Dairies", rating: 4, reviews: 5, unit: "500ml", price: 5.1 },
    { brand: "MartFury", name: "Crunchy Pet Biscuits", emoji: "🦴", cat: "Pet Foods", rating: 5, reviews: 2, unit: "2kg", price: 11.0 },
    { brand: "Farmart", name: "Atlantic Salmon Fillet", emoji: "🐟", cat: "Frozen Seafoods", rating: 5, reviews: 8, unit: "400g", price: 16.4 },
    { brand: "Brand Name", name: "Ground Coffee Beans", emoji: "\u2615\uFE0F", cat: "Coffee & Teas", rating: 5, reviews: 10, unit: "250g", price: 13.5 },
    { brand: "Farmart", name: "Crisp Red Apples", emoji: "🍎", cat: "Fruits & Vegetables", rating: 4, reviews: 6, unit: "1kg", price: 4.2 },
  ],
};

const tabs = ["All", "Fruits & Vegetables", "Frozen Seafoods", "Raw Meats", "Coffee & Teas", "Pet Foods", "Milks & Dairies"];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const money = (n) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

// ponytail: cart lives in memory and resets on reload, add localStorage if it must persist.
const cart = { count: 10, total: 3490.59 };

function cardHTML(p) {
  return `
    <article class="card" data-price="${p.price}">
      ${p.badge ? `<span class="sale">${p.badge}</span>` : ""}
      <button class="heart" type="button" aria-pressed="false" aria-label="Add ${p.name} to wishlist">♥</button>
      <span class="pic" role="img" aria-label="${p.name}">${p.emoji}</span>
      <div class="brand">${p.brand}</div>
      <button class="name" type="button">${p.name}</button>
      <div class="stars" role="img" aria-label="Rated ${p.rating} out of 5">${"★".repeat(p.rating)}${"☆".repeat(5 - p.rating)}<small>(${p.reviews})</small></div>
      <small>${p.unit}</small>
      <div class="price${p.was ? " deal" : ""}">${money(p.price)}${p.was ? `<s>${money(p.was)}</s>` : ""}</div>
      ${p.sold ? `<div class="sold"><progress max="100" value="${p.sold}" aria-label="Amount sold"></progress>${p.soldLabel}</div>` : ""}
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

function renderRow(id, tab = "All") {
  const row = document.getElementById(id);
  const items = products[id].filter((p) => tab === "All" || p.cat === tab);
  row.innerHTML = items.map((p) => cardHTML(p)).join("") || `<p class="empty">No products in this category yet.</p>`;
  $(".card", row)?.classList.add("active");
  row.scrollLeft = 0;
  syncArrows(row);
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

// Arrows and tabs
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

$$(".tabs").forEach((box) => {
  box.innerHTML = tabs.map((t, i) => `<button type="button" aria-pressed="${i === 0}">${t.replace("&", "&amp;")}</button>`).join("");
  box.addEventListener("click", (e) => {
    const tab = e.target.closest("button");
    if (!tab) return;
    $$("button", box).forEach((b) => b.setAttribute("aria-pressed", b === tab));
    renderRow(box.dataset.row, tab.textContent);
  });
});

Object.keys(products).forEach((id) => renderRow(id));
$$(".categories, .brands").forEach(syncArrows);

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

// Hero slider
const slides = $$(".slide");
const dots = $$(".dots button");
dots.forEach((dot, i) => {
  dot.onclick = () => {
    slides.forEach((slide, j) => (slide.hidden = i !== j));
    dots.forEach((d, j) => (i === j ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current")));
  };
});

// Countdown to local midnight
function tick() {
  const end = new Date();
  end.setHours(24, 0, 0, 0);
  const seconds = Math.floor((end - Date.now()) / 1000);
  const parts = [seconds / 3600, (seconds % 3600) / 60, seconds % 60];
  $("#countdown").textContent = parts.map((n) => String(Math.floor(n)).padStart(2, "0")).join(":");
}
tick();
setInterval(tick, 1000);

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
