'use strict';
const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar.js'), J = carregar();
const limpo = m => { for (const d of m.diario) assert.ok(!/undefined|NaN|null|\[object/.test(d.txt), d.txt); }, roda = (m, min) => { const f = m.t + min; while (m.t < f && !m.fim) J.tique(m); };
const PRESOS = { saida: 'trancada', mortes: 1, resgate: 0, dias: 9 }, semTerra = { cols: 2, lins: 2, blocos: ['sala', 'quarto', 'cozinha', 'banheiro'], lados: { 'd0,0': 'porta', 'b0,0': 'porta', 'd0,1': 'porta' } };
const LUGARES = {
  'casa fechada com pátio': ['casa', { din: Object.assign({ chega: 1 }, PRESOS) }, /terra|fogo/], 'casa fechada sem terra': ['casa', { planta: semTerra, din: Object.assign({ chega: 1 }, PRESOS) }, /longe/],
  'casa com porta para a rua': ['republica', {}, /gente|terra/], ilha: ['ilha', { din: { resgate: 0, dias: 9 } }, /terra|agua|fogo/], 'mercado fechado': ['mercado', { din: { resgate: 0, dias: 9 } }, /longe/],
};
for (const nome in LUGARES) test('despedida: ' + nome, () => {
  const L = LUGARES[nome], m = filme(J, L[0], 1, Object.assign({ pessoas: 6, idades: [34, 37, 29, 61, 45, 70] }, L[1])); roda(m, 1500); const q = m.gente[5], tristeza = m.gente.map(p => p.emo.tristeza); J.morrer(m, q, 'a um mal súbito');
  assert.ok(m.gente.some((p, i) => p !== q && p.emo.tristeza > tristeza[i] + 15), 'ninguém sentiu'); assert.ok(m.gente.slice(0, 5).every(p => p.perdas.some(x => x.id === q.id)));
  const m2 = J.carregar(J.salvar(m)); roda(m, 1440 * 2); const x = m.corpos.find(k => k.id === q.id); assert.ok(x && L[2].test(x.fim), nome + ': ' + (x && x.fim)); assert.ok(!m.gente.some(p => p.acao && !p.vivo));
  roda(m2, 600); assert.strictEqual(m2.corpos.length, 1); limpo(m);
});
