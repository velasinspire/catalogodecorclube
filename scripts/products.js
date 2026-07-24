// ================================================
// products.js — Renderização dos cards e modal de produto
// (preço único por item, sem faixas de quantidade nem fragrâncias)
// ================================================

function renderProducts() {
  const grid = document.getElementById('products-grid');
  grid.innerHTML = '';

  products.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = `${i * 0.05}s`;
    card.onclick = () => openProductModal(p.id);

    const imgSrc = IMAGE_BASE_PATH + p.image;

    card.innerHTML = `
      <div class="card-image-wrap">
        <img src="${imgSrc}" alt="${p.name}" loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1602523961358-f9f03dd557db?w=600&q=80'" />
      </div>
      <div class="card-body">
        <span class="card-code">Cód. ${p.code}</span>
        <h3 class="card-name">${p.name}</h3>
        <div class="card-price-row">
          <span class="card-price-label">Valor un.</span>
          <span class="card-price-value">${formatCurrency(p.price)}</span>
        </div>
        <button class="btn-open-modal">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="14" height="14">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Adicionar ao pedido
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ================================================
// ESTADO DO MODAL
// ================================================
let modalProductId = null;
let modalQty        = 1;

function renderModalImage(product) {
  const src = IMAGE_BASE_PATH + product.image;
  const track = document.getElementById('modal-gallery-track');
  track.innerHTML = `
    <button class="modal-gallery-slide" type="button"
            onclick="openImgModal('${src}', '${product.name.replace(/'/g, "\\'")}')"
            aria-label="Ampliar foto">
      <img src="${src}" alt="${product.name}" loading="eager"
           onerror="this.src='https://images.unsplash.com/photo-1602523961358-f9f03dd557db?w=600&q=80'" />
    </button>
  `;
}

// ——— ABRIR MODAL ———
function openProductModal(productId) {
  const p = products.find(x => x.id === productId);
  if (!p) return;

  modalProductId = productId;
  modalQty = p.minQty || 1;

  renderModalImage(p);
  document.getElementById('modal-code').textContent = `Cód. ${p.code}`;
  document.getElementById('modal-name').textContent = p.name;
  document.getElementById('modal-price-value').textContent = formatCurrency(p.price);
  document.getElementById('modal-qty-val').value = modalQty;

  updateModalSubtotal(p);

  document.getElementById('product-modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeProductModal(event) {
  if (event && event.target !== document.getElementById('product-modal-overlay')) return;
  document.getElementById('product-modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
  modalProductId = null;
}

function updateModalSubtotal(product) {
  const el = document.getElementById('modal-subtotal');
  const subtotal = product.price * modalQty;
  el.textContent = `Subtotal: ${formatCurrency(subtotal)}`;
}

function changeModalQty(delta) {
  const p = products.find(x => x.id === modalProductId);
  if (!p) return;
  const minQty = p.minQty || 1;
  const newQty = modalQty + delta;
  if (newQty < minQty) return;
  modalQty = newQty;
  document.getElementById('modal-qty-val').value = modalQty;
  updateModalSubtotal(p);
}

function setModalQtyFromInput() {
  const p = products.find(x => x.id === modalProductId);
  if (!p) return;
  const qtyVal = document.getElementById('modal-qty-val');
  const minQty = p.minQty || 1;
  let value = parseInt(qtyVal.value, 10);
  if (isNaN(value) || value < minQty) value = minQty;
  modalQty = value;
  qtyVal.value = modalQty;
  updateModalSubtotal(p);
}
