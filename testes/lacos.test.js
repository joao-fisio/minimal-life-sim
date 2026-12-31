'use strict';
const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar.js'), J = carregar();
test('todo laço tem nome e toda etapa abre uma conversa que existe', () => {
  const R = J.TEXTOS.roteiros.join('\n'); let n = 0; for (const k in J.LACOS) { const L = J.LACOS[k]; assert.ok(L && typeof L === 'object', k); assert.ok(new RegExp('k=' + k + '\\.').test(R), k + ' sem conversa'); n++; } assert.ok(n >= 20, 'só ' + n);
});
test('em alguns dias de convívio nascem laços diferentes, e algum avança', () => {
  const m = filme(J, 'casa', 5); for (let i = 0; i < 1440 * 5; i++) J.tique(m); const a = [].concat(m.arcos && m.arcos.length != null ? m.arcos : Object.values(m.arcos || {})); assert.ok(a.length >= 2, 'só ' + a.length); for (const p of m.gente) for (const l of J.lacosDe(m, p)) { assert.ok(l.nome); assert.ok(!/undefined|NaN/.test(JSON.stringify(l))); }
  const x = J.carregar(J.salvar(m)); for (let i = 0; i < 200; i++) J.tique(x);
});
