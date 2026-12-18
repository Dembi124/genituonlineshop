
const products = [
  {
    id: 1,
    name: "Chanel No. 5",
    category: "Women",
    price: 8500,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500"
  },
  {
    id: 2,
    name: "Dior Sauvage",
    category: "Men",
    price: 7200,
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500"
  },
  {
    id: 3,
    name: "Luxury Rose",
    category: "Women",
    price: 5500,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500"
  },
  {
    id: 4,
    name: "Golden Oud",
    category: "Unisex",
    price: 9500,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500"
  },
  {
    id: 5,
    name: "Blue Ocean",
    category: "Men",
    price: 6000,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500"
  },
  {
    id: 6,
    name: "Floral Dream",
    category: "Women",
    price: 4800,
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500"
  }
];

let cart = [];
let selectedCategory = "All";

function displayProducts() {
  const search = document.getElementById("search")
    .value.toLowerCase();

  const filtered = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(search);

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  document.getElementById("product-list").innerHTML =
    filtered.map(product => `
      <div class="product-card">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.category}</p>
        <p>${product.price.toLocaleString()} ETB</p>
        <button onclick="addToCart(${product.id})">
          ADD TO CART
        </button>
      </div>
    `).join("") || "<p>No perfumes found.</p>";
}

function filterProducts(category) {
  selectedCategory = category;
  displayProducts();
}

function addToCart(id) {
  const item = cart.find(product => product.id === id);

  if (item) {
    item.quantity++;
  } else {
    const product = products.find(product => product.id === id);
    cart.push({...product, quantity: 1});
  }

  updateCart();
  openCart();
}

function updateCart() {
  const container = document.getElementById("cart-items");

  container.innerHTML = cart.length
    ? cart.map(item => `
      <div class="cart-item">
        <strong>${item.name}</strong>
        <p>${item.price.toLocaleString()} ETB</p>
        <button onclick="changeQuantity(${item.id}, -1)">−</button>
        ${item.quantity}
        <button onclick="changeQuantity(${item.id}, 1)">+</button>
        <button onclick="removeItem(${item.id})">Remove</button>
      </div>
    `).join("")
    : "<p>Your cart is empty.</p>";

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const count = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  document.getElementById("cart-total").textContent =
    total.toLocaleString();

  document.getElementById("cart-count").textContent = count;
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeItem(id);
  } else {
    updateCart();
  }
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function toggleCart() {
  document.getElementById("cart-panel")
    .classList.toggle("active");

  document.getElementById("cart-overlay")
    .classList.toggle("active");
}

function openCart() {
  document.getElementById("cart-panel").classList.add("active");
  document.getElementById("cart-overlay").classList.add("active");
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  // CHANGE THIS TO YOUR WHATSAPP NUMBER.
  const phone = "251921214910";

  let message = "Hello! I want to order these perfumes:\n\n";

  cart.forEach(item => {
    message += `${item.name} x ${item.quantity} = ${
      item.price * item.quantity
    } ETB\n`;
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  message += `\nTotal: ${total} ETB`;

  const url =
    "https://wa.me/" + phone + "?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank");
}

displayProducts();
updateCart();
