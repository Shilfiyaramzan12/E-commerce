const products = [
  { id: 1, name: "Wireless Headphones", price: 2999, image: "https://via.placeholder.com/200" },
  { id: 2, name: "Smart Watch", price: 1999, image: "https://via.placeholder.com/200" },
  { id: 3, name: "Laptop Bag", price: 999, image: "https://via.placeholder.com/200" },
  { id: 4, name: "Bluetooth Speaker", price: 1499, image: "https://via.placeholder.com/200" }
];

const productList = document.getElementById("product-list");

if (productList) {
  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${p.image}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const product = products.find(p => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
}

// CART PAGE
const cartItems = document.getElementById("cart-items");
const totalDisplay = document.getElementById("total");

if (cartItems) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let total = 0;

  cart.forEach(item => {
    total += item.price;
    const li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    cartItems.appendChild(li);
  });

  totalDisplay.textContent = `Total Amount: ₹${total}`;
}
