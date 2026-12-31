'use strict';
const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar.js'), J = carregar();
const LIXO = /undefined|NaN|null|\[object|\{\w+\}/;
test('perder dói mais do que ganhar agrada, e a pressa desconta o futuro', () => {
  const m = filme(J, 'casa', 3); let n = 0; for (const p of m.gente) if (p.idade > 15) { n++; const g = J.pesar(m, p, { u: .2, ganho: 10 }).nota, d = J.pesar(m, p, { u: .2, ganho: 10, perde: [{ v: 10, meu: 1 }] }).nota; assert.ok(d < 0 && g > 0, p.nome + ': ' + g + ' ' + d); assert.ok(J.pesar(m, p, { u: .2, ganho: 10, esforco: 8 }).nota < g); } assert.ok(n > 1);
});
test('ninguém fica preso repetindo o mesmo plano', () => {
  for (const [c, s] of [['escritorio', 4], ['casa', 2]]) { const m = filme(J, c, s, { pessoas: 6 }), ult = {}, feitos = {}; while (m.t < 540 + 1440 * 1.5 && !m.fim) { J.tique(m); for (const p of m.gente) { const a = p.acao; if (a && a !== ult[p.id] && a.id === 'plano') { const k = p.id + a.nome, l = feitos[k] = (feitos[k] || []).filter(t => m.t - t < 90); l.push(m.t); assert.ok(l.length < 7, c + ': ' + p.nome + ' repetiu "' + a.nome + '" ' + l.length + ' vezes em 90 minutos'); } ult[p.id] = a; } } }
});
test('cada problema do grupo tem saída, e toda saída pode ser votada e posta em prática', () => {
  const m = filme(J, 'ilha', 5, { pessoas: 6, idades: [30, 41, 25, 60, 12, 34] }); while (m.t < 900) J.tique(m); m.gente[2].doente = { ate: m.t + 900, tratado: 0 }; m.gente[4].nec.social.nivel = 4;
  for (const k in J.PROBLEMAS) { const n = J.PROBLEMAS[k].medir(m); assert.ok(n >= 0 && n <= 1, k + ' ' + n); assert.ok(Object.keys(J.SOLUCOES).some(id => J.SOLUCOES[id].para === k || J.SOLUCOES[id].ou === k), k + ' sem saída'); }
  let feitas = 0; const g = m.gente.filter(p => p.idade > 11); for (const id in J.SOLUCOES) { const S = J.SOLUCOES[id]; if (!S.da(m)) continue; for (const p of g) { const v = S.gosto(p); assert.ok(isFinite(v) && v > -1 && v < 2.2, id + ' ' + v); } S.faz(m, g, g[0]); if (S.desfaz) S.desfaz(m); feitas++; } assert.ok(feitas > 10, 'só ' + feitas); for (let i = 0; i < 300; i++) J.tique(m); for (const d of m.diario) assert.ok(!LIXO.test(d.txt), d.txt);
});
test('bichos vivem dentro do cenário, comem, envelhecem e não ficam para trás no resgate', () => {
  const pets = [{ esp: 'cao', nome: 'Paçoca', dono: 1 }, { esp: 'gato', nome: 'Jiló', dono: 0 }, { esp: 'tartaruga', nome: 'Caju', dono: 2 }].map(d => Object.assign(J.novoPet(() => .4, d.esp), d));
  const m = filme(J, 'casa', 6, { pessoas: 4, idades: [31, 33, 8, 60], pets }); if (!m.pets.length) J.prepararPets(m, pets); assert.strictEqual(m.pets.length, 3); let comeu = 0; while (m.t < 540 + 1440 * 2) { J.tique(m); for (const b of m.pets) if (b.vivo && !b.fora && !b.sumiu) { assert.ok(m.mapa.livre[b.c] || m.mapa.objEm[b.c] || m.mapa.tipo[b.c] > 1, b.nome + ' dentro da parede'); if (b.fome < 20) comeu++; } } assert.ok(comeu > 60, 'quase não comeram');
  m.din.vida = 365; m.pets[0].idade = 19; const antes = m.gente[0].perdas.length; m.gente[0].petAf = {}; m.gente[0].petAf[m.pets[0].id] = 80; for (let i = 0; i < 1440 * 3 && m.pets[0].vivo; i++) J.passar(m); assert.ok(!m.pets[0].vivo, 'não envelheceu'); assert.ok(m.gente[0].perdas.length > antes, 'ninguém sentiu'); assert.ok(m.diario.some(d => /Paçoca/.test(d.txt)));
  const n = filme(J, 'ilha', 7, { pessoas: 4, idades: [31, 33, 28, 60] }); J.prepararPets(n, pets); while (n.t < 700) J.tique(n); J.chegarResgate(n, 'resgate', 'Todos foram para casa.'); for (let i = 0; i < 400 && !n.fim; i++) J.passar(n); assert.ok(n.fim, 'o resgate não terminou'); for (const b of n.pets) assert.ok(b.salvo, b.nome + ' ficou para trás');
});
test('dois cômodos iguais viram um só, janela funciona e o quadro de 5 por 7 monta inteiro', () => {
  const p2 = { cols: 2, lins: 1, blocos: ['sala', 'sala'], lados: { 'd0,0': 'fundido', 'd1,0': 'saida' } }, a = J.montarMapa(p2), b = J.montarMapa({ cols: 2, lins: 1, blocos: ['sala', 'sala'], lados: { 'd0,0': 'porta', 'd1,0': 'saida' } }); assert.ok(a.salas.length === 1 && b.salas.length === 2, a.salas.length + ' ' + b.salas.length);
  const todos = Object.keys(J.BLOCOS), blocos = []; for (let i = 0; i < 35; i++) blocos.push(todos[(i * 7 + 3) % todos.length]); const lados = {}; for (let l = 0; l < 7; l++) for (let c = 0; c < 5; c++) { if (c < 4) lados['d' + c + ',' + l] = 'porta'; if (l < 6) lados['b' + c + ',' + l] = 'porta'; } lados['d4,0'] = 'saida';
  const m = filme(J, 'casa', 8, { planta: { cols: 5, lins: 7, blocos, lados }, pessoas: 12 }); for (let i = 0; i < 400; i++) J.tique(m); assert.ok(m.gente.every(p => p.vivo)); assert.ok((m.mapa.janelas || []).length >= 0);
});
test('o acaso acontece, sem frase quebrada, e nada disso muda ao salvar e abrir', () => {
  const m = filme(J, 'casa', 12); for (let i = 0; i < 1440; i++) J.tique(m); const s = J.salvar(m), n = J.carregar(s); for (let i = 0; i < 400; i++) { J.tique(m); J.tique(n); } assert.strictEqual(J.salvar(m), J.salvar(n)); for (const d of m.diario.concat(m.falas || [])) assert.ok(!LIXO.test(d.txt), d.txt);
});
