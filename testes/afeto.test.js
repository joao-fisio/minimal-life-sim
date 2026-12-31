const test = require('node:test'), ok = require('node:assert'), { carregar, filme } = require('./carregar.js'), J = carregar();
for (const [cen, s] of [['casa', 3], ['republica', 3], ['ilha', 2]]) test('cinco dias em ' + cen + ': limites de idade e estado do corpo', () => {
  const m = filme(J, cen, s, { pessoas: 8 }); let visto = 0;
  while (!m.fim && m.t < 1440 * 5) { J.tique(m); for (const p of m.gente) { const a = p.acao, sos = a && a.passos && a.passos.filter(x => x.op === 'recolher')[0];
    if (J.semRoupa(p)) visto++;
    if (p.idade < 18) { ok.ok(!J.semRoupa(p), 'menor sem roupa'); ok.ok(!sos && !p.desejo && !p.par, 'menor em relação íntima'); }
    if (sos) ok.ok(J.gente(m, sos.q).idade > 17 && J.combina(p, J.gente(m, sos.q)), 'par que não pode'); } }
  ok.ok(visto > 0, 'ninguém tomou banho nem trocou de roupa');
  for (const p of m.gente) for (const q of m.gente) if (p !== q) { ok.ok(J.ESTADOS_DO_LACO[J.estadoDe(m, p, q)], 'estado sem nome'); if (p.idade < 18 || q.idade < 18) { ok.ok(!J.combina(p, q)); ok.strictEqual(J.quererASos(m, p, q), -99); } for (const k of ['pudor', 'ciume', 'ansia', 'evita', 'paixao']) ok.ok(p[k] >= 0 && p[k] <= 1, k); }
});
test('quem não quer recusa, e nada acontece', () => {
  const m = filme(J, 'republica', 3, { pessoas: 8 }), l = m.gente.filter(p => p.idade > 17); let n = 0;
  for (const p of l) for (const q of l) if (p !== q && J.quererASos(m, q, p) < -4) { ok.strictEqual(J.convidarASos(m, p, q), false); ok.ok(!(q.acao && q.acao.passos && q.acao.passos.some(x => x.op === 'recolher'))); n++; }
  ok.ok(n > 3, 'nenhum caso de recusa para conferir');
});
