const { test } = require('node:test'), assert = require('node:assert/strict'), { carregar, filme } = require('./carregar.js');
const J = carregar();
const adultos = n => Array.from({ length: n }, (_, i) => 21 + (i * 7) % 40);
const casa = (jogo, sem = 7, n = 7, op = {}) => filme(J, 'casa', sem, Object.assign({ pessoas: n, idades: adultos(n), din: J.DINAMICAS.confinamento, jogo }, op));
const viver = (m, ate, cada) => { while (!m.fim && m.t < ate) { J.tique(m); if (cada) cada(m); } return m; };

for (const fmt of Object.keys(J.FORMATOS)) test('formato ' + fmt + ' roda, abre quadros e termina', () => {
  const vistos = {}, m = casa({ formato: fmt, dur: { tipo: 'dias', v: 4 } }, 11, 7);
  viver(m, 9 * 1440, m => { if (m.quadro) vistos[m.quadro.k] = 1; if (m.jogo && m.jogo.pede) J.escolherNoJogo(m, m.jogo.pede.op[0]); });
  assert.ok(Object.keys(vistos).length >= 2, fmt + ' só abriu ' + Object.keys(vistos)); assert.ok(m.fim || m.jogo.acabou, fmt + ' não terminou'); assert.ok(m.noticias.length > 3, 'faltou notícia');
});
