// Solo atiende /api/comentarios; el resto del sitio son assets estáticos de ./web.
const error = (status, msg) => Response.json({ error: msg }, { status });

export default {
  async fetch(req, env) {
    if (new URL(req.url).pathname !== '/api/comentarios') return error(404, 'No existe');

    if (req.method === 'GET') {
      // shortcut: sin paginación, muestra los últimos 200; paginar si el libro crece más que eso
      const { results } = await env.DB.prepare(
        'SELECT id, nombre, comentario, creado FROM comentarios ORDER BY id DESC LIMIT 200'
      ).all();
      return Response.json(results);
    }

    if (req.method !== 'POST') return error(405, 'Método no permitido');

    const body = await req.json().catch(() => null);
    const nombre = typeof body?.nombre === 'string' ? body.nombre.trim() : '';
    const comentario = typeof body?.comentario === 'string' ? body.comentario.trim() : '';
    if (!nombre || nombre.length > 40) return error(400, 'El nombre tiene que tener entre 1 y 40 caracteres.');
    if (!comentario || comentario.length > 1000) return error(400, 'El comentario tiene que tener entre 1 y 1000 caracteres.');

    const check = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET,
        response: String(body.token ?? ''),
        remoteip: req.headers.get('CF-Connecting-IP') ?? '',
      }),
    }).then(r => r.json());
    if (!check.success) return error(403, 'No pudimos verificar que seas una persona. Probá de nuevo.');

    const row = await env.DB.prepare(
      'INSERT INTO comentarios (nombre, comentario, creado) VALUES (?, ?, ?) RETURNING id, nombre, comentario, creado'
    ).bind(nombre, comentario, new Date().toISOString()).first();
    return Response.json(row, { status: 201 });
  },
};
