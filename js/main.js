// Cart State Management
function getCart() {
  return JSON.parse(localStorage.getItem('smooth_scorpion_cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('smooth_scorpion_cart', JSON.stringify(cart));
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
  });
}

function addToCart(id, title, price, imageSrc, selectId) {
  const sizeSelect = document.getElementById(selectId);
  const size = sizeSelect ? sizeSelect.value : 'OS';
  
  const cart = getCart();
  const existingItem = cart.find(item => item.id === id && item.size === size);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id, title, price, imageSrc, size, quantity: 1 });
  }
  
  saveCart(cart);
  updateCartCount();
  alert(`${title} (Size: ${size}) added to cart!`);
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  updateCartCount();
  renderCart();
}

function renderCart() {
  const cartContainer = document.getElementById('cart-container');
  if (!cartContainer) return;

  const cart = getCart();
  if (cart.length === 0) {
    cartContainer.style.textAlign = 'center';
    cartContainer.innerHTML = `
      <h3 style="color: var(--color-text-muted); margin-bottom: 2rem;">Your cart is currently empty.</h3>
      <p style="margin-bottom: 2.5rem; font-size: 1.15rem;">Explore our premium gear to find exactly what you need for the slopes.</p>
      <a href="products.html" class="btn btn-primary" style="font-size: 1.25rem;">Continue Shopping</a>
    `;
    return;
  }

  cartContainer.style.textAlign = 'left';
  let html = `<div style="display: flex; flex-direction: column; gap: 1.5rem;">`;
  let total = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    html += `
      <div style="display: flex; gap: 1.5rem; border-bottom: 1px solid #333; padding-bottom: 1.5rem; align-items: center; justify-content: space-between;">
        <div style="display: flex; gap: 1.5rem; align-items: center;">
          <img src="${item.imageSrc}" alt="${item.title}" style="width: 100px; height: 100px; object-fit: cover; border-radius: 8px;">
          <div>
            <h4 style="margin-bottom: 0.25rem; font-size: 1.25rem;">${item.title}</h4>
            <p style="color: var(--color-text-muted); margin-bottom: 0;">Size: <strong style="color: #fff;">${item.size}</strong></p>
            <p style="color: var(--color-text-muted); margin-bottom: 0;">Qty: ${item.quantity}</p>
          </div>
        </div>
        <div style="text-align: right;">
          <p style="font-size: 1.25rem; font-weight: bold; color: var(--color-primary);">$${itemTotal.toFixed(2)}</p>
          <button onclick="removeFromCart(${index})" style="background: none; border: none; color: #ff3333; cursor: pointer; text-decoration: underline; margin-top: 0.5rem; font-size: 1rem;">Remove</button>
        </div>
      </div>
    `;
  });

  html += `
      <div style="text-align: right; margin-top: 2rem;">
        <h3 style="font-size: 1.75rem; margin-bottom: 1.5rem;">Total: <span style="color: var(--color-primary);">$${total.toFixed(2)}</span></h3>
        <button onclick="alert('Checkout functionality coming soon!')" class="btn btn-primary" style="font-size: 1.25rem;">Proceed to Checkout</button>
      </div>
    </div>
  `;

  cartContainer.innerHTML = html;
}

// Simple form submission handlers and init
document.addEventListener('DOMContentLoaded', () => {
  const quickForm = document.getElementById('quick-contact-form');
  const fullForm = document.getElementById('full-contact-form');

  if (quickForm) {
    quickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you! We will get back to you soon.');
      quickForm.reset();
    });
  }

  if (fullForm) {
    fullForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for reaching out! A representative will contact you shortly.');
      fullForm.reset();
    });
  }
  
  // Initialize cart state
  updateCartCount();
  renderCart();
});
