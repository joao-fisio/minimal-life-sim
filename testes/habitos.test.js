'use strict';
const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar.js'), J = carregar();
test('em alguns dias cada um tem os seus, diferentes entre si, e o diário não vira lista de hábito', () => {
  const m = filme(J, 'casa', 5); for (let i = 0; i < 1440 * 5; i++) J.tique(m); const l = m.gente.filter(p => p.vivo && p.idade > 6).map(p => (J.habitosDe ? J.habitosDe(m, p) : []).map(h => h.nome || h.txt || h.k)); assert.ok(l.filter(x => x.length).length >= 2, JSON.stringify(l)); assert.ok(new Set(l.map(x => x.join())).size > 1); const n = m.diario.filter(d => /hábito|costume|mania/i.test(d.txt)).length; assert.ok(n < m.diario.length * .06, n + ' de ' + m.diario.length);
  const x = J.carregar(J.salvar(m)); for (let i = 0; i < 300; i++) J.tique(x);
});
