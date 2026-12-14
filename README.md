# 🐻‍❄️ ICE BEAR — Heladería Virtual (Bootstrap 5)

Proyecto web responsivo e interactivo desarrollado con **HTML5, CSS3, JavaScript y Bootstrap 5.3** para la heladería virtual **ICE BEAR**, respetando fielmente la estructura de las 5 vistas del entregable académico.

## 📄 Páginas incluidas (5 vistas completas)

1. **`index.html` — Página de Inicio (Home)**
   - Barra de navegación responsiva (`<header>`, `.navbar`, `.bg-primary`) con enlaces activos, carrito dinámico y botón de pedidos.
   - Carrusel interactivo (`#carousel`, `.carousel.slide`, `.carousel-indicators`, `.carousel-control-prev/next`).
   - Tarjetas de líneas de producto (`.row`, `.col-md-4`, `.card`): *Paletas Frutales*, *Helados Cremosos* y *Paletas de Figuras*.
   - Banner promocional (`.alert.alert-info`, `.d-flex`, `.justify-content-between`).
2. **`productos.html` — Página de Productos**
   - Encabezado de catálogo (`.bg-light`, `.text-center`).
   - Barra lateral de filtro dinámico por categorías (`<aside>`, `.card`, `.list-group`): *Todas, Paletas, Helados, Figuras, Especiales*.
   - Cuadrícula de productos filtrables (`.row`, `.col-md-3`, `.card`).
3. **`destacados.html` — Página de Destacados y Novedades**
   - Sección de *Productos Destacados* (`.row`, `.col-md-4`, `.card`) y panel de *Novedades* con insignia `.badge` (`Nuevo`).
   - Acordeón interactivo (`.accordion`, `.accordion-item`): *¿Qué hace especial a ICE BEAR?*.
4. **`promociones.html` — Página de Promociones**
   - Tarjetas de ofertas especiales (`.row`, `.col-md-4`, `.card`, `.card-body`): *Paquete Familiar*, *Helados Cremosos 20% OFF* y *Paletas de Frutas 2x1*.
5. **`contacto.html` — Página de Contacto y Pedidos**
   - Panel de ubicación (`Av. Paletas 123, CDMX`), horarios (`Lun - Dom: 9:00 a.m. – 9:00 p.m.`) y redes sociales.
   - Formulario validado de pedidos especiales (`<form>`, `.form-control`, `.form-select`, `.form-check`) con modal de confirmación.

## ✨ Componentes Bootstrap & Funcionalidades JS

- **Tooltips (`data-bs-toggle="tooltip"`)**: Activos en botones de navegación, carrito, controles del carrusel, tarjetas y redes sociales.
- **Popovers (`data-bs-toggle="popover"`)**: Activos en botones de información nutricional, detalles de ingredientes y condiciones de promociones.
- **Carrito de Compras Funcional (`Offcanvas` + `localStorage`)**: Permite agregar productos desde cualquier página, ajustar cantidades (`+` / `−`), calcular descuentos automáticos y confirmar la compra.

## 🚀 Cómo subir y publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo, `ice-bear-heladeria`).
2. Sube todos los archivos contenidos en esta carpeta (`index.html`, `productos.html`, `destacados.html`, `promociones.html`, `contacto.html`, `README.md` y la carpeta `assets/`).
3. Ve a **Settings → Pages**, selecciona la rama `main` y la carpeta `/ (root)`, y guarda los cambios.
