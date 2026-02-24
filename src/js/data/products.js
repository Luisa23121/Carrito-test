
const products = [
    {
        id: 1,
        name: 'Rosa Roja',
        price: 2.99,
        image: 'assets/images/rosas.webp',
        category: 'Flores'
    },
    {
        id: 2,
        name: 'Girasol',
        price: 3.99,
        image: 'assets/images/girasol.jpg',
        category: 'Flores'
    },
    {
        id: 3,
        name: 'Tulipanes',
        price: 12.50,
        image: 'assets/images/tulipan.webp',
        category: 'Flores'
    },

        {
        id: 4,
        name: 'Margarita',
        price: 1.50,
        image: 'assets/images/Ramo-de-Margaritas.jpg',
        category: 'Flores'
    },
    {
        id: 5,
        name: 'Orquídea',
        price: 5.00,
        image: 'assets/images/orquidea.jpg',
        category: 'Flores'
    },
    {
        id: 6,
        name: 'Lavanda',
        price: 2.25,
        image: 'assets/images/lavanda.webp',
        category: 'Flores'
    },
    {
        id: 7,
        name: 'Clavel',
        price: 1.80,
        image: 'assets/images/clavel.jpg',
        category: 'Flores'
    },
    {
        id: 8,
        name: 'Lirio',
        price: 3.50,
        image: 'assets/images/lirios.jpg',
        category: 'Flores'
    }

];


// Para usar en Node.js (pruebas)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = products;
}