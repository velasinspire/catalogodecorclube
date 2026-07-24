// ================================================
// cart.js — Carrinho com preço único por produto
// ================================================

const cart = {};

function addToCart() {
  const p = products.find(x => x.id === modalProductId);
  if (!p) return;

  const key = `${p.id}`;
  if (cart[key]) {
    cart[key].quantity += modalQty;
  } else {
    cart[key] = { product: p, quantity: modalQty };
  }

  document.getElementById('product-modal-overlay').classList.remove('open');
  document.body.style.overflow = '';

  showToast(`"${p.name}" adicionado ao pedido!`);
  animateBadge();
  renderCart();
}

function changeCartQty(key, delta) {
  if (!cart[key]) return;
  const product = cart[key].product;
  const newQty = cart[key].quantity + delta;

  if (newQty <= 0) {
    if (confirm(`Deseja remover "${product.name}" do pedido?`)) {
      delete cart[key];
    }
  } else {
    cart[key].quantity = newQty;
  }
  renderCart();
}

function setCartQtyFromInput(key, value) {
  if (!cart[key]) return;
  const product = cart[key].product;
  let newQty = parseInt(value, 10);

  if (isNaN(newQty) || newQty <= 0) {
    if (confirm(`Deseja remover "${product.name}" do pedido?`)) {
      delete cart[key];
    }
  } else {
    cart[key].quantity = newQty;
  }
  renderCart();
}

function removeFromCart(key) {
  delete cart[key];
  renderCart();
}

function calcTotal() {
  return Object.values(cart).reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
}

// ——— RENDERIZAR CARRINHO ———
function renderCart() {
  const container = document.getElementById('cart-items');
  const totalEl    = document.getElementById('cart-total');
  const badge      = document.getElementById('fab-badge');
  const btnWa      = document.getElementById('btn-whatsapp-cart');

  const entries    = Object.entries(cart);
  const totalItems = Object.values(cart).reduce((s, e) => s + e.quantity, 0);
  badge.textContent = totalItems;

  if (entries.length === 0) {
    container.innerHTML = '<p class="cart-empty">Nenhum produto adicionado ainda.</p>';
    totalEl.textContent = 'R$ 0,00';
    btnWa.disabled = true;
    return;
  }

  container.innerHTML = '';
  const grandTotal = calcTotal();

  entries.forEach(([key, entry]) => {
    const { product, quantity } = entry;
    const subtotal = product.price * quantity;

    const item = document.createElement('div');
    item.className = 'cart-item';

    item.innerHTML = `
      <div class="cart-item-header">
        <span class="cart-item-name">${product.name}</span>
        <button class="cart-item-remove" onclick="removeFromCart('${key}')" aria-label="Remover">✕</button>
      </div>
      <div class="cart-item-sub">Cód. ${product.code} · ${formatCurrency(product.price)}/un</div>
      <div class="cart-item-footer">
        <div class="cart-item-qty-ctrl">
          <button class="cart-item-qty-btn" onclick="changeCartQty('${key}', -1)">−</button>
          <input type="number" class="cart-item-qty-val cart-item-qty-input" value="${quantity}" min="1" inputmode="numeric"
                 onfocus="this.select()" onkeydown="if(event.key==='Enter') this.blur()"
                 onchange="setCartQtyFromInput('${key}', this.value)" />
          <button class="cart-item-qty-btn" onclick="changeCartQty('${key}', 1)">+</button>
        </div>
        <span class="cart-item-price">${formatCurrency(subtotal)}</span>
      </div>
    `;
    container.appendChild(item);
  });

  totalEl.textContent = formatCurrency(grandTotal);
  btnWa.disabled = false;
}

function openCart() {
  document.getElementById('cart-panel').classList.add('open');
  document.getElementById('overlay').classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cart-panel').classList.remove('open');
  document.getElementById('overlay').classList.remove('visible');
  document.body.style.overflow = '';
}
