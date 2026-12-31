'use strict';
const test = require('node:test'), assert = require('node:assert'), { carregar } = require('./carregar.js'), J = carregar();
const sorte = s => () => (s = (s * 16807 + 11) % 2147483647) / 2147483647, r = sorte(4242), G = {};
for (const i of [0, 1, 2, 3, 5, 8, 12, 13, 15, 17, 18, 40, 72, 90]) { G[i] = []; for (let k = 0; k < 160; k++) { const u = [J.novaPessoa(r, [], { fase: 'adulta' }), J.novaPessoa(r, [], { fase: 'madura' })]; const p = J.novaPessoa(r, u, { idade: i }); G[i].push({ p, u }); } }
const TIPO = { habito1: 'HABITOS', mania1: 'MANIAS', medo: 'MEDOS', historia: 'HISTORIAS', papel: 'PAPEIS' };

test('de 0 a 90 anos: toda característica cabe na idade e todo texto existe', () => {
  for (const i in G) for (const { p, u } of G[i]) { assert.strictEqual(p.idade, +i); for (const n of J.REDE) if (n.v) assert.ok(J.cabe(n.id, p.e[n.id], p.idade), i + ' anos: ' + n.id + ' = ' + p.e[n.id]);
    for (const f of J.contarVida(p, u.find(q => q.uid === p.resp))) assert.ok(!/undefined|NaN|\.\./.test(f) && f.length > 5, f); assert.strictEqual(new Set(p.habitos).size, 3); assert.strictEqual(new Set(p.temas).size, 3); }
});
test('menores têm responsável adulto, não têm filhos e costumam se parecer com a família', () => {
  let d = 0, n = 0, sob = 0; for (const i in G) for (const { p, u } of G[i]) { if (p.idade >= 18) { assert.ok(!p.resp); continue; } const q = u.find(x => x.uid === p.resp); assert.ok(q && q.idade >= 18, i + ' anos sem responsável'); assert.strictEqual(p.filhos, 0); assert.strictEqual(p.coracao, 'tranquilo'); assert.ok(!p.vis.barba || p.idade > 15); assert.ok(p.e.tinta === '' || p.idade > 13); d += Math.abs(p.e.pele - q.e.pele); sob += p.sobrenome === q.sobrenome; n++; if (p.laco === 'filho') assert.ok(q.filhos >= 1); }
  assert.ok(d / n < .13, 'pele distante da família: ' + d / n); assert.ok(sob / n > .7);
});
test('elenco sorteado nunca tem criança sem adulto e tem gente de todas as fases', () => {
  const f = {}; let pessoas = 0; for (let k = 0; k < 260; k++) { const u = []; for (let i = 0; i < 8; i++) u.push(J.novaPessoa(r, u)); assert.ok(J.vincular(u, r)); assert.ok(u.filter(p => p.idade < 18).length <= 4); for (const p of u) { f[J.faseDe(p.idade)] = (f[J.faseDe(p.idade)] || 0) + 1; pessoas++; assert.ok(p.idade <= 90); } }
  for (const x of ['bebe', 'crianca', 'adolescente', 'jovem', 'adulta', 'madura', 'idosa']) assert.ok(f[x] / pessoas > .015, x + ' quase não aparece: ' + f[x]);
});
test('tirar a pessoa responsável do elenco passa o cuidado adiante; sem adulto, avisa', () => {
  const a = J.novaPessoa(r, [], { idade: 35 }), b = J.novaPessoa(r, [a], { idade: 50 }), k = J.novaPessoa(r, [a], { idade: 4 }); assert.strictEqual(k.resp, a.uid); const e = [b, k]; assert.ok(J.vincular(e, r)); assert.strictEqual(k.resp, b.uid); assert.ok(!J.vincular([k], r));
  assert.throws(() => J.criar({ nome: 'x', planta: J.CENARIOS.casa.planta, din: J.DINAMICAS.rotina, elenco: [k], conhecem: 0, semente: 1 }), /adulta/);
});
test('travar uma profissão numa criança não vale: a idade manda', () => { const a = J.novaPessoa(r, [], { idade: 35 }); for (let i = 0; i < 20; i++) assert.strictEqual(J.novaPessoa(r, [a], { idade: 7, papel: 'musica', barba: 'cheia' }).papel, 'fundamental'); });
test('casais só entre adultos, com idades próximas e sem parentesco', () => {
  const g = i => ({ id: i + 1, idade: i, resp: 0 }); for (let a = 0; a <= 90; a++) for (let b = 0; b <= 90; b++) { const ok = J.podeNamorar(g(a), g(b)); assert.strictEqual(ok, J.podeNamorar(g(b), g(a))); if (a < 18 || b < 18) assert.ok(!ok); } assert.ok(J.podeNamorar(g(30), g(36))); assert.ok(!J.podeNamorar(g(20), g(50)));
});
