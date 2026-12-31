const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar.js');
const J = carregar(), planta = (cols, lins, blocos, lados) => ({ cols, lins, blocos, lados });
const SEM_NADA = planta(2, 1, ['sala', 'escritorio'], { 'd0,0': 'porta' }), SEM_CAMA = planta(2, 2, ['sala', 'banheiro', 'cozinha', 'patio'], { 'd0,0': 'porta', 'b0,0': 'porta', 'd0,1': 'porta', 'b1,1': 'saida' }), COM_HORTA = planta(2, 2, ['quarto', 'banheiro', 'cozinha', 'patio'], { 'd0,0': 'porta', 'b0,0': 'porta', 'd0,1': 'porta', 'b1,1': 'saida' });
const rodar = (p, s, dias, muda) => { const m = filme(J, 'casa', s, Object.assign({ planta: p, pessoas: 7 }, muda)); let ex = 0; while (!m.fim && m.t < m.ini + dias * 1440) { J.tique(m); if (m.extras.length !== ex) { ex = m.extras.length; const f = J.campo(m.mapa, m.gente.find(q => J.presente(q) && m.mapa.livre[q.c]) ? m.gente.find(q => J.presente(q) && m.mapa.livre[q.c]).c : m.mapa.meio); for (const o of m.mapa.objs) if (o.cl.length) assert.ok(m.mapa.viz(o.c).some(v => f.d[v] >= 0), 'o improviso ' + m.extras[ex - 1].t + ' fechou ' + o.t); } } return m; };
const tem = (m, t) => m.extras.some(x => x.t === t), DURO = { saida: 'trancada', dias: 6, agua: 1, chega: 0, mortes: 0, resgate: 0 };
test('sem cozinha, sem banheiro e sem cama: aparecem fogareiro, cantinho, pia e camas no chão', () => {
  const v = { fogareiro: 0, latrina: 0, bacia: 0, ninho: 0, cozinhou: 0 }; for (const s of [1, 2, 3, 4]) { const m = rodar(SEM_NADA, s, 4, { din: DURO }); assert.ok(tem(m, 'monte'), 'sem lugar para a comida'); for (const k in v) if (tem(m, k)) v[k]++; if (m.gente.some(p => p.feitos.cozinhou)) v.cozinhou++; assert.ok(m.gente.every(p => p.nec.fome.nivel > 0 || m.comida < 3 || m.regras.cota), 'passaram fome com comida no monte'); }
  for (const k in v) assert.ok(v[k] >= 3, k + ' só apareceu em ' + v[k] + ' de 4');
});
test('sem quarto, quem dorme no chão forra um canto', () => { let n = 0; for (const s of [5, 6, 7]) n += rodar(SEM_CAMA, s, 3, { din: DURO }).extras.filter(x => x.t === 'ninho').length; assert.ok(n >= 6, 'só ' + n + ' camas improvisadas'); });
test('improvisar é sempre uma opção, mesmo com a casa completa', () => {
  const m = filme(J, 'casa', 3, {}), vistas = {}; for (let i = 0; i < 1440; i++) { J.tique(m); if (i % 40) continue; for (const p of m.gente) if (J.acordado(p) && p.idade > 15) for (const o of J.opcoes(m, p, true).l) vistas[o.id] = 1; }
  for (const id of ['montarFogo', 'montarBacia', 'montarLatrina', 'montarCama', 'improvisar', 'banheiro', 'falarSozinho']) assert.ok(vistas[id], id + ' nunca foi considerado');
});
test('com tudo em casa alguém ainda inventa, e o normal continua sendo o normal', () => {
  let ideias = 0, cama = 0, outro = 0, vaso = 0, mato = 0; for (const s of [1, 2, 3]) { const m = filme(J, 'casa', s, {}), ant = {}; while (m.t < m.ini + 4 * 1440) { J.tique(m); for (const p of m.gente) { const a = p.acao, k = a && a.fase === 'fazendo' ? a.id + a.ini : ''; if (!k || ant[p.id] === k) continue; ant[p.id] = k; if (a.id === 'banheiro') vaso++; if (a.id === 'improvisar') mato++; if (a.id === 'dormir' && p.idade > 2) m.mapa.objs[a.obj - 1] && m.mapa.objs[a.obj - 1].t === 'cama' ? cama++ : outro++; } } ideias += m.extras.length; }
  assert.ok(ideias >= 2, 'só ' + ideias + ' ideias em doze dias'); assert.ok(ideias <= 24, 'ideias demais: ' + ideias); assert.ok(cama > outro * 2, 'cama ' + cama + ', outro lugar ' + outro); assert.ok(mato < vaso * .2, 'mato ' + mato + ', vaso ' + vaso);
});
test('noite ruim e briga fazem trocar de lugar para dormir', () => {
  const m = filme(J, 'casa', 4, {}); while (m.t < m.ini + 1440 * 2) J.tique(m); const p = m.gente.find(q => q.idade > 17 && J.presente(q) && Object.keys(m.dono).some(o => m.dono[o] === q.id && m.mapa.livre[m.mapa.viz(m.mapa.objs[o - 1].c)[0]] !== undefined)), o = m.mapa.objs[Object.keys(m.dono).find(k => m.dono[k] === p.id) - 1];
  J.largar(m, p); const onde = () => J.achar(m, p, ['repouso'], J.campo(m.mapa, p.c)); p.malDormiu = {}; const antes = onde(); p.malDormiu[o.sala] = 36; for (const q of m.gente) if (q !== p && J.presente(q) && m.mapa.salaDe[q.c] === o.sala) J.rel(p, q.id).mag = 90; const depois = onde();
  assert.ok(antes && depois); assert.notStrictEqual(m.mapa.salaDe[depois.c], o.sala, 'continuou no mesmo quarto');
});
test('o que ninguém usa some do mapa, e o filme salvo lembra disso', () => {
  const m = filme(J, 'casa', 2, {}); while (m.t < m.ini + 600) J.tique(m); const c = m.mapa.salas.reduce((a, s) => a.concat(s.cels), []).find(k => J.cabeExtra(m, k, null)), o = J.porExtra(m, 'fogareiro', c, m.gente[0]), n = m.mapa.classes.fogao.length; o.x.uso = m.t - 9000; assert.strictEqual(J.encostado(m), o); J.tirarExtra(m, o);
  assert.strictEqual(m.mapa.classes.fogao.length, n - 1); assert.ok(m.mapa.livre[c]); const v = J.carregar(J.salvar(m)); assert.ok(v.mapa.livre[c]); assert.strictEqual(v.mapa.classes.fogao.length, n - 1); assert.deepStrictEqual(v.mapa.salas.map(s => s.cels.join()), m.mapa.salas.map(s => s.cels.join()));
});
test('com horta e pouca água, às vezes o quintal vira banheiro seco e a horta é adubada', () => { let seco = 0, adubo = 0; for (const s of [1, 2, 3, 4, 5, 6]) { const m = rodar(COM_HORTA, s, 5, { din: Object.assign({}, DURO, { dias: 3 }) }); if (tem(m, 'latrina')) seco++; if (m.diario.some(d => /adub/.test(d.txt)) || m.adubo > 0) adubo++; } assert.ok(seco > 0, 'nunca aconteceu'); assert.ok(adubo > 0, 'a horta nunca foi adubada'); });
test('salvar e abrir mantém o que foi construído', () => { const m = rodar(SEM_NADA, 2, 3, { din: DURO }), n = J.carregar(J.salvar(m)); assert.deepStrictEqual(n.mapa.objs.map(o => o.t + o.c).join(), m.mapa.objs.map(o => o.t + o.c).join()); for (let i = 0; i < 600 && !n.fim; i++) J.tique(n); });
