const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar.js'), J = carregar();
const LIMPA = /[{}\[\]<>«»|]|undefined|null|NaN/;
for (const [id, s] of [['casa', 3], ['escola', 8]]) test('cada experiência acontece do começo ao fim e deixa rastro no diário: ' + id, () => {
  const m = filme(J, id, s); while (J.hora(m) < 10) J.tique(m); let abriu = 0;
  for (const k in J.EXPERIENCIAS) {
    if (J.hora(m) > 21 || J.hora(m) < 10) while (J.hora(m) < 10 || J.hora(m) > 21) J.tique(m); for (const p of m.gente) if (J.dormindo(p)) J.largar(m, p); if (m.quadro) J.fecharQuadro(m); m.reuniao = null;
    if (k === 'abrir') m.capsula = { t: 0, abre: 0, l: m.gente.filter(p => p.idade > 5 && J.presente(p)).slice(0, 4).map((p, n) => [p.id, ['rir mais', 'dormir melhor'][n % 2]]) };
    if (!J.quadroAvulso(m, 'exp.' + k, {})) { const x = J.EXPERIENCIAS[k]; assert.ok(x.quando || m.gente.filter(p => J.presente(p) && !p.colo && p.idade >= (x.idade || 6)).length < x.min, k + ' não abriu'); continue; }
    abriu++; const t0 = m.t, n0 = m.seq; let falas = 0; while (m.quadro && m.t - t0 < 300) J.tique(m); assert.ok(!m.quadro && m.t - t0 < 255, k + ' passou do tempo: ' + (m.t - t0)); assert.ok(!m.jogo, k + ' deixou um jogo aberto');
    for (const f of m.falas) if (f.n > n0) { falas++; assert.ok(!LIMPA.test(f.txt), k + ': ' + f.txt); } for (const d of m.diario) if (d.n > n0) assert.ok(!LIMPA.test(d.txt), k + ': ' + d.txt); assert.ok(falas > 1, k + ' muda');
  }
  assert.ok(abriu > 14, 'só ' + abriu);
});
test('sozinhas, nascem de vez em quando, e não tomam conta', () => { let n = 0, dias = 0; for (const [id, s] of [['casa', 4], ['republica', 2]]) { const m = filme(J, J.CENARIOS[id] ? id : 'casa', s); let q = null; for (let i = 0; i < 11 * 1440 && !m.fim; i++) { J.tique(m); if (m.quadro && m.quadro !== q) { q = m.quadro; if (/^exp/.test(q.k)) n++; } } dias += J.dia(m); } assert.ok(n > 0 && n < dias / 3, n + ' em ' + dias + ' dias'); });
