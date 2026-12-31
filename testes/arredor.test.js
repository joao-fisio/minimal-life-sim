'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), { carregar, filme } = require('./carregar.js');
const nada = () => {}, ctx2 = c => ({ canvas: c, fillRect: nada, clearRect: nada, beginPath: nada, arc: nada, fill: nada, stroke: nada, strokeRect: nada, save: nada, restore: nada, translate: nada, scale: nada, setTransform: nada, rect: nada, clip: nada, drawImage() { c.colas = (c.colas || 0) + 1; }, getImageData: (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData: nada, createRadialGradient: () => ({ addColorStop: nada }) });
const J = carregar({ tela: 1, global: { document: { createElement: () => { const c = { width: 0, height: 0 }; const g = ctx2(c); c.getContext = () => g; return c; } }, window: {} } }), A = J.Arredor;
const papel = () => { const c = { width: 720, height: 1520 }; return ctx2(c); };
test('cada tipo de lugar tem a sua volta', () => {
  const T = { casa: 'bairro', escritorio: 'centro', fazenda: 'campo', floresta: 'mata', ilha: 'ilha', pescadores: 'praia', navio: 'mar', trem: 'trilho', deserto: 'deserto', marte: 'marte', basePolar: 'neve', estacaoEspacial: 'espaco', submarino: 'fundo', voo: 'nuvens', bunker: 'subsolo', metro: 'subsolo' };
  for (const id in T) assert.equal(A.tema(filme(J, id, 3, { pessoas: 2 })), T[id], id);
});
test('todo cenário pinta a sua volta inteira, de perto e de longe, sem deixar pedaço para trás', () => {
  for (const id in J.CENARIOS) { const m = filme(J, id, 2, { pessoas: 2 }), g = papel(), M = m.mapa, px = 720 / ((M.W + 2) * 16); let n = 0; do { assert.ok(A.volta(g, 720, 1520, m, px, px * 16, 400, 10 + n / 30), id); n++; } while (A.sabe(m).falta && n < 200); assert.ok(n < 200, id + ' nunca termina'); assert.ok(A.sabe(m).ordem.length <= 130, id); }
});
test('nada nasce em cima do cenário nem no meio da rua', () => {
  for (const id of ['casa', 'republica', 'fazenda', 'floresta', 'hospital', 'pescadores']) { const m = filme(J, id, 5, { pessoas: 2 }), X = A.sabe(m), g = papel(); for (let k = 0; k < 60; k++) A.volta(g, 720, 1520, m, .8, 100, 300, k); let n = 0; for (const k in X.nas) for (const q of X.nas[k]) { n++; const a = q.x - q.o.x / 16, b = q.y - q.o.y / 16; for (const f of X.dentro) assert.ok(!(a + q.o.c.width / 16 > f[0] && a < f[2] && b + q.o.c.height / 16 > f[1] && b < f[3]), id + ': ' + q.o.k + ' invadiu a casa'); } assert.ok(n > 30, id + ' ficou vazio: ' + n); }
});
test('a mesma casa tem sempre a mesma vizinhança', () => { const faz = () => { const m = filme(J, 'casa', 3, { pessoas: 2 }), g = papel(); for (let k = 0; k < 40; k++) A.volta(g, 720, 1520, m, 1, 100, 300, k); const X = A.sabe(m); return Object.keys(X.nas).sort().map(k => X.nas[k].map(q => q.o.k + q.x.toFixed(1) + q.y.toFixed(1)).join()).join('|'); }; assert.equal(faz(), faz()); });
test('as nuvens mudam com o tempo e nunca saltam de um quadro para o outro', () => {
  const m = filme(J, 'casa', 3, { pessoas: 2 }), ver = (k, seg, t0) => { m.ceu.k = k; let soma = 0, ant = null, pior = 0, N; for (let i = 0; i < seg * 30; i++) { N = A.nuvens(m, t0 + i / 30); soma += N.l.length; if (ant) for (const c of N.l) { const v = ant.filter(z => z[4] === c[4])[0]; if (v) pior = Math.max(pior, Math.abs(v[0] - c[0]), Math.abs(v[5] - c[5]) * 10); } ant = N.l.map(c => c.slice()); } return { n: soma / seg / 30, pior, v: N.v.slice() }; }; m.t = m.ini + (11 * 60 - J.hora(m) * 60);
  const calor = ver('calor', 60, 0), fechado = ver('nublado', 60, 60), vento = ver('vento', 60, 120); assert.ok(fechado.n > calor.n * 2, 'nublado com poucas nuvens: ' + calor.n + ' ' + fechado.n); assert.ok(vento.v[2] > fechado.v[2] * 2, 'vento não apressou'); for (const x of [calor, fechado, vento]) assert.ok(x.pior < .3, 'nuvem saltou ' + x.pior);
});
test('onde não há céu não chove, e ninguém fala do tempo', () => {
  for (const id of ['submarino', 'estacaoEspacial', 'voo', 'bunker', 'metro']) { const m = filme(J, id, 4, { pessoas: 4 }); m.ceu.k = 'chuva'; m.ceu.ate = 0; for (let i = 0; i < 1500; i++) J.tique(m); assert.equal(m.ceu.k, 'sol', id); assert.ok(!J.chovendo(m)); for (const k of ['chuva', 'sol', 'calor', 'vento', 'neblina']) assert.ok(!J.TOM[k](m, m.gente[0], m.gente[1]), id + ' fala de ' + k); assert.ok(!m.diario.some(d => /chov|chuva|temporal|garoa|neblina|nevar|vento ficou/.test(d.txt)), id + ': ' + (m.diario.filter(d => /chov|chuva|temporal|garoa|neblina|nevar|vento ficou/.test(d.txt))[0] || {}).txt); }
});
test('em Marte o tempo é de sol, frio e poeira', () => { const m = filme(J, 'marte', 4, { pessoas: 3 }), v = {}; for (let i = 0; i < 6000; i++) { J.tique(m); v[m.ceu.k] = 1; } for (const k in v) assert.ok(/^(sol|frio|vento)$/.test(k), k); });
