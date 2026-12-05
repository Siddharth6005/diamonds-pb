let cart = [];

function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    updateCart();

    alert(name + " added to your cart!");
}


function updateCart() {

    let cartItems = document.getElementById("cart-items");

    let cartCount = document.getElementById("cart-count");

    let totalElement = document.getElementById("total");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(item, index) {

        total += item.price;

        let div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <span>${item.name} - ₹${item.price.toLocaleString("en-IN")}</span>
            <button onclick="removeItem(${index})">Remove</button>
        `;

        cartItems.appendChild(div);

    });

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is currently empty.</p>";
    }

    cartCount.innerText = cart.length;

    totalElement.innerText = total.toLocaleString("en-IN");

}


function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


function clearCart() {

    if (cart.length === 0) {
        return;
    }

    cart = [];

    updateCart();

}