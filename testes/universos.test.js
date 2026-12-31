const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar');
const gaveta = limite => { const g = {}; return { g, getItem: k => k in g ? g[k] : null, setItem(k, v) { const t = Object.keys(g).reduce((s, x) => s + (x === k ? 0 : g[x].length), 0) + String(v).length; if (t > limite) throw new Error('QuotaExceededError'); g[k] = String(v); }, removeItem(k) { delete g[k]; } }; };
const abrir = limite => { const localStorage = gaveta(limite || 5e6), J = carregar({ arquivos: ['tela/universos.js'], global: { localStorage } }); return { J, U: J.Universos, g: localStorage.g }; };
const montar = (J, cen, n) => { const c = J.CENARIOS[cen], m = { s: n * 97 }, elenco = []; for (let i = 0; i < n; i++) elenco.push(J.novaPessoa(() => J.rnd(m), elenco)); return { nome: c.nome, texto: '', planta: c.planta, dinamica: c.dinamica, din: Object.assign({}, J.DINAMICAS[c.dinamica || 'sobrevivencia']), conhecem: 1, elenco }; };
const nascer = (J, a, nome) => J.criar({ nome, planta: a.planta, din: a.din, elenco: a.elenco, conhecem: a.conhecem, semente: 9 });

test('cinco pessoas num mercado e oito numa casa: cada universo segue de onde parou', () => {
  const { J, U } = abrir(), a = montar(J, 'mercado', 5), b = montar(J, 'casa', 8), x = U.criar(a), y = U.criar(b, 'A casa da rua');
  assert.ok(x && y && x !== y); assert.strictEqual(U.lista().length, 2); assert.strictEqual(U.um(y).nome, 'A casa da rua'); assert.strictEqual(U.um(x).nome, a.nome); assert.ok(/^5 pessoas/.test(U.situacao(U.um(x)))); assert.strictEqual(U.abrir(x), null, 'ainda não começou');
  const m = nascer(J, a, 'x'), n = nascer(J, b, 'y'); for (let i = 0; i < 700; i++) J.tique(m); for (let i = 0; i < 200; i++) J.tique(n); assert.ok(U.guardar(x, m) && U.guardar(y, n));
  const m2 = U.abrir(x), n2 = U.abrir(y); assert.strictEqual(m2.t, m.t); assert.strictEqual(n2.t, n.t); assert.strictEqual(m2.gente.length, 5); assert.strictEqual(n2.gente.length, 8);
  for (let i = 0; i < 300; i++) { J.tique(m); J.tique(m2); } assert.strictEqual(J.salvar(m2), J.salvar(m), 'a vida continua igual depois de guardar e abrir'); assert.ok(/Dia 1/.test(U.situacao(U.um(x))));
});
test('renomear, duplicar, voltar ao primeiro dia e apagar mexem só naquele universo', () => {
  const { J, U, g } = abrir(), a = montar(J, 'casa', 3), x = U.criar(a, 'Um'), y = U.criar(a, 'Um'); assert.strictEqual(U.um(y).nome, 'Um 2');
  const m = nascer(J, a, 'x'); for (let i = 0; i < 90; i++) J.tique(m); U.guardar(x, m); const z = U.duplicar(x); assert.strictEqual(U.abrir(z).t, m.t); U.renomear(z, 'Outro'); assert.strictEqual(U.um(z).nome, 'Outro'); assert.strictEqual(U.um(x).nome, 'Um');
  U.recomecar(x); assert.strictEqual(U.abrir(x), null); assert.strictEqual(U.montagem(x).elenco.length, 3); assert.ok(U.abrir(z)); U.apagar(z); assert.strictEqual(U.um(z), null); assert.strictEqual(U.lista().length, 2); assert.strictEqual(Object.keys(g).filter(k => k.indexOf(z) >= 0).length, 0);
});
test('sem espaço, avisa e não estraga o que já estava guardado', () => {
  const { J, U } = abrir(1.6e5), a = montar(J, 'casa', 4), x = U.criar(a, 'Primeiro'), m = nascer(J, a, 'x'); for (let i = 0; i < 60; i++) J.tique(m); assert.ok(U.guardar(x, m)); const t = m.t; let ok = true; for (let k = 0; k < 6 && ok; k++) ok = !!U.duplicar(x); assert.strictEqual(ok, false); assert.ok(U.cheio); assert.strictEqual(U.abrir(x).t, t); for (const u of U.lista()) assert.ok(U.montagem(u.id), u.nome);
});

test('pensar aos pedaços, entre um quadro e outro, dá na mesma história', () => {
  const K = carregar({ global: { performance } }), retrato = m => m.gente.map(p => p.c + ':' + (p.acao ? p.acao.id : '-') + ':' + p.nec.fome.nivel.toFixed(3)).join('|');
  const a = filme(K, 'mercado', 6, { pessoas: 7 }), b = filme(K, 'mercado', 6, { pessoas: 7 }); let pedacos = 0;
  for (let i = 0; i < 400; i++) { K.tique(a); K.passar(b); if (i % 3) while (K.pensar(b, .5)) pedacos++; else K.pensar(b, .5); if (i % 3) assert.equal(retrato(a), retrato(b), 'minuto ' + i); }
  assert.ok(pedacos > 50, 'a decisão não foi fatiada'); assert.equal(K.salvar(a), K.salvar(b));
});

test('a montagem em andamento volta se o sistema fechar o app no meio', () => {
  const { J, U, g } = abrir(), a = montar(J, 'casa', 4); assert.strictEqual(U.retomar(), null);
  assert.ok(U.anotar('elenco', a)); const r = U.retomar(); assert.strictEqual(r.tela, 'elenco'); assert.strictEqual(JSON.stringify(r.cfg), JSON.stringify(a)); assert.ok(U.retomar(), 'se o app cair logo depois de voltar, volta de novo'); U.esquecer(); assert.strictEqual(U.retomar(), null);
  g['mls-rascunho'] = '{"tela":"elenco"'; assert.strictEqual(U.retomar(), null, 'rascunho estragado não derruba nada'); assert.strictEqual(U.lista().length, 0, 'rascunho não vira universo');
});
