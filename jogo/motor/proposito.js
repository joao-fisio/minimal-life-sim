(function (J) {
'use strict';
const lim = J.lim, sala = (m, c) => m.mapa.salas[m.mapa.salaDe[c]] || null, perto = (m, p, q) => { const a = sala(m, p.c), b = sala(m, q.c); return !!(a && b && a.amb === b.amb); };

J.adiante = (p, n, h) => { const k = p.nec[n], v = Math.max(0, k.nivel - J.NEC[n].queda * 60 * h), f = (100 - v) / 100; return { v, u: (f * f + (v < k.limite ? .5 * (k.limite - v) / k.limite : 0)) * k.peso }; };
const temOnde = (m, A) => (A.etapas[0].em || []).some(c => J.LUGARES[c] || m.mapa.classes[c]);
J.preocupa = (m, p) => {
  const l = [], h = 1.5 + p.tr.org * 5; for (const n in p.nec) { if (n === 'banheiro' || !J.NEC[n].queda) continue; const a = J.adiante(p, n, h); if (a.v < p.nec[n].limite) l.push({ d: 'falta', s: n, w: (a.u - J.urgencia(p, n)) * (.5 + p.tr.org) * 3, txt: 'preferiu resolver antes: ' + J.NEC[n].falta }); }
  for (const q of m.gente) { if (q === p || !J.presente(q)) continue; const r = J.rel(p, q.id), a = Math.max(r.af, p.par === q.id || q.resp === p.id ? 55 : 0) / 100; if (a < .15) continue;
    if (perto(m, p, q)) { let v = .22, s = ''; for (const n in q.nec) if (n !== 'banheiro' && n !== 'energia') { const u = J.urgencia(q, n); if (u > v) { v = u; s = n; } } for (const n in J.SENSA) { const u = J.ardor(q, n); if (u > v) { v = u; s = n; } } if (s) l.push({ d: 'alguem', q: q.id, s, w: v * a * (.4 + p.tr.gen) * 4, txt: 'pensou no que ' + q.nome + ' precisava' }); }
    if (r.mag > 20 && q.idade > 5) l.push({ d: 'laco', q: q.id, w: r.mag * .02 * (.4 + p.tr.gen), txt: 'queria ficar de bem com ' + q.nome }); else if (m.t - (r.cd || 0) > 200 && q.idade > 2) l.push({ d: 'laco', q: q.id, w: a * (.3 + p.tr.ext) * Math.min(1.6, (m.t - (r.cd || 0)) / 900), txt: 'queria saber de ' + q.nome }); }
  for (const id in p.gostos) { const g = p.gostos[id], A = J.ACOES[id], P = A && A.promete; if (g < 1.12 || !P || !(P.lazer > 7 || P.proposito > 5) || !J.podeIdade(p, id) || A.so && !A.so(m, p) || !temOnde(m, A)) continue; l.push({ d: 'pratica', k: id, w: (g - .9) * (1.15 - J.pericia(p, id)) * (.5 + p.curio) * 1.4, txt: 'estava com vontade de ' + A.nome }); }
  const s = sala(m, p.c); if (s && m.sujeira[s.id] > 26) l.push({ d: 'falta', s: 'limpeza', w: m.sujeira[s.id] * .012 * (.3 + p.tr.org) * 2, txt: 'decidiu cuidar do lugar' });
  return l;
};
J.pretender = (m, p) => {
  if (p.idade < 5 || p.intento) return null; const l = J.preocupa(m, p).filter(x => x.w > .25); let s = 0; for (const x of l) s += x.w; if (!s) return null;
  let r = J.rnd(m) * s, x = l[0]; for (const y of l) if ((r -= y.w) <= 0) { x = y; break; }
  p.intento = { d: x.d, s: x.s || '', q: x.q || 0, k: x.k || '', v: 6 + 5 * Math.min(1, x.w), t: m.t, ate: m.t + Math.round(J.entre(m, 100, 320)), txt: x.txt }; return p.intento;
};

const promete = (o, s) => { const A = J.acao(o.id), P = A && A.promete, S = J.SENTE_AO[o.id]; let v = P && P[s] || 0; if (S && S[s] < 0) v = Math.max(v, -S[s]); for (const x of o.passos || []) { const da = x.da || x.op === 'usar' && J.COISAS[x.t] && J.COISAS[x.t].muda; if (da && da[s]) v = Math.max(v, J.SENSA[s] ? -da[s] : da[s]); } const u = o.usa; if (u && u[s]) v = Math.max(v, J.SENSA[s] ? -u[s] : u[s]); return v; };
const alcanca = (o, q) => o.com === q || (o.passos || []).some(x => x.q === q && x.op !== 'favor' && x.op !== 'pedir');
J.rumo = (it, o) => { if (it.d === 'falta') return it.v * lim(promete(o, it.s) / 22, 0, 1); if (it.d === 'pratica') return o.id === it.k ? it.v : 0; return alcanca(o, it.q) ? it.v * (it.d === 'laco' && o.id === 'reclamar' ? 0 : 1) : 0; };
const razao = o => { let v = 0; for (const x of o.partes) if (x.v > 0) v += x.v; return v; };
J.comFinalidade = (m, p, l) => {
  const falta = {}; for (const s in RESERVA) falta[s] = renuncia(m, p, s); for (const o of l) { const A = J.ACOES[o.id], P = A && A.promete; if (P) for (const s in falta) if (P[s] > 20 && falta[s] > .5) { o.nota -= falta[s]; o.partes.push({ txt: 'outros precisam mais', v: -falta[s] }); } }
  const it = p.intento; if (it) { if (m.t > it.ate) { p.intento = null; J.muda(p, 'proposito', -2 * p.tr.org); } else for (const o of l) { const v = J.rumo(it, o); if (v > .5) { o.nota += v; o.partes.push({ txt: it.txt, v }); o.partes.sort((a, b) => b.v - a.v); } } }
  J.pesarMissao(m, p, l); const r = l.filter(o => o.passos || p.idade < 4 || razao(o) >= (o.id === 'esperar' ? 8 : 1.2)); return r.length ? r : l;
};

const RESERVA = { fome: m => m.din.saida === 'livre' && !m.din.chega ? 0 : 1 - (m.comida + m.prontas.n) / (J.bocas(m) * 1.4), sede: m => m.din.agua ? 1 - J.diasDeAgua(m) / 1.2 : 0 };
function renuncia(m, p, s) {
  const pouco = RESERVA[s](m); if (pouco <= 0 || p.idade < 12) return 0; let v = 0;
  for (const q of m.gente) if (q !== p && q.vivo && !q.fora) v += (q.idade < 6 ? 1.2 : q.idade < 13 ? .8 : q.idade > 74 || q.doente || q.gravidez ? .5 : .12) * (q.resp === p.id || q.pais && q.pais.indexOf(p.id) >= 0 ? 1.3 : (.2 + Math.max(0, J.af(p, q)) / 100) * (.3 + p.tr.gen));
  return Math.min(1, pouco) * Math.min(26, v * 16) * (1 - J.urgencia(p, s) * .5);
}
const NAO_LARGA = /^(banheiro|improvisar|banho|dormir|cochilar|tratar|reuniao|quadro|confessar|sair.*|explorar|velar)$/;
J.apelo = (m, p) => {
  const a = p.acao; if (p.idade < 13 || !a || a.fase !== 'fazendo' || a.com || a.passos || NAO_LARGA.test(a.id)) return null; const s = sala(m, p.c); if (!s) return null;
  for (const q of m.gente) {
    if (q === p || !J.presente(q) || q.colo || q.acao && q.acao.id === 'dormir') continue; const k = q.idade < 3 ? q.acao && q.acao.id === 'choramingar' && J.carencia(q) : null, v = k ? .35 + k.v * .65 : q.idade < 13 || q.corpo.dor > 60 ? J.ardor(q, 'dor') : 0; if (v < .4) continue;
    const meu = q.resp === p.id || q.pais && q.pais.indexOf(p.id) >= 0, d = J.dist(m.mapa, p.c, q.c); if (d > (meu ? 26 : perto(m, p, q) ? 12 : 5) || (p.pedi['a' + q.id] || 0) > m.t) continue; if (m.gente.some(x => x !== p && x.acao && x.acao.com === q.id && J.SOCIAIS[x.acao.id] && J.SOCIAIS[x.acao.id].cuida)) continue;
    p.pedi['a' + q.id] = m.t + 25; if (J.rnd(m) < v * (meu ? 1.4 : .25 + p.tr.gen * .8)) return q;
  }
  return null;
};

const DIVAGA = { pensar: 1, caminhar: .9, rezar: .6, ficarSo: .7, dormir: .5, regar: .3, banho: .35 }, repousa = /^(sentar|deitar|encostar|olhar)$/;
J.aoTerminar = (m, p, a) => {
  if (a.id === 'esperar') return; const A = J.acao(a.id), it = p.intento, x = a.passos && a.passos[a.passos.length - 1];
  if (it && J.rumo(it, a) > .5) { p.intento = null; J.muda(p, 'proposito', 3 + it.v * .5); J.sentir(p, 'alegria', 3); J.feito(p, 'intento'); if (it.d !== 'falta' && J.rnd(m) < .2) J.contar(m, 0, p.nome + ' ' + it.txt + ' e conseguiu.', [p]); }
  const P = A && A.promete; if (!a.passos && P && P.lazer >= 12 && m.t - a.ini > 7 && p.idade > 4 && J.ACOES[a.id]) { p.novas = (p.novas || []).filter(n => n.id !== a.id).slice(-2).concat({ id: a.id, t: m.t }); }
  if (!a.passos && J.ACOES[a.id] && !J.ACOES[a.id].lazerSo && P && (P.lazer > 7 || P.proposito > 5)) { const n = p.vezes[a.id]; if (n === 10 || n === 24) { J.muda(p, 'proposito', 14); J.sentir(p, 'alegria', 8); J.contar(m, 1, p.nome + (n === 10 ? ' está pegando o jeito de ' : ' já domina ') + A.nome + '.', [p]); } }
  const solta = x ? x.op === 'corpo' && repousa.test(x.g) ? .4 : 0 : DIVAGA[a.id] || 0; if (solta && J.rnd(m) < solta * (.6 + p.tr.org * .6)) J.pretender(m, p);
};
J.novidade = (m, p) => { const l = (p.novas || []).filter(n => m.t - n.t < 1440); if (!l.length) return null; const n = l[l.length - 1], A = J.ACOES[n.id]; return { w: 1.8 + p.curio, e: A.emoji, nome: A.nome, novo: n.id }; };
J.ouvirNovidade = (m, p, o, id) => { p.novas = p.novas.filter(n => n.id !== id); const g = J.gosto(o, id, J.ACOES[id]), v = (g - .9) * .8 + (o.curio - .4) * .7 + J.pericia(p, id) * .3; if (v > 0 && !o.intento && J.podeIdade(o, id) && !(J.ACOES[id].so && !J.ACOES[id].so(m, o)) && temOnde(m, J.ACOES[id]) && J.rnd(m) < v * .5) { o.intento = { d: 'pratica', s: '', q: 0, k: id, v: 7, t: m.t, ate: m.t + 300, txt: 'ficou com vontade depois de ouvir ' + p.nome }; return 1.4; } return Math.max(0, v); };

Object.assign(J.ACOES.caminhar, { motivo: (m, p) => p.estresse > 34 ? { v: 2 + p.estresse * .05, txt: 'queria arejar a cabeça' } : p.intento ? null : { v: 2, txt: 'foi espairecer e pôr as ideias no lugar' } });
J.ACOES.caminhar.etapas[0].ger = 'dando uma volta'; J.ACOES.caminhar.etapas[0].fim = (m, p) => { J.tensionar(p, -5); p.emo.raiva *= .9; };
J.ACOES.pensar.motivo = (m, p) => p.intento ? null : { v: 2.5, txt: 'tinha coisas na cabeça' };
const antes = J.SOCIAIS.conversar.motivo; J.SOCIAIS.conversar.motivo = (m, p, q) => { const x = antes ? antes(m, p, q) : null, n = J.novidade(m, p), v = n ? 1.5 + p.tr.ext * 3 : 0; return x && x.v >= v ? x : v ? { v, txt: 'tinha novidade para contar' } : x; };
})(MLS);
