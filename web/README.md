# Altar para siempre

Sitio estático: un solo `index.html` (HTML + CSS + JS, sin build ni dependencias). Se sube tal cual a cualquier hosting.

## Navegación

La portada es un adivinador de papel; cada solapa lleva a una sección por hash:

| Hash | Sección | Estado |
|---|---|---|
| `#sacar` | Carta al azar de los 22 arcanos mayores + su interpretación | Listo |
| `#entender` | Las 22 cartas; hover = nombre en español, click = interpretación | Listo |
| `#recetario` | Páginas del recetario + botón de descarga del PDF | Listo |
| `#comentario` | Libro de visitas estilo fotolog (nombre, comentario, enviar) | **Falta backend** |

## Archivos

- `index.html`: todo el sitio.
- `cartas-cbd/*.jpg`: los 22 arcanos mayores.
- `cartas/interpretaciones-2.json`: textos de María Punta Raffo, con clave = nombre del archivo (ej. `21-le-monde`). Fuente: https://altar.app.gianfrancozamboni.com.ar/
- `recetario/El-recetario-de-Altar.pdf` + `recetario/pagina-01…16.jpg`.
- `altar-logo-blanco.svg`, `altar-isotipo-blanco.svg`: logo e isotipo.
- `estrellas-glitter-4.svg`, `mantel-rayado-2.svg`, `deco-*.svg`: fondos e ilustraciones.

## A tener en cuenta

- **Comentarios (pendiente):** hace falta un servicio externo. Recomendado: **Supabase**. Tabla `comentarios` (`id`, `nombre`, `comentario`, `creado` con default `now()`), RLS que permita a anónimos leer e insertar, y poner URL + anon key en `index.html`. El plan gratis pausa el proyecto tras 1 semana sin actividad. Alternativas: Cusdis (moderación manual, widget propio) o Remark42 (self-hosted).
- **Spotify:** el botón "Playlist de Altar" despliega el embed de la playlist `1Ss6JudZRBShdaN5Rg1kys` (atributo `data-playlist` en `#player`). No hay autoplay. Sin sesión de Spotify en el navegador, los temas suenan como preview de 30 s; es una limitación de Spotify.
- **Descarga del PDF:** en el sitio publicado navega al archivo. El código que usa `window.claude` solo corre en la vista previa de Claude y se puede ignorar.
- **Licencia de las cartas:** CBD Tarot de Marseille, de Yoav Ben-Dov (restauración del mazo de Conver, 1760), con licencia **CC BY-NC-SA 3.0**: atribución obligatoria (ya figura en `#sacar` y `#entender`) y **uso no comercial**. Si el sitio tiene fin comercial, conviene revisarlo.
- **Responsive:** las ilustraciones de la mesa se ocultan por debajo de 700 px.
- **Fuentes:** Google Fonts (Gloock, Inter, Caveat, Karla).
