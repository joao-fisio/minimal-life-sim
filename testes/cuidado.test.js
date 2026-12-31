'use strict';
const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar.js'), J = carregar(), FAMILIA = [34, 0, 37, 7, 15, 90, 2, 28];
test('sono e fome de quem é pequeno, em casa, com comida contada', () => {
  let sono = 0, n = 0, fome = 0, q = 0; for (const s of [11, 13]) { const m = filme(J, 'casa', s, { pessoas: 8, idades: FAMILIA }); for (let i = 0; i < 1440 * 3; i++) { J.tique(m); for (const p of m.gente) if (p.vivo && !p.fora) { if (p.idade < 3) { n++; if (J.dormindo(p)) sono++; } if (p.idade < 13) { q++; if (p.nec.fome.nivel < 5) fome++; } } } }
  assert.ok(sono / n * 24 > 11 && sono / n * 24 < 17, 'sono ' + (sono / n * 24).toFixed(1)); assert.ok(fome / q < .05, 'com fome ' + (fome / q * 100).toFixed(1) + '% do tempo');
});
test('choro de quem é seu tira qualquer um do sofá, uma vez por apelo', () => {
  const m = filme(J, 'casa', 11, { pessoas: 8, idades: FAMILIA }); for (let i = 0; i < 30; i++) J.tique(m); const b = m.gente.find(p => p.idade < 1), r = J.gente(m, b.resp); let foi = 0;
  for (let k = 0; k < 40; k++) { r.pedi = {}; b.colo = 0; b.fora = null; r.fora = null; b.c = r.c; b.nec.fome.nivel = 6; for (const x of m.gente) if (x !== r && x !== b) x.acao = null; b.acao = { id: 'choramingar', fase: 'fazendo', i: 0 }; r.acao = { id: 'verTV', fase: 'fazendo', i: 0, ini: m.t }; if (J.apelo(m, r) === b) foi++; assert.strictEqual(J.apelo(m, r), null); }
  assert.ok(foi > 30, foi + ' de 40'); r.pedi = {}; r.acao = { id: 'banheiro', fase: 'fazendo', i: 0 }; assert.strictEqual(J.apelo(m, r), null);
});
test('o que é pouco pesa mais para quem tem a quem amar, e nada pesa quando sobra', () => {
  const m = filme(J, 'casa', 11, { pessoas: 8, idades: FAMILIA }); for (let i = 0; i < 30; i++) J.tique(m); const r = m.gente.find(p => p.idade === 34), so = m.gente.find(p => p.idade === 28), peso = (p, c) => { m.comida = c; m.prontas.n = 0; p.nec.fome.nivel = 40; p.intento = null; const l = [{ id: 'lanchar', nota: 40, partes: [{ txt: 'x', v: 40 }] }]; J.comFinalidade(m, p, l); return 40 - l[0].nota; };
  so.rel = {}; so.tr.gen = .1; assert.strictEqual(peso(r, 90), 0); assert.ok(peso(r, 2) > 6, 'quem cuida ' + peso(r, 2)); assert.ok(peso(so, 2) < peso(r, 2));
});
test('bebê tem alguém por perto, banho é onde há água, e bicho come, bebe e tem o pote enchido', () => {
  const casos = [['casa', 11], ['fazenda', 3]]; let n = 0, so = 0, fome = 0, banhos = 0, fora = []; for (const [c, s] of casos) {
    const m = filme(J, c, s, { pessoas: 8, idades: FAMILIA }), rr = () => J.rnd(m); for (const e of ['cao', 'gato']) J.adotarPet(m, J.novoPet(rr, e, []), m.gente[0]); const B = m.gente.filter(p => p.idade < 3), B2 = {}, visto = {}, mau = { com: 0, cheio: 0, ant: 0 };
    for (let i = 0; i < 1440 * 2; i++) {
      J.tique(m); for (const q of B) { if (!q.vivo || q.fora) continue; n++; if (J.dormindo(q)) continue; if (q.nec.fome.nivel < 12) fome++; if (!m.gente.some(x => x !== q && x.idade >= 13 && J.acordado(x) && J.presente(x) && J.dist(m.mapa, x.c, q.c) < 9)) so++; }
      for (const p of m.gente) { const a = p.acao, x = a && a.passos && a.fase === 'fazendo' && a.passos[a.i]; if (x && x.op === 'banhar' && visto[p.id] !== a) { visto[p.id] = a; banhos++; const o = m.mapa.objs[a.obj - 1]; if (!o || !/chuveiro|pia|nascente/.test(o.cl.join())) fora.push(c + ': ' + (o ? o.t : 'chão')); } }
      for (const b of m.pets) { const x = B2[b.id] = B2[b.id] || { come: 0, bebe: 0, pior: 0 }; if (b.faz && b.faz.id !== x.u) { x.u = b.faz.id; if (x[x.u] != null) x[x.u]++; } else if (!b.faz) x.u = ''; x.pior = Math.max(x.pior, b.fome); } if (m.pote.com > mau.ant + .3) mau.cheio++; mau.ant = m.pote.com;
    }
    for (const b of m.pets) { const x = B2[b.id]; assert.ok(x.come >= 2 && x.bebe >= 2, c + ': ' + b.nome + ' comeu ' + x.come + ' e bebeu ' + x.bebe + ' em dois dias'); assert.ok(x.pior < 80, b.nome + ' chegou a fome ' + x.pior); } assert.ok(mau.cheio >= 1, c + ': ninguém encheu o pote');
  }
  assert.ok(so / n < .09, 'sozinho ' + (so / n * 24).toFixed(1) + ' h por dia'); assert.ok(fome / n < .05, 'faminto ' + (fome / n * 24).toFixed(1) + ' h por dia'); assert.ok(banhos >= 4, 'só ' + banhos + ' banhos'); assert.deepEqual(fora, []);
});
test('gato de lugar fechado tem caixa de areia, ela suja, alguém limpa, e o dinheiro da casa continua sendo dinheiro', () => {
  const J = carregar(), z = { s: 5 }, rr = () => J.rnd(z), m = filme(J, 'startup', 4, { pessoas: 4, din: { imprevistos: 0 }, planta: J.ligarPlanta({ cols: 2, lins: 3, blocos: ['quarto', 'banheiro', 'sala', 'cozinha', 'quarto', 'lavanderia'] }, 'b0,2'), pets: [J.novoPet(rr, 'gato', []), J.novoPet(rr, 'gato', [])] });
  let topo = 0, limpou = 0, ant = 0; for (let t = 0; t < 1440 * 3; t++) { J.tique(m); assert.strictEqual(typeof m.caixa, 'number'); const s = m.areia ? m.areia.s : 0; topo = Math.max(topo, s); if (s < ant) limpou++; ant = s; }
  assert.ok(m.areia && m.areia.c >= 0, 'não apareceu caixa de areia'); assert.ok(topo > 20, 'a caixa não foi usada: ' + topo); assert.ok(limpou >= 1, 'ninguém limpou, chegou a ' + topo);
});
test('toda ação de ofício começa sem derrubar o dia, venha ela com preparo ou não', () => { const m = filme(J, 'casa', 3, { pessoas: 3 }), p = m.gente[0], q = m.gente[1]; let n = 0; for (const k in J.OPS) for (const f of ['ini', 'cada']) { if (J.OPS[k][f] === undefined || typeof J.OPS[k][f] === 'function') continue; const e = J.passoDe(m, p, { passos: [{ op: k, q: q.id }], i: 0 }); if (typeof e[f] === 'function') e[f](m, p); n++; } assert.ok(n > 0); });
