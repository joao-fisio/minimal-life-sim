'use strict';
const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar.js');
const J = carregar(), roda = (m, n, cada) => { for (let i = 0; i < n && !m.fim; i++) { J.passar(m, 1); if (cada) cada(m); } return m; };

test('a mesma conta serve para qualquer atividade: água pede traje, terra pede ferramenta, rua perigosa pede proteção', () => {
  const m = filme(J, 'mansao', 3), p = m.gente.filter(q => q.idade > 17)[0], op = id => ({ id, partes: [], local: { c: p.c, o: 0 } }), ob = cl => (m.mapa.classes[cl] || [])[0];
  const agua = ob('nadar') || ob('mergulho'); assert.ok(agua, 'a mansão tem piscina'); const na = J.exigencias(m, p, Object.assign(op('nadar'), { local: { c: agua.c, o: agua.id } })); assert.ok(na.molha && na.enxuga && na.enxague, JSON.stringify(na));
  const ho = J.exigencias(m, p, op('horta')); assert.ok(ho.cava && ho.corta && ho.maos); const s = filme(J, 'mercado', 2), q = s.gente.filter(x => x.idade > 17)[0], ex = J.exigencias(s, q, { id: 'explorar', partes: [], local: { c: q.c, o: 0 } }); assert.ok(ex.defende && ex.corpo && ex.comida && ex.bebida && ex.carrega, JSON.stringify(ex));
  for (const id in J.ACOES) { const r = J.exigencias(m, p, op(id)); for (const k in r) assert.ok(J.FALTAS[k] && r[k] > 0 && r[k] <= 1, id + ' pede ' + k); }
  for (const t in J.COISAS) for (const k in J.COISAS[t].ajuda || {}) assert.ok(J.FALTAS[k], t + ' ajuda em ' + k);
});
test('quem nada põe roupa de banho, quem sai do banho vai de toalha, e todo mundo volta a se vestir', () => {
  let banho = 0, toalha = 0, longe = 0, vestiu = 0; const era = {};
  for (const [c, s] of [['hotel', 1], ['sitio', 1], ['mansao', 1]]) roda(filme(J, c, s), 1440, m => { for (const p of m.gente) { if (!p.vivo || p.fora) continue; const k = c + s + p.id, t = p.traje || ''; if (t === 'banho' && p.acao && p.acao.id === 'nadar') banho++; if (t === 'toalha') { toalha++; if (m.t - p.trajeT > 430) longe++; } if (era[k] && !t) vestiu++; era[k] = t; } });
  assert.ok(banho > 5, 'nadou de roupa de banho por ' + banho + ' min'); assert.ok(toalha > 10, 'andou de toalha por ' + toalha + ' min'); assert.ok(vestiu > 5); assert.strictEqual(longe, 0, 'ninguém passa o dia de toalha');
});
test('ferramenta é finita, vai com a pessoa e volta para o lugar', () => {
  let levou = 0, devolveu = 0; const m = filme(J, 'repouso', 1), usou = {}; roda(m, 1440, () => {
    for (const p of m.gente) { const a = p.acao, x = a && a.passos && a.passos[a.i]; if (x && x.op === 'devolver' && a.fase === 'fazendo') devolveu++; if (a && !a.passos && a.fase === 'fazendo' && a.rende > 0) { levou++; usou[a.id] = 1; } }
    for (const k in m.saiu || {}) assert.ok(m.saiu[k] >= 0);
  });
  for (const o of m.mapa.objs) for (const t in J.COISAS) if (J.COISAS[t].unico && m.saiu && m.saiu[o.id + t]) assert.ok(m.saiu[o.id + t] <= J.COISAS[t].unico, 'mais ' + t + ' do que existe'); assert.ok(levou > 5 && devolveu > 0, JSON.stringify({ levou, devolveu, usou }));
});
test('ir preparado traz mais e machuca menos', () => {
  const vai = arma => { let traz = 0, fere = 0; const m = filme(J, 'mercado', 4), txt = J.salvar(m); for (let i = 0; i < 260; i++) { const w = i % 20 ? vai.m : (vai.m = J.carregar(txt)); w.s = i * 7717 + 13; const p = w.gente.filter(q => q.idade > 20 && q.vivo && !q.ferido)[0]; if (!p) continue; const antes = w.comida; w.coisas = []; if (arma) for (const t of ['coleteReforcado', 'faca', 'mochilaDeMao']) J.novaCoisa(w, p, t); p.fora = 1; J.voltarDaRua(w, p); traz += w.comida - antes; if (p.ferido || !p.vivo) fere++; p.ferido = 0; p.fora = 0; } return { traz, fere }; };
  const com = vai(1), sem = vai(0); assert.ok(com.fere < sem.fere * .85, JSON.stringify({ com, sem })); assert.ok(com.traz > sem.traz * 1.1, JSON.stringify({ com, sem }));
});
test('antes de alguém sair para o perigo, os outros ajudam a preparar', () => {
  let avisou = 0, ajudou = 0, fez = 0; for (const s of [1, 4]) { const m = filme(J, 'mercado', s), ja = {}; m.comida = 7; m.agua = 60; roda(m, 1440 * 2, () => { for (const p of m.gente) { const a = p.acao; if (!a || !a.passos || ja[p.id] === a) continue; ja[p.id] = a; if (a.passos.some(x => x.op === 'avisar')) avisou++; if (a.passos.some(x => x.op === 'equipar')) { ajudou++; if (a.passos.some(x => x.fez)) fez++; } } }); }
  assert.ok(avisou > 0 && ajudou > 0, JSON.stringify({ avisou, ajudou, fez }));
});
test('fechar o app no meio do preparo não perde nada', () => {
  const m = filme(J, 'hotel', 2); let g = null; roda(m, 1200, () => { if (!g && m.gente.some(p => p.traje) && m.gente.some(p => p.acao && p.acao.prepara)) g = J.salvar(m); }); assert.ok(g); const a = J.carregar(g), b = J.carregar(g); roda(a, 200); roda(b, 200); assert.strictEqual(J.salvar(a), J.salvar(b));
});
