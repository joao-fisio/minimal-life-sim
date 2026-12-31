'use strict';
const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar.js');
const J = carregar({ tela: 1 }), A = J.Atuacao, E = J.Efeitos, B = J.Boneco, Mo = J.Moveis, falta = (l, tem) => l.filter(x => !tem(x));

test('cada ação, passo de plano, gesto, coisa e objeto tem desenho', () => {
  const sem = (nome, l) => assert.deepStrictEqual(Array.from(l), [], nome + ' sem desenho');
  sem('ação', falta(Object.keys(J.ACOES), k => A.ATOS[k])); sem('passo', falta(Object.keys(J.OPS), k => A.OPS[k])); sem('gesto do corpo', falta(Object.keys(J.CORPO).concat('proprio'), k => A.CORPO[k]));
  sem('coisa', falta(Object.keys(J.COISAS), k => E.COISA[k] && E.MAO[A.prop(k)])); sem('gesto entre pessoas', falta(['abracar', 'consolar', 'separar', 'conversa', 'desculpa', 'apontar', 'cruzar'], k => A.GESTOS[k]));
  sem('objeto', falta(Object.keys(J.OBJ).filter(t => t !== 'pe' && t !== 'saida'),
    t => { let n = 0; const r = () => n++; try { Mo.objeto(r, t, { n: 3, viz: { c: 0, b: 0, l: 0, r: 0 }, v: null, giro: '', d: 'f', cheio: 1, luz: 1, ceu: 'dia', sala: 'sala' }); } catch (e) { return false; } return n > 0; }));
});
test('tudo o que vai na mão se desenha com a pessoa de verdade, de qualquer idade', () => {
  const m = filme(J, 'casa', 4), l = m.gente.slice(); for (const nome in E.MAO) for (const p of l.concat(null)) for (let n = 0; n < 2; n++) { let k = 0; const r = (c, x, y, w, h) => { k++; assert.ok(typeof c === 'string' && [x, y, w, h].every(isFinite), nome + ': traço torto'); }; E.MAO[nome](r, n, 1.3, p); assert.ok(k, nome + ' não desenha nada'); }
  const cores = {}; for (const p of l) E.MAO.toalha(c => { cores[c] = 1; }, 0, 0, p); assert.ok(Object.keys(cores).length > 6, 'a toalha é igual para todo mundo');
  for (let id = 1; id < 60; id++) for (const p of l) { const q = Object.create(p); q.id = id; q.v_toalha = null; const area = {}; E.MAO.toalha((c, x, y, w, h) => { area[c] = (area[c] || 0) + w * h; }, 0, 0, q); const c = Object.keys(area).sort((a, b) => area[b] - area[a])[0], n = [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16)); assert.ok(Math.max(n[0], n[1], n[2]) - Math.min(n[0], n[1], n[2]) > 55, 'toalha sem cor: ' + c); }
});
const confere = (m, onde, erros) => {
  const V = confere.V, t = m.t * .61, pos = {}, um = (tipo, ok, q) => { if (!ok) erros[tipo + ': ' + q] = 1; }; for (const p of m.gente) if (J.presente(p) && !p.colo) { const W = m.mapa.W; pos[p.id] = { p, x: p.c % W + .5, y: (p.c / W | 0) + .5, dx: 0, dy: 0 }; }
  for (const i in pos) for (const anda of [0, 1]) {
    const o = Object.assign({}, pos[i], { dx: anda }), p = o.p, R = A.compor(m, o, t, V, pos), q = p.acao ? p.acao.id + (p.acao.passos ? '/' + JSON.stringify(p.acao.passos[p.acao.i]) : '') : 'nada'; um('pose', B.quadros(R.pose, R.d === 'e' ? 'l' : R.d) > R.n, q + ' ' + R.pose + ' ' + R.d + R.n); um('lugar', isFinite(R.x) && isFinite(R.y) && Math.abs(R.x - o.x * 16) < (R.agua ? 96 : 40) && Math.abs(R.y - o.y * 16) < 48, q + ' ' + (R.x - o.x * 16 | 0) + ',' + (R.y - o.y * 16 | 0));
    if (R.mao) um('mão', E.MAO[R.mao.nome], q + ' ' + R.mao.nome); for (const f of R.frente) if (!f.bola) um('efeito', E.FX[f.fx], q + ' ' + f.fx); if (R.tapa) um('tapa', E.TAPA[R.tapa], q + ' ' + R.tapa); for (const u of R.usos) { um('uso', E.USO[u.uso], q + ' ' + u.uso); try { E.USO[u.uso](() => 0, t, u.ob, J.OBJ[u.ob.t], '', u.ob.c); } catch (e) { um('uso quebra', 0, q + ' ' + u.ob.t + ' ' + e.message); } } for (const x of R.mesa) um('mesa', E.MESA[x.nome], q + ' ' + x.nome);
    const v = A.veste(R, p).vis; if (p.idade < 18) um('menor vestido', v.peca !== 'lisa', q); if (v.peca === 'lisa') vistos.liso++; if (v.barriga) vistos.barriga++; vistos.quadros++;
  }
};
const vistos = { quadros: 0, liso: 0, barriga: 0, ops: {} };
test('um dia e meio de filme em lugares bem diferentes, sem nada faltando na tela', () => {
  const erros = {}; for (const [c, s, op] of [['casa', 3, { pessoas: 6, idades: [34, 36, 0, 8, 15, 70] }], ['ilha', 2, { pessoas: 5 }], ['hospital', 1, { pessoas: 5 }]]) { const m = filme(J, c, s, op); confere.V = {}; if (c === 'casa') m.gente[1].gravidez = { sem: 30, com: m.gente[0].id, soube: 1 }; for (let i = 0; i < 2160 && !m.fim; i++) { J.tique(m); for (const p of m.gente) if (p.acao && p.acao.passos && p.acao.passos[p.acao.i]) vistos.ops[p.acao.passos[p.acao.i].op] = 1; if (i % 3 === 0) confere(m, c, erros); } }
  assert.deepStrictEqual(Object.keys(erros).slice(0, 12), []); assert.ok(vistos.quadros > 5000 && vistos.barriga > 0 && Object.keys(vistos.ops).length > 5, JSON.stringify(vistos));
});
test('sem roupa é só um estado: vale para adultos, a roupa volta depois e a aparência guardada não muda', () => {
  const m = filme(J, 'casa', 5, { pessoas: 4, idades: [30, 40, 12, 4] }), [a, , b, d] = m.gente, antes = JSON.stringify(a.vis); for (const p of [a, b, d]) p.acao = { id: 'banho', i: 0, fase: 'fazendo', obj: 0, ini: m.t, ate: m.t + 9, dur: 9, ja: {} };
  assert.strictEqual(A.veste({}, a).vis.peca, 'lisa'); for (const p of [b, d]) { assert.notStrictEqual(A.veste({}, p).vis.peca, 'lisa'); const R = A.compor(m, { p, x: p.c % m.mapa.W + .5, y: (p.c / m.mapa.W | 0) + .5, dx: 0, dy: 0 }, 1, {}, {}); assert.ok(R.tapa || R.agua && R.agua.menor && (R.agua.vidro || R.agua.modo !== 'ducha'), 'criança no banho fica atrás do vidro embaçado, da espuma ou da água'); }
  a.acao = null; assert.strictEqual(A.veste({}, a), a); assert.strictEqual(JSON.stringify(a.vis), antes); assert.ok(J.salvar(m).indexOf('"peca":"lisa"') < 0);
});
