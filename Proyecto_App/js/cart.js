// Lógica del carrito de compras

class CartManager {
  constructor() {
    this.cartKey = 'handami_cart';
    this.items = this.loadCart();
    this.updateCountBadge();
  }

  loadCart() {
    const saved = localStorage.getItem(this.cartKey);
    return saved ? JSON.parse(saved) : [];
  }

  saveCart() {
    localStorage.setItem(this.cartKey, JSON.stringify(this.items));
    this.updateCountBadge();
  }

  addItem(product, quantity = 1) {
    const existingItem = this.items.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += parseInt(quantity);
    } else {
      this.items.push({
        ...product,
        quantity: parseInt(quantity)
      });
    }
    
    this.saveCart();
    this.showToast('¡Producto agregado al carrito!');
  }

  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.saveCart();
  }

  updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) return;
    
    const item = this.items.find(item => item.id === productId);
    if (item) {
      item.quantity = parseInt(newQuantity);
      this.saveCart();
    }
  }

  getTotalItems() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  getSubtotal() {
    return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  updateCountBadge() {
    const badge = document.getElementById('cart-count-badge');
    if (badge) {
      badge.textContent = this.getTotalItems();
    }
  }

  showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    container.appendChild(toast);
    
    // Forzar reflow para la transición
    setTimeout(() => {
      toast.classList.add('show');
    }, 10);

    // Ocultar y remover
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 3000);
  }
}

// Instancia global
window.cartManager = new CartManager();
