'use strict';
const test = require('node:test'), assert = require('node:assert'), rodar = require('./filme.js');
const IDADES = [34, 0, 37, 7, 15, 90, 2, 28];
for (const c of ['casa', 'mercado', 'republica', 'escritorio']) test('família em ' + c + ': bebês cuidados, crianças protegidas', () => {
  const r = rodar(c, 5, 11, { pessoas: 8, idades: IDADES }), J = r.J, m = r.m; for (const d of m.diario) assert.ok(!/undefined|NaN|null|\[object/.test(d.txt), d.txt);
  const k = r.cuidado; assert.ok(k.fome / k.n > 34, c + ': fome média dos bebês ' + (k.fome / k.n).toFixed(0)); assert.ok(k.sono[0] > 10 && k.sono[0] < 17.5, c + ': bebê dormiu ' + k.sono[0].toFixed(1) + ' h'); assert.ok(k.sono[1] > 7.5 && k.sono[1] < 12.5, c + ': criança dormiu ' + k.sono[1].toFixed(1) + ' h');
  for (const x of ['alimentar', 'fralda', 'pegarColo', 'brincar']) assert.ok(k.fez[x], c + ': ninguém fez ' + x);
});
