// tests/cart.test.js

// Importamos las funciones que vamos a probar (desde cart.js)
const {
    addToCart,
    removeFromCart,
    updateQuantity,
    calculateSubtotal,
    clearCart
} = require('../src/js/logic/cart.js');

// describe: agrupa pruebas relacionadas (aquí todas las del carrito)
describe('Funciones del carrito (lógica pura)', () => {
    // Variables que usaremos en varias pruebas
    let initialCart;
    let product1, product2;

    // beforeEach: se ejecuta antes de cada prueba, reinicia los valores
    beforeEach(() => {
        product1 = { id: 1, name: 'Rosa', price: 2.50 };
        product2 = { id: 2, name: 'Girasol', price: 3.00 };
        initialCart = [];
    });

    // test: cada prueba individual
    test('addToCart agrega un producto nuevo', () => {
        const newCart = addToCart(initialCart, product1);
        // Esperamos que el nuevo carrito tenga 1 elemento
        expect(newCart).toHaveLength(1);
        // Esperamos que ese elemento sea product1 con quantity:1
        expect(newCart[0]).toEqual({ ...product1, quantity: 1 });
    });

    test('addToCart incrementa cantidad si el producto ya existe', () => {
        let cart = addToCart(initialCart, product1); // agregamos primera vez
        cart = addToCart(cart, product1);            // segunda vez
        expect(cart).toHaveLength(1);
        expect(cart[0].quantity).toBe(2);
    });

    test('removeFromCart elimina producto por id', () => {
        let cart = addToCart(initialCart, product1);
        cart = addToCart(cart, product2);
        expect(cart).toHaveLength(2);                 // antes de eliminar
        const newCart = removeFromCart(cart, product1.id);
        expect(newCart).toHaveLength(1);
        expect(newCart[0].id).toBe(product2.id);
    });

    test('updateQuantity cambia cantidad correctamente', () => {
        let cart = addToCart(initialCart, product1);
        cart = updateQuantity(cart, product1.id, 5);
        expect(cart[0].quantity).toBe(5);
    });

    test('updateQuantity con cantidad 0 elimina el producto', () => {
        let cart = addToCart(initialCart, product1);
        cart = updateQuantity(cart, product1.id, 0);
        expect(cart).toHaveLength(0);
    });

    test('calculateSubtotal suma correctamente', () => {
        let cart = addToCart(initialCart, product1);
        cart = addToCart(cart, product1); // 2 rosas a 2.50 = 5.00
        cart = addToCart(cart, product2); // 1 girasol a 3.00 = 3.00
        // Subtotal total = 8.00
        expect(calculateSubtotal(cart)).toBeCloseTo(8.00);
    });

    test('clearCart vacía el carrito', () => {
        let cart = addToCart(initialCart, product1);
        cart = addToCart(cart, product2);
        expect(clearCart()).toEqual([]);
    });

    test('addToCart cuando ya existe un producto y hay otros productos en el carrito', () => {
    // Primero agregamos dos productos diferentes
    let cart = addToCart(initialCart, product1);
    cart = addToCart(cart, product2);
    // Ahora agregamos de nuevo product1 (ya existe)
    const newCart = addToCart(cart, product1);
    // Verificamos que la cantidad de product1 aumentó
    const item1 = newCart.find(item => item.id === product1.id);
    expect(item1.quantity).toBe(2);
    // Verificamos que product2 no ha cambiado
    const item2 = newCart.find(item => item.id === product2.id);
    expect(item2.quantity).toBe(1);
    // Verificamos que el array tiene 2 elementos
    expect(newCart).toHaveLength(2);
});

test('updateQuantity cuando hay múltiples productos en el carrito', () => {
    let cart = addToCart(initialCart, product1);
    cart = addToCart(cart, product2);
    // Actualizamos cantidad de product1 a 3
    const newCart = updateQuantity(cart, product1.id, 3);
    const item1 = newCart.find(item => item.id === product1.id);
    expect(item1.quantity).toBe(3);
    // product2 debe seguir igual
    const item2 = newCart.find(item => item.id === product2.id);
    expect(item2.quantity).toBe(1);
    expect(newCart).toHaveLength(2);
});

test('updateQuantity con cantidad positiva y producto inexistente no debería afectar', () => {
    let cart = addToCart(initialCart, product1);
    // Intentar actualizar un producto que no está (id 999)
    const newCart = updateQuantity(cart, 999, 5);
    // El carrito no debe cambiar
    expect(newCart).toEqual(cart);
});

test('updateQuantity con cantidad 0 y producto inexistente no modifica el carrito', () => {
    let cart = addToCart(initialCart, product1);
    const originalCart = [...cart];
    const newCart = updateQuantity(cart, 999, 0); // id 999 no existe
    expect(newCart).toEqual(originalCart);
});

test('updateQuantity con cantidad positiva y producto inexistente no modifica el carrito', () => {
    let cart = addToCart(initialCart, product1);
    const originalCart = [...cart];
    const newCart = updateQuantity(cart, 999, 5);
    expect(newCart).toEqual(originalCart);
});
});