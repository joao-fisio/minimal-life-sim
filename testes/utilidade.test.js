const test = require('node:test'), assert = require('node:assert'), { carregar } = require('./carregar.js'), J = carregar({ tela: 1 }), todos = []; for (const a in J.BIBLIOTECA) todos.push(...J.BIBLIOTECA[a].itens);
test('nenhum objeto é inútil, com qualquer material, estado, estampa ou idade', () => {
  const vazios = []; for (const t of todos) for (let m = 0; m < J.MATERIAIS.length; m++) for (const e of [0, 2]) for (const f of [0, 4]) for (const idade of [5, 14, 30, 78]) if (!J.OBJ[t].classes.some(c => J.UTIL[c] || J.SERVE[c]) && !J.ofertasDe({ t, v: { m, e, f, c: 0 } }, idade).length) vazios.push(t + ' ' + [m, e, f, idade]);
  assert.deepStrictEqual(vazios.slice(0, 20), []);
});
test('a ficha de cada objeto diz para que ele serve', () => { for (const t of todos) assert.ok(J.serve(t).length, t); });
test('uso próprio respeita idade, energia e tem frase inteira', () => {
  let n = 0; for (const t of todos) { const U = J.OBJ[t].faz; if (!U) continue; n++; assert.ok(U.diz[0] && U.diz[1] && U.dur[1] >= U.dur[0] && U.dur[0] > 0 && U.ate > U.de, t); assert.ok(Object.keys(U.da).length && Object.keys(U.da).every(k => isFinite(U.da[k])), t); assert.ok(U.oferta !== undefined || J.ofertasDe({ t }, Math.min(U.ate, Math.max(U.de, 30))).some(o => o.g === 'proprio'), t); assert.ok(!J.ofertasDe({ t }, U.de - 1).some(o => o.g === 'proprio'), t); }
  assert.ok(n > 80, 'só ' + n); for (const t of ['chopeira', 'pipa']) assert.ok(J.OBJ[t].faz.de >= 18);
});
test('mais de um milhão de versões, e a estampa muda o desenho', () => {
  assert.ok(J.quantasPecas().versoes > 1e6); assert.ok(todos.length > 390); const Mo = J.Moveis, d = (t, v) => { const l = []; Mo.objeto((c, x, y, w, h) => l.push([c, x, y, w, h].join()), t, { n: 5, v, giro: '', d: 'f', viz: { c: 0, b: 0, l: 0, r: 0 }, cheio: 1, luz: 1, ceu: 'dia', sala: 'sala' }); return l.join('|'); };
  for (const t of ['sofa', 'poltrona', 'mesa', 'vagao', 'balcaoBar', 'provador']) { const s = new Set(); for (let f = 0; f < J.ESTAMPAS.length; f++) s.add(d(t, { m: 0, c: 0, e: 0, f })); assert.strictEqual(s.size, J.ESTAMPAS.length, t); }
});
test('os ambientes pedidos existem, com tudo que citam e com chão livre para andar', () => {
  assert.ok(Object.keys(J.BLOCOS).length > 125); const pr = []; for (const k in J.PRATELEIRAS) pr.push(...J.PRATELEIRAS[k]); assert.deepStrictEqual(pr.slice().sort(), Object.keys(J.BLOCOS).sort());
  for (const b in J.BLOCOS) { const B = J.BLOCOS[b]; assert.ok(B.linhas.length === 7 && B.linhas.every(l => l.length === 7), b); for (const l of B.linhas) for (const c of l) assert.ok(c === '.' || c === '#' || J.OBJ[B.leg && B.leg[c] || J.LETRA[c]], b + ' ' + c); const M = J.montarMapa({ cols: 1, lins: 1, blocos: [b], lados: { 'b0,0': 'saida' } }); assert.ok(M.salas[0].cels.length >= 12, b + ' tem só ' + M.salas[0].cels.length); }
});
test('no mato, árvore é maior que gente e nenhum pedaço se repete igual ao vizinho', () => {
  let topo = 0, l = 99, r = -99; J.Moveis.alta((c, x, y, w) => { topo = Math.min(topo, y); l = Math.min(l, x); r = Math.max(r, x + w); }, 'arvore', 0, 'f', 1); assert.ok(-topo + 14 > 60 && r - l > 44, 'árvore ' + (14 - topo) + ' x ' + (r - l));
  const p = J.CENARIOS.ilha.planta, a = J.linhasDe(p, 0, 2).join(), b = J.linhasDe(p, 3, 2).join(); assert.notStrictEqual(a, b);
});
