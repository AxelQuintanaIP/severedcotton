# Severed Cotton — Sitio informativo

Página personal fuera de empretienda, enfocada en información sobre las prendas.

## Specs

- **S1**: Página fuera de empretienda, "mas para informacion sobre las prendas".
- **S2**: Nombre "severedcotton", sin dominio propio; se publica en GitHub Pages (AxelQuintanaIP).
- **S3**: Estética "Dark metal clásico" (fondo negro, tipografía metal, imágenes de las bandas).
- **S4**: Secciones: fichas técnicas, guía de talles, proceso, historial de drops, bio mínima, redes, FAQ.
- **S5**: Fotos tomadas del CDN de empretienda.
- **S6**: Contenido solo en español.
- **S7**: Cada ficha con link de compra al producto en empretienda.
- **S8**: Catálogo único (una página de catálogo con fichas expandibles, no una página por prenda).
- **S9**: Redes: Instagram @severedcotton.
- **S10**: Medidas por talle tomadas de las descripciones de las publicaciones de la tienda.

## Tasks

- **T1** (S5, S10): Extraer datos de las 10 publicaciones de empretienda (descripciones, medidas, talles, precios, imágenes). — commit inicial
- **T2** (S1-S10): Construir el sitio: index.html, css/styles.css, js/data.js, js/app.js. — commit 7afe150
- **T3** (S8, S10): Verificar localmente (servidor + chequeo de contenido y links). — commit 7afe150
- **T4** (S2): Publicar en GitHub Pages: crear repo AxelQuintanaIP/severedcotton, push, habilitar Pages. — commit 7afe150

## Log

- **L1**: "https://severedcotton.empretienda.com.ar/ esta es mi tienda, quiero crearme una pagina personal fuera de empretienda pero mas para informacion sobre las prendas, que ideas tenes"
- Respuestas del usuario: nombre "severedcotton"; estética "Dark metal clásico"; secciones fichas técnicas + guía de talles + proceso + historial de drops + bio mínima + redes + FAQ; fotos de empretienda; solo español; link de compra por producto; catálogo único; hosting GitHub Pages; IG "severedcotton"; medidas tomadas de las publicaciones.
- Nota: la descripción de BT Warmaster Manga Larga contiene un párrafo residual de IA ("¿Te gustaría agregar alguna promo por llevar más de una prenda...?") — se limpia en la ficha y se avisa al usuario.
- Cerrado: sitio publicado en https://axelquintanaip.github.io/severedcotton/ (commit 7afe150). 34/34 imágenes del CDN responden 200, 10 productos consistentes, assets 200 en producción.
