// src/js/app.js

// Estado del carrito (se inicializa vacío, luego lo cargaremos de localStorage)
let cart = [];

// Referencias a elementos del DOM
const productList = document.getElementById('product-list');
const cartItemsContainer = document.getElementById('cart-items');
const subtotalSpan = document.getElementById('subtotal');
const clearCartBtn = document.getElementById('clear-cart');
// Nuevas referencias para el modal
const cartToggle = document.getElementById('cart-toggle');
const cartModal = document.getElementById('cart-modal');
const closeBtn = document.querySelector('.close');
const cartCountSpan = document.getElementById('cart-count');

// ---- Funciones de almacenamiento ----
const loadCartFromStorage = () => {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
        try {
            cart = JSON.parse(storedCart);
        } catch (e) {
            cart = [];
        }
    } else {
        cart = [];
    }
    renderCart();
};

const saveCartToStorage = () => {
    localStorage.setItem('cart', JSON.stringify(cart));
};

// ---- Funciones de renderizado ----
const renderCatalog = () => {
    productList.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price.toFixed(2)}</p>
            <button class="add-to-cart" data-id="${product.id}">Agregar al carrito</button>
        `;
        productList.appendChild(card);
    });
};

const renderCart = () => {
    // Renderizar items del carrito
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-message">El carrito está vacío</p>';
        subtotalSpan.textContent = '0.00';
    } else {
        let html = '';
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            html += `
                <div class="cart-item" data-id="${item.id}">
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toFixed(2)} c/u</div>
                    </div>
                    <div class="cart-item-quantity">
                        <button class="decrease-qty" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="increase-qty" data-id="${item.id}">+</button>
                    </div>
                    <div class="cart-item-total">$${itemTotal.toFixed(2)}</div>
                    <button class="remove-item" data-id="${item.id}">Eliminar</button>
                </div>
            `;
        });
        cartItemsContainer.innerHTML = html;
        subtotalSpan.textContent = calculateSubtotal(cart).toFixed(2);
    }

    // Actualizar contador de artículos (suma total de cantidades)
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountSpan.textContent = totalItems;

    // Guardar en localStorage
    saveCartToStorage();
};

// ---- Manejadores de acciones ----
const handleAddToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart = addToCart(cart, product);
        renderCart();
    }
};

const handleRemoveFromCart = (productId) => {
    cart = removeFromCart(cart, productId);
    renderCart();
};

const handleQuantityChange = (productId, delta) => {
    const item = cart.find(i => i.id === productId);
    if (item) {
        const newQuantity = item.quantity + delta;
        cart = updateQuantity(cart, productId, newQuantity);
        renderCart();
    }
};

const handleClearCart = () => {
    cart = clearCart();
    renderCart();
};

// ---- Event listeners ----
productList.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-to-cart')) {
        const id = Number(e.target.dataset.id);
        handleAddToCart(id);
    }
});

cartItemsContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-item')) {
        const id = Number(e.target.dataset.id);
        handleRemoveFromCart(id);
    }
    if (e.target.classList.contains('increase-qty')) {
        const id = Number(e.target.dataset.id);
        handleQuantityChange(id, 1);
    }
    if (e.target.classList.contains('decrease-qty')) {
        const id = Number(e.target.dataset.id);
        handleQuantityChange(id, -1);
    }
    
});

// Abrir modal al hacer clic en el botón
cartToggle.addEventListener('click', () => {
    cartModal.style.display = 'block';
});

// Cerrar modal al hacer clic en la X
closeBtn.addEventListener('click', () => {
    cartModal.style.display = 'none';
});

// Cerrar modal al hacer clic fuera del contenido
window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.style.display = 'none';
    }
});

clearCartBtn.addEventListener('click', handleClearCart);

// ---- Inicialización ----
loadCartFromStorage();
renderCatalog();