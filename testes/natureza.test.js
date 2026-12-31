'use strict';
const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar.js'), J = carregar({ tela: 1 }), E = J.ESPECIES, B = J.BICHO;
const novo = (s, l) => { const z = { s: s * 17 }, us = []; return l.map(e => { const p = J.novoPet(() => J.rnd(z), e, us); us.push(p.nome); p.idade = E[e].adulto * 2; return p; }); }, mundo = (id, s, l) => filme(J, id, s, { pets: novo(s, l) });
test('toda espécie tem natureza completa, com nome de piso e jeito de comer que existem', () => {
  for (const k in E) { const n = J.NATUREZA[k]; assert.ok(n, k); assert.ok(/^(mato|terra|areia|agua|tanto)$/.test(n.necess.chao), k); assert.ok(/^(devora|belisca|pasta|cisca|espera)$/.test(n.mesa.modo), k); for (const c of ['fora', 'arisco', 'colo']) assert.strictEqual(typeof n[c], 'number', k); }
});
test('gato usa a caixa, volta ao mesmo lugar, e o diário continua sendo das pessoas', () => {
  const m = mundo('casa', 5, ['cao', 'gato']); let caixa = 0, gato = 0, D = 0, DB = 0, n = m.seq; const R = new RegExp(m.pets.map(b => b.nome).join('|')), ant = [];
  for (let i = 0; i < 1440 * 3; i++) { J.tique(m); const g = m.pets[1]; if (g.faz && g.faz !== ant[1] && /^(alivia|coco)$/.test(g.faz.id)) { gato++; if (g.faz.caixa) caixa++; } ant[1] = g.faz; if (m.t % 20 === 0) { for (const d of m.diario) if (d.n > n) { D++; if (R.test(d.txt)) DB++; } n = m.seq; } }
  assert.ok(gato > 4 && caixa / gato > .6, caixa + ' de ' + gato); assert.ok(DB / D < .22, 'bicho em ' + DB + ' de ' + D + ' linhas'); assert.strictEqual(J.modosDoBicho(m, m.pets[1]).length, 4);
});
test('o arisco foge da mão e amansa com convívio; o manso aceita', () => {
  const m = mundo('casa', 7, ['gato', 'cao']), [g, c] = m.pets; for (let i = 0; i < 5; i++) J.tique(m); const p = m.gente[0]; g.apego = .1; g.coragem = .2; g.lig[p.id] = 0; const antes = B.arisco(g, p); g.lig[p.id] = 90; assert.ok(antes > .1 && B.arisco(g, p) < antes / 2); g.lig[p.id] = 0;
  const foge = b => { let n = 0; for (let i = 0; i < 40; i++) { p.petCom = b.id; p.petFugiu = 0; b.farto = 0; b.lig[p.id] = 0; J.ACOES.petCarinho.etapas[0].ini(m, p); if (p.petFugiu) n++; p.petFugiu = 0; } return n; }; c.apego = .8; c.coragem = .8; assert.ok(foge(g) > foge(c) + 3);
});
test('quem é mole cede, quem é firme manda, e o mesmo dono muda conforme o dia', () => {
  const m = mundo('casa', 9, ['cao']), b = m.pets[0], p = m.gente[0]; for (let i = 0; i < 5; i++) J.tique(m); p.idade = 40; const conta = f => { f(); const r = {}; for (let i = 0; i < 80; i++) { const k = B.reage(m, p, b, .1); r[k] = (r[k] || 0) + 1; } return r; };
  const mole = conta(() => { p.tr.org = .1; p.tr.gen = .95; p.estresse = 5; p.emo.raiva = 0; }), firme = conta(() => { p.tr.org = .95; p.tr.gen = .2; }), dia = conta(() => { p.emo.raiva = 60; p.estresse = 70; }); assert.ok((mole.cede || 0) > 40, JSON.stringify(mole)); assert.ok((firme.manda || 0) + (firme.briga || 0) > (mole.manda || 0) + 25, JSON.stringify(firme)); assert.ok((dia.briga || 0) > (firme.briga || 0), JSON.stringify(dia));
});
test('universo guardado antes desta versão abre e segue', () => {
  const m = mundo('fazenda', 4, ['galinha', 'cabra']); for (let i = 0; i < 60; i++) J.tique(m); const v = JSON.parse(J.salvar(m)); for (const b of v.pets) for (const k of ['farto', 'susto', 'canto', 'refugio', 'conta']) delete b[k]; const x = J.carregar(JSON.stringify(v)); for (let i = 0; i < 600; i++) J.tique(x); for (const b of x.pets) for (const k of ['fome', 'aperto', 'humor', 'medo']) assert.ok(Number.isFinite(b[k]), k);
});
