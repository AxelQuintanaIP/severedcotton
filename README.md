# Severed Cotton — sitio informativo

Página de información sobre las prendas de [Severed Cotton](https://severedcotton.empretienda.com.ar):
fichas técnicas, guía de talles, proceso, drops y FAQ. La compra se hace siempre en empretienda.

## Cómo editar

- **js/data.js** — todas las prendas. Para agregar una, copiá un bloque y cambiá los valores:
  - `title`, `tag`, `category` (`manga-corta` | `manga-larga` | `gorras` | `preventa`)
  - `stock`: `ok` | `sin-stock` | `preventa`
  - `price` / `priceTransfer`: precios en pesos
  - `images`: URLs del CDN de empretienda (la primera es la de la tarjeta)
  - `measures`: tabla de medidas por talle (cm, prenda plana)
  - `tienda`: link directo al producto en la tienda
- **index.html** — textos fijos (hero, talles, proceso, drops, bio, FAQ).
- **css/styles.css** — colores en las variables de `:root`.

## Publicado

GitHub Pages: https://axelquintanaip.github.io/severedcotton/

## Estructura

```
index.html      página única (catálogo, talles, proceso, drops, bio, FAQ)
css/styles.css  estilos (dark metal)
js/data.js      datos de las prendas (editar acá)
js/app.js       render del catálogo y filtros
```
