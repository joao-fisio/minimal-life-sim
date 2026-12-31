'use strict';
const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar.js'), J = carregar();
const planta = (l, saida) => ({ cols: l.length, lins: 1, blocos: l, lados: Object.assign({ 'b0,0': 'saida' }, ...l.slice(1).map((x, i) => ({ ['d' + i + ',0']: 'porta' }))) });
const mundo = (l, din, ex) => filme(J, 'casa', 11, Object.assign({ pessoas: 5, idades: [34, 41, 28, 66, 15], din: J.DINAMICAS[din], planta: planta(l) }, ex)), por = (m, p, sala) => { const s = m.mapa.salas.find(x => x.tipo === sala); p.c = s.cels.find(c => m.mapa.livre ? m.mapa.livre[c] : !m.mapa.objEm[c]) || s.cels[24]; p.antes = p.c; return s; };
const calmo = m => { for (const p of m.gente) { for (const n in p.nec) p.nec[n].nivel = 85; p.estresse = 10; p.acao = null; p.conversa = 0; p.traje = ''; } };

test('todo ambiente diz para que serve, e o costume dele é só dele', () => {
  for (const t in J.BLOCOS) { const C = J.COSTUMES[t]; assert.ok(C, 'sem costume: ' + t); assert.ok(J.FUNCOES[C.f], t + ': função ' + C.f); assert.ok(C.fala >= -1 && C.fala <= 1 && C.junto >= -1 && C.junto <= 1, t); }
  for (const t in J.COSTUMES) assert.ok(J.BLOCOS[t], 'costume de lugar que não existe: ' + t); assert.ok(J.COSTUMES.biblioteca.fala < -.7 && J.COSTUMES.bar.fala > .7);
});
test('na biblioteca se fala menos, e a emergência tira esse peso', () => {
  const nota = din => { const m = mundo(['biblioteca', 'sala'], din); calmo(m); const [a, b, c] = m.gente, A = J.SOCIAIS.conversar, r = {}; for (const s of ['biblioteca', 'sala']) { for (const p of m.gente) por(m, p, s); m.t += 10; const x = J.costumeNaNota(m, a, 'conversar', A, null, b, null); r[s] = x ? x.v : 0; } return r; };
  const dia = nota('rotina'), crise = nota('sobrevivencia'); assert.ok(dia.biblioteca < -4, 'biblioteca ' + dia.biblioteca); assert.ok(dia.sala > dia.biblioteca + 4); assert.ok(crise.biblioteca > dia.biblioteca * .7, 'na crise ' + crise.biblioteca + ', no dia comum ' + dia.biblioteca);
});
test('dormir na biblioteca faz dela um dormitório, mas só quando a vida pede', () => {
  const vira = din => { const m = mundo(['biblioteca', 'sala'], din), s = m.mapa.salas.find(x => x.tipo === 'biblioteca'); m.t = m.ini + 3 * 1440; m.sentido = { [s.id]: { dormir: 40, ler: 3 } }; return J.sentidoDe(m, s); };
  const preso = vira('sobrevivencia'), livre = vira('rotina'); assert.ok(preso.r > .55 && preso.f === 'dormir', 'preso ' + preso.r); assert.ok(livre.r < preso.r); const m = mundo(['biblioteca', 'sala'], 'rotina'), s = m.mapa.salas[0]; m.sentido = { [s.id]: { dormir: 3, ler: 2 } }; assert.ok(J.sentidoDe(m, s).r < .15, 'um cochilo não muda o lugar');
});
test('quem repete uma função passa a responder por ela, e os outros deixam', () => {
  const m = mundo(['cozinha', 'sala', 'quarto'], 'rotina'); calmo(m); const [a, b] = m.gente, l = [], antes = J.contar; J.contar = (x, n, t, q) => { l.push(t); return antes(x, n, t, q); };
  for (let d = 0; d < 3; d++) { for (let i = 0; i < 2; i++) J.vezDoCargo(m, a, { id: 'cozinhar' }); if (d === 1) J.vezDoCargo(m, b, { id: 'cozinhar' }); m.t += 1440; } J.contar = antes;
  assert.strictEqual(m.cargos.cozinha.de, a.id); assert.ok(l.some(t => t.indexOf(a.nome) >= 0), 'virou notícia'); assert.match(J.cargoTxt(m, a), a.apres === 'a' ? /cozinheira/ : a.apres === 'b' ? /cozinheiro/ : /cozinha/); m.t = Math.floor(m.t / 1440) * 1440 + 11 * 60; for (const p of m.gente) p.c = m.gente[0].c;
  const A = J.ACOES.cozinhar, dono = J.costumeNaNota(m, a, 'cozinhar', A, null, null, null), outro = J.costumeNaNota(m, b, 'cozinhar', A, null, null, null); assert.ok(dono && dono.v > 3, 'dono'); assert.ok(outro && outro.v < -1.5, 'outro ' + JSON.stringify(outro)); a.doente = { ate: m.t + 999 }; const cobre = J.costumeNaNota(m, b, 'cozinhar', A, null, null, null); assert.ok(!cobre || cobre.v > -1, 'se quem cuida adoece, alguém cobre');
});
test('na sauna, adulto fica de toalha e menor vai sempre coberto', () => {
  const m = mundo(['sauna', 'sala'], 'rotina'); calmo(m); const s = m.mapa.salas.find(x => x.tipo === 'sauna'), o = { id: 'descansar', local: { c: s.cels[24], o: 0 }, partes: [] }; for (const p of m.gente) { p.pudor = .3; const r = J.exigencias(m, p, o); if (p.idade >= 18) assert.ok(r.vapor > .3, p.idade + ' anos'); else { assert.ok(!r.vapor, 'menor nunca de toalha'); assert.ok(r.molha > .1, 'menor vai de roupa de banho'); } }
  const t = m.gente[0]; t.pudor = .95; assert.ok(!J.exigencias(m, t, o).vapor, 'quem tem vergonha vai de roupa de banho');
});
test('consulta marcada faz a pessoa se arrumar antes; emergência, não', () => {
  const m = mundo(['quarto', 'sala', 'banheiro'], 'rotina'); calmo(m); const p = m.gente[0]; p.tr.org = .9; p.turno = null; m.t = 1440 + 9 * 60; p.consulta = { t: m.t + 70 }; const c = J.compromisso(m, p); assert.strictEqual(c.id, 'sairConsulta'); assert.ok(c.antes > 45, 'começa com ' + c.antes); const o = { id: 'sairSocorro', local: { c: p.c }, partes: [] }; assert.strictEqual(J.lookPara(m, p, o), null); assert.strictEqual(J.preparar(m, p, o), null); p.saude = 30; assert.ok(J.ACOES.sairSocorro.so(m, p));
});
test('o costume enfraquece com os dias de aperto', () => { const m = mundo(['sala', 'quarto'], 'sobrevivencia'), a = J.norma(m); m.t += 6 * 1440; assert.ok(J.norma(m) < a - .15); assert.strictEqual(J.norma(mundo(['sala', 'quarto'], 'rotina')), 1); });
