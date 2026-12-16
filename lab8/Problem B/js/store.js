const cartCount = document.querySelector("#cartCount");
const cartButton = document.querySelector("#cartButton");
const cartItems = document.querySelector("#cartItems");
const cartTotal = document.querySelector("#cartTotal");
const cartToast = bootstrap.Toast.getOrCreateInstance(
    document.querySelector("#cartToast")
);
const cartToastMessage = document.querySelector("#cartToastMessage");
const cart = [];

function formatPrice(price) {
    return `RM ${price.toFixed(2)}`;
}

function renderCart() {
    cartCount.textContent = String(cart.length);
    cartButton.setAttribute(
        "aria-label",
        `Shopping cart, ${cart.length} ${cart.length === 1 ? "item" : "items"}`
    );

    cartItems.replaceChildren();
    if (cart.length === 0) {
        const emptyMessage = document.createElement("li");
        emptyMessage.className = "list-group-item text-muted";
        emptyMessage.textContent = "Your cart is empty.";
        cartItems.append(emptyMessage);
    } else {
        cart.forEach((item) => {
            const row = document.createElement("li");
            row.className = "list-group-item";

            const name = document.createElement("span");
            name.textContent = item.name;

            const price = document.createElement("strong");
            price.textContent = formatPrice(item.price);

            row.append(name, price);
            cartItems.append(row);
        });
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotal.textContent = formatPrice(total);
}

document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
        const card = button.closest(".card");
        const name = card.querySelector(".card-title").textContent.trim();
        const price = Number(button.dataset.price);

        if (!Number.isFinite(price) || price < 0) {
            throw new Error(`Invalid product price for ${name}.`);
        }

        cart.push({ name, price });
        renderCart();
        cartToastMessage.textContent = `${name} added to your cart.`;
        cartToast.show();
    });
});