// ---------- CONFIG ----------
const WHATSAPP_NUMBER = "919999999999"; // ← put your phone number with country code (e.g., 91XXXXXXXXXX)
const CURRENCY = "₹";

// Demo products — replace with your own
const PRODUCTS = [
  { id: 1, name: "Vintage Denim Jacket", price: 1499, size: "M", img: "https://picsum.photos/seed/denim/600/750", tags: ["jacket","denim"] },
  { id: 2, name: "Oversized Graphic Tee", price: 699, size: "L", img: "https://picsum.photos/seed/tee/600/750", tags: ["tshirt","tee"] },
  { id: 3, name: "Corduroy Shirt", price: 999, size: "S", img: "https://picsum.photos/seed/cord/600/750", tags: ["shirt"] },
  { id: 4, name: "Cargo Pants", price: 1299, size: "M", img: "https://picsum.photos/seed/cargo/600/750", tags: ["pants"] },
  { id: 5, name: "Y2K Mini Bag", price: 899, size: "XS", img: "https://picsum.photos/seed/bag/600/750", tags: ["bag"] },
  { id: 6, name: "Leather Biker Jacket", price: 2499, size: "L", img: "https://picsum.photos/seed/biker/600/750", tags: ["jacket"] },
];

// ---------- STATE ----------
let cart = JSON.parse(localStorage.getItem("cart") || "[]");
let currentSort = "new";

// ---------- HELPERS ----------
const qs = (s) => document.querySelector(s);
const qsa = (s) => Array.from(document.querySelectorAll(s));
const format = (n) => n.toLocaleString("en-IN");
const setYearAndName = () => {
  qs("#year").textContent = new Date().getFullYear();
  qs("#storeName").textContent = qs("header h1").textContent.trim() || "Your Thrift Store";
};

function renderProducts() {
  const grid = qs("#productGrid");
  const term = qs("#search").value.trim().toLowerCase();
  const size = qs("#sizeFilter").value;

  let items = [...PRODUCTS];
  if (term) items = items.filter(p => (p.name + " " + p.tags.join(" ")).toLowerCase().includes(term));
  if (size) items = items.filter(p => p.size === size);

  if (currentSort === "low") items.sort((a,b) => a.price - b.price);
  if (currentSort === "high") items.sort((a,b) => b.price - a.price);

  grid.innerHTML = items.map(p => `
    <article class="card">
      <img src="${p.img}" alt="${p.name}"/>
      <div class="body">
        <div class="row">
          <div>
            <div class="title">${p.name}</div>
            <div class="meta">Size: ${p.size}</div>
          </div>
          <div class="price">${CURRENCY} ${format(p.price)}</div>
        </div>
        <div class="row">
          <button class="ghost" onclick="openWhatsApp('${encodeURIComponent(p.name)}', ${p.price}, '${p.size}')">DM to Buy</button>
          <button class="primary" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join("");
}

function saveCart(){ localStorage.setItem("cart", JSON.stringify(cart)); }
function cartCount(){ return cart.reduce((sum,i)=> sum + i.qty, 0); }
function cartTotal(){ return cart.reduce((sum,i)=> sum + i.price * i.qty, 0); }

function addToCart(id){
  const p = PRODUCTS.find(x => x.id === id);
  const existing = cart.find(x => x.id === id);
  if(existing) existing.qty += 1;
  else cart.push({ id: p.id, name: p.name, price: p.price, img: p.img, size: p.size, qty:1 });
  saveCart();
  updateCartUI();
  qs("#toggleCart").click();
}

function removeFromCart(id){
  cart = cart.filter(x => x.id !== id);
  saveCart();
  updateCartUI();
}

function setQty(id, delta){
  const it = cart.find(x => x.id === id);
  if(!it) return;
  it.qty += delta;
  if(it.qty <= 0) removeFromCart(id);
  saveCart();
  updateCartUI();
}

function updateCartUI(){
  qs("#cartCount").textContent = cartCount();
  qs("#subtotal").textContent = format(cartTotal());

  const list = qs("#cartItems");
  if(cart.length === 0){
    list.innerHTML = `<p style="color:#9aa3ad">Your cart is empty.</p>`;
    return;
  }

  list.innerHTML = cart.map(i => `
    <div class="cart-item">
      <img src="${i.img}" alt="${i.name}"/>
      <div class="info">
        <div style="display:flex;justify-content:space-between;gap:8px">
          <strong>${i.name}</strong>
          <span>${CURRENCY} ${format(i.price)}</span>
        </div>
        <div class="meta">Size: ${i.size}</div>
        <div class="qty">
          <button onclick="setQty(${i.id}, -1)">–</button>
          <span>${i.qty}</span>
          <button onclick="setQty(${i.id}, 1)">+</button>
          <span class="remove" onclick="removeFromCart(${i.id})">Remove</span>
        </div>
      </div>
    </div>
  `).join("");
}

function openWhatsApp(productName, price, size){
  const msg = `Hi! I'm interested in ${decodeURIComponent(productName)} (Size: ${size}) priced at ${CURRENCY} ${price}. Is it still available?`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
}

function checkoutWhatsApp(){
  if(cart.length === 0) return alert("Your cart is empty.");
  const lines = cart.map(i => `• ${i.name} (x${i.qty}, Size ${i.size}) — ${CURRENCY} ${format(i.price * i.qty)}`);
  const total = `${CURRENCY} ${format(cartTotal())}`;
  const msg = `Hi! I'd like to place an order:%0A%0A${lines.join("%0A")}%0A%0ATotal: ${total}%0A%0AName:%0AAddress:%0APincode:%0APayment (COD/UPI):`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
  window.open(url, "_blank");
}

// ---------- EVENTS ----------
document.addEventListener("DOMContentLoaded", () => {
  setYearAndName();
  renderProducts();
  updateCartUI();

  qs("#search").addEventListener("input", renderProducts);
  qs("#sizeFilter").addEventListener("change", renderProducts);
  qs("#sort").addEventListener("change", (e) => { currentSort = e.target.value; renderProducts(); });

  const cartPanel = qs("#cartPanel");
  qs("#toggleCart").addEventListener("click", () => cartPanel.classList.toggle("hidden"));
  qs("#closeCart").addEventListener("click", () => cartPanel.classList.add("hidden"));
  qs("#checkout").addEventListener("click", checkoutWhatsApp);

  // Keep footer store name synced
  const title = document.querySelector("header h1");
  title.addEventListener("input", () => {
    document.querySelector("#storeName").textContent = title.textContent.trim() || "Your Thrift Store";
  });
});
