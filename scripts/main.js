// ================================================
// main.js — Inicialização e event listeners globais
// ================================================

let WHATSAPP_NUMBER = '';
let IMAGE_BASE_PATH = '';
let products = [];

// ——— REGISTRAR EVENT LISTENERS ———
document.addEventListener('DOMContentLoaded', () => {

  document.getElementById('btn-header-wa')
    .addEventListener('click', openWhatsApp);

  document.getElementById('btn-whatsapp-cart')
    .addEventListener('click', openWhatsApp);

  document.getElementById('cart-close')
    .addEventListener('click', closeCart);

  document.getElementById('overlay')
    .addEventListener('click', closeCart);

  document.getElementById('fab-cart')
    .addEventListener('click', openCart);

  document.getElementById('product-modal-overlay')
    .addEventListener('click', closeProductModal);

  document.querySelector('.modal-close')
    .addEventListener('click', () => closeProductModal());

  document.getElementById('modal-qty-dec')
    .addEventListener('click', () => changeModalQty(-1));
  document.getElementById('modal-qty-inc')
    .addEventListener('click', () => changeModalQty(1));
  document.getElementById('modal-qty-val')
    .addEventListener('change', setModalQtyFromInput);

  document.getElementById('btn-add-modal')
    .addEventListener('click', addToCart);

  document.getElementById('img-modal')
    .addEventListener('click', closeImgModal);
  document.querySelector('.img-modal-close')
    .addEventListener('click', closeImgModal);
});

// ——— CARREGAR DADOS E INICIALIZAR ———
Promise.all([
  fetch('data/config.json').then(r => r.json()),
  fetch('data/products.json').then(r => r.json()),
])
  .then(([config, data]) => {
    WHATSAPP_NUMBER = config.whatsappNumber;
    IMAGE_BASE_PATH = config.imageBasePath;

    if (config.catalogTitle) {
      const el = document.getElementById('brand-name');
      if (el) el.textContent = config.catalogTitle;
      const footerEl = document.getElementById('footer-brand');
      if (footerEl) footerEl.textContent = `${config.catalogTitle} · ${config.catalogSubtitle || ''}`.trim();
    }
    if (config.catalogSubtitle) {
      const el = document.getElementById('brand-eyebrow');
      if (el) el.textContent = config.catalogSubtitle;
    }
    if (config.heroDesc) {
      const el = document.getElementById('hero-desc');
      if (el) el.textContent = config.heroDesc;
    }

    products = data;
    renderProducts();
    renderCart();
  })
  .catch((err) => {
    console.error('Erro ao carregar arquivos:', err);
    document.getElementById('products-grid').innerHTML =
      '<p style="text-align:center;color:var(--ink-soft);padding:40px 20px">Erro ao carregar os arquivos. Verifique se config.json e products.json estão na pasta data/.</p>';
  });
