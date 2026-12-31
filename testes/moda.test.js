'use strict';
const test = require('node:test'), assert = require('node:assert'), { carregar } = require('./carregar.js'); let quadro = '';
const tela = () => ({ width: 0, height: 0, getContext: () => ({ createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData: I => { quadro += Buffer.from(I.data).toString('base64'); }, drawImage() {} }) });
const J = carregar({ tela: 1, global: { document: { createElement: tela } } }), B = J.Boneco, r = (() => { const m = { s: 77 }; return () => J.rnd(m); })();
const BASE = Object.assign({}, J.novaPessoa(r, [], { idade: 32 }).vis, { peca: 'camiseta', estampa: '', camada: '', baixo: 'calca', calcado: 'tenis', corte: 'curto', franja: 'lado', textura: 'liso', barba: '', tinta: '', marca: '', oculos: '', chapeu: '', joia: '', mecha: '', corpo: 1, alt: 0 });
const ver = v => { quadro = ''; const p = { id: 1, nome: 'Ana', cor: '#4a7fb5', idade: 32, vis: Object.assign({}, BASE, v) }; for (const d of ['f', 'l', 'c']) for (let i = 0; i < 3 && i < B.quadros('andar', d); i++) B.folha(p, 0, B.LISTA.findIndex(q => q[0] === 'andar' && q[1] === d && q[2] === i)); return quadro; };
test('toda opção de roupa, cabelo e acessório desenha algo diferente das outras', () => {
  const iguais = []; for (const g of J.PARTES) for (const x of g[1]) if (/^(peca|estampa|camada|baixo|calcado|corte|barba|marca|oculos|chapeu|joia)$/.test(x[0]) && Array.isArray(x[2])) { const vi = {}; for (const o of x[2]) { const q = ver(Object.assign({ [x[0]]: o[0] }, /^vestido/.test(o[0]) ? { baixo: 'vestido' } : {})); if (vi[q]) iguais.push(x[0] + ': ' + vi[q] + ' = ' + (o[0] || 'nada')); vi[q] = o[0] || 'nada'; } }
  assert.deepStrictEqual(iguais, []);
});
test('cada cor de calça, de calçado e de tintura é uma cor à parte', () => { for (const k of ['CORES_BAIXO', 'CORES_SAPATO', 'TINTURAS']) { const l = Object.keys(J[k]).map(x => String(J[k][x])).filter(Boolean); assert.strictEqual(new Set(l).size, l.length, k); assert.ok(l.length > 9, k); } });
