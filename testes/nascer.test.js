'use strict';
const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar.js'), J = carregar();
const limpo = m => { for (const d of m.diario) assert.ok(!/undefined|NaN|null|\[object/.test(d.txt), d.txt); }, roda = (m, min) => { const f = m.t + min; while (m.t < f && !m.fim) J.tique(m); };
test('nascer: só de adulto, com família, cuidado e comida, com mercado ou sem', () => {
  for (const c of [['casa', 1], ['ilha', 2]]) {
    const m = filme(J, c[0], c[1], { pessoas: 4, idades: [30, 33, 62, 9], din: { vida: 7, dias: 99 } }); m.gente[0].gesta = 1; m.gente[0].gravidez = { sem: 39.5, com: 2, soube: 1 }; let b = null, fome = 0, n = 0;
    for (let i = 0; i < 1440 * 4 && !m.fim; i++) { J.tique(m); if (!b) b = m.gente.find(p => p.idade === 0); else { n++; fome += b.nec.fome.nivel; } }
    assert.ok(b && b.vivo && b.saude > 70, c[0]); assert.strictEqual(b.pais.join(), '1,2'); assert.strictEqual(b.resp, 1); assert.ok(fome / n > 36, c[0] + ': fome média ' + fome / n); assert.ok(!m.gente[0].gravidez); limpo(m);
  }
  for (const id of ['casa', 'republica']) for (let s = 1; s < 5; s++) { const m = filme(J, id, s, { pessoas: 8, idades: [34, 16, 15, 17, 40, 12, 36, 3] }); for (const p of m.gente) if (p.idade < 18) assert.ok(!p.gravidez && !p.par && !p.desejo); }
});
