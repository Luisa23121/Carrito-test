
const addToCart = (cart, product) => {
    
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        
        return cart.map(item =>
            item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
        );
    } else {
        
        return [...cart, { ...product, quantity: 1 }];
    }
};

// Elimina un producto del carrito por su id.
const removeFromCart = (cart, productId) => {
    return cart.filter(item => item.id !== productId);
};

// Actualiza la cantidad de un producto.
// Si la nueva cantidad es <= 0, elimina el producto.
const updateQuantity = (cart, productId, newQuantity) => {
    if (newQuantity <= 0) {
        return removeFromCart(cart, productId);
    }
    return cart.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
    );
};

// Calcula el subtotal sumando precio * cantidad de cada ítem.
const calculateSubtotal = (cart) => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
};

// Vacía el carrito (devuelve un array vacío).
const clearCart = () => [];

// Exportamos para pruebas (y también estará disponible globalmente en el navegador)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        addToCart,
        removeFromCart,
        updateQuantity,
        calculateSubtotal,
        clearCart
    };
}