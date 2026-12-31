(function (J) {
'use strict';
const ocupada = (m, p, c, campo) => { if (campo) { if (campo.p !== p.id) { campo.p = p.id; campo.oc = {}; campo.L = {}; campo.P = {}; for (const q of m.gente) if (q !== p && J.presente(q)) campo.oc[q.alvo] = 1; } return !!campo.oc[c]; } for (const q of m.gente) if (q !== p && J.presente(q) && q.alvo === c) return true; return false; };
J.classesDe = (m, p, e) => typeof e.em === 'function' ? e.em(m, p) : e.em;

function objeto(m, p, o, campo) { ocupada(m, p, -9, campo); const w = campo.L[o.id]; return w !== undefined ? w : (campo.L[o.id] = objeto1(m, p, o, campo)); }
function objeto1(m, p, o, campo) {
  const D = J.OBJ[o.t]; if (D.ate && p.idade > D.ate) return null; const outro = !D.varios && m.uso[o.id] && m.uso[o.id] !== p.id ? m.uso[o.id] : m.dono[o.id] && m.dono[o.id] !== p.id ? m.dono[o.id] : 0;
  if (outro) { const q = J.gente(m, outro); if (!q.vivo || !J.podeDividir(m, p, o, q)) return null; const v = D.em ? m.mapa.viz(o.c).filter(k => m.mapa.livre[k] && campo.d[k] >= 0).sort((a, b) => campo.d[a] - campo.d[b])[0] : null; return p.c === o.c ? { o: o.id, c: o.c, d: 0, divide: outro, custo: J.custoDividir(p, q, o) } : v == null ? null : { o: o.id, c: v, d: campo.d[v], divide: outro, custo: J.custoDividir(p, q, o) }; }
  if (D.em && !D.varios && ocupada(m, p, o.c, campo)) return null; if (D.piso) return campo.d[o.c] < 0 ? null : { o: o.id, c: o.c, d: campo.d[o.c] };
  if (p.c === o.c && D.em) return { o: o.id, c: o.c, d: 0 };
  let c = -1; for (const v of m.mapa.viz(o.c)) if (m.mapa.livre[v] && campo.d[v] >= 0 && (c < 0 || campo.d[v] < campo.d[c]) && (D.em || !ocupada(m, p, v, campo))) c = v;
  return c < 0 ? null : { o: o.id, c, d: campo.d[c] };
}
function casa(m, p, campo, cels, nota) { let b = null, bn = -1e9; for (const c of cels) { if (campo.d[c] < 0 || ocupada(m, p, c, campo)) continue; const n = nota(c); if (n > bn) { bn = n; b = c; } } return b == null ? null : { o: 0, c: b, d: campo.d[b] }; }
const gente = (m, p, s) => { let n = 0; for (const q of m.gente) if (q !== p && J.presente(q) && m.mapa.salaDe[q.alvo >= 0 ? q.alvo : q.c] === s) n++; return n; };
const encosto = J.encosto = (m, c) => { const M = m.mapa, E = M.enc || (M.enc = new Int8Array(M.W * M.H).fill(-1)); return E[c] >= 0 ? E[c] : (E[c] = M.viz(c).filter(v => !M.livre[v]).length); };
const passagem = (m, c) => { const s = m.mapa.salas[m.mapa.salaDe[c]]; return s ? c % m.mapa.W % 8 === 4 || (c / m.mapa.W | 0) % 8 === 4 : true; };

const LUGARES = {
  aqui: (m, p, campo) => m.mapa.livre[p.c] && !ocupada(m, p, p.c) ? { o: 0, c: p.c, d: 0 } : casa(m, p, campo, J.sala(m, p) ? J.sala(m, p).cels : [], c => -campo.d[c]),
  leito: (m, p, campo) => { for (const o of m.mapa.objs) if (m.dono[o.id] === p.id) return objeto(m, p, o, campo); return p.canto >= 0 ? casa(m, p, campo, [p.canto], () => 0) : null; },
  canto: (m, p, campo) => { let b = null, bn = -1e9; const donos = {}; for (const q of m.gente) if (q !== p && q.canto >= 0) donos[q.canto] = 1;
    for (const s of m.mapa.salas) { const base = J.BLOCOS[s.tipo].dormir + J.companhia(m, p, s.id) - (m.sujeira[s.id] || 0) * .1 - gente(m, p, s.id) * .5; const L = casa(m, p, campo, s.cels, c => donos[c] || passagem(m, c) ? -1e9 : base + encosto(m, c) * 1.5 - campo.d[c] * .1); if (L && !donos[L.c]) { const n = base + encosto(m, L.c) * 1.5 - L.d * .1; if (n > bn) { bn = n; b = L; } } } return b; },
  vazio: (m, p, campo) => { let b = null, bn = -1e9; for (const s of m.mapa.salas) { if (J.como(s.tipo) === 'banheiro' && m.mapa.salas.length > 2) continue; const L = casa(m, p, campo, s.cels, c => encosto(m, c) - campo.d[c] * .2 - (passagem(m, c) ? 2 : 0)); if (!L) continue; const n = -gente(m, p, s.id) * 9 - L.d * .5 - (m.sujeira[s.id] || 0) * .05; if (n > bn) { bn = n; b = L; } } return b; },
  repouso: (m, p, campo) => { let b = null, bn = -1e9; const M = m.mapa, longe = .1 + J.lim((14 - p.nec.energia.nivel) / 14, 0, 1) * .4 , clima = {}, sente = id => { if (clima[id] != null) return clima[id]; let v = J.companhia(m, p, id) * .8 - (m.sujeira[id] || 0) * .12 - (p.malDormiu[id] || 0); for (const q of m.gente) if (q !== p && J.presente(q) && M.salaDe[q.c] === id) v -= (p.rel[q.id] ? p.rel[q.id].mag : 0) * .3 + (q.conversa ? 3 : 0); return clima[id] = v; };
    for (const o of M.objs) { const D = J.OBJ[o.t]; if (!D.sono || !o.cl.length) continue; const L = objeto(m, p, o, campo); if (!L) continue; const n = (L.divide ? -Math.max(-9, L.custo) * .9 - 4 + (p.idade < 12 ? p.emo.medo * .3 : 0) : 0) + J.descansoDe(o) * 44 + (m.dono[o.id] === p.id ? 13 : 0) + sente(o.sala) - L.d * longe; if (n > bn) { bn = n; b = L; } }
    const L = LUGARES.canto(m, p, campo); if (L) { const s = M.salaDe[L.c], n = 27 + J.BLOCOS[M.salas[s].tipo].dormir * .5 + (p.canto === L.c ? 8 : 0) + sente(s) - L.d * longe; if (n > bn) b = L; } return b; },
  moita: (m, p, campo) => { let b = null, bn = -1e9; const M = m.mapa; for (const s of M.salas) { const nat = J.BLOCOS[s.tipo].natural, ar = nat || J.BLOCOS[s.tipo].ar, L = casa(m, p, campo, s.cels, c => encosto(m, c) - campo.d[c] * .2 - (passagem(m, c) ? 2 : 0) + (ar && M.viz(c).some(v => M.objEm[v] && M.objEm[v].cl.indexOf('canteiro') >= 0) ? 3 : 0)); if (!L) continue; L.ar = nat ? 2 : ar ? 1 : 0; L.gente = gente(m, p, s.id); L.horta = ar && (M.classes.canteiro || []).some(o => o.sala === s.id) ? 1 : 0; const n = L.ar * 15 - L.gente * 9 - L.d * .5 + (J.como(s.tipo) === 'banheiro' ? 8 : 0); if (n > bn) { bn = n; b = L; } } return b; },
  encostado: (m, p, campo) => { const o = J.encostado(m); if (!o) return null; let c = -1; for (const v of m.mapa.viz(o.c)) if (m.mapa.livre[v] && campo.d[v] >= 0 && !ocupada(m, p, v) && (c < 0 || campo.d[v] < campo.d[c])) c = v; return c < 0 ? null : { o: 0, c, d: campo.d[c] }; },
  vestiario: (m, p, campo) => { let b = null, bn = -1e9; for (const s of m.mapa.salas) { const L = casa(m, p, campo, s.cels, c => encosto(m, c) - campo.d[c] * .2 - (passagem(m, c) ? 2 : 0)); if (!L) continue; const n = ({ quarto: 9, banheiro: 7, almoxarifado: 4, enfermaria: 3 }[J.como(s.tipo)] || 0) + ((m.mapa.classes.guarda || []).some(o => o.sala === s.id) ? 5 : 0) - gente(m, p, s.id) * 7 - L.d * .4; if (n > bn) { bn = n; b = L; } } return b; },
  obraFogo: (m, p, campo) => J.sitio(m, p, 'fogareiro', campo), obraPia: (m, p, campo) => J.sitio(m, p, 'bacia', campo), obraLatrina: (m, p, campo) => J.sitio(m, p, 'latrina', campo), obraCama: (m, p, campo) => J.sitio(m, p, 'ninho', campo),
  berco: (m, p, campo) => { const r = p.resp && J.gente(m, p.resp); if (!r) return null; let c = r.canto >= 0 ? r.canto : r.c; for (const id in m.dono) if (m.dono[id] === r.id) c = m.mapa.objs[id - 1].c; const s = m.mapa.salas[m.mapa.salaDe[c]]; if (!s) return null; const donos = {}; for (const q of m.gente) if (q !== p && q.canto >= 0) donos[q.canto] = 1; const L = casa(m, p, campo, s.cels, k => donos[k] ? -1e9 : -J.dist(m.mapa, k, c) - (passagem(m, k) ? 3 : 0)); return L && !donos[L.c] ? L : null; },
  passeio: (m, p, campo) => { const s = m.mapa.salas.filter(x => x.cels.length && J.como(x.tipo) !== 'banheiro').map(x => ({ x, n: J.companhia(m, p, x.id) + J.rnd(m) * 14 })).sort((a, b) => b.n - a.n)[0]; if (!s) return null; for (let i = 0; i < 8; i++) { const c = J.um(m, s.x.cels); if (campo.d[c] >= 0 && campo.d[c] < 16 + i * 4 && !ocupada(m, p, c)) return { o: 0, c, d: Math.min(4, campo.d[c]) }; } return null; },
  sujo: (m, p, campo) => { const s = J.salaSuja(m); return s && casa(m, p, campo, s.cels, c => -campo.d[c] + J.rnd(m) * 3); },
  fila: (m, p, campo) => { const v = m.mapa.classes.vaso[0], s = m.mapa.salas[v.sala]; return casa(m, p, campo, s.cels, c => -campo.d[c] * .3 - Math.abs(J.dist(m.mapa, c, v.c) - 4)); },
  porta: (m, p, campo) => { const o = m.mapa.saidas[0]; return o ? casa(m, p, campo, m.mapa.salas[o.sala].cels, c => -Math.abs(J.dist(m.mapa, c, o.c) - 2)) : null; },
  roda: (m, p, campo) => { const r = m.reuniao; if (!r) return null; const s = m.mapa.salas[r.sala]; return casa(m, p, campo, s.cels, c => { const d = J.dist(m.mapa, c, r.c); return -Math.abs(d - 2) * 2 - campo.d[c] * .05; }) || casa(m, p, campo, m.mapa.salas.reduce((a, x) => a.concat(x.cels), []), c => -J.dist(m.mapa, c, r.c)); },
};

const SORTE = { passeio: 1, sujo: 1 }, lugar = (m, p, cl, campo) => { if (SORTE[cl]) return LUGARES[cl](m, p, campo); ocupada(m, p, -9, campo); const k = '=' + cl; return campo.P[k] !== undefined ? campo.P[k] : (campo.P[k] = LUGARES[cl](m, p, campo)); };
J.LUGARES = LUGARES; J.lugarDeObjeto = objeto; J.casaLivre = casa;
J.achar = (m, p, classes, campo) => {
  let melhor = null, mn = -1e9, k = 0;
  for (const cl of classes) {
    let b = null, bn = -1e9;
    if (LUGARES[cl]) { b = lugar(m, p, cl, campo); if (b) bn = -b.d * .5 - (cl === 'aqui' ? 14 : 0); }
    else for (const o of m.mapa.classes[cl] || []) { const L = objeto(m, p, o, campo); if (!L) continue; const D = J.OBJ[o.t], n = -L.d * .5 - (L.divide ? 25 + Math.max(0, L.custo) : 0) + (D.em && !D.varios ? J.companhia(m, p, o.sala) * .7 : 0); if (n > bn) { bn = n; b = L; } }
    if (b) { if (!classes.solto) return b; bn -= k * 4; if (bn > mn) { mn = bn; melhor = b; } }
    k++;
  }
  return melhor;
};
J.lugarPerto = (m, p, q, campo) => {
  const M = m.mapa, d = J.dist(M, p.c, q.c), s = J.sala(m, p), sq = J.sala(m, q); if (!s || !sq) return null;
  if (d <= 2 && s.amb === sq.amb) return { o: 0, c: p.c, d: 0 };
  let b = -1; const ve = c => { if (M.livre[c] && campo.d[c] >= 0 && !ocupada(m, p, c) && (b < 0 || campo.d[c] < campo.d[b])) b = c; };
  for (const v of M.viz(q.c)) ve(v);
  if (b < 0) for (const v of M.viz(q.c)) for (const w of M.viz(v)) if (M.salaDe[w] === sq.id) ve(w);
  return b < 0 ? null : { o: 0, c: b, d: campo.d[b] };
};

function soltar(m, p) { for (const id in m.uso) if (m.uso[id] === p.id) { delete m.uso[id]; if (p.acao && p.acao.fase === 'fazendo') J.desgastar(m, p, +id); } for (const id in m.junto) if (m.junto[id] === p.id) delete m.junto[id]; }
function ir(m, p, L) {
  const a = p.acao, o = L.o && m.mapa.objs[L.o - 1], D = o && J.OBJ[o.t]; soltar(m, p);
  a.obj = L.o; a.fase = 'indo'; a.divide = L.divide || 0; if (o && !D.varios) { if (a.divide) m.junto[o.id] = p.id; else m.uso[o.id] = p.id; }
  p.rota = L.c === p.c ? [] : J.caminho(J.campo(m.mapa, p.c), L.c); if (D && D.em && p.c !== o.c && L.c !== o.c) p.rota.push(o.c);
  p.alvo = p.rota.length ? p.rota[p.rota.length - 1] : p.c;
}
J.iniciar = (m, p, o) => {
  J.antesDeAgir(m, p, o.id, o);
  p.acao = { id: o.id, i: 0, fase: 'indo', obj: 0, com: o.com || 0, ini: m.t, ja: apertos(m, p), ate: 0, dur: 1, tent: 0, dist: o.dist || 0, antes: J.humor(p) }; for (const k of ['passos', 'nome', 'emoji', 'vez', 'prepara', 'cuida', 'bicho']) if (o[k]) p.acao[k] = o[k]; if (o.passos) J.anotarPlano(m, p, o.nome);
  ir(m, p, o.local || J.achar(m, p, J.classesDe(m, p, J.passoDe(m, p)), J.campo(m.mapa, p.c)) || { o: 0, c: p.c, d: 0 });
};
J.largar = (m, p) => { if (p.conversa) J.sairDaConversa(m, p); J.soltarCorpo(m, p); soltar(m, p); p.acao = null; p.rota = []; p.alvo = p.c; };
J.irAte = (m, p, q) => { const L = J.lugarPerto(m, p, q, J.campo(m.mapa, p.c)); if (!L) return false; ir(m, p, L); return true; };

function concorda(m, p, o) {
  const a = p.acao, q = J.gente(m, a.divide), D = J.OBJ[o.t]; if (!q || !q.vivo || !q.acao || q.acao.obj !== o.id || q.acao.fase !== 'fazendo') { a.divide = 0; if (m.junto[o.id] === p.id) delete m.junto[o.id]; if (m.uso[o.id] && m.uso[o.id] !== p.id) { J.largar(m, p); return false; } m.uso[o.id] = p.id; return true; }
  if (J.dormindo(q) ? J.custoDividir(q, p, o) < 24 : J.custoDividir(q, p, o) < 9 + J.rnd(m) * 10) { for (const x of [[p, q], [q, p]]) { J.gostar(x[0], x[1], 1.2); J.muda(x[0], 'afeto', 10); } J.contar(m, p.par === q.id ? 0 : 1, p.nome + ' e ' + q.nome + ' dividiram ' + (D.classes[0] === 'chuveiro' ? 'o chuveiro.' : 'a ' + D.nome + '.'), [p, q]); return true; }
  J.rel(p, q.id).cd = m.t + 60; J.sentir(p, 'vergonha', 16); J.balao(m, q, '🙅', 3); J.contar(m, 1, q.nome + ' preferiu não dividir o espaço com ' + p.nome + '.', [q, p]); p.fez[a.id] = m.t - 120; J.largar(m, p); return false;
}
function comecar(m, p) {
  const a = p.acao, A = J.ACOES[a.id];
  if (!A) { J.chegouPerto(m, p); return; }
  const e = J.passoDe(m, p), ob = a.obj && m.mapa.objs[a.obj - 1]; if (a.divide && a.fase === 'indo' && !concorda(m, p, ob)) return; if (ob && ob.x) ob.x.uso = m.t; if (A.serve && !a.i) J.atrito(m, p, A.serve, a); a.fase = 'fazendo'; a.dur = typeof e.dur === 'function' ? e.dur(m, p) : Math.round(J.entre(m, e.dur[0], e.dur[1])); J.aplicarApoio(m, p, a); a.ate = m.t + a.dur;
  if (e.fora) { p.fora = { ate: a.ate, ger: J.ger(m, p, e), emoji: J.emojiDe(a) }; p.alvo = -1; J.levarJunto(m, p, a.id); if (p.conversa) J.sairDaConversa(m, p); }
  if (e.ini) e.ini(m, p);
}
function fazer(m, p) {
  const a = p.acao, A = J.ACOES[a.id]; if (!A) return; const e = J.passoDe(m, p), vale = e.ate || m.t <= a.ate, sen = vale && J.SENTE_AO[a.id];  if (sen) for (const s in sen) p.corpo[s] = J.lim(p.corpo[s] + sen[s] / a.dur * (a.id === 'dormir' ? .5 : 1), 0, 100);
  if (e.da && vale) for (const n in e.da) J.muda(p, n, e.da[n] / a.dur * (e.da[n] > 0 && (n === 'lazer' || n === 'proposito') ? 1 + .4 * J.pericia(p, a.id) : 1));
  if (e.junto && m.t % 3 === 0) for (const q of m.gente) if (q !== p && q.acao && q.acao.id === a.id && J.presente(q) && J.dist(m.mapa, p.c, q.c) < 6) { J.muda(p, 'social', .3); J.gostar(p, q, .05); }
  if (e.cada) e.cada(m, p);
  const acabou = e.ate ? e.ate(m, p) : m.t >= a.ate; if (!acabou && m.t < a.ini + 1500) return;
  if (p.conversa && m.t < a.ate + 25 && a.id !== 'dormir') return;
  proxima(m, p);
}
function proxima(m, p) {
  const a = p.acao, e = J.passoDe(m, p), comida = m.comida, agua = m.agua; if (e.fora && a.id !== 'plano') J.usarNaRua(m, p); if (e.fim) e.fim(m, p); if (!e.fora) J.renderMais(m, p, a, comida, agua);
  if (p.acao !== a) return;
  if (++a.i < J.nEtapas(p)) { const L = J.achar(m, p, J.classesDe(m, p, J.passoDe(m, p)), J.campo(m.mapa, p.c)); if (L) { ir(m, p, L); return; } if (a.passos) { J.largar(m, p); return; } }
  J.concluir(m, p);
}
J.concluir = (m, p) => {
  const a = p.acao, id = a.id; J.terminouUso(m, p, a); if (id === 'plano') { J.aoTerminar(m, p, a); J.largar(m, p); return; } if (id !== 'esperar') { const bem = J.lim((J.humor(p) - a.antes) / 9, -1, 1); if (p.antesFez && p.antesFez !== id && a.ini - p.antesFezT < 40 && J.ACOES[id]) { const k = p.antesFez + '>' + id; p.segue[k] = J.lim((p.segue[k] || 0) * .94 + .05 + bem * .06, 0, 1); if (p.segue[k] < .02) delete p.segue[k]; } if (J.ACOES[id]) { p.antesFez = id; p.antesFezT = m.t; } p.vezes[id] = (p.vezes[id] || 0) + 1; delete p.aberto[id]; J.arriscar(m, p, id); if (p.acao !== a) return; }
  p.fez[id] = m.t; if (J.ACOES[id] && J.ACOES[id].promete && J.ACOES[id].promete.lazer > 9) J.fartar(m, p, id); J.aprender(p, id, J.lim((J.humor(p) - a.antes) / 9, -1, 1)); J.aoTerminar(m, p, a);
  const c = p.costume[id], h = (a.ini / 60) % 24; if (!c) p.costume[id] = { h, f: .1 }; else { const d = (h - c.h + 36) % 24 - 12; if (Math.abs(d) < 2) { c.h = (c.h + d * .2 + 24) % 24; c.f += (1 - c.f) * .045; } }
  if (p.promessa && p.promessa.id === id) { const q = J.gente(m, p.promessa.com); if (q && q.vivo) { J.gostar(q, p, 6); J.confiar(q, p, 8); J.magoar(q, p, -18); } p.promessa = null; }
  J.largar(m, p);
};

const apertos = (m, p) => ({ banheiro: p.nec.banheiro.nivel < 9, sede: p.nec.sede.nivel < 6, energia: p.nec.energia.nivel < 5, turno: J.faltaTurno(m, p) <= 0 });
function interromper(m, p) {
  const a = p.acao; if (!a) return;
  if (a.fase === 'indo') { if (a.meta !== p.alvo) { a.meta = p.alvo; a.desde = m.t; } else if (m.t - a.desde > 40 + J.dist(m.mapa, p.c, p.alvo < 0 ? p.c : p.alvo) * 2) { p.fez[a.id] = m.t; p.estresse = Math.min(100, p.estresse + 1.5); J.largar(m, p); return; } }
  if (a.i > 0 && a.fase === 'indo' || a.id === 'esperar') return;
  const N = p.nec, dorme = J.dormindo(p), id = a.id;
  if (p.idade < 3) { const k = J.carencia(p); if (k && k.v > .2 && id !== 'choramingar' && m.t % 9 === 0) J.largar(m, p); return; }
  if (a.cuida && a.passos && a.i > 0 && m.t - a.ini < 60) return;
  if (m.t % 15 === p.id % 15 && !a.passos) { let v = 0; for (const s in J.SENSA) if (s !== 'suor' && s !== 'escuro') v = Math.max(v, J.ardor(p, s)); if (v > .42 && v > (p.sofria || 0) + .12 && J.rnd(m) < (dorme ? .3 : .5)) { p.sofria = v; if (dorme) p.cortado = 1; if (dorme || !/^(banheiro|banho|sairTrabalho|sairEscola|explorar|esquentar|descansar|usar)$/.test(id)) { J.largar(m, p); return; } } p.sofria = Math.max(v, (p.sofria || 0) * .97); }
  const ap = apertos(m, p), novo = k => ap[k] && (!a.ja || !a.ja[k] || m.t - a.ini > 15);
  if (novo('banheiro') && id !== 'banheiro' && id !== 'improvisar' && m.t % 4 === 0) { J.largar(m, p); return; }
  if (novo('sede') && id !== 'beber' && J.temAgua(m, 1) && id !== 'banheiro' && m.t % 6 === 0) { J.largar(m, p); return; }
  if (!dorme && m.t % 3 === p.id % 3 && J.apelo(m, p)) { J.largar(m, p); return; }
  if (!dorme && id !== 'sairTrabalho' && id !== 'sairEscola' && novo('turno')) { J.largar(m, p); return; }
  if (!dorme && novo('energia') && id !== 'dormir' && id !== 'cochilar' && id !== 'reuniao' && id !== 'quadro') { J.largar(m, p); return; }
  if (!dorme && N.fome.nivel < 7 && m.t % 10 === 0 && (J.ACOES[id] && (J.ACOES[id].promete || {}).lazer > 8) && (m.comida >= 1 || m.prontas.n) && J.naCota(m, p)) J.largar(m, p);
}

J.barulhoDe = (m, p) => {
  if (!J.presente(p)) return 0; const a = p.acao, A = a && J.ACOES[a.id], c = p.conversa && m.conversas.find(x => x.id === p.conversa);
  let b = a && a.fase === 'fazendo' && A && A.barulho || 0; if (c) b = Math.max(b, c.tipo === 'briga' ? 3.6 : J.tem(p, 'falaAlto') ? 2.2 : 1.1);
  if (a && a.fase === 'fazendo') { if (a.id === 'dormir' && J.tem(p, 'ronca')) b = Math.max(b, 1.9); if (a.id === 'banho' && J.tem(p, 'canta')) b = Math.max(b, 2.2); }
  return m.regras.silencio && a && a.id !== 'dormir' && (J.hora(m) > 22 || J.hora(m) < 6) ? b * (1 - J.gen(p) * .7) : b;
};
function acordarComBarulho(m, p) {
  const s = J.sala(m, p); if (!s) return; const ruim = () => { p.malDormiu[s.id] = Math.min(36, (p.malDormiu[s.id] || 0) + 12); J.sentirFalta(p, 'cama', 7); };
  for (const q of m.gente) {
    if (q === p) continue; const b = J.barulhoDe(m, q); if (b < 1) continue; const sq = J.sala(m, q); if (!sq) continue;
    const cuida = q.idade < 3 && (q.resp === p.id || q.pais && q.pais.indexOf(p.id) >= 0), x = b - J.dist(m.mapa, p.c, q.c) * (cuida ? .05 : .14) - (sq.amb === s.amb ? 0 : cuida ? .4 : 1.3) + (cuida ? (J.carencia(q) || { v: 0 }).v : 0); if (x < .8 || J.rnd(m) > x * (q.idade < 3 ? q.resp === p.id ? .3 : .03 : p.idade < 7 ? .0022 : .006) * (1.5 - p.tr.est) * (1 - (p.acostumou[q.id] || 0))) continue;
    if (q.idade < 3) {
      if (p.idade < 14 || (q.resp !== p.id && J.rnd(m) > .25)) continue; J.largar(m, p); p.cortado = 1; J.tensionar(p, 4); m.sustos.push(m.t); J.contar(m, 1, p.nome + ' acordou com o choro de ' + q.nome + '.', [p, q]); return;
    }
    const ronco = J.dormindo(q); if (ronco) p.acostumou[q.id] = Math.min(.9, (p.acostumou[q.id] || 0) + .25); ruim(); J.largar(m, p); p.cortado = 1; J.sentir(p, 'raiva', 20); J.tensionar(p, 6); J.gostar(p, q, -3); m.sustos.push(m.t);
    J.queixar(m, p, q, ronco ? 'o ronco' : 'o barulho', 42); J.lembrar(m, p, q, q.nome + ' atrapalhou o sono', -4); J.contar(m, 1, p.nome + ' acordou com ' + (ronco ? 'o ronco' : 'o barulho') + ' de ' + q.nome + '.', [p, q]); return;
  }
}

function chegar(m, p) {
  const M = m.mapa, a = p.acao; if ((M.livre[p.c] || M.objEm[p.c] && M.objEm[p.c].cl.indexOf('saida') >= 0) && m.gente.some(q => q !== p && q.c === p.c && J.presente(q) && !q.colo && !q.rota.length)) {
    const o = a.obj && M.objs[a.obj - 1], alvo = o ? o.c : p.c; const s = M.salas[M.salaDe[p.c]], d = J.campo(M, p.c).d; let b = -1, bn = 1e9; for (const v of s ? s.cels : M.viz(p.c)) if (M.livre[v] && d[v] > 0 && d[v] < 4 && !m.gente.some(q => q !== p && !q.colo && J.presente(q) && (q.c === v || q.alvo === v))) { const n = J.dist(M, v, alvo) * 3 + J.dist(M, v, p.c); if (n < bn) { bn = n; b = v; } }
    if (b >= 0) { p.c = b; p.passos.push(b); p.alvo = b; }
  } comecar(m, p);
}
J.viver = (m, p) => {
  p.antes = p.c; p.passos = []; J.sentirMinuto(m, p); if (!p.vivo) return;
  if (p.saude <= 0) { J.morrer(m, p, p.nec.sede.nivel <= 0 ? 'à falta de água' : p.nec.fome.nivel <= 0 ? 'à fome' : p.doente ? 'à doença' : 'aos ferimentos'); return; }
  if (p.fora) { const N = p.nec, viz = m.din.saida === 'livre'; if (N.banheiro.nivel < 20) N.banheiro.nivel = 88; if (viz && N.sede.nivel < 26) N.sede.nivel = 84; if (viz && N.fome.nivel < 24) N.fome.nivel = 72; if (m.t >= p.fora.ate && J.podeVoltar(m, p)) { if (p.fora.mora && !J.visita(m, p)) return; p.fora = null; p.alvo = p.c; if (p.acao) proxima(m, p); else J.voltouJunto(m, p); } return; }
  if (J.noColo(m, p)) return; J.sentirCorpo(m, p); if (!p.vivo) return; J.julgar(m, p); J.cumprir(m, p); if (p.mora && J.irEmbora(m, p)) return;
  if (J.dormindo(p) && m.t % 3 === 0) acordarComBarulho(m, p);
  interromper(m, p);
  const a = p.acao;
  if (!a) { if (p.conversa) { if (p.nec.banheiro.nivel < 12) J.sairDaConversa(m, p, 'banheiro'); return; } J.vaiPensar(m, p); return; }
  if (a.pausa > m.t) return;
  if (p.rota.length) { if (p.conversa) return; p.folego = a.id === 'quadro' && p.passo ? Math.min(4, p.folego % 1 + p.passo) : Math.min(3, p.folego % 1 + p.vel * (p.ferido ? .7 : p.doente ? .85 : 1) * (1 - J.freio(p) * .45)); const n = Math.max(1, p.folego | 0); while (p.rota.length && p.passos.length < n) { p.c = p.rota.shift(); p.passos.push(p.c); }
    if (!p.rota.length && a.fase === 'indo') chegar(m, p); return; }
  if (a.fase === 'indo') chegar(m, p); else fazer(m, p);
};
})(MLS);
