'use strict';
const test = require('node:test'), assert = require('node:assert'), { medir } = require('./telas.js');
for (const [c, s, antes] of [['casa', 8, 900], ['escritorio', 5, 600], ['ilha', 6, 600]]) test('sem repetição entre cima e baixo: ' + c, () => { const r = medir({ cenario: c, semente: s, antes, segundos: 300 }); assert.ok(r.baixo > 2, 'quase nada apareceu'); assert.deepStrictEqual([r.mesmos, r.comFala, r.eco], [0, 0, 0], r.exemplos.join('\n')); });
