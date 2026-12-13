const PRODUCTS_URL = "https://gigihhjjh-1dd1.restdb.io/rest/products";
const API_KEY = "6b030be5cb1c247bb3625fc7";
window.addEventListener("load", async () => {
  await getProducts();
  renderProducts();
});

const productsList = document.getElementById("products");

let products = [];

function renderProducts() {
  products.forEach(({ name }) => {
    const el = document.createElement("li");
    el.innerText = name;
    productsList.appendChild(el);
  });
}

async function getProducts() {
  try {
    const options = {
      method: "POST",
      headers: {
        "Cache-Control": "no-cache",
        "x-apikey": API_KEY,
        "Content-Type": "application/json ",
      },
      body: JSON.stringify(body),
    };
    const res = await fetch(ORDERS_URL, options);
    if (!res.ok) {
      throw new Error("Error" + res.status);
    }
    const data = await res.json();
    console.log(data);
    products = data;
  } catch (error) {
    console.error(error);
  }
}

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

function searchProducts() {
  const query = searchInput.value.toLowerCase().trim();

  const filteredProducts = products.filter(({ name }) =>
    name.toLowerCase().includes(query),
  );

  productsList.innerHTML = "";

  if (filteredProducts.length === 0) {
    productsList.innerHTML = "<li>Ничего не найдено 🌅</li>";
    return;
  }

  filteredProducts.forEach(({ name }) => {
    const el = document.createElement("li");
    el.textContent = name;
    productsList.appendChild(el);
  });
}

searchBtn.addEventListener("click", searchProducts);

searchInput.addEventListener("input", searchProducts);

// CART
let cart = [];

const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const openCart = document.getElementById("openCart");
const closeCart = document.getElementById("closeCart");

// OPEN CART
function showCart() {
  cartDrawer.classList.add("active");
  cartOverlay.classList.add("active");
}

function hideCart() {
  cartDrawer.classList.remove("active");
  cartOverlay.classList.remove("active");
}

openCart.addEventListener("click", showCart);
closeCart.addEventListener("click", hideCart);
cartOverlay.addEventListener("click", hideCart);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") hideCart();
});

// RENDER PRODUCTS
function renderProductCards(list = products) {
  productsList.innerHTML = "";

  list.forEach((product) => {
    const el = document.createElement("li");

    const name = document.createElement("div");
    name.textContent = product.name || "Без названия";

    const button = document.createElement("button");
    button.className = "add-cart";
    button.textContent = "Добавить в корзину +";

    const img = document.createElement("img");
    img.src = `https://gigihhjjh-1dd1.restdb.io/media/6b03036937e8327f0019ba88?key=150110877353588988995`;

    button.addEventListener("click", () => {
      addToCart(product);
    });

    el.append(name, button, img);
    productsList.appendChild(el);
  });
}

function renderProducts() {
  renderProductCards();
}

// ADD PRODUCT
function addToCart(product) {
  const existing = cart.find((item) => item.product === product);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      product,
      quantity: 1,
    });
  }

  renderCart();
}

// RENDER CART
function renderCart() {
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-cart">Твоя корзина пока пуста 🌅</p>';
  }

  let total = 0;
  let count = 0;

  cart.forEach((item, index) => {
    const price = Number(item.product.price) || 0;

    total += price * item.quantity;
    count += item.quantity;

    const card = document.createElement("div");
    card.className = "cart-item";

    const info = document.createElement("div");

    const name = document.createElement("div");
    name.className = "cart-item-name";
    name.textContent = item.product.name || "Без названия";

    const description = document.createElement("div");
    description.className = "cart-item-info";

    description.textContent = `${item.quantity} шт. · ${
      price ? price * item.quantity + " ₴" : "Цена не указана"
    }`;

    info.append(name, description);

    const remove = document.createElement("button");
    remove.className = "remove-item";
    remove.textContent = "✕";

    remove.addEventListener("click", () => {
      cart.splice(index, 1);
      renderCart();
    });

    card.append(info, remove);
    cartItems.appendChild(card);
  });

  cartCount.textContent = count;
  cartTotal.textContent = total + " ₴";
}

// SEARCH
function searchProducts() {
  const query = searchInput.value.toLowerCase().trim();

  const filtered = products.filter(({ name }) =>
    (name || "").toLowerCase().includes(query),
  );

  renderProductCards(filtered);
}

// CHECKOUT MODAL

const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutOverlay = document.getElementById("checkoutOverlay");
const closeCheckout = document.getElementById("closeCheckout");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutTotal = document.getElementById("checkoutTotal");

// OPEN MODAL

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Корзина пока пуста 🌅");
    return;
  }

  // Calculate total
  let total = 0;

  cart.forEach((item) => {
    const price = Number(item.product.price) || 0;
    total += price * item.quantity;
  });

  checkoutTotal.textContent = total + " ₴";

  // Close cart
  hideCart();

  // Open modal
  checkoutOverlay.classList.add("active");
});

// CLOSE MODAL

function hideCheckout() {
  checkoutOverlay.classList.remove("active");
}

closeCheckout.addEventListener("click", hideCheckout);

// Click outside
checkoutOverlay.addEventListener("click", (e) => {
  if (e.target === checkoutOverlay) {
    hideCheckout();
  }
});

// ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    hideCheckout();
  }
});

const checkOutForm = document.getElementById("checkoutForm");
console.log(checkOutForm);

checkOutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const { name, phone, address, zip } = e.target;

  const newOrder = {
    name: name.value,
    phone: phone.value,
    address: address.value,
    post_number: Number(zip.value),
    products: cartItems,
    status: "created",
  };
});

async function createOrder(body) {
  try {
    const option = {
      method: "POST",
      headers: {
        "cache-control": "no-cache",
        "x-apikey": API_KEY,
        "content-type": "applicaton/json",
      },
      body: JSON.stringify(body),
    };
    const res = await fetch(ORDERS_URL, options);
    if (!res.ok) {
      throw new Error("Error" + res.status);
    }
    const data = await res.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}
