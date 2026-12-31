'use strict';
const teste = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const { carregar } = require('./carregar.js');
const J = carregar({ tela: 1, arquivos: ['dados/lances-desenhos.js', 'tela/emotes.js'] }), E = J.Emotes, RAIZ = path.join(__dirname, '..', 'jogo');
const RE = /\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*/gu;
const arquivos = d => fs.readdirSync(d).reduce((l, f) => { const p = path.join(d, f); return l.concat(fs.statSync(p).isDirectory() ? arquivos(p) : /\.js$/.test(f) ? [p] : []); }, []);

teste('todo emoji escrito no jogo tem desenho próprio', () => {
  const falta = {}; let n = 0;
  for (const f of arquivos(RAIZ)) { if (/emotes\.js$/.test(f)) continue; for (const e of fs.readFileSync(f, 'utf8').match(RE) || []) { if (/^[©®™↔↩▶◀☑✔✖]$/.test(e)) continue; n++; if (!E.tem(e)) falta[e] = path.basename(f); } }
  assert.ok(n > 1000, 'achou só ' + n); assert.deepStrictEqual(falta, {});
});
teste('os desenhos cabem no balão, têm linhas iguais e só usam cores da caixa', () => {
  const ruim = [];
  for (const e of E.todos()) { const r = E.desenho(e), w = r[0].length; if (r.length > 12 || w > 12 || r.some(l => l.length !== w)) ruim.push(e + ' ' + r.map(l => l.length).join(',')); for (const c of r.join('')) if (c !== '.' && !E.CORES[c]) ruim.push(e + ' cor ' + c); }
  assert.deepStrictEqual(ruim, []);
});
teste('cada rosto é diferente dos outros e só usa partes que existem', () => {
  const v = {}; for (const l of E.rostos()) { const p = l.split(/\s+/), d = E.desenho(p[0].match(RE)[0]).join('/'); assert.ok(!v[d], p[0] + ' igual a ' + v[d]); v[d] = p[0]; for (const n of p.slice(1)) assert.ok(n[0] === '.' || n in E.partes, 'parte ' + n); }
});
teste('nenhuma tela escreve emoji com a letra do aparelho', () => {
  for (const f of arquivos(path.join(RAIZ, 'tela'))) if (!/emotes\.js$/.test(f)) assert.ok(!/fillText\(e,/.test(fs.readFileSync(f, 'utf8')), path.basename(f));
});
