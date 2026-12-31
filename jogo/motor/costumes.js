(function (J) {
'use strict';
const lim = J.lim, F = J.FUNCOES, CG = J.CARGOS, livre = m => m.din.saida === 'livre', sala = (m, c) => m.mapa.salas[m.mapa.salaDe[c]] || null, NADA = { f: 'passar', fala: 0, junto: 0, depois: '', antes: 0, toalha: 0, abriga: 0 };
const DE = {}, OP = {}; for (const k in CG) { for (const id of CG[k].acoes.split(' ')) DE[id] = k; for (const o of (CG[k].ops || '').split(' ')) if (o) OP[o] = k; }
const frase = (m, k, x) => { let t = J.um(m, J.paraQuantos(m, J.TEXTOS_COSTUME[k])); for (const c in x) t = t.split('{' + c + '}').join(x[c]); return J.maiuscula ? J.maiuscula(t) : t.charAt(0).toUpperCase() + t.slice(1); };

const hoje = new WeakMap(), conta = m => { let h = hoje.get(m); if (!h || h.t !== (m.t / 10 | 0)) { h = { t: m.t / 10 | 0, n: -1, s: {}, a: {} }; hoje.set(m, h); } return h; };
J.norma = m => { const h = conta(m); if (h.n >= 0) return h.n; let v = livre(m) ? 1 : m.jogo && !m.din.mortes ? .92 : m.din.mortes ? .55 : .8; if (!livre(m)) { v -= Math.min(.32, (m.t - m.ini) / 1440 * (m.din.mortes ? .06 : m.jogo ? .008 : .035)); if (m.din.mortes) v -= .08 * m.din.tensao; const c = J.diasDeComida(m); if (c < 1) v -= .15 * (1 - c); } if (m.t - (m.tremeu || -9999) < 240) v -= .4; if (!m.luz && !livre(m)) v -= .08; return h.n = lim(v, .06, 1); };
J.cerimonia = (m, p) => { let u = 0; for (const n in p.nec) if (n !== 'proposito' && n !== 'lazer') u = Math.max(u, J.urgencia(p, n)); return J.norma(m) * (1 - lim((u - .5) / 1.3, 0, .9)) * (p.idade < 6 ? .15 : p.idade < 13 ? .6 : 1) * (.62 + p.tr.org * .32 + p.tr.gen * .24); };

J.sentidoDe = (m, s) => {
  if (!s) return NADA; const h = conta(m); if (h.s[s.id]) return h.s[s.id]; const B = J.COSTUMES[s.tipo] || J.COSTUMES[J.como(s.tipo)] || NADA, S = m.sentido && m.sentido[s.id]; let k = '', v = 0; if (S) for (const f in S) if (f !== B.f && f !== 'estar' && S[f] > v) { v = S[f]; k = f; }
  if (!k) return h.s[s.id] = Object.assign({ r: 0, vira: '' }, B); const n = J.norma(m), sobra = Math.max(0, v - (S[B.f] || 0) * .7), r = lim(sobra / (sobra + 9 + 46 * n * n), 0, .95), G = F[k], o = { f: r > .5 ? k : B.f, r, vira: k, depois: r > .5 ? G.depois || '' : B.depois, abriga: B.abriga }; for (const c of ['fala', 'junto', 'antes', 'toalha']) o[c] = B[c] * (1 - r) + (G[c] || 0) * r; return h.s[s.id] = o;
};
const VEIO = {
  esforco: (m, p) => p.corpo.suor > 26 || /^(exercitar|jogarJunto|horta|desmontar|limpar|nadar)$/.test(p.antesFez) && m.t - p.antesFezT < 70 ? 1 : 0, refeicao: (m, p) => /^(comer|cozinhar|lavarLouca)$/.test(p.antesFez) && m.t - p.antesFezT < 60 ? 1 : 0, trabalho: (m, p) => /^(sairTrabalho|sairEscola|trabalhar|estudar)$/.test(p.antesFez) && m.t - p.antesFezT < 150 ? 1 : 0, banho: (m, p) => p.antesFez === 'banho' && m.t - p.antesFezT < 40 ? 1 : 0,
  manha: m => { const h = J.hora(m); return h > 6 && h < 11 ? .5 : 0; }, tarde: m => { const h = J.hora(m); return h > 14 && h < 18.5 ? .5 : 0; }, noite: m => { const h = J.hora(m); return h > 19 && h < 23.5 ? .5 : 0; },
};
const DIZ_VEIO = { esforco: 'é para onde se vai depois de suar', refeicao: 'ali é bom depois de comer', trabalho: 'é onde se desliga depois do serviço', banho: 'estava de banho tomado', manha: 'de manhã ali é melhor', tarde: 'à tarde ali é bom', noite: 'à noite é ali que se fica' };
const FALA = { conversar: 1, desabafar: .6, reclamar: 1.1, paquerar: .6, pazes: .5, brincarCom: 1.1, gesto: .15, carinho: .1 };
const noLugar = (m, s, p) => { const h = conta(m), k = s.id; if (!h.a[k] || h.a[k].m !== m.t) { h.a[k] = { m: m.t, l: m.gente.filter(q => J.presente(q) && !q.colo && m.mapa.salaDe[q.c] === s.id) }; } return h.a[k].l; };
J.costumeNaNota = (m, p, id, A, sid, q, local) => {
  if (p.idade < 4) return null; const s = q ? sala(m, q.c) : sid != null ? m.mapa.salas[sid] : null; let v = 0, txt = '', forte = 0; const soma = (x, t) => { v += x; if (x > forte && t) { forte = x; txt = t; } else if (x < -Math.max(2, forte) && t) { forte = -x; txt = t; } };
  if (s) {
    const C = J.sentidoDe(m, s), N = J.cerimonia(m, p), gente = noLugar(m, s), barulho = q ? FALA[id] || 0 : A.barulho >= 1.4 ? Math.min(1.3, A.barulho * .4) : 0; let outros = 0; for (const x of gente) if (x !== p && x !== q) outros++;
    if (barulho && C.fala) soma(C.fala * barulho * N * (C.fala < 0 ? 11 * (.45 + Math.min(1, outros * .4)) : 2.6), C.fala < 0 ? 'ali não é lugar de barulho' : 'ali é lugar de conversar');
    if (!q) {
      const f = J.FAZ_DE[id]; if (f && f === C.f) { soma(C.r > .5 ? 4 * C.r : .8 * N, C.r > .5 ? 'é para isso que o lugar serve agora' : ''); const d = C.depois && VEIO[C.depois] ? VEIO[C.depois](m, p) : 0; if (d) soma(d * 6 * N, DIZ_VEIO[C.depois]); }
      if (C.junto && !A.sozinho && id !== 'dormir') { let bem = 0; for (const x of gente) if (x !== p) bem += J.af(p, x) > 12 ? 1 : C.junto < 0 ? 1 : .25; soma(C.junto * Math.min(3, bem) * (C.junto > 0 ? 1.1 * (.4 + p.tr.ext) : 1.8) * N, C.junto > 0 ? 'ali se vai em companhia' : ''); }
      if (C.abriga || p.corpo.frio > 8) { const frio = p.corpo.frio; if (frio > 8) soma(lim(J.temperatura(m, local ? local.c : s.cels[0]) - J.temperatura(m, p.c), -8, 12) * Math.min(1, frio / 45), 'ali estava mais quente'); }
    }
  }
  const fe = m.jogo && m.jogo.festa; if (fe && m.t < fe.ate && s && s.id === fe.sala && (q ? FALA[id] > .5 : A.promete && (A.promete.lazer || A.promete.social))) soma(3 + p.tr.ext * 5, 'a festa ainda está rolando ali');
  const k = DE[id], G = k && m.cargos && m.cargos[k]; if (G && G.de) {
    const forca = J.forcaDoCargo(m, k); if (G.de === p.id) { soma((3 + p.tr.org * 6) * forca, 'é quem cuida ' + CG[k].cuida); const c = p.costume[id], cedo = CG[k].cedo / 60; if (c && cedo) { const d = (c.h - J.hora(m) + 36) % 24 - 12; if (d > 0 && d < cedo + .6) soma(5 * forca, 'gosta de começar cedo'); } }
    else { const D = J.gente(m, G.de), par = parceiro(m, k, p.id); if (par) soma(6 * forca, 'dividiu essa parte com ' + J.gente(m, par).nome); else if (D && D.vivo && J.acordado(D) && !D.doente && !D.ferido && D.nec.energia.nivel > 22 && J.diasDeComida(m) > .3) soma(-6.5 * forca * (.4 + J.norma(m) * .6), 'isso costuma ser com ' + D.nome); }
  }
  if (G && !G.de && G.n[p.id]) { const s = total(G); if (s > 1.5) soma(Math.max(0, G.n[p.id] / s - .2) * 7 * Math.min(1, s / 6), 'já pegou o costume de fazer isso'); }
  const P = projeto(m, p); if (P.aparecer && (id === 'exercitar' || id === 'arrumarSe' || id === 'cuidarRoupa')) soma(P.aparecer * (id === 'exercitar' ? 7 : 5), 'queria aparecer bem'); if (P.forma && id === 'exercitar') soma(P.forma * 6, 'queria estar em forma para a próxima saída'); if (P.poupar && A.esforco && !ESSENCIAL.test(id)) soma(-P.poupar * 11 * A.esforco, 'quis guardar energia'); if (P.fraco && id === 'explorar') soma(-P.fraco * 12, 'não quis gastar a energia que tinha');
  if (id === 'banho' || id === 'arrumarSe') { const c = compromisso(m, p); if (c && c.falta < c.antes + 30 && p.nec.higiene.nivel < 74) soma((c.falta > 12 ? 16 : 0) * c.peso, 'queria chegar apresentável ' + c.onde); }
  return Math.abs(v) > .4 ? { v: Math.round(v * 100) / 100, txt } : null;
};
const ESSENCIAL = /^(explorar|horta|colher|pescar|cozinhar|buscarAgua|consertar|montarFogo|montarCama|montarLatrina|montarBacia|esvaziarBalde)$/;

const total = G => { let s = 0; for (const i in G.n) s += G.n[i]; return s; };
J.forcaDoCargo = (m, k) => { const G = m.cargos && m.cargos[k]; if (!G || !G.de) return 0; return lim((G.n[G.de] || 0) / 9, .25, 1); };
J.cargosDe = (m, p) => Object.keys(m.cargos || {}).filter(k => m.cargos[k].de === p.id);
J.donoDe = (m, p, id) => { const k = DE[id]; return k && m.cargos && m.cargos[k] && m.cargos[k].de === p.id ? J.forcaDoCargo(m, k) : 0; };
J.cargoTxt = (m, p) => { const l = J.cargosDe(m, p).sort((a, b) => m.cargos[b].n[p.id] - m.cargos[a].n[p.id]); if (!l.length) return ''; const C = CG[l[0]], nome = C[p.apres]; return (nome ? 'faz as vezes de ' + nome : 'cuida ' + C.cuida) + (l[1] ? ' e cuida ' + CG[l[1]].cuida : ''); };
const parceiro = (m, k, id) => { for (const x of m.parcerias || []) if (x.d === k && x.b === id) return x.a; return 0; };
J.vezDoCargo = (m, p, a) => {
  if (p.idade < 10 || !a) return; let k = DE[a.id] || ''; if (!k && a.passos) { const u = a.passos[a.passos.length - 1]; k = u && (OP[u.op] || DE[u.id]) || ''; } if (!k) return; const C = m.cargos || (m.cargos = {}), G = C[k] || (C[k] = { n: {}, de: 0, desde: 0, dias: {} }); G.n[p.id] = (G.n[p.id] || 0) + 1; const d = J.dia(m); if (!G.dias[p.id] || G.dias[p.id].d !== d) G.dias[p.id] = { d, n: (G.dias[p.id] ? G.dias[p.id].n : 0) + 1 };
  const s = total(G), x = G.n[p.id]; let dois = 0; for (const i in G.n) if (+i !== p.id) dois = Math.max(dois, G.n[i]); if (G.de === p.id || x < 3.6 || x / s < .36 || x < dois * 1.5 || G.dias[p.id].n < 2 || J.vivos(m).filter(q => q.idade > 9).length < 2) return; const antes = G.de && J.gente(m, G.de); if (antes && antes.vivo && (G.n[antes.id] || 0) > x * .7) return;
  G.de = p.id; G.desde = m.t; J.muda(p, 'proposito', 14); J.sentir(p, 'alegria', 7); p.prestigio += 1; J.contar(m, 2, antes && antes.vivo ? frase(m, 'passa', { p: p.nome, q: antes.nome, c: CG[k].cuida }) : frase(m, 'cargo', { p: p.nome, c: CG[k].cuida }), antes && antes.vivo ? [p, antes] : [p]);
};
const passarCargos = m => { for (const k in m.cargos || {}) { const G = m.cargos[k]; for (const i in G.n) { G.n[i] *= .86; if (G.n[i] < .15) { delete G.n[i]; delete G.dias[i]; } } if (!G.de) continue; const p = J.gente(m, G.de), n = G.n[G.de] || 0; if (!p || !p.vivo || p.mora || n < 1.1) { G.de = 0; if (p && p.vivo && !p.mora) J.contar(m, 1, frase(m, 'larga', { p: p.nome, c: CG[k].cuida }), [p]); m.parcerias = (m.parcerias || []).filter(x => x.k !== k); } } m.parcerias = (m.parcerias || []).filter(x => { const a = J.gente(m, x.a), b = J.gente(m, x.b); return a && b && a.vivo && b.vivo && m.t - x.t < 14 * 1440; }); };
J.pensarParceria = (m, p, campo) => {
  const meus = J.cargosDe(m, p); if (!meus.length || p.idade < 14 || m.t - (p.pediuParte || -9999) < 1100) return []; const cansa = lim((p.estresse - 35) / 50, 0, 1) + lim((40 - p.nec.energia.nivel) / 60, 0, .6) + (meus.length - 1) * .5, l = [];
  for (const k of meus) { const falta = k === 'cozinha' ? lim(1.6 - J.diasDeComida(m), 0, 1) : .25; for (const d of CG[k].precisa) {
    if (m.cargos[d] && m.cargos[d].de || (m.parcerias || []).some(x => x.d === d) || !CG[d].acoes.split(' ').some(id => { const A = J.ACOES[id]; return A && (!A.so || A.so(m, p)) && A.etapas[0] && (A.etapas[0].em || []).some(c => m.mapa.classes[c]); })) continue; let b = null, bn = -9;
    for (const q of m.gente) { if (q === p || q.idade < 13 || !J.acordado(q) || !J.lugarPerto(m, p, q, campo)) continue; let g = 0; for (const id of CG[d].acoes.split(' ')) if (J.ACOES[id]) g = Math.max(g, J.gosto(q, id, J.ACOES[id])); const n = J.af(p, q) * .04 + g * 2 - J.rel(p, q.id).mag * .06 - J.cargosDe(m, q).length * 2; if (n > bn) { bn = n; b = q; } }
    const nota = (cansa + falta * 1.4) * 9 + bn - 4; if (b && nota > 3) { l.push({ id: 'plano', com: 0, nota, partes: [{ txt: 'não dava conta de tudo sem ajuda', v: nota }], dist: 0, gosto: 1, rep: 0, passos: [{ op: 'dividir', q: b.id, k, d }], nome: 'pedir a ' + b.nome + ' para cuidar ' + CG[d].cuida, emoji: '🤝', livreDePreparo: 1 }); return l; } } }
  return l;
};
J.OPS.dividir = { dur: [2, 5], papo: 1, ger: (m, p, x) => 'combinando a divisão do trabalho com ' + J.gente(m, x.q).nome, lugar: (m, p, x, campo) => { const q = J.gente(m, x.q); return q && J.presente(q) ? J.lugarPerto(m, p, q, campo) : null; }, fim: (m, p, x) => { const q = J.gente(m, x.q); p.pediuParte = m.t; if (!q || !J.acordado(q)) return; let g = 0; for (const id of CG[x.d].acoes.split(' ')) if (J.ACOES[id]) g = Math.max(g, J.gosto(q, id, J.ACOES[id])); const sim = J.rnd(m) < lim(.2 + J.af(q, p) * .006 + q.tr.gen * .4 + (g - 1) * .3 - J.rel(q, p.id).mag * .01 - q.estresse * .003, .05, .95), o = { p: p.nome, q: q.nome, c: CG[x.k].cuida, d: CG[x.d].cuida }; if (sim) { (m.parcerias = m.parcerias || []).push({ k: x.k, d: x.d, a: p.id, b: q.id, t: m.t }); J.tensionar(p, -10); J.gostar(p, q, 5); J.confiar(p, q, 6); J.unir(q, 4); J.abrir(m, q, CG[x.d].acoes.split(' ')[0], 14); } else J.gostar(p, q, -2); J.contar(m, sim ? 2 : 1, frase(m, sim ? 'parceria' : 'recusa', o), [p, q]); } };

J.vaidade = p => lim(.12 + p.tr.ext * .3 + J.dela(p, 'vaidade') * .5 + ((p.temas || []).indexOf('moda') >= 0 ? .25 : 0) - (p.idade > 70 ? .15 : 0), 0, 1);
const projeto = (m, p) => {
  const h = m.t / 60 | 0, x = p.alvoDe; if (x && x.h === h) return x; const r = p.alvoDe = { h, aparecer: 0, forma: 0, poupar: 0, fraco: 0 }; if (p.idade < 14) return r; const comida = J.diasDeComida(m), v = J.vaidade(p);
  if (m.jogo && !m.jogo.acabou && !m.jogo.avulso && comida > .6) r.aparecer = Math.max(0, v - .38) * 1.6; else if (livre(m)) r.aparecer = Math.max(0, v - .62); if (!livre(m) && m.cargos && m.cargos.busca && m.cargos.busca.de === p.id && comida > .8) r.forma = .4 + p.tr.org * .6;
  if (!livre(m) && m.din.mortes && comida < 1.3) r.poupar = (1.3 - comida) * (.35 + p.tr.org * .65); if (!livre(m)) r.fraco = lim((48 - p.nec.energia.nivel) / 48, 0, 1) * .6 + lim((40 - p.nec.fome.nivel) / 40, 0, 1) * .3 * (1.2 - p.tr.cor); return r;
};
const minutosAte = (m, p) => { const f = J.faltaTurno(m, p); return isFinite(f) ? f : 9999; };
const compromisso = J.compromisso = (m, p) => {
  if (p.idade < 12) return null; const N = J.norma(m), l = [], poe = (id, falta, antes, onde, c, serio) => { if (falta > 0 && falta < 200) l.push({ id, falta, antes: (antes * (.35 + p.tr.org * .9) + J.vaidade(p) * 22) * N, onde, c, peso: serio * N }); };
  if (p.turno && livre(m)) poe('sairTrabalho', minutosAte(m, p), p.idade > 17 ? 26 : 12, p.idade > 17 ? 'no trabalho' : 'na escola', -1, .8); if (p.consulta) poe('sairConsulta', p.consulta.t - 25 - m.t, 65, 'na consulta', -1, 1);
  const k = p.marcado; if (k) { const A = J.ACOES[k.id], cl = A && A.etapas[0].em[0], o = cl && (m.mapa.classes[cl] || [])[0], C = o ? J.sentidoDe(m, m.mapa.salas[o.sala]) : NADA; poe(k.id, k.t - m.t, C.antes, 'ao encontro', o ? o.c : -1, .4 + C.antes / 90); }
  if (m.jogo && !m.jogo.acabou) { const x = J.proximoQuadro(m); if (x && /festa|estreia|final|eliminacao|jantar|votacao|convivencia/.test(x.k)) poe('quadro', x.t - m.t, 45, 'ao vivo', -1, .9); } l.sort((a, b) => a.falta - b.falta); return l[0] || null;
};
J.pensarAntes = (m, p, campo) => {
  const c = compromisso(m, p); if (!c || c.falta > c.antes || c.falta < 6 || p.traje && p.traje !== 'pijama' || p.idade < 12) return []; const ch = c.id + (m.t + c.falta | 0); if (p.pronto === ch) return []; const L = J.lookPara(m, p, { id: c.id === 'quadro' ? 'sairComer' : c.id, local: { c: c.c >= 0 ? c.c : p.c } }); if (!L || L.passo.op !== 'vestirLook') { p.pronto = ch; return []; }
  const onde = J.lugarDoPasso(m, p, L.passo, campo); if (!onde) return []; const nota = 5 + L.g * .8 * c.peso - onde.d * .2; return nota > 2 ? [{ id: 'plano', com: 0, nota, partes: [{ txt: 'queria estar pronto' .replace('pronto', p.apres === 'a' ? 'pronta' : 'pronto') + ' antes da hora', v: nota }], dist: 0, gosto: 1, rep: 0, passos: [L.passo], nome: 'se arrumar com calma', emoji: '👔', livreDePreparo: 1 }] : [];
};
const urgente = p => p.saude < 42 || p.corpo.febre > 72 || p.corpo.dor > 78;
J.ACOES.sairConsulta = { nome: 'ir à consulta', emoji: '🩺', promete: { proposito: 6 }, dura: 90, gosto: 1, so: (m, p) => livre(m) && !!p.consulta, semLugar: 'não tem saída', pode: (m, p) => m.t < p.consulta.t - 25 || urgente(p) ? '-' : '', motivo: () => ({ v: 70, txt: 'tinha hora marcada no médico' }), etapas: [{ em: ['saida'], fora: 1, dur: [70, 130], ger: 'na consulta', fim: (m, p) => { p.consulta = null; p.exame = m.t; J.atender(m, p); J.contar(m, 1, frase(m, 'voltou', { p: p.nome }), [p]); } }] };
J.ACOES.sairSocorro = { nome: 'ir ao pronto-socorro', emoji: '🚑', promete: { proposito: 1 }, dura: 150, gosto: 1, repete: 1, urgente: 1, so: (m, p) => livre(m) && urgente(p) && m.t - (p.exame || -9999) > 700, semLugar: 'não tem saída', motivo: () => ({ v: 95, txt: 'não dava para esperar' }), etapas: [{ em: ['saida'], fora: 1, dur: [110, 220], ger: 'no pronto-socorro', ini: (m, p) => J.contar(m, 2, frase(m, 'socorro', { p: p.nome }), [p]), fim: (m, p) => { p.consulta = null; p.exame = m.t; J.atender(m, p); J.contar(m, 1, p.nome + ' voltou do pronto-socorro com remédio e recomendação de repouso.', [p]); } }] };
J.atender = (m, p) => { const x = p.ferido || p.doente; if (x) { x.tratado = 1; x.ate = Math.min(x.ate, m.t + 1500); } p.corpo.dor *= .35; p.corpo.febre *= .35; p.saude = Math.min(100, p.saude + 12); J.tensionar(p, -8); p.emo.medo *= .5; for (const n of ['fome', 'sede', 'banheiro']) p.nec[n].nivel = Math.max(p.nec[n].nivel, 55); };
const marcarConsultas = m => {
  if (!livre(m) || !m.mapa.classes.saida) return; for (const p of m.gente) { if (!p.vivo || p.fora && p.fora.mora || p.idade < 18) continue; if (p.consulta) { if (m.t > p.consulta.t + 60) p.consulta = null; continue; } const mal = (p.doente || p.ferido) && !(p.doente || p.ferido).tratado && !urgente(p), ch = mal ? .8 : p.gravidez ? .09 : (m.t - (p.exame || -9e5) > 60 * 1440 ? 1 : 0) * (p.idade > 60 ? .02 : .008) * (.5 + p.tr.org); if (J.rnd(m) >= ch) continue;
    let d = 1 + (mal ? 0 : 1 + J.rnd(m) * 3 | 0); while ((J.dia(m) - 1 + d) % 7 > 4) d++; let h = 8 + J.rnd(m) * 9 | 0; if (p.turno && h > p.turno[0] - 2 && h < p.turno[1]) h = p.turno[0] > 10 ? Math.max(8, p.turno[0] - 3) : Math.min(18, p.turno[1] + 1); const t = (J.dia(m) - 1 + d) * 1440 + h * 60; p.consulta = { t }; J.contar(m, 1, frase(m, 'consulta', { p: p.nome, d: d === 1 ? 'amanhã' : 'daqui a ' + d + ' dias', h: J.relogio(t) }), [p]); }
};

const FRIO = 15;
J.passarCostumes = m => {
  if (m.t % 10 === 3 && !m.quadro) { const S = m.sentido || (m.sentido = {}); for (const p of m.gente) { if (!J.presente(p) || p.colo || !p.acao || p.acao.fase !== 'fazendo') continue; const s = sala(m, p.c); if (!s) continue; const u = p.acao.passos && p.acao.passos[p.acao.i]; let f = J.FAZ_DE[u ? u.id || '' : p.acao.id] || (p.conversa ? 'estar' : ''); const C = J.COSTUMES[s.tipo] || NADA; if ((f === 'estar' || f === 'dormir' || !f && /^(sentar|encostar|deitar)$/.test(u && u.g || '')) && C.abriga > .45 && J.temperaturaFora(m) < FRIO && p.idade > 3) f = f === 'dormir' ? f : 'aquecer'; if (!f) continue; const o = S[s.id] || (S[s.id] = {}); o[f] = Math.round(((o[f] || 0) + 1 / 6) * 100) / 100; } }
  if (m.t % 120 === 60) for (const s of m.mapa.salas) { const C = J.sentidoDe(m, s), V = m.virou || (m.virou = {}); if (C.r > .55 && C.vira && V[s.id] !== C.vira && C.vira !== 'passar') { V[s.id] = C.vira; const mato = J.BLOCOS[s.tipo].natural, ja = m.mapa.salas.some(z => z !== s && (V[z.id] === C.vira || (J.COSTUMES[z.tipo] || NADA).f === C.vira && !mato && z.tipo === s.tipo)); if (ja || mato && C.vira !== 'dormir') continue; const B = J.BLOCOS[s.tipo], nome = B.no.replace(/^n([oa]s?) /, '$1 '); J.contar(m, 2, frase(m, 'virou', { l: nome, v: mato ? 'o acampamento' : F[C.vira].vira, f: F[C.vira].faz }), []); } else if (V[s.id] && C.r < .3) delete V[s.id]; }
  if (m.t % 60 === 30 && !m.semCerimonia && !livre(m) && !m.onde.natureza && J.norma(m) < .36) { m.semCerimonia = m.t; J.contar(m, 1, frase(m, 'cai', {}), []); }
  const h = m.t % 1440; if (h === 250) { passarCargos(m); for (const i in m.sentido || {}) for (const f in m.sentido[i]) { m.sentido[i][f] = Math.round(m.sentido[i][f] * 82) / 100; if (m.sentido[i][f] < .3) delete m.sentido[i][f]; } } if (h === 610) marcarConsultas(m);
};
J.nomeHoje = (m, s) => { const n = J.BLOCOS[s.tipo].nome, v = m.virou && m.virou[s.id]; return v && F[v] ? n + ', agora ' + F[v].vira.replace(/^[oa] /, '') : n; };

const pede = J.exigencias; J.exigencias = (m, p, o) => {
  const r = pede(m, p, o), dono = J.donoDe(m, p, o.id); if (dono) for (const k in r) if (J.FALTAS[k].tarefa || k === 'avental' || k === 'asseio' || k === 'maos') r[k] = Math.min(1, r[k] * (1 + .6 * dono)); const c = o.local && o.local.c >= 0 && !(J.ACOES[o.id] && J.ACOES[o.id].etapas.some(e => e.fora)) ? o.local.c : -1, s = c >= 0 ? sala(m, c) : null, C = s ? J.sentidoDe(m, s) : NADA;
  if (C.toalha > .2 && !p.traje && !m.quadro && (!o.passos || o.id === 'usar') && !/^(limpar|consertar|banho|trocarRoupa|lavarSe|banheiro|esvaziarBalde)$/.test(o.id)) { const v = C.toalha * J.cerimonia(m, p); if (v > .25) { if (p.idade >= 18 && p.pudor < .68) r.vapor = v; else r.molha = Math.max(r.molha || 0, v * .8); } } return r;
};
const olhar = J.olhar; J.olhar = (m, p, q) => { const s = sala(m, p.c), C = s && J.COSTUMES[s.tipo]; return olhar(m, p, q) * (C && C.toalha && p.idade > 17 && q.idade > 17 ? 1 - C.toalha * .75 : 1); };
const trajar = J.OPS.trajar.fim; J.OPS.trajar.fim = (m, p, x) => { trajar(m, p, x); const s = sala(m, p.c), C = s && J.COSTUMES[s.tipo]; if (x.tr === 'toalha' && C && C.toalha > .5 && p.idade > 59 && p.pudor < .5 && J.dela(p, 'cerimônia') < .5 && m.gente.every(q => q.idade > 17 || m.mapa.salaDe[q.c] !== s.id) && m.t - (p.semVergonha || -99999) > 4 * 1440) { p.semVergonha = m.t; J.contar(m, 0, frase(m, 'velhos', { p: p.nome }), [p]); } };
const depois = J.pensarDepois; J.pensarDepois = (m, p, campo) => { const l = depois(m, p, campo), s = sala(m, p.c), C = s && J.COSTUMES[s.tipo]; if (p.traje === 'toalha' && C && C.toalha > .2 && m.t - (p.trajeT || 0) < 45) for (const o of l) if (o.nome === 'se vestir') o.nota -= 20; return l.filter(o => o.nota > 1); };
const ocasiao = J.ocasiao; J.ocasiao = (m, p, o) => { const r = ocasiao(m, p, o), n = .25 + .75 * J.norma(m); if (n < .97) { r.fino *= n; r.serio *= n; } return r; };
const look = J.lookPara; J.lookPara = (m, p, o) => J.ACOES[o.id] && J.ACOES[o.id].urgente ? null : look(m, p, o); const preparar = J.preparar; J.preparar = (m, p, o) => J.ACOES[o.id] && J.ACOES[o.id].urgente ? null : preparar(m, p, o);
const temp = J.temperatura; J.temperatura = (m, c) => { const t = temp(m, c); if (t > 20) return t; const s = sala(m, c), C = s && J.COSTUMES[s.tipo]; return C && C.abriga ? t + C.abriga * Math.min(9, (20 - t) * .55) : t; };
const concluir = J.concluir; J.concluir = (m, p) => { const a = p.acao; concluir(m, p); J.vezDoCargo(m, p, a); };
const sai = p => J.podeIdade(p, 'sairPasseio'); const pode = J.podeIdade; J.podeIdade = (p, id) => id === 'sairConsulta' || id === 'sairSocorro' ? p.idade > 17 && sai(p) : pode(p, id);
})(MLS);
