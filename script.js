const products = [
  { id: 1, name: "Smartphone", price: 12000, image: "https://via.placeholder.com/250x160?text=Smartphone" },
  { id: 2, name: "Laptop", price: 55000, image: "https://via.placeholder.com/250x160?text=Laptop" },
  { id: 3, name: "Sneakers", price: 1800, image: "https://via.placeholder.com/250x160?text=Sneakers" },
  { id: 4, name: "Backpack", price: 999, image: "https://via.placeholder.com/250x160?text=Backpack" },
  { id: 5, name: "Wireless Mouse", price: 499, image: "https://via.placeholder.com/250x160?text=Mouse" }
];

let cart = [];

function renderProducts() {
  const list = document.getElementById("product-list");
  products.forEach(product => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    list.appendChild(div);
  });
}

function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  updateCartUI();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function updateCartUI() {
  const cartCount = document.getElementById("cart-count");
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  cartCount.innerText = cart.length;
  cartItems.innerHTML = "";

  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement("li");
    li.innerHTML = `${item.name} - ₹${item.price} 
      <button onclick="removeFromCart(${index})" style="background:#dc3545; color:white; border:none; padding:3px 6px; border-radius:3px; margin-left:10px;">X</button>`;
    cartItems.appendChild(li);
  });

  cartTotal.innerText = total;
}

// Modal control
document.getElementById("cart-btn").addEventListener("click", () => {
  document.getElementById("cart-modal").classList.remove("hidden");
});

document.getElementById("close-cart").addEventListener("click", () => {
  document.getElementById("cart-modal").classList.add("hidden");
});

// Initialize
window.onload = renderProducts;
