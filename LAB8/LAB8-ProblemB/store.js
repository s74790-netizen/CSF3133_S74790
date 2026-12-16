// TechZone Gadget Store - Cart & Toast Interactivity

document.addEventListener("DOMContentLoaded", () => {
  const cart = [];

  const cartCountEl = document.getElementById("cart-count");
  const cartItemsListEl = document.getElementById("cart-items-list");
  const cartTotalEl = document.getElementById("cart-total");
  const clearCartBtn = document.getElementById("clear-cart-btn");
  const toastEl = document.getElementById("cartToast");
  const toastMessageEl = document.getElementById("cart-toast-message");
  const cartToast = new bootstrap.Toast(toastEl, { delay: 2500 });

  function renderCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountEl.textContent = totalItems;

    if (cart.length === 0) {
      cartItemsListEl.innerHTML =
        '<li class="list-group-item text-muted text-center">Your cart is empty.</li>';
      cartTotalEl.textContent = "RM 0.00";
      return;
    }

    let total = 0;
    cartItemsListEl.innerHTML = "";

    cart.forEach((item) => {
      const subtotal = item.price * item.qty;
      total += subtotal;

      const li = document.createElement("li");
      li.className =
        "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `
        <div>
          <span class="fw-semibold">${item.name}</span>
          <small class="text-muted d-block">RM ${item.price.toFixed(2)} &times; ${item.qty}</small>
        </div>
        <span class="fw-bold">RM ${subtotal.toFixed(2)}</span>
      `;
      cartItemsListEl.appendChild(li);
    });

    cartTotalEl.textContent = `RM ${total.toFixed(2)}`;
  }

  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.dataset.name;
      const price = parseFloat(button.dataset.price);

      const existing = cart.find((item) => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      renderCart();

      toastMessageEl.textContent = `"${name}" added to your cart.`;
      cartToast.show();
    });
  });

  clearCartBtn.addEventListener("click", () => {
    cart.length = 0;
    renderCart();
  });

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      toastMessageEl.textContent = "Thank you! Your message has been sent.";
      cartToast.show();
      contactForm.reset();
    });
  }
});
