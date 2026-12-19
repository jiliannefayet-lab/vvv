function displayCart() {
let cart = JSON.parse(localStorage.getItem("cart")) || [];

let cartItems = document.getElementById("cartItems");
let totalPrice = document.getElementById("totalPrice");

cartItems.innerHTML = "";

let total = 0;

if (cart.length === 0) {
    cartItems.innerHTML = `
        <div class="empty">
            <h3>Your Cart is Empty</h3>
            <p>Please add coffee from our menu first.</p>
            <a href="menu.html">Go to Menu</a>
        </div>
    `;

    totalPrice.textContent = "0.00";
    return;
}

cart.forEach((item, index) => {
    let subtotal = item.price * item.quantity;
    total += subtotal;

    cartItems.innerHTML += `
        <div class="cart-item">

            <div class="item-info">
                <h3>${item.name}</h3>
                <p>Price: ₱${item.price.toFixed(2)}</p>
                <p>Subtotal: ₱${subtotal.toFixed(2)}</p>
            </div>

            <div class="quantity">
                <button onclick="changeQuantity(${index}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${index}, 1)">+</button>
            </div>

            <button class="remove-btn" onclick="removeItem(${index})">
                Remove
            </button>

        </div>
    `;
});

totalPrice.textContent = total.toFixed(2);

}

// Change quantity
function changeQuantity(index, amount) {
let cart = JSON.parse(localStorage.getItem("cart")) || [];

if (!cart[index]) return;

cart[index].quantity += amount;

if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
}

localStorage.setItem("cart", JSON.stringify(cart));

displayCart();

}

// Remove item
function removeItem(index) {
let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.splice(index, 1);

localStorage.setItem("cart", JSON.stringify(cart));

displayCart();

}

// Proceed to order
function proceedToOrder() {
let cart = JSON.parse(localStorage.getItem("cart")) || [];

if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
}

window.location.href = "orders.html";

}

// Load cart when page opens
document.addEventListener("DOMContentLoaded", displayCart);