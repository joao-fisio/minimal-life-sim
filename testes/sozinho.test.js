'use strict';
const teste = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), { carregar, filme, jogo } = require('./carregar.js');
const J = carregar(), le = f => fs.readFileSync(path.join(jogo, 'tela', f + '.js'), 'utf8');
const F = Object.keys(J.FORMATOS).map(k => J.FORMATOS[k]).filter(f => f.r && f.r.elimina !== 'nunca')[0] || J.FORMATOS[Object.keys(J.FORMATOS)[0]];

teste('quando quem assiste não escolhe, o público decide e o programa chega ao fim', () => {
  const cfg = JSON.parse(JSON.stringify(F)); cfg.r = Object.assign({}, cfg.r, { quem: 'voce' }); const m = filme(J, 'casa', 11, { pessoas: 5, jogo: cfg }); let pediu = 0, saiu = 0;
  for (let i = 0; i < 1440 * 16 && !m.fim && !m.jogo.acabou; i++) { J.tique(m); if (m.jogo.pede) { pediu++; J.escolherNoJogo(m, 0); } }
  saiu = m.jogo.fora.length; assert.ok(pediu > 0, 'nunca pediu uma escolha'); assert.ok(saiu > 0, 'ninguém saiu'); assert.equal(m.jogo.pede, null);
});
teste('toda notícia sabe de que registro do diário nasceu', () => {
  const m = filme(J, 'casa', 3, { pessoas: 6 }); for (let i = 0; i < 1440 * 4; i++) J.tique(m); const l = (m.noticias || []).filter(x => x.sub || x.k === 'geral'); assert.ok(l.length > 0);
  for (const x of l) if (x.d) { const d = m.diario.filter(z => z.n === x.d)[0]; if (d) assert.ok(d.txt === x.sub || d.txt === x.tit, x.tit); } assert.ok(l.filter(x => x.d).length >= l.length * .8, 'notícias sem ligação');
});
teste('as telas que pedem um toque têm saída sozinha', () => { assert.ok(/J\.contagem\(vez/.test(le('reality')), 'decisão'); assert.ok(/J\.contagem\(\$\('continuar'\)/.test(le('pular')), 'resumo'); assert.ok(/semparar/.test(le('ficha')), 'fim do mundo'); });
