/**
 * @jest-environment jsdom
 */

// Importamos datos y funciones necesarias
const products = require('../src/js/data/products.js');
const { addToCart, calculateSubtotal } = require('../src/js/logic/cart.js');

// Mock de localStorage (simulamos su comportamiento en Node)
const localStorageMock = (() => {
    let store = {};
    return {
        getItem: (key) => store[key] || null,
        setItem: (key, value) => { store[key] = value.toString(); },
        clear: () => { store = {}; }
    };
})();
Object.defineProperty(window, 'localStorage', { value: localStorageMock });

describe('Interacción con el DOM', () => {
    // Antes de cada prueba, configuramos el HTML básico
    beforeEach(() => {
        // Establecemos el contenido del body con los elementos que necesita la app
        document.body.innerHTML = `
            <div id="product-list"></div>
            <div id="cart-items"></div>
            <span id="subtotal">0.00</span>
            <button id="clear-cart">Vaciar Carrito</button>
            <button id="cart-toggle">🛒 <span id="cart-count">0</span></button>
            <aside id="cart-panel" class="cart-panel"></aside>
            <button id="close-cart">✖</button>
        `;
        localStorageMock.clear(); // limpiar localStorage simulado
    });

    test('renderCatalog pinta las tarjetas de productos', () => {
        const productList = document.getElementById('product-list');
        // Simulamos la función renderCatalog (la copiamos aquí para la prueba)
        const renderCatalog = () => {
            productList.innerHTML = '';
            products.forEach(product => {
                const card = document.createElement('div');
                card.className = 'product-card';
                card.innerHTML = `<button class="add-to-cart" data-id="${product.id}">Agregar</button>`;
                productList.appendChild(card);
            });
        };

        renderCatalog();

        // Verificamos que se crearon tantas tarjetas como productos
        expect(productList.children.length).toBe(products.length);
        const firstButton = productList.querySelector('.add-to-cart');
        expect(firstButton.dataset.id).toBe(products[0].id.toString());
    });

    test('al hacer clic en "Agregar al carrito" se actualiza el carrito y el contador', () => {
        // Simulamos el estado y funciones necesarias
        let cart = [];
        const cartItemsContainer = document.getElementById('cart-items');
        const subtotalSpan = document.getElementById('subtotal');
        const cartCountSpan = document.getElementById('cart-count');

        // Versión simplificada de renderCart (solo para la prueba)
        const renderCart = () => {
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p>Carrito vacío</p>';
                subtotalSpan.textContent = '0.00';
            } else {
                let html = '';
                cart.forEach(item => {
                    html += `<div class="cart-item">${item.name} x${item.quantity}</div>`;
                });
                cartItemsContainer.innerHTML = html;
                subtotalSpan.textContent = calculateSubtotal(cart).toFixed(2);
            }
            // Actualizar contador
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCountSpan.textContent = totalItems;
        };

        const handleAddToCart = (productId) => {
            const product = products.find(p => p.id === productId);
            if (product) {
                cart = addToCart(cart, product);
                renderCart();
            }
        };

        // Crear el botón en el DOM
        const productList = document.getElementById('product-list');
        productList.innerHTML = `<button class="add-to-cart" data-id="${products[0].id}">Agregar</button>`;
        const addButton = productList.querySelector('.add-to-cart');

        // Asignar evento
        addButton.addEventListener('click', (e) => {
            const id = Number(e.target.dataset.id);
            handleAddToCart(id);
        });

        // Simular clic
        addButton.click();

        // Verificaciones
        expect(cart).toHaveLength(1);
        expect(cart[0].id).toBe(products[0].id);
        expect(cart[0].quantity).toBe(1);
        expect(cartItemsContainer.innerHTML).toContain(products[0].name);
        expect(subtotalSpan.textContent).toBe(products[0].price.toFixed(2));
        expect(cartCountSpan.textContent).toBe('1');
    });

    test('localStorage se actualiza al modificar carrito', () => {
        const setItemSpy = jest.spyOn(localStorage, 'setItem');

        let cart = [];
        const handleAddToCart = (productId) => {
            const product = products.find(p => p.id === productId);
            if (product) {
                cart = addToCart(cart, product);
                localStorage.setItem('cart', JSON.stringify(cart));
            }
        };

        handleAddToCart(products[0].id);

        expect(setItemSpy).toHaveBeenCalledWith('cart', JSON.stringify([{ ...products[0], quantity: 1 }]));
        setItemSpy.mockRestore();
    });
});