/**
 * ICE BEAR - Heladería Virtual
 * Lógica interactiva: Tooltips, Popovers, Carrito de Compras, Filtros y Pedidos Especiales
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Inicializar TODOS los Tooltips de Bootstrap 5
  const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  [...tooltipTriggerList].forEach(el => new bootstrap.Tooltip(el));

  // 2. Inicializar TODOS los Popovers de Bootstrap 5
  const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
  [...popoverTriggerList].forEach(el => new bootstrap.Popover(el, {
    html: true,
    trigger: el.getAttribute('data-bs-trigger') || 'click focus'
  }));

  // 3. Sistema de Carrito de Compras Persistente (localStorage)
  const CART_KEY = 'icebear_cart_v1';

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCartUI();
  }

  function addToCart(name, price, category = 'Paleta') {
    const cart = getCart();
    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name, price: Number(price), category, qty: 1 });
    }
    saveCart(cart);
    showToast(`¡${name} se agregó a tu carrito!`);
  }

  function updateQty(index, delta) {
    const cart = getCart();
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveCart(cart);
  }

  function clearCart() {
    localStorage.removeItem(CART_KEY);
    renderCartUI();
  }

  function renderCartUI() {
    const cart = getCart();
    const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

    // Actualizar badges del carrito en navbar
    document.querySelectorAll('.cart-count-badge').forEach(badge => {
      badge.textContent = totalCount;
      badge.style.display = totalCount > 0 ? 'inline-block' : 'none';
    });

    // Renderizar cuerpo del Offcanvas del carrito
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartSubtotalEl = document.getElementById('cartSubtotal');
    const cartDiscountEl = document.getElementById('cartDiscount');
    const cartTotalEl = document.getElementById('cartTotal');

    if (cartItemsContainer) {
      if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
          <div class="text-center py-5 text-muted">
            <i class="bi bi-cart-x display-3 text-primary opacity-50"></i>
            <p class="mt-3 fw-semibold">Tu carrito está vacío</p>
            <p class="small">¡Explora nuestras paletas frutales, helados cremosos y promociones!</p>
            <a href="productos.html" class="btn btn-icebear btn-sm px-4 mt-2">Ver Catálogo</a>
          </div>
        `;
      } else {
        cartItemsContainer.innerHTML = cart.map((item, idx) => `
          <div class="d-flex align-items-center justify-content-between border-bottom py-3">
            <div>
              <h6 class="mb-0 fw-bold text-dark">${item.name}</h6>
              <small class="text-muted">$${item.price} MXN c/u · ${item.category}</small>
            </div>
            <div class="d-flex align-items-center gap-2">
              <button class="btn btn-sm btn-outline-secondary rounded-circle px-2 py-0 btn-qty" data-idx="${idx}" data-delta="-1" aria-label="Disminuir">−</button>
              <span class="fw-bold px-1">${item.qty}</span>
              <button class="btn btn-sm btn-outline-primary rounded-circle px-2 py-0 btn-qty" data-idx="${idx}" data-delta="1" aria-label="Aumentar">+</button>
              <span class="fw-bold text-primary ms-2" style="min-width:62px;text-align:right;">$${item.price * item.qty}</span>
            </div>
          </div>
        `).join('');

        // Asignar eventos a botones + y -
        cartItemsContainer.querySelectorAll('.btn-qty').forEach(btn => {
          btn.addEventListener('click', () => {
            updateQty(Number(btn.dataset.idx), Number(btn.dataset.delta));
          });
        });
      }
    }

    // Cálculo automático de promoción 2x1 / 3x2 en paletas si lleva 3 o más artículos
    let discount = 0;
    if (totalCount >= 3) {
      const minPrice = Math.min(...cart.map(i => i.price));
      discount = minPrice;
    }

    if (cartSubtotalEl) cartSubtotalEl.textContent = `$${subtotal} MXN`;
    if (cartDiscountEl) cartDiscountEl.textContent = discount > 0 ? `-$${discount} MXN (Promo 3x2)` : '$0 MXN';
    if (cartTotalEl) cartTotalEl.textContent = `$${Math.max(0, subtotal - discount)} MXN`;
  }

  // Toast de notificación visual al agregar producto
  function showToast(message) {
    let toastContainer = document.getElementById('icebearToastContainer');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.id = 'icebearToastContainer';
      toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
      toastContainer.style.zIndex = '1080';
      document.body.appendChild(toastContainer);
    }

    const toastEl = document.createElement('div');
    toastEl.className = 'toast align-items-center text-bg-primary border-0 shadow-lg';
    toastEl.setAttribute('role', 'alert');
    toastEl.innerHTML = `
      <div class="d-flex">
        <div class="toast-body fw-semibold">
          <i class="bi bi-check-circle-fill me-2"></i>${message}
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Cerrar"></button>
      </div>
    `;
    toastContainer.appendChild(toastEl);
    const toast = new bootstrap.Toast(toastEl, { delay: 2400 });
    toast.show();
    toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());
  }

  // Vincular todos los botones de "Comprar" o "Agregar" en cualquier página
  document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const name = btn.dataset.name || 'Producto ICE BEAR';
      const price = btn.dataset.price || 30;
      const category = btn.dataset.category || 'Heladería';
      addToCart(name, price, category);
    });
  });

  // Botón vaciar carrito
  const btnClearCart = document.getElementById('btnClearCart');
  if (btnClearCart) {
    btnClearCart.addEventListener('click', () => {
      clearCart();
      showToast('Carrito vaciado correctamente.');
    });
  }

  // Botón finalizar compra desde el carrito
  const btnCheckoutCart = document.getElementById('btnCheckoutCart');
  if (btnCheckoutCart) {
    btnCheckoutCart.addEventListener('click', () => {
      const cart = getCart();
      if (cart.length === 0) {
        showToast('Agrega al menos un producto antes de finalizar.');
        return;
      }
      clearCart();
      const offcanvasEl = document.getElementById('cartOffcanvas');
      if (offcanvasEl) {
        const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvasEl);
        if (bsOffcanvas) bsOffcanvas.hide();
      }
      const orderSuccessModal = document.getElementById('orderSuccessModal');
      if (orderSuccessModal) {
        const modal = new bootstrap.Modal(orderSuccessModal);
        modal.show();
      }
    });
  }

  // 4. Filtro de Categorías en productos.html (<aside> .list-group)
  const categoryItems = document.querySelectorAll('#categoryFilterList .list-group-item');
  const productCards = document.querySelectorAll('.product-item-col');

  if (categoryItems.length > 0 && productCards.length > 0) {
    categoryItems.forEach(item => {
      item.addEventListener('click', () => {
        categoryItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        const selectedCat = item.dataset.filter;
        productCards.forEach(card => {
          const cardCat = card.dataset.category;
          if (selectedCat === 'todas' || cardCat === selectedCat) {
            card.classList.remove('d-none');
          } else {
            card.classList.add('d-none');
          }
        });
      });
    });
  }

  // 5. Formulario de Pedido Especial en contacto.html
  const pedidoForm = document.getElementById('formPedidoEspecial');
  if (pedidoForm) {
    pedidoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!pedidoForm.checkValidity()) {
        e.stopPropagation();
        pedidoForm.classList.add('was-validated');
        return;
      }

      const nombre = document.getElementById('inputNombre').value.trim();
      const cantidad = document.getElementById('selectCantidad').value;
      const fecha = document.getElementById('inputFecha').value;
      const tipos = [...document.querySelectorAll('input[name="tipoPaleta"]:checked')].map(c => c.value);

      const summaryEl = document.getElementById('pedidoResumenTexto');
      if (summaryEl) {
        summaryEl.innerHTML = `
          <strong>Cliente:</strong> ${nombre}<br>
          <strong>Cantidad solicitada:</strong> ${cantidad}<br>
          <strong>Fecha del evento:</strong> ${fecha}<br>
          <strong>Tipos elegidos:</strong> ${tipos.length ? tipos.join(', ') : 'Surtido clásico'}
        `;
      }

      const confirmModal = new bootstrap.Modal(document.getElementById('pedidoConfirmModal'));
      confirmModal.show();
      pedidoForm.reset();
      pedidoForm.classList.remove('was-validated');
    });
  }

  // Render inicial del carrito
  renderCartUI();
});
