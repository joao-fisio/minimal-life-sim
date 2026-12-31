'use strict';
const test = require('node:test'), assert = require('node:assert'), fiscal = require('./coerencia.js');
for (const [c, s] of [['casa', 21], ['ilha', 22], ['castelo', 23], ['hospital', 24], ['trem', 25], ['casteloCastas', 26]]) test('um dia coerente: ' + c, () => {
  const { carregar } = require('./carregar.js'); if (!carregar().CENARIOS[c]) c0(c); const r = fiscal(c, s, 1), E = r.erros; for (const k of ['frase quebrada', 'diário quebrado', 'andou sem dar passo', 'passou por parede', 'quem morreu agindo', 'fala de quem morreu', 'bebê falando', 'par de um lado só', 'par com menor']) assert.ok(!E[k], k + ': ' + (E[k] && E[k].ex)); assert.ok(r.total / r.n.minutos < .003, JSON.stringify(E)); assert.ok(r.n.falas > 10, 'quase não conversaram');
});
function c0(c) { throw new Error('cenário ' + c + ' não existe'); }
