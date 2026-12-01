# MurciaGram

[Abrir la galería en GitHub Pages](https://alvarofierrof1.github.io/murciagram/)

Galería de seis municipios de la Región de Murcia. El menú filtra las fotografías por patrimonio, naturaleza o gastronomía. Cada tarjeta incluye información del lugar, un enlace al ayuntamiento y un corazón para añadirlo a «Me gusta».

## Cómo probarla

Abre `index.html`. Pasa el ratón sobre una tarjeta o llega a ella con Tab para descubrir su descripción y sus controles. Con el foco sobre el corazón, pulsa Espacio para marcarlo. La selección se mantiene al cambiar de filtro durante la visita. En pantallas táctiles se muestran los controles directamente. El estado se simula con casillas nativas y CSS, sin base de datos.

## Diseño adaptable

El diseño móvil usa Flexbox en una columna. De 600 a 800 px se muestran dos columnas. Por encima de 800 px, CSS Grid organiza la cabecera, el menú lateral de 198 px, la galería Flexbox y el pie. La impresión muestra los seis destinos con sus descripciones y oculta los controles.

Cada `picture` selecciona un WebP de hasta 400 px en pantallas de hasta 600 px. En pantallas mayores utiliza la variante de hasta 1000 px. La primera imagen se carga de inmediato y las restantes usan carga diferida. Las fotos y sus licencias se documentan en [Créditos](CREDITOS.md).

## Regenerar las imágenes en VS Code

1. Instala Node.js e ImageMagick 7. Comprueba en una terminal que funcionan `node --version` y `magick -version`.
2. Abre la carpeta del repositorio en VS Code. Coloca los originales en `assets/raw/`, con un nombre de archivo por municipio.
3. En **Terminal → Ejecutar tarea**, elige **MurciaGram: optimizar fotografías**. También puedes ejecutar `node scripts/imagenes.mjs` desde la terminal.
4. El proceso genera `*-mobile.webp` y `*-desktop.webp` en `assets/img/`. Conserva la proporción y evita ampliar originales pequeños. Si añades un municipio, incorpora su tarjeta y sus créditos.

## Siguiente unidad

Cada tarjeta dispone de `data-municipio` y cada corazón de `data-accion="me-gusta"`. Una futura implementación en JavaScript puede escuchar el evento `change` y actualizar la propiedad CSS `--orden` para situar las tarjetas marcadas al principio.
