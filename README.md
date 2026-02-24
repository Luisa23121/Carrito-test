# Carrito de Compras - Floristería Online

## Descripción
Proyecto de simulación de un carrito de compras para una floristería, desarrollado con HTML, CSS y JavaScript puro. Aplica principios de programación funcional (funciones puras, inmutabilidad) e incluye persistencia en LocalStorage. Cuenta con pruebas unitarias usando Jest y jsdom, alcanzando una cobertura de código superior al 60%.

## Requisitos previos
- Navegador web moderno (Chrome, Firefox, Edge, etc.).
- (Opcional) Node.js para ejecutar las pruebas.

## Cómo ejecutar el proyecto localmente
1. Descarga o clona este repositorio.
2. Abre el archivo `src/index.html` en tu navegador.
   - También puedes usar la extensión "Live Server" de VS Code para una experiencia más fluida.

## Estructura del proyecto

CARRIOTESTING/
├── src/ # Código fuente
│ ├── assets/ # Imágenes y recursos
│ ├── css/ # Estilos
│ │ └── styles.css
│ ├── js/ # JavaScript
│ │ ├── data/ # Datos de productos
│ │ │ └── products.js
│ │ ├── logic/ # Lógica pura del carrito
│ │ │ └── cart.js
│ │ └── app.js # Lógica de presentación (DOM, eventos, localStorage)
│ └── index.html # Página principal
├── tests/ # Pruebas unitarias
│ ├── cart.test.js # Pruebas de lógica pura
│ └── dom.test.js # Pruebas con jsdom
├── package.json
└── README.md


## Funcionalidades implementadas
- [x] Catálogo de productos en tarjetas con imagen, nombre y precio.
- [x] Botón "Agregar al carrito" en cada producto.
- [x] Carrito deslizable con lista de productos, cantidades y subtotal.
- [x] Incremento de cantidad al agregar un producto ya existente.
- [x] Botones para aumentar/disminuir cantidad y eliminar productos.
- [x] Cálculo de subtotal en tiempo real.
- [x] Persistencia del carrito en LocalStorage.
- [x] Contador de artículos en el botón del carrito.
- [x] Diseño responsive.

