'use strict';
const { carregar, filme } = require('./carregar.js');
module.exports = (cenario, semente, dias, op) => {
  const J = carregar(), m = filme(J, cenario, semente, op), M = m.mapa, erros = {}, n = { minutos: 0, falas: 0, decisoes: 0, frases: 0 }, dito = {}, antes = {}; let ultF = 0, ultD = 0;
  const erro = (k, txt) => { const e = erros[k] || (erros[k] = { n: 0, ex: '' }); e.n++; if (!e.ex) e.ex = J.relogio(m.t) + ' dia ' + J.dia(m) + ': ' + txt; };
  const QUEBRADA = /undefined|NaN|null|\[object|\{[^}]*\}|\[[^\]]*\/[^\]]*\]|«|»|\s[,.!?]|\s\s|[^.]\.\.$|(^|[^\wÀ-ÿ])(a a|o o|de o|de a|em o|em a|por o)(?![\wÀ-ÿ])/;
  const fim = m.t + dias * 1440; let ini = Date.now();
  while (!m.fim && m.t < fim) {
    J.tique(m); const casas = {};
    for (const p of m.gente) {
      if (!p.vivo) { if (p.acao || p.conversa) erro('quem morreu agindo', p.nome); continue; }
      n.minutos++; const a = p.acao, u = antes[p.id];
      if (a && u && a !== u.a) n.decisoes++;
      if (J.presente(p) && u && !u.fora && !m.salvando && u.c !== p.c && !p.colo && !(p.passos || []).length && J.dist(M, u.c, p.c) > 1 && !u.colo) erro('andou sem dar passo', p.nome + ' ' + (a && a.id));
      if (J.presente(p)) { for (const c of p.passos || []) if (M.tipo[c] !== undefined && !M.livre[c] && !M.objEm[c]) erro('passou por parede', p.nome); }
      if (a && a.fase === 'fazendo' && J.dormindo(p) && p.conversa) erro('conversa dormindo', p.nome);
      if (J.presente(p) && !p.colo && !m.salvando && a && a.fase === 'fazendo' && !(p.passos || []).length) { const k = p.c; if (casas[k] && !J.gente(m, casas[k]).carrega) erro('duas pessoas no mesmo lugar', p.nome + ' e ' + J.gente(m, casas[k]).nome + ' (' + a.id + ')'); casas[k] = p.id; }
      if (a && /^(comer|lanchar)$/.test(a.id) && a.fase === 'fazendo' && m.comida <= 0 && !(m.prontas && m.prontas.n) && !m.din.chega && m.din.saida !== 'livre' && (a.etapa || 0) === 0 && u && u.a === a && u.min > 40) erro('come o que não existe', p.nome);
      if (p.par) { const q = J.gente(m, p.par); if (q.par !== p.id) erro('par de um lado só', p.nome); if (q.idade < 18 || p.idade < 18) erro('par com menor', p.nome); }
      if (p.idade > 3 && p.nec.banheiro.nivel < .5) erro('ficou sem ir ao banheiro', p.nome + ' ' + (a && a.id));
      if (p.idade < 6 && J.presente(p) && !m.salvando && !m.gente.some(q => q.vivo && !q.fora && q.idade > 13) && m.gente.some(q => q.vivo && q.idade > 17)) erro('criança pequena sozinha', p.nome);
      antes[p.id] = { a, c: p.c, fora: !!p.fora, colo: p.colo, min: u && u.a === a ? u.min + 1 : 0 };
    }
    for (const f of m.falas) { if (f.t < ultF || f.v) continue; f.v = 1; n.falas++; const p = J.gente(m, f.p), t = f.txt || f.f || ''; if (!p) continue; if (QUEBRADA.test(t)) erro('frase quebrada', t); if (!p.vivo) erro('fala de quem morreu', t); else if (J.dormindo(p) && f.t === m.t) erro('fala dormindo', p.nome + ': ' + t); else if (p.idade < 2) erro('bebê falando', p.nome + ': ' + t); dito[t] = (dito[t] || 0) + 1; }
    for (const d of m.diario) { if (d.n <= ultD) continue; ultD = d.n; n.frases++; if (QUEBRADA.test(d.txt)) erro('diário quebrado', d.txt); }
    if (op && op.limite && Date.now() - ini > op.limite) break;
  }
  const total = Object.keys(erros).reduce((s, k) => s + erros[k].n, 0); return { J, m, n, erros, total };
};
if (require.main === module) { const [c, s, d] = process.argv.slice(2), r = module.exports(c, +s || 1, +d || 1); console.log(JSON.stringify({ c, s, dias: ((r.m.t - 540) / 1440).toFixed(1), n: r.n, total: r.total, erros: r.erros })); }
