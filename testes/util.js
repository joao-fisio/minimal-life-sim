'use strict';
const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar.js');
const FORA = ['pe', 'saida', 'corpo', 'tumulo', 'memorial', 'monte', 'ninho', 'abrigo', 'latrina', 'fogareiro', 'bacia'];
exports.parte = (qual, de) => test('ninguém é enfeite: objetos usados por iniciativa própria, parte ' + (qual + 1) + ' de ' + de, () => {
  const J = carregar(), vazio = Array(7).fill('.......'), todos = Object.keys(J.OBJ).filter(t => FORA.indexOf(t) < 0); let faltam = [];
  const rodar = (grupo, semente, idades, dias) => {
    const pecas = {}, chao = {}, usado = {}, T = {}; grupo.forEach((t, n) => { const x = n % 4 * 2, y = (n / 4 | 0) * 2, k = x + ',' + y; if (J.OBJ[t].piso) chao[k] = { t }; else pecas[k] = { t }; if (t === 'cama') pecas[x + ',' + (y + 1)] = { t: 'pe' }; });
    const m = filme(J, 'casa', semente, { pessoas: 5, idades, planta: { cols: 2, lins: 1, blocos: ['sala', 'sala'], lados: { 'd0,0': 'aberto' }, dentro: { '0,0': { linhas: vazio, pecas, chao }, '1,0': { linhas: vazio, pecas: { '0,0': { t: 'geladeira' }, '2,0': { t: 'pia' }, '4,0': { t: 'vaso' }, '6,0': { t: 'chuveiro' }, '0,6': { t: 'palete' }, '2,6': { t: 'palete' }, '4,6': { t: 'palete' }, '6,6': { t: 'palete' } } } } } });
    for (const o of m.mapa.objs) if (o.sala === 0) T[o.id] = o.t;
    for (let i = 0; i < dias * 1440 && !m.fim; i++) { J.tique(m); for (const p of m.gente) { const x = p.acao; if (!x || x.fase !== 'fazendo') continue; const s = x.passos && x.passos[x.i]; if (s && s.o) usado[T[s.o]] = 1; if (x.obj) usado[T[x.obj]] = 1; } if (i % 200 === 0 && grupo.every(t => usado[t])) break; }
    return grupo.filter(t => !usado[t]);
  };
  for (let a = 0, g = 0; a < todos.length; a += 12, g++) if (g % de === qual) faltam.push(...rodar(todos.slice(a, a + 12), 11 + g, [34, 41, 9, 27, 0], 2));
  for (let k = 0; k < 4 && faltam.length; k++) { const l = []; for (let a = 0; a < faltam.length; a += 12) l.push(...rodar(faltam.slice(a, a + 12), 70 + k * 9 + a, [[24, 31, 0, 5, 63], [16, 45, 7, 1, 38], [52, 29, 11, 3, 0], [19, 33, 6, 0, 71]][k], 4)); faltam = l; }
  assert.deepStrictEqual(faltam, []);
});
