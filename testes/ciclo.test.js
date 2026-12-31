'use strict';
const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar.js'), J = carregar();
const limpo = m => { for (const d of m.diario) assert.ok(!/undefined|NaN|null|\[object/.test(d.txt), d.txt); }, roda = (m, min) => { const f = m.t + min; while (m.t < f && !m.fim) J.tique(m); };
test('crescer e envelhecer: um ano por dia, trinta e seis anos de uma casa', () => {
  const m = filme(J, 'casa', 3, { pessoas: 6, idades: [29, 31, 63, 82, 14, 5], din: { vida: 365, dias: 999, saida: 'livre', mortes: 1 } }), t0 = {}; for (const p of m.gente) t0[p.id] = p.idade; const visto = new Set();
  for (let d = 0; d < 36 && !m.fim; d++) { roda(m, 1440); for (const p of m.gente) { if (p.vivo && !p.mora && p.idade < 18) assert.ok(!p.par && !p.gravidez); for (const x of p.marcos || []) visto.add(x.txt.split(' ')[0]); } }
  assert.ok(!m.fim, 'a casa ficou vazia'); const k = m.gente[5]; if (k.vivo) assert.ok(Math.abs(k.idade - 41) <= 1, 'idade ' + k.idade);
  for (const p of m.gente) if (!p.vivo) { assert.ok(p.idade > 17, p.nome + ' morreu com ' + p.idade); assert.ok(!/água|fome/.test(p.morte.de), p.nome + ' não resistiu ' + p.morte.de); }
  assert.ok(m.gente.some(p => !p.vivo && t0[p.id] > 60), 'ninguém envelheceu até o fim'); assert.ok(visto.size > 5, [...visto].join()); limpo(m);
});
