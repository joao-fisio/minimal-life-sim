(function (J) {
'use strict';
const G = (m, i) => J.gente(m, i), lim = J.lim, hora = t => Math.floor(t / 60) % 24 + 'h', PAPO = /^(papo|desabafo)$/, SONO = /^(dormir|cochilar)$/;
const temOnde = (m, id) => { const A = J.ACOES[id]; return !!A && (A.etapas[0].em || []).some(c => J.LUGARES[c] || m.mapa.classes[c]); };
const grupo = m => (m.jogo && !m.jogo.avulso ? J.participantes(m) : m.gente.filter(p => p.vivo && p.idade > 17 && !p.saiu)).filter(J.presente);
const T = J.MISSOES = {
  todos: { nome: 'conversas', dur: 9, estranha: .1, cabe: (m, p, l) => l.length > 4 && { n: Math.min(6, l.length - 1), txt: l.length > 7 ? 'conversar com 6 pessoas diferentes' : 'conversar com cada pessoa daqui' }, puxa: (m, p, M, o) => (o.id === 'conversar' || o.id === 'desabafar') && M.f.indexOf(o.com) < 0 ? 1 : 0, minuto: (m, p, M) => { for (const c of m.conversas) if (PAPO.test(c.tipo) && c.quem.indexOf(p.id) >= 0) for (const i of c.quem) if (i !== p.id && G(m, i).idade > 12) fez(m, p, M, i); } },
  abracos: { nome: 'abraços', dur: 9, estranha: .34, cabe: (m, p, l) => l.length > 4 && { n: 3, txt: 'abraçar 3 pessoas sem explicar por quê' }, puxa: (m, p, M, o) => o.id === 'gesto' && M.f.indexOf(o.com) < 0 && G(m, o.com).idade > 17 ? 1.2 : 0 },
  cozinha: { nome: 'refeição', dur: 7, estranha: .3, k: ['cozinhar'], cabe: (m, p) => temOnde(m, 'cozinhar') && J.diasDeComida(m) > 2 && { n: 1, txt: 'cozinhar para todo mundo sem ninguém pedir' } },
  limpeza: { nome: 'faxinas', dur: 10, estranha: .2, k: ['limpar', 'lavarLouca'], cabe: (m, p) => temOnde(m, 'limpar') && { n: 3, txt: 'limpar a casa 3 vezes sem ninguém pedir' } },
  silencio: { nome: 'horas', dur: 5, estranha: .4, some: 1, cabe: (m, p, l) => l.length > 3 && !p.conversa && { n: 5, txt: 'passar 5 horas sem conversar com ninguém' }, puxa: (m, p, M, o) => J.SOCIAIS[o.id] ? -3 : 0, minuto: (m, p, M) => { if (m.conversas.some(c => PAPO.test(c.tipo) && c.quem.indexOf(p.id) >= 0 && c.fala && c.fala.some(x => x[0] === p.id))) return acabar(m, p, M, 'nao', 'acabou falando'); const n = (m.t - M.ini) / 60 | 0; while (M.f.length < n) { M.f.push(-1); M.mudou = m.t; estranhar(m, p, M); if (M.fim) return; } } },
  pazes: { nome: 'pazes', dur: 11, estranha: .12, cabe: (m, p, l) => { const q = l.filter(x => x !== p && p.rel[x.id] && (p.brigas[x.id] > 0 || p.rel[x.id].mag > 24)).sort((a, b) => p.rel[b.id].mag - p.rel[a.id].mag)[0]; return q && { n: 1, q: q.id, txt: 'fazer as pazes com ' + q.nome }; }, puxa: (m, p, M, o) => o.com === M.q ? o.id === 'pazes' ? 1.6 : o.id === 'reclamar' ? -1 : .7 : 0, minuto: (m, p, M) => { const r = p.rel[M.q]; if (r && (r.volta >= M.ini || r.mag < 6 && !(p.brigas[M.q] > 0))) fez(m, p, M, M.q); } },
  ultimo: { nome: 'noite', dur: 17, estranha: .1, cabe: (m, p, l) => l.length > 3 && !p.turno && { n: 1, txt: 'ser a última pessoa a dormir hoje' }, puxa: (m, p, M, o) => SONO.test(o.id) && (J.hora(m) > 19 || J.hora(m) < 6) ? -2.6 : 0, minuto: (m, p, M) => { const h = J.hora(m); if (h > 9 && h < 20) return; if (J.dormindo(p)) return acabar(m, p, M, 'nao', 'dormiu antes dos outros'); if (h < 9 && grupo(m).every(x => x === p || J.dormindo(x))) fez(m, p, M, 0); } },
};
const dela = m => m.missao && !m.missao.fim ? m.missao : null;
J.missaoDe = dela; J.emMissao = (m, p) => { const M = dela(m); return !!M && M.i === p.id; };

J.darMissao = (m, x) => {
  x = x || {}; if (dela(m) || m.fim) return false; const l = grupo(m).filter(p => J.acordado(p) && !J.noQuadro(p)), tela = m.jogo && m.jogo.tela || {}, todos = grupo(m); if (todos.length < 3 || !l.length) return false;
  const min = Math.min.apply(null, l.map(p => tela[p.id] || 0)), op = []; for (const p of l) if (!x.i || x.i === p.id) for (const k in T) { if (x.k && x.k !== k) continue; const c = T[k].cabe(m, p, todos); if (c) op.push({ p, k: 'mi~' + k, t: k, c, w: 1 / (1 + ((tela[p.id] || 0) - min) * .12) * (m.missao && m.missao.i === p.id ? .1 : 1) }); }
  const e = op.length && J.sortearNovo(m, op, o => o.w); if (!e) return false; const p = e.p, vota = m.jogo && !m.jogo.avulso && m.jogo.r.quem !== 'ninguem' && m.jogo.r.quem !== 'prova';
  const M = m.missao = { k: e.t, i: p.id, n: e.c.n, q: e.c.q || 0, txt: e.c.txt, f: [], ini0: m.t, ini: m.t, ate: m.t + T[e.t].dur * 60 + (e.t === 'silencio' ? 0 : (60 - m.t % 60) % 60), susp: {}, desc: [], lim: todos.length > 6 ? 3 : 2, mudou: m.t, premio: J.um(m, vota ? ['imune', 'dinheiro', 'carta', 'pista'] : ['dinheiro', 'carta', 'banquete']), fim: 0, como: '' };
  p.intento = null; J.sentir(p, 'medo', 6); J.muda(p, 'proposito', 8); J.dizer1(m, p, 'missao.recebe', {}, '🤫', 6); J.contar(m, 2, 'Em segredo, ' + p.nome + ' recebeu uma missão: ' + M.txt + '.', [p]); return true;
};
J.prazoDaMissao = M => M.k === 'ultimo' ? '' : (Math.floor(M.ate / 60) % 24 === 1 ? 'até a ' : 'até as ') + hora(M.ate);

function fez(m, p, M, chave) {
  if (M.fim || chave && M.f.indexOf(chave) >= 0) return; M.f.push(chave || -M.f.length - 1); M.mudou = m.t; J.muda(p, 'proposito', 5); estranhar(m, p, M); if (!M.fim && M.f.length >= M.n) acabar(m, p, M, 'sim');
}
function estranhar(m, p, M, so) {
  const a = m.mapa.salas[m.mapa.salaDe[p.c]]; for (const w of so ? [so] : grupo(m)) { if (w === p || w.id === M.q || M.desc.indexOf(w.id) >= 0 || !J.acordado(w)) continue; const b = m.mapa.salas[m.mapa.salaDe[w.c]]; if (!so && !(a && b && a.amb === b.amb)) continue;
    const v = T[M.k].estranha * (.5 + w.curio * .9) * (1.3 - lim(J.af(w, p) / 100, -.3, .6)) * (.5 + M.f.length * .5) * J.entre(m, .4, 1.3); M.susp[w.id] = (M.susp[w.id] || 0) + v; if (M.susp[w.id] < 1) continue;
    M.desc.push(w.id); M.mudou = m.t; if (!w.conversa) J.dizer1(m, w, 'missao.nota', { q: p }, '🤨', 6); J.contar(m, 2, w.nome + ' começou a desconfiar de ' + p.nome + '.', [w, p]); J.sentir(p, 'medo', 12); if (M.desc.length >= M.lim) return acabar(m, p, M, 'flagra'); }
}
function acabar(m, p, M, fim, como) {
  if (M.fim) return; M.fim = fim; M.como = como || ''; M.mudou = M.t1 = m.t; const F = J.PREMIOS[M.premio], j = m.jogo && !m.jogo.avulso ? m.jogo : null;
  if (fim === 'sim') { J.dizer1(m, p, 'missao.cumpre', {}, '😌', 6); J.sentir(p, 'alegria', 28); J.muda(p, 'proposito', 20); if (F.faz) F.faz(m, p); if (j) { if (M.premio === 'imune') j.imune.push(p.id); j.fama[p.id] = lim((j.fama[p.id] || 0) + 5, -100, 100); j.tela[p.id] = (j.tela[p.id] || 0) + 4; } J.contar(m, 3, p.nome + ' cumpriu a missão secreta e ganhou ' + F.nome + '. ' + (M.desc.length ? J.nomes(M.desc.map(i => G(m, i))) + (M.desc.length > 1 ? ' desconfiaram' : ' desconfiou') + ', mas não foi o bastante.' : 'Ninguém desconfiou.'), [p]); }
  else { J.dizer1(m, p, fim === 'flagra' ? 'missao.flagra' : 'missao.falha', {}, '😬', 6); J.sentir(p, 'vergonha', 20); J.contar(m, 3, fim === 'flagra' ? 'Descobriram ' + p.nome + '. ' + J.nomes(M.desc.map(i => G(m, i))) + ' perceberam a missão secreta.' : p.nome + ' ' + (M.como || 'não terminou a tempo') + ' e perdeu a missão secreta.', [p].concat(M.desc.slice(0, 2).map(i => G(m, i)))); if (j) j.tela[p.id] = (j.tela[p.id] || 0) + 3; J.castigar(m, p, 'não cumpriu a missão e'); }
}
J.contaDaMissao = (m, M) => { const p = G(m, M.i); return M.fim === 'sim' ? p.nome + ' conseguiu.' : M.fim ? p.nome + ' não conseguiu.' : M.n > 1 ? M.f.length + ' de ' + M.n + (M.k === 'ultimo' ? '' : ', ' + J.prazoDaMissao(M)) + '.' : M.k === 'ultimo' ? 'A noite ainda não acabou.' : 'Tem ' + J.prazoDaMissao(M) + '.'; };
J.passarMissao = m => { const M = dela(m); if (!M || m.fim) return; const p = G(m, M.i); if (!p || !p.vivo || p.saiu) { M.fim = 'foi'; return; } if (m.quadro && M.k === 'silencio') { M.ini++; M.ate++; return; } if (!J.presente(p)) return; const F = T[M.k]; if (F.minuto) F.minuto(m, p, M); if (!M.fim && m.t >= M.ate) acabar(m, p, M, F.some ? 'sim' : 'nao'); };
const termina = J.aoTerminar; J.aoTerminar = (m, p, a) => { termina(m, p, a); const M = dela(m); if (M && M.i === p.id && T[M.k].k && T[M.k].k.indexOf(a.id) >= 0 && a.ini >= M.ini) fez(m, p, M, 0); };
J.pesarMissao = (m, p, l) => {
  const M = dela(m); if (!M || M.i !== p.id) return; const F = T[M.k], v = 9 + 13 * lim((m.t - M.ini) / (M.ate - M.ini), 0, 1); for (const o of l) { const x = F.k ? F.k.indexOf(o.id) >= 0 ? 1.2 : 0 : F.puxa ? F.puxa(m, p, M, o) : 0; if (!x) continue; o.nota += x * v; o.partes.push({ txt: x > 0 ? 'faz parte da missão secreta' : 'estragaria a missão secreta', v: x * v }); o.partes.sort((a, b) => b.v - a.v); }
};
J.gestoDaMissao = (m, p, q, g) => { const M = dela(m); if (!M || M.i !== p.id || M.k !== 'abracos' || M.f.indexOf(q.id) >= 0 || q.idade < 18) return false; g.c = Math.max(g.c, .82); g.i = lim(g.i, .5, .7); g.f = 0; g.canal = 'toque'; return true; };
J.querAbracar = (m, p, q) => { const M = dela(m); return !!M && M.i === p.id && M.k === 'abracos' && M.f.indexOf(q.id) < 0 && q.idade > 17; };
J.emSilencio = (m, p) => { const M = dela(m); return !!M && M.i === p.id && M.k === 'silencio'; };
J.abracouNaMissao = (m, p, q) => { const M = dela(m); if (!M) return; if (J.abertura(q, p) < .35) estranhar(m, p, M, q); fez(m, p, M, q.id); };
J.calado = (m, q, p) => { const M = dela(m); if (!M || M.i !== q.id || M.k !== 'silencio' || J.rnd(m) > .9 + q.tr.org * .1 - q.tr.ext * .06) return false; estranhar(m, q, M, p); return true; };
})(MLS);
