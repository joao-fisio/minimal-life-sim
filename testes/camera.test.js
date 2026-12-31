'use strict';
const test = require('node:test'), assert = require('node:assert'), { assistir } = require('./assistir.js');
test('arrastar sem parar para qualquer lado não perde o cenário de vista', () => {
  const r = assistir({ cenario: 'casa', semente: 2, antes: 60, segundos: 1 }), { J, m, F } = r, M = m.mapa; let vezes = 0;
  for (const [w, h] of [[360, 640], [760, 300], [1900, 900], [820, 1180]]) for (const z of [4, 9, 18, 40, 90, 130]) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1]]) {
    const v = { x: 0, y: 40, w: w * .9, h }, c = { x: M.W / 2, y: M.H / 2, z, meio: 40 + h / 2 }; for (let i = 0; i < 400; i++) { c.x += dx * 3; c.y += dy * 3; J.conter(c, M, v, w); } vezes++;
    const tela = (x, y) => [w / 2 + (x - c.x) * z, c.meio + (y - c.y) * z], [x0, y0] = tela(0, 0), [x1, y1] = tela(M.W, M.H), sobraX = Math.max(0, Math.min(x1, v.w) - Math.max(x0, 0)), sobraY = Math.max(0, Math.min(y1, v.y + v.h) - Math.max(y0, v.y));
    assert.ok(sobraX >= Math.min(v.w - J.BEIRA * z - 1, (x1 - x0) - 1), 'some para o lado: ' + [w, h, z, dx, dy, sobraX]); assert.ok(sobraY >= Math.min(v.h - J.BEIRA * z - 1, (y1 - y0) - 1), 'some para cima ou para baixo: ' + [w, h, z, dx, dy, sobraY]);
  }
  assert.ok(vezes > 100);
});
const rodar = (foco, vel) => { const { J, m } = assistir({ cenario: 'republica', semente: 4, antes: 700, segundos: .1 }); J.Dialogo.zerar(m);  const f = foco(J, m), d = J.Diretor(f), L = [], ali = {}, cheia = {}; let t = 1000, P = null; for (let i = 0; i < 2400; i++) { if (i % 4 === 0) { J.passar(m); for (const p of m.gente) if (J.presente(p)) { ali[p.id] = (ali[p.id] || 0) + 1; const s = m.mapa.salaDe[p.c]; cheia[s] = (cheia[s] || 0) + 1; } } t += 250; const x = d.plano(m, t, vel || 1); assert.ok(x, 'ficou sem plano'); if (x !== P) { P = x; L.push({ tipo: x.tipo, ids: x.ids.slice(), sala: x.sala, onde: x.ids.map(k => m.mapa.salaDe[J.gente(m, k).c]) }); } } return { J, m, f, L, ali, cheia }; };
test('diretor entre pessoas escolhidas só mostra cena em que uma delas está', () => {
  const { f, L, ali } = rodar((J, m) => ({ pessoas: m.gente.filter(p => p.vivo).slice(0, 3).map(p => p.id) })), vistas = new Set(); for (const x of L) if (x.ids.length) { assert.ok(x.ids.some(i => f.pessoas.indexOf(i) >= 0) || x.tipo === 'perto', 'mostrou outra gente: ' + x.ids); x.ids.forEach(i => f.pessoas.indexOf(i) >= 0 && vistas.add(i)); }
  const alheias = L.filter(x => x.ids.length && !x.ids.some(i => f.pessoas.indexOf(i) >= 0)).length; assert.ok(alheias < L.length * .12, alheias + ' de ' + L.length + ' planos só de quem ouve'); for (const i of f.pessoas) assert.ok(vistas.has(i) || (ali[i] || 0) < 120, 'esteve em casa e nunca apareceu: ' + i); assert.ok(vistas.size > 1); assert.ok(L.length > 40, 'cortou pouco');
});
test('diretor entre cômodos escolhidos não sai deles', () => {
  const { f, L, cheia } = rodar((J, m) => ({ salas: m.mapa.salas.filter(s => s.cels.length > 6).slice(0, 2).map(s => s.id) })), vistas = new Set(); for (const x of L) { assert.notEqual(x.tipo, 'geral'); if (x.sala >= 0) { assert.ok(f.salas.indexOf(x.sala) >= 0, 'foi para outro cômodo'); vistas.add(x.sala); } } for (const s of f.salas) assert.ok(vistas.has(s) || (cheia[s] || 0) < 60, 'havia gente no cômodo e ele nunca apareceu: ' + s); assert.ok(vistas.size);
});
test('quem sai de cena solta a escolha, e olhar a ficha de alguém não a desfaz', () => {
  const { J, m, F } = assistir({ cenario: 'casa', semente: 3, antes: 300, segundos: .1 }), a = m.gente[0].id, b = m.gente[1].id; F.filmar({ modo: 'diretor', foco: { pessoas: [a, b] } }); F.seguir('pessoa', [m.gente[2].id]); assert.equal(F.modo, 'pessoa'); F.voltar(); assert.deepEqual([...F.foco.pessoas], [a, b]);
  J.gente(m, a).vivo = false; F.voltar(); assert.deepEqual([...F.foco.pessoas], [b]); J.gente(m, b).vivo = false; F.voltar(); assert.equal(F.foco, null); assert.equal(F.modo, 'diretor');
});
const braco = (de, ate, seg) => { const { J } = assistir({ cenario: 'casa', semente: 2, antes: 5, segundos: .1 }), b = J.Braco(), c = Object.assign({}, de), L = []; const P = { tipo: 'perto', ids: [1], t0: 0, novo: 1 }; for (let i = 0; i < seg * 30; i++) { b.ir(c, typeof ate === 'function' ? ate(i) : ate, P, 1 / 30, 360); P.novo = 0; L.push(Object.assign({}, c)); } return L; };
test('a câmera arranca devagar e chega sem passar do ponto', () => {
  const L = braco({ x: 5, y: 5, z: 60, meio: 300 }, { x: 8, y: 5, z: 60, meio: 300 }, 5), v = L.map((c, i) => i ? c.x - L[i - 1].x : c.x - 5), pico = v.indexOf(Math.max.apply(null, v)); assert.ok(v[0] < v[pico] * .5, 'arrancou de uma vez'); assert.ok(pico > 3); assert.ok(L.every(c => c.x < 8.04), 'passou do ponto'); assert.ok(Math.abs(L[L.length - 1].x - 8) < .03, 'não chegou');
});
test('viagem longa recua no caminho e volta a fechar', () => { const L = braco({ x: 3, y: 3, z: 80, meio: 300 }, { x: 30, y: 20, z: 80, meio: 300 }, 7), menor = Math.min.apply(null, L.map(c => c.z)), f = L[L.length - 1]; assert.ok(menor < 60, 'não recuou: ' + menor); assert.ok(Math.abs(f.z - 80) < 2 && Math.abs(f.x - 30) < .1, 'não chegou'); });
test('um passo miúdo de quem está no quadro não mexe a câmera', () => { const L = braco({ x: 5, y: 5, z: 60, meio: 300 }, i => ({ x: 5 + (i % 20 < 10 ? .12 : -.12), y: 5, z: 60, meio: 300 }), 4); assert.ok(L.every(c => Math.abs(c.x - 5) < .13)); assert.ok(L.slice(30).every((c, i, l) => !i || Math.abs(c.x - l[i - 1].x) < .004), 'tremeu'); });
test('dois acontecimentos juntos: a câmera passa pelos dois', () => {
  const { J, m } = assistir({ cenario: 'republica', semente: 4, antes: 700, segundos: .1 }); J.Dialogo.zerar(m); const d = J.Diretor(null), g = m.gente.filter(p => J.presente(p) && !p.colo).slice(0, 4), vistos = {}; let t = 1000; d.plano(m, t, 1); t += 2500; d.fato({ quem: [g[0].id], peso: 3 }, t, m); d.fato({ quem: [g[1].id], peso: 2 }, t, m); for (let i = 0; i < 56; i++) { t += 160; const P = d.plano(m, t, 1); P.ids.forEach(x => { vistos[x] = 1; }); } assert.ok(vistos[g[0].id] && vistos[g[1].id], 'perdeu um deles');
});
