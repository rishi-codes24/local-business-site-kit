const menuItems = [
  { name: "The Everyday Thali", category: "meals", label: "A LITTLE OF EVERYTHING", description: "Dal, seasonal sabzi, rice, two rotis and a small sweet.", price: 149, image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=82", alt: "A nourishing meal served in a bowl", tag: "Comfort pick" },
  { name: "Paneer Tikka Wrap", category: "meals", label: "WRAPPED & READY", description: "Smoky paneer, crunchy greens and a cool mint spread.", price: 129, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=82", alt: "A freshly wrapped meal", tag: "Easy favourite" },
  { name: "Green Day Bowl", category: "bowls", label: "FRESH START", description: "Herby rice, crisp greens, roasted veg and a bright dressing.", price: 159, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=82", alt: "A fresh bowl with colourful vegetables", tag: "Feel-good bowl" },
  { name: "Rajma Chawal Bowl", category: "bowls", label: "A NORTH INDIAN CLASSIC", description: "Slow-style rajma over rice, with a little onion crunch.", price: 139, image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=82", alt: "A warm bowl of comfort food", tag: "Comfort pick" },
  { name: "Masala Aloo Bites", category: "sides", label: "JUST ONE MORE", description: "Crisp outside, soft inside, tossed with house-style masala.", price: 79, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=82", alt: "Crispy golden potato bites", tag: "Shareable" },
  { name: "Nimbu Mint Cooler", category: "sides", label: "SIP & RESET", description: "A chilled citrus cooler with a fresh mint finish.", price: 59, image: "https://images.unsplash.com/photo-1671713682259-d36d07e10d80?auto=format&fit=crop&w=900&q=82", alt: "A refreshing drink with citrus", tag: "Cool sip" },
];

const config = window.BUSINESS_CONFIG || {};
document.querySelectorAll('[data-business="name"]').forEach((node) => { node.textContent = config.name || "Your Business"; });
document.querySelectorAll('[data-business="location"]').forEach((node) => { node.textContent = config.location || "Add your business address"; });
document.querySelectorAll('[data-business="hours"]').forEach((node) => { node.textContent = config.hours || "Add your opening hours"; });
document.title = `${config.name || "Local Business"} — good food, easy days`;
document.getElementById("year").textContent = new Date().getFullYear();

const grid = document.getElementById("menu-grid");
const cart = new Map();
let activeFilter = "all";
let toastTimer;
const money = (amount) => `${config.currency || "₹"}${amount}`;

function renderMenu() {
  const visibleItems = menuItems.filter((item) => activeFilter === "all" || item.category === activeFilter);
  document.getElementById("menu-count").textContent = `${String(visibleItems.length).padStart(2, "0")} GOOD THINGS`;
  grid.innerHTML = visibleItems.map((item) => `
    <article class="menu-card">
      <div class="menu-photo"><img src="${item.image}" alt="${item.alt}" loading="lazy" /><span class="menu-tag">${item.tag}</span><span class="menu-label">${item.label}</span></div>
      <div class="menu-card-content"><div class="menu-title-row"><h3>${item.name}</h3><strong>${money(item.price)}</strong></div><p>${item.description}</p><button class="add-button" data-add="${item.name}"><span class="add-plus">+</span> Add to your order</button></div>
    </article>`).join("");
  grid.querySelectorAll("[data-add]").forEach((button) => button.addEventListener("click", () => addItem(button.dataset.add)));
}

function addItem(name) {
  cart.set(name, (cart.get(name) || 0) + 1);
  updateCart();
  showToast(`${name} added to your order`);
}

function updateCart() {
  const count = [...cart.values()].reduce((sum, quantity) => sum + quantity, 0);
  const total = menuItems.reduce((sum, item) => sum + item.price * (cart.get(item.name) || 0), 0);
  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent = money(total);
  document.getElementById("order-button").disabled = count === 0;
  document.getElementById("cart-bar").classList.toggle("visible", count > 0);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
}

document.querySelectorAll(".filter").forEach((button) => button.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach((filter) => filter.classList.toggle("active", filter === button));
  activeFilter = button.dataset.filter;
  renderMenu();
}));

document.getElementById("order-button").addEventListener("click", () => {
  const phone = String(config.whatsapp || "").replace(/\D/g, "");
  if (!/^\d{10,15}$/.test(phone)) {
    showToast("Demo mode: add the business WhatsApp number in site-config.js first.");
    return;
  }
  const lines = menuItems.filter((item) => cart.has(item.name)).map((item) => `${cart.get(item.name)} × ${item.name} — ${money(item.price * cart.get(item.name))}`);
  const total = menuItems.reduce((sum, item) => sum + item.price * (cart.get(item.name) || 0), 0);
  const message = `Hi ${config.name || "there"}! I'd like to order:\n${lines.join("\n")}\nTotal: ${money(total)}`;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

renderMenu();
