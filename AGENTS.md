# Altar para siempre

Sitio estático en un solo archivo (`web/index.html`: HTML + CSS + JS), publicado en Cloudflare Workers como assets. No hay build, `package.json`, tests ni linter: no agregar tooling salvo que lo pidan. Detalle del contenido en `web/README.md`.

## Deploy

- `npx wrangler deploy` desde la raíz (wrangler no está instalado global). Publica en https://altar.lucasefe.workers.dev.
- El Worker es solo assets (`wrangler.jsonc` sin `main`). No hay backend.
- Un deploy tarda ~30 s en propagarse: justo después conviven respuestas de la versión vieja y la nueva. Esperar antes de verificar.
- Verificación: `curl -s https://altar.lucasefe.workers.dev/ | cmp - web/index.html`.
- Límite de Cloudflare: 25 MiB (26.214.400 bytes) por archivo. `web/recetario/El-recetario-de-Altar.pdf` pesa 25.666.840; si crece un 2 % el deploy falla.
- Dominio propio pendiente: cuando exista, va en `routes` de `wrangler.jsonc` con `custom_domain: true`. En ese momento poner también `"workers_dev": false` y activar en la zona Bot Fight Mode y el bloqueo de bots de IA: esas protecciones no aplican a `workers.dev`, que quedaría como puerta de atrás.

## Bots y abuso

- El sitio no debe indexarse ni crawlearse: `web/robots.txt` bloquea todo y `web/_headers` manda `X-Robots-Tag: noindex` en cada respuesta. Es a propósito; no "arreglarlo" por SEO.
- No agregar un Worker para filtrar bots: hoy los assets se sirven gratis y sin límite; con un Worker delante, cada pedido cuenta contra la cuota gratuita y un bot podría tumbar el sitio agotándola.

## Qué es público

- Todo lo que está en `web/` se sirve, salvo lo listado en `web/.assetsignore`. No dejar ahí nada que no deba publicarse.
- El repo es público (`github.com/lucasefe/altar`): nada de secretos, y no commitear zips ni carpetas de exportación sueltas en la raíz.

## Versiones nuevas del diseño

El sitio se diseña afuera y llega como zip o carpeta que reemplaza el contenido de `web/`. Al aplicar una:

- Comparar primero (`diff -rq <carpeta> web`); ya pasó que el zip "nuevo" era idéntico a lo publicado.
- Conservar `web/.assetsignore`, `web/robots.txt`, `web/_headers`, la línea **Deploy** de `web/README.md`, el favicon (`web/apple-touch-icon.png` más sus dos `<link>` en el `<head>` de `index.html`) y el link a Instagram del `<footer>` con sus dos reglas `footer a`; el export no los trae.
- Borrar la carpeta o zip de origen después de aplicarla.
- El código con `window.claude` es de la vista previa donde se diseña; no quitarlo.

## Trabajar en `index.html`

- Tiene líneas de más de 2.000 caracteres (CSS, SVG en data URIs). Buscar con grep acotado y editar puntual; no reformatear, porque rompe el diff contra la próxima versión exportada.
- Las secciones no están en el HTML: se generan en JS a partir del array `opts` y se muestran por hash (`#sacar`, `#entender`, `#recetario`). Una opción con `stay:true` ("Extraño Altar") no tiene sección.
- La lista de los 22 arcanos está duplicada: `L` (entender) y `ARC` (sacar). Un cambio en una carta va en las dos, y la clave de `web/cartas/interpretaciones-2.json` es el nombre del archivo de imagen.
- Los assets llevan sufijo de versión en el nombre (`mantel-rayado-2.svg`); si se renombra uno, actualizar las referencias en `index.html`.
- El crédito de las cartas (CC BY-NC-SA 3.0) aparece en `#sacar` y `#entender` y es obligatorio por licencia: no sacarlo.
- Los textos del sitio están en español rioplatense.

## Comentarios (quitados)

Hubo un libro de visitas con Worker + D1 + Turnstile; se eliminó a pedido. El código está en el commit `b7ca20d`. La base D1 y el widget de Turnstile se borraron de la cuenta, así que reactivarlo implica recrearlos y cargar el secreto con `wrangler secret put`.
