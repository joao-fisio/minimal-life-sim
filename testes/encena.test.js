'use strict';
const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar.js');
const J = carregar({ tela: 1 }), A = J.Atuacao, E = J.Efeitos, B = J.Boneco, SO_ADULTO = /^(beijar|testar|empurrar|sentarBeijar|sentarTestar|sentarEmpurrar)/;
const onde = (m, p) => ({ p, x: p.c % m.mapa.W + .5, y: (p.c / m.mapa.W | 0) + .5, dx: 0, dy: 0 }), monta = (m, p, t) => { const pos = {}; for (const q of m.gente) if (J.presente(q) && !q.colo) pos[q.id] = onde(m, q); return A.compor(m, pos[p.id], t, {}, pos); };

test('cada pose tem quadros de verdade, e a sequência nunca pede um que não existe', () => {
  const l = Object.keys(B.POSE); assert.ok(l.length > 40, l.length + ' poses');
  for (const k of l) { const P = B.POSE[k], n = Math.max(B.quadros(k, 'l') || 0, B.quadros(k, 'f') || 0); assert.ok(n > 0, k + ' sem quadros'); for (const q of P.seq || []) assert.ok(q >= 0 && q < n, k + ' pede o quadro ' + q + ' de ' + n); for (let t = 0; t < 8; t += .13) { const q = B.passo(k, t, 3, 1); assert.ok(q >= 0 && q < n && q === (q | 0), k + ' no instante ' + t + ': ' + q); } }
});
test('sem cobertor por perto dorme-se sem; com um na mão ou ao lado, coberto', () => {
  const m = filme(J, 'casa', 4, { pessoas: 3, idades: [30, 40, 50] }), p = m.gente[0], W = m.mapa.W; m.coisas = (m.coisas || []).filter(x => !/cobertor|manta|poncho/.test(x.t)); for (const q of m.gente) q.acao = null;
  const chao = m.mapa.salas.map(s => s.cels).reduce((a, b) => a.concat(b), []).filter(c => m.mapa.livre[c] && !m.mapa.objEm[c]); p.c = p.antes = chao[chao.length >> 1]; m.gente[1].c = m.gente[1].antes = chao[0]; m.gente[2].c = m.gente[2].antes = chao[1];
  p.acao = { id: 'dormir', i: 0, fase: 'fazendo', obj: 0, ini: m.t - 30, ate: m.t + 300, dur: 330, ja: {} }; assert.ok(!J.cobertorDe(m, p)); const R = monta(m, p, 9); assert.ok(/^dormir(Sem|Lado)/.test(R.pose), 'sem coberta: ' + R.pose);
  m.coisas.push({ id: 90001, t: 'cobertor', com: p.id, c: -1 }); assert.ok(J.cobertorDe(m, p)); assert.ok(!/^dormir(Sem|Lado)/.test(monta(m, p, 9).pose), 'com cobertor, coberto');
});
test('em dias de filme, menores ficam fora dos gestos de casal e de empurrão, e tudo na tela tem desenho', () => {
  const visto = {}; for (const [c, s, op] of [['casa', 7, { pessoas: 6, idades: [33, 31, 16, 14, 9, 60] }], ['republica', 3, { pessoas: 6 }]]) { const m = filme(J, c, s, op); for (let i = 0; i < 1500; i++) { J.tique(m); if (i % 4) continue; for (const p of m.gente) { if (!J.presente(p) || p.colo) continue; const R = monta(m, p, i * .37); visto[R.pose] = 1; assert.ok(B.quadros(R.pose, R.d === 'e' ? 'l' : R.d) > R.n, R.pose + ' ' + R.d + ' ' + R.n); if (p.idade < 18) assert.ok(!SO_ADULTO.test(R.pose), p.idade + ' anos em ' + R.pose); for (const f of R.frente) if (!f.bola) assert.ok(E.FX[f.fx], 'efeito ' + f.fx); if (R.mao) assert.ok(E.MAO[R.mao.nome], 'mão ' + R.mao.nome); } } }
  assert.ok(Object.keys(visto).length > 14, Object.keys(visto).join(' '));
});
