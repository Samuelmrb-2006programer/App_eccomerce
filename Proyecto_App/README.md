# Handami Dental - E-commerce

Bienvenido al repositorio de la aplicación web de e-commerce de **Handami Dental**, una plataforma moderna y estética para la venta de insumos odontológicos.

## Descripción del Proyecto

Este proyecto es una aplicación de comercio electrónico "Single Page Application-like" (aunque consta de múltiples archivos HTML) construida enteramente con tecnologías web estándar (Vanilla HTML, CSS y JavaScript), sin depender de frameworks externos como React, Vue o bibliotecas de CSS como Bootstrap o Tailwind.

El objetivo fue crear una interfaz de usuario limpia, moderna y minimalista, priorizando una paleta de colores neutra (fondo gris `#f0f0f0`, textos oscuros `#111111`) con acentos vibrantes, logrando una estética premium inspirada en tendencias modernas de diseño web.

## Estructura de Archivos

```text
Proyecto_App/
│
├── index.html       # Página de inicio (Hero section)
├── tienda.html      # Catálogo de productos con filtros
├── producto.html    # Plantilla de detalle para productos individuales
├── carrito.html     # Vista del carrito de compras y resumen de totales
├── contacto.html    # Formulario de contacto
├── acerca.html      # Información sobre la empresa
├── README.md        # Este documento explicativo
│
├── styles/
│   ├── main.css     # Estilos globales, variables CSS, tipografía, componentes reutilizables
│   └── pages.css    # Estilos específicos para las distintas vistas (layouts)
│
└── js/
    ├── products.js  # Base de datos local (Mock) de productos y utilidades
    ├── cart.js      # Lógica de gestión del carrito y persistencia (localStorage)
    └── main.js      # Control de la interfaz (DOM), filtros, renderizado dinámico
```

## Funcionalidades Principales

1.  **Catálogo Dinámico**: Los productos se cargan desde un arreglo en `products.js` y se inyectan en el DOM dinámicamente mediante `main.js`. Esto facilita la escalabilidad y mantenimiento del catálogo.
2.  **Filtros de Búsqueda**: En la página de la tienda (`tienda.html`), los usuarios pueden:
    *   Filtrar por categorías (Equipos, Materiales, Higiene, etc.).
    *   Buscar productos por nombre de texto libre.
    *   Ordenar los resultados por precio (ascendente o descendente).
3.  **Gestión de Carrito (Persistencia)**: Gracias al uso de `localStorage` implementado en `cart.js`, los productos añadidos al carrito persisten incluso si el usuario recarga la página o navega entre las diferentes secciones del sitio.
4.  **Enrutamiento Dinámico de Productos**: La página `producto.html` actúa como una plantilla. Recibe el identificador del producto a través de parámetros URL (ej. `?id=1`) y renderiza la información detallada del producto correspondiente.
5.  **Notificaciones Toast**: Al interactuar con el carrito (como agregar un producto), se muestran notificaciones no intrusivas en la esquina inferior para mejorar la retroalimentación del usuario (UX).

## Tecnologías Utilizadas

*   **HTML5**: Semántico y accesible.
*   **CSS3**: Uso extensivo de CSS Grid y Flexbox para layouts responsivos. Variables CSS (Custom Properties) para consistencia temática.
*   **JavaScript (ES6+)**: Manipulación del DOM, gestión de eventos, almacenamiento local (`localStorage`), y formateo de monedas mediante `Intl.NumberFormat`.
*   **Google Fonts**: Uso de la tipografía "Inter" para un aspecto limpio y moderno.

## Cómo Ejecutar el Proyecto

Este proyecto no requiere un servidor backend ni un proceso de compilación (build) especial, ya que es 100% frontend estático.

1.  Descarga o clona este repositorio en tu computadora.
2.  Abre la carpeta del proyecto.
3.  Haz doble clic en el archivo `index.html`. Esto abrirá la aplicación en tu navegador web predeterminado.
4.  A partir de ahí, puedes navegar libremente por la tienda, añadir productos y probar las funcionalidades.

## Notas de Diseño

*   Se prestó especial atención en los "hover effects" (efectos al pasar el cursor) en botones e imágenes de productos para añadir dinamismo a la interfaz.
*   Las imágenes utilizadas son placeholders de [placehold.co](https://placehold.co) configurados para seguir la paleta monocromática de la marca.

---
*Desarrollado para la clínica Handami Dental.*
