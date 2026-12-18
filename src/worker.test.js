// node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.js';

const inserted = [];
const env = {
  TURNSTILE_SECRET: 's',
  DB: { prepare: () => ({ bind: (...a) => ({ first: async () => (inserted.push(a), { id: 1 }) }) }) },
};
const post = body => worker.fetch(
  new Request('https://x/api/comentarios', { method: 'POST', body: JSON.stringify(body) }), env);
const turnstile = success => { globalThis.fetch = async () => Response.json({ success }); };

test('rechaza vacíos, largos y tipos raros sin tocar la base', async () => {
  turnstile(true);
  for (const b of [{}, { nombre: ' ', comentario: 'x' }, { nombre: 'a', comentario: 'x'.repeat(1001) },
    { nombre: 'a'.repeat(41), comentario: 'x' }, { nombre: {}, comentario: 'x' }]) {
    assert.equal((await post(b)).status, 400);
  }
  assert.equal(inserted.length, 0);
});

test('rechaza si Turnstile falla', async () => {
  turnstile(false);
  assert.equal((await post({ nombre: 'a', comentario: 'x', token: 't' })).status, 403);
  assert.equal(inserted.length, 0);
});

test('guarda recortado si todo está bien', async () => {
  turnstile(true);
  assert.equal((await post({ nombre: ' Ana ', comentario: ' hola ', token: 't' })).status, 201);
  assert.deepEqual(inserted[0].slice(0, 2), ['Ana', 'hola']);
});
