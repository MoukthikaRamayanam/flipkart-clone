/* ========= GLOBAL PRODUCT DATA ========= */
// Product catalog used on all pages
const products = [
  {
    id: 1,
    name: "Samsung 55\" 4K Smart TV",
    price: 55999,
    image: "https://images.samsung.com/is/image/samsung/p6pim/in/ua55cue70aklxl/gallery/in-crystal-uhd-cu7000-471711-ua55cue70aklxl-537527832"
  },
  {
    id: 2,
    name: "Complete Physics for JEE (Set of 3 Books)",
    price: 1999,
    image: "https://d2bps9p1kiy4ka.cloudfront.net/5eb393ee95fab7468a79d189/7b9901bd-a5a5-4813-a7a2-b563d368d801.png"
  },
  {
    id: 3,
    name: "Complete Mathematics for JEE (Set of 3 Books)",
    price: 2199,
    image: "https://d2bps9p1kiy4ka.cloudfront.net/5eb393ee95fab7468a79d189/8691f6ca-2ea2-4cbf-8b2e-9c82fc53bf4a.png"
  },
  {
    id: 4,
    name: "Logitech Wireless Keyboard & Mouse Combo",
    price: 2499,
    image: "https://etradus.in/store-india/img-21/2021/03/Logitech-Wireless-Keyboard-Mouse-Combo-MK275-5.jpg"
  },
  {
    id: 5,
    name: "Mi 20000mAh Power Bank",
    price: 1899,
    image: "https://5.imimg.com/data5/AQ/CP/MY-20343569/power-banks.png"
  }
];

/* ======== LOCAL STORAGE HELPERS ========= */

function getCart() {
  const cart = localStorage.getItem("fk_cart");
  return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  localStorage.setItem("fk_cart", JSON.stringify(cart));
}

function getShipping() {
  const data = localStorage.getItem("fk_shipping");
  return data ? JSON.parse(data) : null;
}

function saveShipping(details) {
  localStorage.setItem("fk_shipping", JSON.stringify(details));
}

function clearCart() {
  localStorage.removeItem("fk_cart");
}

/* ======== CART OPERATIONS ======== */

// Add a product to cart by product id
function addToCart(productId) {
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    const prod = products.find(p => p.id === productId);
    if (!prod) return;
    cart.push({
      id: prod.id,
      name: prod.name,
      price: prod.price,
      image: prod.image,
      qty: 1
    });
  }

  saveCart(cart);
  alert("Product added to cart!");
}

// Change quantity (+1 or -1)
function changeQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    const index = cart.indexOf(item);
    cart.splice(index, 1); // remove from array
  }
  saveCart(cart);
}

// Remove item from cart directly
function removeFromCart(productId) {
  const cart = getCart().filter(i => i.id !== productId);
  saveCart(cart);
}

// Calculate total items and total price
function calculateCartTotals() {
  const cart = getCart();
  let totalItems = 0;
  let totalPrice = 0;
  cart.forEach(item => {
    totalItems += item.qty;
    totalPrice += item.qty * item.price;
  });
  return { totalItems, totalPrice };
}