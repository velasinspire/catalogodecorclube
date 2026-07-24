// ================================================
// whatsapp.js — Geração da mensagem e abertura do link
// ================================================

function openWhatsApp(event) {
  event.preventDefault();

  const entries = Object.values(cart);

  if (entries.length === 0) {
    const text = 'Olá! Gostaria de saber mais sobre os produtos do Catálogo Clube Inspire 🌿';
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
    return;
  }

  const total = calcTotal();

  const lines = [
    `*Olá! Gostaria de fazer um pedido — Clube Inspire* 🌿\n`,
  ];

  entries.forEach(({ product, quantity }) => {
    const subtotal = product.price * quantity;
    lines.push(
      `• *${product.name}* (Cód. ${product.code}) — ${quantity}un × ${formatCurrency(product.price)} = ${formatCurrency(subtotal)}`
    );
  });

  lines.push(`\n*Total estimado: ${formatCurrency(total)}*`);
  lines.push('\nPode confirmar disponibilidade e forma de pagamento?');

  const message = lines.join('\n');
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
}
