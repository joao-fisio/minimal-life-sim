'use strict';
const test = require('node:test'), assert = require('node:assert'), rodar = require('./filme.js');
for (const semente of [1, 2, 3]) test('escritorio, semente ' + semente + ': vida coerente do começo ao fim', () => {
  const r = rodar('escritorio', 9, semente); assert.ok(r.sono > 4.5 && r.sono < 10.5, 'dormiram ' + r.sono.toFixed(1) + ' h por dia');
  assert.ok(r.m.diario.length > 20, 'quase nada aconteceu'); for (const d of r.m.diario) assert.ok(!/undefined|NaN|null|\[object/.test(d.txt), d.txt);
  for (const p of r.m.gente) if (p.vivo && p.acao) assert.ok(!/undefined|NaN/.test(r.J.explicar(r.m, p)), r.J.explicar(r.m, p));
});
