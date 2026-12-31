const { test } = require('node:test'), assert = require('node:assert/strict'), { carregar, filme } = require('./carregar.js');
const J = carregar({ tela: 1 });
const base = (sem, n, id) => { const m = filme(J, id || 'casa', sem, { pessoas: n || 8, idades: Array.from({ length: n || 8 }, (_, i) => 21 + (i * 7) % 40), din: J.DINAMICAS.confinamento, jogo: { formato: 'casa' } }); for (let i = 0; i < 900; i++) J.tique(m); while (m.quadro || J.hora(m) < 9 || J.hora(m) > 14) J.tique(m); m.jogo.agenda = []; m.missao = null; return J.salvar(m); };
const A = base(5), abrir = s => J.carregar(s), comeca = (s, g, nome) => { const m = abrir(s); assert.ok(J.chamarQuadro(m, 'prova', { genero: g, nome, premio: 'dinheiro' }), nome + ' não abriu'); return m; };
const TODAS = []; for (const g in J.GENEROS) for (const b of J.GENEROS[g].base) TODAS.push([g, b.split(' :: ')]);
const nada = () => {}, pinta = (m, t) => { const lista = m.gente.filter(J.presente).map(p => ({ x: p.c % m.mapa.W * 16 + 8, y: (p.c / m.mapa.W | 0) * 16 + 13, corpo: 0, pose: 'andar', d: 'f', p })), f = []; J.ProvasTela.desenhar({ m, M: m.mapa, t, f: .4, poe: (k, fn) => { assert.ok(!isNaN(k)); f.push(fn); }, lapis: (x, y) => { assert.ok(!isNaN(x) && !isNaN(y), 'desenho sem lugar'); return (c, x, y, w, h) => { assert.ok(c && !isNaN(x + y + w + h), 'traço sem medida'); }; }, lista }); f.forEach(x => x()); return f.length; };

test('são muitas provas, e cada uma diz como se vence', () => { assert.ok(TODAS.length >= 60, 'só ' + TODAS.length); for (const [, b] of TODAS) { assert.equal(b.length, 3, b[0]); const mec = b[2].split(' ')[0]; assert.ok(J.DESAFIOS[mec], b[0] + ' sem mecanismo'); assert.ok(/[Vv]ence|sobrar|sai\b|fora\b|última/.test(b[1]), b[0] + ' não diz como se vence'); } });

for (const g of Object.keys(J.GENEROS)) test('as provas de ' + g + ' chegam ao fim, com desenho e texto', () => {
  for (const [, b] of TODAS.filter(x => x[0] === g)) {
    const m = comeca(A, g, b[0]), P = m.quadro.d, t0 = m.t; let desenhos = 0; while (m.quadro && !P.venceu && m.t - t0 < 430) { J.tique(m); if (!m.quadro) break; if (m.quadro.fase) assert.ok(!/undefined|NaN|\{|\[object/.test(m.quadro.fase), b[0] + ': ' + m.quadro.fase); if ((m.t - t0) % 7 === 0) { desenhos += pinta(m, m.t / 3); for (const p of m.gente) if (p.acao && p.acao.id === 'quadro') { const z = J.ProvasTela.pose({ p, m, M: m.mapa, t: m.t / 3, s: p.id * 1.7 }, m.quadro); assert.ok(z && ['f', 'l', 'c'].some(d => J.Boneco.quadros(z.pose, d) > 0), b[0] + ' sem pose ' + (z && z.pose)); } } }
    assert.ok(P.venceu, b[0] + ' não teve vencedor em ' + (m.t - t0) + ' min'); assert.ok(P.comp.indexOf(P.venceu) >= 0); assert.ok(P.fora.indexOf(P.venceu) < 0, b[0] + ': quem venceu está fora'); if (!/^(palco|obra|percurso|esconde)$/.test(P.mec)) assert.ok(desenhos > 0, b[0] + ' sem desenho'); const n = m.gente[P.venceu - 1].nome; while (m.quadro) J.tique(m); assert.ok(m.diario.some(d => d.txt.indexOf(n + ' venceu a prova ' + b[0]) === 0), b[0] + ' sem resultado no diário');
  }
});

test('quem se atrasa na largada não quebra a prova', () => {
  let n = 0; for (const [g, b] of TODAS) { const m = comeca(A, g, b[0]), P = m.quadro.d, k = n++ % 2 + 1; let t = 0; while (m.quadro && !P.venceu && t++ < 440) { if (t > 4 && t < 30 && !P.pt) for (const i of P.comp.slice(0, k)) m.gente[i - 1].nec.banheiro.nivel = 2; J.tique(m); } assert.ok(P.venceu, b[0]); }
});

test('fechar o app no meio de uma prova e voltar dá no mesmo', () => {
  const foi = {}; for (const [g, b] of TODAS) { const mec = b[2].split(' ')[0]; if (foi[mec]) continue; foi[mec] = 1; const a = comeca(A, g, b[0]); for (let i = 0; i < 26; i++) J.tique(a); const z = J.carregar(J.salvar(a)); for (let i = 0; i < 90; i++) { J.tique(a); J.tique(z); } assert.equal(J.salvar(a), J.salvar(z), b[0]); }
});

test('em lugar pequeno só entra prova que cabe', () => { const s = base(3, 5, 'elevador' in J.CENARIOS ? 'elevador' : 'casa'); for (let k = 0; k < 12; k++) { const m = abrir(s); m.s += k * 77; if (!J.chamarQuadro(m, 'prova', { premio: 'dinheiro' })) continue; const P = m.quadro.d, D = J.DESAFIOS[P.mec]; assert.ok(!D.cabe || D.cabe(m, P.comp.length, P.arg), P.nome); while (m.quadro) J.tique(m); assert.ok(P.venceu, P.nome); } });

test('a missão secreta se cumpre ou falha por coisas que aconteceram', () => {
  const fins = {}; for (const k in J.MISSOES) for (let i = 0; i < 2; i++) { const m = abrir(A); m.s += i * 991; if (!J.darMissao(m, { k })) continue; const M = m.missao, p = m.gente[M.i - 1]; assert.ok(p.idade > 17); assert.ok(!/undefined|\{/.test(M.txt)); let z = null; while (!M.fim && m.t < M.ate + 2) { J.tique(m); if (!z && m.t - M.ini0 > 90 && i) z = J.carregar(J.salvar(m)); } assert.ok(M.fim, k + ' não acabou'); fins[M.fim] = 1; if (M.fim === 'sim') assert.ok(M.f.length >= M.n, k); if (z) { while (z.t < m.t) J.tique(z); assert.equal(J.salvar(z), J.salvar(m), k + ': reabrir mudou a missão'); } }
  assert.ok(fins.sim, 'ninguém cumpriu missão'); assert.ok(fins.nao || fins.flagra, 'ninguém falhou');
});
