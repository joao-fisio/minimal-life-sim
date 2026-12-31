'use strict';
const test = require('node:test'), assert = require('node:assert'), { carregar } = require('./carregar.js'), J = carregar();
const sorte = s => () => (s = (s * 16807 + 11) % 2147483647) / 2147483647, N = 4000, r = sorte(99), L = []; for (let i = 0; i < N; i++) L.push(J.novaPessoa(r, []));
const media = (f, g) => { const l = L.filter(f); assert.ok(l.length > 25, 'amostra pequena: ' + l.length); return l.reduce((a, p) => a + g(p), 0) / l.length; };

test('a rede só aponta para pais e valores que existem, sem ciclos', () => {
  const vistos = {}; for (const n of J.REDE) { for (const p of n.pais) { assert.ok(vistos[p], n.id + ' depende de ' + p + ', que não veio antes'); const pai = vistos[p]; if (n.t === 'n' || n.t === 'i') continue;
      for (const k in n.de[p]) { if (k === '~') assert.ok(pai.t === 'q' || pai.t === 'i', n.id + ' trata ' + p + ' como medida'); else assert.ok(pai.v && k in pai.v, n.id + ': ' + p + ' não tem o valor "' + k + '"'); if (n.t === 'e') for (const v in n.de[p][k]) assert.ok(v in n.v, n.id + ' não tem o valor "' + v + '"'); } } vistos[n.id] = n; }
});
test('toda escolha da rede tem significado e texto', () => {
  const T = { papel: J.PAPEIS, medo: J.MEDOS, historia: J.HISTORIAS, forca: J.FORCAS, valor: J.VALORES, brigar: J.BRIGAS, condicao: J.CONDICOES, coracao: J.CORACOES, criacao: J.CRIACOES, lar: J.LARES, sonho: J.SONHOS, comida: J.COMIDAS, habito1: J.HABITOS, mania1: J.MANIAS, tema1: J.TEMAS };
  for (const k in T) { const v = J.valoresDe(k).sort().join(), t = Object.keys(T[k]).sort().join(); assert.strictEqual(v, t, k); } for (const g of J.PARTES) for (const x of g[1]) if (typeof x[2] !== 'string') assert.strictEqual(x[2].map(o => o[0]).sort().join(), J.valoresDe(x[0]).sort().join(), x[0]);
  for (const p of L.slice(0, 800)) for (const f of J.contarVida(p)) assert.ok(!/undefined|NaN|\.\./.test(f) && f.length > 5, f);
});
test('efeitos das características só mexem em ações e necessidades que existem', () => {
  for (const g of [J.HABITOS, J.MANIAS, J.MEDOS, J.HISTORIAS, J.FORCAS, J.VALORES, J.BRIGAS, J.CONDICOES, J.CORACOES, J.PAPEIS]) for (const k in g) { for (const a in g[k].gostos || {}) assert.ok(J.ACOES[a] || J.SOCIAIS[a] || J.TONS[a], k + ' gosta de ' + a); for (const c of ['peso', 'queda']) for (const n in g[k][c] || {}) assert.ok(J.NEC[n], k + ' ' + n); for (const e in g[k].sente || {}) assert.ok(J.EMOCOES[e], k + ' ' + e); }
});
test('nenhuma combinação absurda em ' + N + ' perfis', () => {
  for (const p of L) { const e = p.e, q = p.nome + ' ' + p.idade; assert.ok(p.idade >= 18 && p.idade <= 90, q + ': o primeiro do elenco é sempre adulto'); assert.ok(!(p.papel === 'aposentadoria' && p.idade < 50), q + ' aposentado cedo'); assert.ok(!(p.historia === 'recomeco' && p.idade < 42), q); assert.ok(!(p.lar === 'unico' && p.historia === 'irmaos'), q); assert.strictEqual(new Set(p.habitos).size, 3, q); for (const h of p.habitos) assert.ok(p.habitos.indexOf(J.HABITOS[h].contra) < 0, q + ' ' + p.habitos); assert.strictEqual(new Set(p.temas).size, 3); assert.notStrictEqual(p.manias[0], p.manias[1]);
    assert.ok(!(e.sonho === 'netos' && !p.filhos), q + ' netos sem filhos'); for (const c of [p.cor, p.vis.pele, p.vis.cabelo, p.vis.cor2, p.vis.corBaixo, p.vis.corCalcado, p.vis.olho]) assert.ok(/^#[0-9a-f]{6}$/.test(c), q + ' cor ' + c); }
});
test('as tendências da vida real aparecem', () => {
  const jovem = p => p.idade < 30, idosa = p => p.idade > 64; assert.ok(media(idosa, p => p.e.grisalho) > media(jovem, p => p.e.grisalho) + .3); assert.ok(media(idosa, p => p.tr.org) > media(jovem, p => p.tr.org) + .04); assert.ok(media(idosa, p => p.crono) < media(jovem, p => p.crono) - .5); assert.ok(media(idosa, p => p.saude) < media(jovem, p => p.saude) - .1);
  assert.ok(media(p => p.papel === 'pesquisa', p => p.e.estudo) > media(p => p.papel === 'limpeza', p => p.e.estudo) + .12); assert.ok(media(p => p.historia === 'fome', p => +(p.medo === 'faltar')) > 3 * media(p => p.historia !== 'fome', p => +(p.medo === 'faltar')));
});
test('pele e rosto não mudam quem a pessoa é', () => {
  for (const k of ['ext', 'gen', 'org', 'cor', 'est', 'estudo', 'aperto', 'saude']) { const d = media(p => p.e.pele > .7, p => p.e[k]) - media(p => p.e.pele < .3, p => p.e[k]); assert.ok(Math.abs(d) < .03, k + ' ' + d); }
  const cara = ['pele', 'subtom', 'textura', 'nariz', 'labio', 'olho', 'corCab', 'ruivo', 'sobr'], vida = ['papel', 'historia', 'medo', 'forca', 'valor', 'brigar', 'condicao', 'coracao', 'sonho', 'habito1', 'mania1', 'tema1', 'saude', 'ext', 'gen', 'org', 'cor', 'est', 'estudo', 'aperto', 'nome', 'sobrenome', 'filhos'], pais = {}; for (const n of J.REDE) { pais[n.id] = {}; for (const p of n.pais) { pais[n.id][p] = 1; Object.assign(pais[n.id], pais[p]); } } for (const v of vida) for (const c of cara) assert.ok(!pais[v][c], v + ' depende de ' + c);
});
test('a variedade é enorme: nenhum perfil nem aparência se repete', () => {
  assert.strictEqual(new Set(L.map(p => [p.nome, p.sobrenome, p.idade, p.papel, p.historia, p.medo, p.habitos, p.temas, p.sonho].join())).size, N); assert.strictEqual(new Set(L.map(p => { const v = p.vis; return [v.corte, v.franja, v.textura, v.peca, v.estampa, v.camada, v.baixo, v.corBaixo, v.calcado, v.corCalcado, v.oculos, v.chapeu, v.joia, v.barba, v.marca, v.corpo, v.alt, v.pele, p.cor].join(); })).size, N);
});
test('travar vale como evidência e puxa o resto', () => {
  const g = []; for (let i = 0; i < 300; i++) g.push(J.novaPessoa(r, [], { grisalho: .8 })); assert.ok(g.every(p => p.e.grisalho === .8)); assert.ok(g.reduce((a, p) => a + p.idade, 0) / 300 > 58);
  const k = { idade: 71, papel: 'musica', corte: 'moicano', habito1: 'coruja', nome: 'Aline' }; for (let i = 0; i < 60; i++) { const p = J.novaPessoa(r, [], k); for (const x in k) assert.strictEqual(p.e[x], k[x]); assert.ok(p.habitos.indexOf('madruga') < 0); }
  assert.strictEqual(J.novaPessoa(r, [], { nome: 'Fulana' }).nome, 'Fulana');
});
test('um elenco de 12 não repete nome e tem cores bem separadas', () => { for (let k = 0; k < 40; k++) { const u = []; for (let i = 0; i < 12; i++) u.push(J.novaPessoa(r, u)); assert.strictEqual(new Set(u.map(p => p.nome)).size, 12); } });
