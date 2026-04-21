// Funciones principales de la UI

document.addEventListener('DOMContentLoaded', () => {
  // === TIENDA ===
  const grid = document.getElementById('products-grid');
  
  if (grid) {
    renderProducts(window.products);

    // Filtros
    const categoryFilter = document.getElementById('filter-category');
    const sortFilter = document.getElementById('filter-sort');
    const searchInput = document.getElementById('search-product');

    const applyFilters = () => {
      let filtered = [...window.products];
      
      // Categoría
      const cat = categoryFilter.value;
      if (cat !== 'all') {
        filtered = filtered.filter(p => p.category === cat);
      }
      
      // Búsqueda
      const term = searchInput.value.toLowerCase();
      if (term) {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(term));
      }
      
      // Ordenar
      const sort = sortFilter.value;
      if (sort === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (sort === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
      }
      
      renderProducts(filtered);
    };

    if (categoryFilter) categoryFilter.addEventListener('change', applyFilters);
    if (sortFilter) sortFilter.addEventListener('change', applyFilters);
    if (searchInput) searchInput.addEventListener('input', applyFilters);
  }

  // === PRODUCTO INDIVIDUAL ===
  const detailContainer = document.getElementById('product-detail-container');
  if (detailContainer) {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    const product = window.products.find(p => p.id === productId);
    
    if (product) {
      renderProductDetail(product);
    } else {
      detailContainer.innerHTML = '<h2>Producto no encontrado</h2><a href="tienda.html" class="btn-primary">Volver a la tienda</a>';
    }
  }

  // === CARRITO ===
  const cartContainer = document.getElementById('cart-items-container');
  if (cartContainer) {
    renderCart();
  }
});

// Renderizar grilla de productos
function renderProducts(productsToRender) {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  if (productsToRender.length === 0) {
    grid.innerHTML = '<p>No se encontraron productos.</p>';
    return;
  }

  productsToRender.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.onclick = (e) => {
      if (!e.target.closest('.btn-add-cart')) {
        window.location.href = `producto.html?id=${product.id}`;
      }
    };
    
    card.innerHTML = `
      <div class="product-img-wrapper">
        <img src="${product.image}" alt="${product.name}" class="product-img">
      </div>
      <div class="product-category">${product.category}</div>
      <h3 class="product-name">${product.name}</h3>
      <div class="product-footer">
        <span class="product-price">${window.formatPrice(product.price)}</span>
        <button class="btn-add-cart" aria-label="Agregar al carrito" onclick="window.cartManager.addItem(window.products.find(p => p.id === ${product.id}))">
          +
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Renderizar detalle de producto
function renderProductDetail(product) {
  document.title = `Handami Dental | ${product.name}`;
  
  const container = document.getElementById('product-detail-container');
  container.innerHTML = `
    <div class="detail-img-wrapper">
      <img src="${product.image}" alt="${product.name}" class="detail-img">
    </div>
    <div class="detail-info">
      <div class="detail-category">${product.category}</div>
      <h1 class="detail-title">${product.name}</h1>
      <div class="detail-price">${window.formatPrice(product.price)}</div>
      <p class="detail-desc">${product.description}</p>
      
      <div class="detail-actions">
        <div class="qty-selector">
          <button class="qty-btn" onclick="updateQty(-1)">-</button>
          <input type="number" id="detail-qty" class="qty-input" value="1" min="1" readonly>
          <button class="qty-btn" onclick="updateQty(1)">+</button>
        </div>
        <button class="btn-primary" onclick="addToCartFromDetail(${product.id})">Agregar al carrito</button>
      </div>
    </div>
  `;
}

// Funciones helpers para el detalle
window.updateQty = function(change) {
  const input = document.getElementById('detail-qty');
  let current = parseInt(input.value);
  const newVal = current + change;
  if (newVal >= 1) {
    input.value = newVal;
  }
};

window.addToCartFromDetail = function(productId) {
  const qty = document.getElementById('detail-qty').value;
  const product = window.products.find(p => p.id === productId);
  window.cartManager.addItem(product, qty);
};

// Renderizar carrito
function renderCart() {
  const container = document.getElementById('cart-items-container');
  const summaryTotal = document.getElementById('cart-summary-total');
  const items = window.cartManager.items;
  
  if (items.length === 0) {
    container.innerHTML = '<p>Tu carrito está vacío. <a href="tienda.html" style="text-decoration:underline">Ir a la tienda</a></p>';
    if(summaryTotal) summaryTotal.textContent = window.formatPrice(0);
    return;
  }

  container.innerHTML = '';
  
  items.forEach(item => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-title">${item.name}</div>
      <div class="cart-item-price">${window.formatPrice(item.price)}</div>
      <div class="qty-selector" style="height:40px; width:fit-content;">
        <button class="qty-btn" onclick="updateCartItemQty(${item.id}, -1)">-</button>
        <input type="number" class="qty-input" style="width:40px;" value="${item.quantity}" readonly>
        <button class="qty-btn" onclick="updateCartItemQty(${item.id}, 1)">+</button>
      </div>
      <button class="btn-remove" onclick="removeCartItem(${item.id})">Eliminar</button>
    `;
    container.appendChild(el);
  });

  if (summaryTotal) {
    summaryTotal.textContent = window.formatPrice(window.cartManager.getSubtotal());
  }
}

// Helpers carrito UI
window.updateCartItemQty = function(productId, change) {
  const item = window.cartManager.items.find(i => i.id === productId);
  if (item) {
    const newQty = item.quantity + change;
    if (newQty >= 1) {
      window.cartManager.updateQuantity(productId, newQty);
      renderCart();
    }
  }
};

window.removeCartItem = function(productId) {
  window.cartManager.removeItem(productId);
  renderCart();
};

window.processCheckout = function() {
  if (window.cartManager.items.length === 0) {
    alert("Tu carrito está vacío.");
    return;
  }
  alert("¡Gracias por tu pedido en Handami Dental! Te contactaremos pronto para el pago y envío.");
  localStorage.removeItem(window.cartManager.cartKey);
  window.location.href = "index.html";
};
