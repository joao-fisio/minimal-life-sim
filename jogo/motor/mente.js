(function (J) {
'use strict';
const lim = J.lim;

J.rel = (p, id) => p.rel[id] || (p.rel[id] = { af: 0, conf: 0, mag: 0, cd: 0, ola: 0, sim: .7 });
J.af = (p, q) => p.rel[q.id] ? p.rel[q.id].af : 0;
J.tem = (p, h) => p.habitos.indexOf(h) >= 0;
J.unir = (p, v) => { p.nos = lim(p.nos + (v > 0 ? v * (1 - p.nos / 115) : v), 0, 100); };
J.uniao = m => { const v = J.vivos(m); let s = 0; for (const p of v) s += p.nos; return s / (v.length || 1); };
J.gen = p => lim(p.tr.gen + (p.nos - 50) / 200, 0, 1);

J.fato = (m, de, para, valor, txt, menos) => {
  const f = { id: ++m.seq, de: de.id, para: para ? para.id : 0, valor, txt, t: m.t }; m.fatos.push(f); if (m.fatos.length > 50) m.fatos.shift();
  de.sabe[f.id] = { f: 1, v: valor }; if (para) para.sabe[f.id] = { f: 1, v: valor };
  for (const w of J.testemunhas(m, de)) if (w !== para && (!menos || menos.indexOf(w) < 0)) J.saber(m, w, f, valor, 1);
  return f;
};
J.saber = (m, w, f, v, forca) => {
  w.sabe[f.id] = { f: forca, v }; const x = J.gente(m, f.de), y = f.para && J.gente(m, f.para), k = v * forca; if (w === x || w === y) return;
  J.gostar(w, x, k * 9); J.confiar(w, x, k * 13); J.unir(w, k * 4);
  if (!y) { if (k < 0) J.sentir(w, 'raiva', -k * 14); return; }
  const a = J.af(w, y) / 100; if (k > 0) a > -.1 ? J.sentir(w, 'alegria', k * 9 * (.4 + a)) : J.sentir(w, 'raiva', -k * 12 * a);
  else if (a > -.1) { J.sentir(w, 'tristeza', -k * 12 * (.3 + a)); J.sentir(w, 'raiva', -k * 10 * (.2 + a)); } else J.sentir(w, 'alegria', k * 10 * a);
};
J.jeito = p => J.PAPEIS[p.papel].jeito || '';

J.gostar = (p, q, d) => { const r = J.rel(p, q.id); r.af = lim(r.af + (d > 0 ? d * (1 - Math.max(0, r.af) / 115) : d * (1 + Math.min(0, r.af) / 115)), -100, 100); };
J.confiar = (p, q, d) => { const r = J.rel(p, q.id); r.conf = lim(r.conf + d, -100, 100); };
J.magoar = (p, q, d) => { const r = J.rel(p, q.id); r.mag = lim(r.mag + d * (d > 0 ? 1.25 - p.tr.est * .5 : 1), 0, 100); };
J.sentir = (p, e, v) => { p.emo[e] = lim(p.emo[e] + v * (v > 0 ? (1.35 - p.tr.est * .7) * (p.sente && p.sente[e] || 1) * (p.senteIdade || 1) : 1), 0, 100); };
J.temer = (p, tipo, v) => { if (!p.vivo || p.fora || p.medo !== tipo) return; J.sentir(p, 'medo', v); J.tensionar(p, v * .25); };
J.tensionar = (p, v) => { p.estresse = lim(p.estresse + v * (v > 0 ? 1.3 - p.tr.est * .6 : 1), 0, 100); };
J.sentirFalta = (p, k, v) => { p.falta[k] = lim((p.falta[k] || 0) + v, 0, 100); };
J.descansoDe = o => (J.OBJ[o.t].sono || .6) - (o.v && o.v.e ? o.v.e * .06 : 0);
J.ger = (m, p, e) => typeof e.ger === 'function' ? e.ger(m, p) : e.ger;
J.muda = (p, n, v) => { const k = p.nec[n]; k.nivel = lim(k.nivel + v, 0, 100); };
J.lembrar = (m, p, q, txt, d) => { p.mem.push({ t: m.t, q: q ? q.id : 0, txt, d }); if (p.mem.length > 14) { let i = 0; for (let k = 1; k < p.mem.length - 3; k++) if (Math.abs(p.mem[k].d) < Math.abs(p.mem[i].d)) i = k; p.mem.splice(i, 1); } };

J.humor = p => {
  let soma = 0, min = 100, n = 0; for (const k in p.nec) { const v = p.nec[k].nivel; soma += v; n++; if (v < min) min = v; }
  const e = p.emo; return lim(soma / n * .55 + min * .12 + 26 + e.alegria * .25 - e.raiva * .22 - e.tristeza * .3 - e.medo * .2 - p.estresse * .2, 0, 100);
};
J.emocaoForte = p => { let b = null; for (const k in p.emo) if (p.emo[k] > 32 && (!b || p.emo[k] > p.emo[b])) b = k; return b; };

J.urgencia = (p, n) => { const k = p.nec[n], f = (100 - k.nivel) / 100; return (f * f + (k.nivel < k.limite ? .5 * (k.limite - k.nivel) / k.limite : 0)) * k.peso; };

function medoDoLugar(m, p) {
  const h = J.hora(m), noite = h > 18.5 || h < 5.5, s = J.sala(m, p); if (!s || J.dormindo(p)) return; const perto = m.gente.filter(q => q !== p && J.presente(q) && m.mapa.salaDe[q.c] === s.id).length;
  if (p.medo === 'escuro' && noite && !m.luz) J.temer(p, 'escuro', perto ? 9 : 16); if (p.medo === 'fechado' && m.din.saida !== 'livre') J.temer(p, 'fechado', 5); if (p.medo === 'multidao' && perto > 4) J.temer(p, 'multidao', 7);
  if (p.medo === 'solidao' && noite && !perto) J.temer(p, 'solidao', 10); if (p.medo === 'faltar' && m.din.saida !== 'livre' && J.diasDeComida(m) < 2) J.temer(p, 'faltar', 7); if (p.medo === 'doenca' && m.gente.some(q => q !== p && q.doente && J.presente(q))) J.temer(p, 'doenca', 5); if (p.medo === 'bichos' && (m.sujeira[s.id] || 0) > 60) J.temer(p, 'bichos', 8);
  if (p.medo === 'monstro' && noite && (!m.luz || !perto)) J.temer(p, 'monstro', 18); if (p.medo === 'estranhos' && !p.colo && m.gente.some(q => q.id !== p.resp && J.acordado(q) && J.af(p, q) < 12 && J.dist(m.mapa, p.c, q.c) < 3)) J.temer(p, 'estranhos', 14);
}
J.sentirMinuto = (m, p) => {
  if (p.fora && p.fora.mora) { if (m.t % 10 === p.id % 10) { for (const n in p.nec) p.nec[n].nivel += (62 - p.nec[n].nivel) * .03; for (const e in p.emo) p.emo[e] *= .985; p.estresse += (24 - p.estresse) * .01; p.saude = Math.min(100, p.saude + .12); } return; }
  if (m.t % 60 === p.id % 60) medoDoLugar(m, p);
  if (m.t % 30 === p.id % 30) for (const k in p.falta) p.falta[k] *= .986;
  const dorme = J.dormindo(p), fora = !!p.fora, s = J.sala(m, p), perigo = m.din.mortes && m.din.saida !== 'livre';
  for (const n in J.NEC) { const D = J.NEC[n], k = p.nec[n]; if (D.queda) k.nivel = lim(k.nivel - k.queda * (dorme ? D.dormindo : fora ? .7 : 1), 0, 100); }
  const N0 = p.nec.energia; if (!dorme) N0.nivel -= N0.nivel / 1092 * (N0.ritmo || 1) * (p.doente || p.ferido ? 1.35 : 1) * (1 + p.corpo.febre * .004 + (p.gravidez ? .12 : 0));
  if (!fora && s) {
    let estranhos = 0, queridos = 0, fedor = 0;
    if (!dorme) for (const q of m.gente) if (q !== p && J.presente(q) && m.mapa.salaDe[q.c] === s.id) {
      const af = J.af(p, q), mag = p.rel[q.id] ? p.rel[q.id].mag : 0;
      if (af > 28 && mag < 30) queridos++; else estranhos += 1 + mag / 50;
      if (q.nec.higiene.nivel < 16) { fedor++; if (m.t % 45 === 0 && !p.queixa && J.dist(m.mapa, p.c, q.c) < 4) J.queixar(m, p, q, 'o cheiro', 30); }
    }
    const suj = m.sujeira[s.id] || 0;
    const ds = (dorme ? .05 : 0) - Math.max(0, estranhos - 1) * .036 * (1.3 - p.tr.ext) + Math.min(2, queridos) * .008 - fedor * .03 - (dorme ? 0 : perigo ? .12 * m.din.tensao : .09 * m.din.tensao) - (!m.luz && (J.hora(m) > 18 || J.hora(m) < 6) ? .03 : 0) - p.emo.medo * .0006;
    J.muda(p, 'sossego', ds);
    J.muda(p, 'limpeza', (100 - suj * 1.35 - p.nec.limpeza.nivel) * .006);
    if (!dorme && queridos) J.muda(p, 'social', (p.idade < 4 ? .14 : .02) * Math.min(2, queridos));
  }
  for (const e in p.emo) p.emo[e] *= Math.pow(.5, 1 / (J.EMOCOES[e].meia * 60));
  for (const id in p.rel) { const r = p.rel[id]; if (r.mag) r.mag = Math.max(0, r.mag - .009); }
  let baixas = 0; for (const n in p.nec) { const k = p.nec[n]; if (k.nivel < k.limite) baixas += (k.limite - k.nivel) / k.limite; }
  J.tensionar(p, dorme ? 0 : baixas * .045 + p.emo.medo * .0008 + p.emo.raiva * .0008 + .012 * m.din.tensao + (perigo ? .018 * m.din.tensao : 0)); p.estresse -= p.estresse * (dorme ? .0016 : p.conversa ? .0011 : .0006);
  if (N0.nivel < 12) J.unir(p, -.003); if (p.nec.fome.nivel < 15 || p.nec.sede.nivel < 12) J.unir(p, -.012); if (perigo) J.unir(p, (62 - p.nos) * .00012);
  if (perigo || m.din.resgate) p.esperanca = lim(p.esperanca - .0055 * m.din.tensao - (p.nec.fome.nivel < 15 ? .008 : 0), 0, 100);

  let ds = .012; const N = p.nec;
  if (N.fome.nivel <= 0) ds = -.012; if (N.sede.nivel <= 0) ds = -.034; if (ds < 0 && p.idade > 60) ds *= 1 + (p.idade - 60) * .02;
  if (p.ferido || p.doente) { const x = p.ferido || p.doente; ds = Math.min(ds, x.tratado ? .008 : -.011); if (m.t > x.ate) { if (p.ferido) p.ferido = null; else p.doente = null; J.contar(m, 1, p.nome + ' melhorou.', [p]); } }
  p.saude = lim(p.saude + ds, m.din.mortes && p.idade >= 18 ? 0 : 12, 100);
};

const relogioBio = (m, p) => .12 * Math.cos((J.hora(m) - 17 - p.fase) / 24 * 2 * Math.PI);
J.sonolencia = (m, p) => 1 - p.nec.energia.nivel / 100 - (.655 + relogioBio(m, p));
J.noiteBio = (m, p) => relogioBio(m, p) < -.045;
J.janelaSono = (m, p) => J.sonolencia(m, p) > -.05 || (p.cortado && J.noiteBio(m, p) && 1 - p.nec.energia.nivel / 100 > .2 + relogioBio(m, p)) || (J.noiteBio(m, p) && 1 - p.nec.energia.nivel / 100 > .27 + relogioBio(m, p));
J.jaDormiu = (m, p) => 1 - p.nec.energia.nivel / 100 < .17 + relogioBio(m, p);
J.alcancaRua = (m, p) => { const l = m.mapa.classes.saida; if (!l || !l.length) return false; if (p.c < 0) return true; const d = J.campo(m.mapa, p.c).d; return l.some(o => d[o.c] >= 0 || m.mapa.viz(o.c).some(v => d[v] >= 0)); };
J.licenca = (m, p) => p.idade > 17 && m.gente.some(k => k.vivo && k.idade < 1 && k.resp === p.id && k.anos < .5);
J.faltaTurno = (m, p) => {
  if (m.din.saida !== 'livre' || !p.turno || J.licenca(m, p) || !J.alcancaRua(m, p)) return Infinity;
  const diaSem = (J.dia(m) - 1) % 7; if (diaSem > 4 || p.trabalhou === J.dia(m)) return Infinity;
  const d = p.turno[0] * 60 - 20 - m.t % 1440; return d < -90 ? Infinity : d;
};
J.acordaCedo = (m, p) => { const h = J.hora(m); return m.din.saida === 'livre' && !!p.turno && J.alcancaRua(m, p) && p.turno[0] < 9 && (h > 20.5 || h < 5) && (J.dia(m) - (h < 5 ? 1 : 0)) % 7 < 5; };
J.diasDeComida = m => { if (m.din.saida === 'livre') return 9; return (m.comida + m.prontas.n * .5) / (J.bocas(m) * (m.regras.cota ? m.regras.cota * .85 : 1.7)); };
J.diasDeAgua = m => m.din.agua ? m.agua / (J.bocas(m) * 5.5) : Infinity;
J.temAgua = (m, n) => !m.din.agua || m.agua >= n;
J.gastaAgua = (m, n) => { if (m.din.agua) m.agua = Math.max(0, m.agua - n); };
J.naCota = (m, p) => !m.regras.cota || p.idade < 12 || p.refeicoes < m.regras.cota;

let cM = null, cT = -1, cP = 0, cV = {};
J.companhia = (m, p, sala) => { if (cM !== m || cT !== m.t || cP !== p.id) { cM = m; cT = m.t; cP = p.id; cV = {}; } const w = cV[sala]; return w != null ? w : (cV[sala] = companhia(m, p, sala)); };
const companhia = (m, p, sala) => { let v = J.atracaoDoVelorio(m, p, sala); for (const q of m.gente) if (q !== p && J.presente(q) && m.mapa.salaDe[q.c] === sala) v += J.af(p, q) * .06 - (p.rel[q.id] ? p.rel[q.id].mag * .1 : 0); return lim(v, -9, 9) * (.5 + p.tr.ext); };
const base = (g, b) => b < 1 && g > 1 ? b + (1 - b) * Math.min(1, (g - 1) / .3) : b;
J.gosto = (p, id, A) => (p.gostos[id] || 1) * base(p.gostos[id] || 1, A.gosto || 1) * (1 + .4 * (p.aprendeu[id] || 0)) * (A.traco ? .45 + p.tr[A.traco] * 1.1 : 1);

function avaliar(m, p, id, A, dist, q, sala, local) {
  const partes = []; let soma = 0;
  for (const n in A.promete || {}) {
    const b = A.promete[n], k = p.nec[n];
    if (b > 0) { const util = Math.min(b, 100 - k.nivel), u = J.urgencia(p, n); soma += u * util; partes.push({ n, u, b: util, v: u * util }); }
    else soma += b * (k.nivel < k.limite ? .5 : .06);
  }
  const mot = A.motivo && A.motivo(m, p, q, local); if (mot && mot.v) { soma += mot.v; partes.push({ txt: mot.txt, v: mot.v }); }
  const sente = J.SENTE_AO[id]; if (sente) for (const s in sente) if (sente[s] < 0 && p.corpo[s] > 6) { const v = J.ardor(p, s) * Math.min(-sente[s], p.corpo[s]); soma += v; partes.push({ txt: J.SENSA[s].diz, v }); }
  const gosto = J.gosto(p, id, A), rep = A.repete || !p.fez[id] ? 0 : Math.max(0, 18 * (1 - (m.t - p.fez[id]) / 180)) + (A.promete && A.promete.lazer > 9 ? Math.max(0, farto(m, p, id) - .6) * 16 : 0);
  let nota = soma * gosto - dist * .5 - rep;
  const amor = p.gostos[id], pr = A.promete; if (amor > 1.35 && pr && ((pr.lazer || 0) > 7 || (pr.proposito || 0) > 5)) { const v = Math.min(1.6, amor - 1.15) * 15 * Math.min(1.3, (m.t - (p.fez[id] || m.ini)) / 1080) * (1 - J.freio(p)); if (v > .5) { nota += v; partes.push({ txt: 'sentia falta de fazer isso', v }); } }
  if (sala != null && !A.sozinho) nota += J.companhia(m, p, sala) * .6;
  if (p.espero && m.t < p.espero.ate && (A.promete || {})[p.espero.s] > 20) nota -= 14;
  if (p.promessa && p.promessa.id === id && p.promessa.ate > m.t) { nota += 38; partes.push({ txt: 'prometeu', v: 38 }); }
  if (p.tarefa === id) { nota += 7 + p.tr.org * 8; partes.push({ txt: 'é a tarefa que coube a ' + p.nome, v: 11 }); }
  const cost = p.costume[id]; if (cost && cost.f > .3) { const dh = Math.abs((J.hora(m) - cost.h + 36) % 24 - 12); if (dh < 1.5) { const v = 7 * cost.f; nota += v; partes.push({ txt: 'já virou costume nesse horário', v }); } }
  const hb = J.habitoNaNota(m, p, id, sala); if (hb) { nota += hb.v; if (hb.txt) partes.push(hb); }
  const cs = J.costumeNaNota(m, p, id, A, sala, q, local); if (cs) { nota += cs.v; if (cs.txt) partes.push({ txt: cs.txt, v: cs.v }); }
  const ab = J.emAberto(m, p, id); if (ab) { nota += ab; partes.push({ txt: p.marcado && p.marcado.id === id ? 'combinou com ' + J.gente(m, p.marcado.com).nome : 'ainda estava com isso na cabeça', v: ab }); }
  const seg = m.t - p.antesFezT < 40 && p.segue[p.antesFez + '>' + id]; if (seg > .15) { nota += 12 * seg; partes.push({ txt: 'sempre faz isso depois de ' + J.acao(p.antesFez).nome, v: 12 * seg }); }
  if (A.dura && id !== 'dormir' && A.dura > J.faltaTurno(m, p)) nota -= 40;
  if (A.barulho >= 2 && m.gente.some(x => x !== p && J.dormindo(x) && J.dist(m.mapa, x.c, p.c) < 12)) nota -= 34 * J.gen(p);
  if (A.esforco) nota -= A.esforco * (12 * (p.ferido || p.doente || p.emo.tristeza > 60 ? 1 : 0) + J.freio(p) * 34 + (1 - J.FORCA(p.idade)) * 5); if (local && local.divide) nota -= 4 + Math.max(0, local.custo); if (A.expoe && sala != null && p.idade > 3) { const v = J.olhares(m, p, sala) * A.expoe * 8 * (local && local.o ? 1 - J.materia(m.mapa.objs[local.o - 1]).fecha * .75 : 1); if (v > .5) { nota -= v; partes.push({ txt: 'não queria plateia', v: -v }); } }
  partes.sort((a, b) => b.v - a.v);
  return { id, com: q ? q.id : 0, nota, partes, dist, gosto, rep };
}

function esperaVez(m, p, id, A, campo, l) {
  const x = J.ocupado(m, p, J.classesDe(m, p, A.etapas[0]), campo); if (!x) return; const o = avaliar(m, p, id, A, x.d, null, null, null), e = p.espera && p.espera.id === id && m.t < p.espera.ate ? m.t - p.espera.t : 0;
  o.nota -= 3 + Math.min(x.resta, 90) * (.42 - p.tr.est * .2) + e * .12 * (1.4 - p.tr.est) + p.estresse * .04; o.id = 'esperar'; o.vez = { id, o: x.o.id, t: e ? p.espera.t : m.t }; o.nome = 'esperar para ' + A.nome; p.vezTmp = o.vez; o.local = J.LUGARES.fila(m, p, campo); p.vezTmp = null; o.partes.unshift({ txt: J.OBJ[x.o.t].nome + ': está em uso', v: 1 }); if (o.local) l.push(o);
}

function* refletir(m, p, tudo) {
  let folego = 0; const campo = J.campo(m.mapa, p.c), l = [], naoDa = [], faltou = [];
  for (const id in J.ACOES) {
    if (++folego % 14 === 0) yield; const A = J.ACOES[id]; if (!J.podeIdade(p, id) || (A.so && !A.so(m, p))) continue;
    let nao = A.pode ? A.pode(m, p) : '', local = null; if (!nao && !tudo && !A.serve && !(A.motivo && A.motivo.length > 3) && avaliar(m, p, id, A, 0, null, null, null).nota < -3) continue;
    if (!nao) { local = J.achar(m, p, J.classesDe(m, p, A.etapas[0]), campo, A); if (!local) { nao = A.semLugar || 'não tem onde'; if (A.serve) faltou.push(A); J.liberar(m, p, id, A, campo, l, d => avaliar(m, p, id, A, d * 2, null, null, null)); } if (!local || local.divide) esperaVez(m, p, id, A, campo, l); }
    if (nao) { const n = A.promete && Object.keys(A.promete)[0]; if (nao !== '-' && n && p.nec[n].nivel < p.nec[n].limite) naoDa.push({ id, nao }); continue; }
    const o = avaliar(m, p, id, A, local.d, null, m.mapa.salaDe[local.c], local); o.local = local; l.push(o);
  }
  for (const q of m.gente) {
    if (p.idade < 3) break; if (q === p || !J.acordado(q) || q.acao && (q.acao.id === 'dormir' || q.acao.id === 'quadro') || (q.colo && q.colo !== p.id)) continue;
    yield; const viz = J.lugarPerto(m, p, q, campo); if (!viz) continue;
    const r = J.rel(p, q.id);
    for (const id in J.SOCIAIS) {
      const A = J.SOCIAIS[id]; if ((r.cd > m.t && !A.sempre) || !J.podeIdade(p, id) || !J.alvoIdade(q, id)) continue;
      if (A.pode && A.pode(m, p, q)) continue;
      const o = avaliar(m, p, id, A, viz.d, q, null); if (!A.sempre) o.nota = o.nota * (.5 + .62 * r.sim) + lim(r.af * .09 - r.mag * .15, -14, 9);
      o.social = 1; o.local = viz; if (A.vontade) { const w = J.vontadeDeGesto(m, p, q); o.nota = w.v - viz.d * .5 - o.rep; o.partes = [{ txt: w.txt, v: w.v }]; o.nome = w.nome[7] + ' ' + q.nome; o.emoji = w.nome[5]; if (w.v < 1) continue; } l.push(o);
    }
  }
  for (const f of [J.pensarMeios, J.pensarObjetos, J.pensarMateria, J.pensarOficio, J.pensarDestino, J.pensarDepois, J.pensarRoupa, J.pensarAjuda, J.pensarAgasalhar, J.pensarCuidado, J.pensarAntes, J.pensarParceria]) { yield; for (const o of f(m, p, campo)) { if (o.passos) { const L = J.lugarDoPasso(m, p, o.passos[0], campo); if (!L) continue; o.local = L; const v = teimou(m, p, o.nome); if (v) { o.nota -= v; o.partes = o.partes.concat({ txt: 'já tentou isso agora há pouco', v: -v }); } } l.push(o); } }
  yield; J.pedirAcao(m, p, l, campo); const r = tudo ? l : J.comFinalidade(m, p, l); r.sort((a, b) => b.nota - a.nota);
  return { l: r, naoDa, faltou };
}
const inteiro = g => { let r; do r = g.next(); while (!r.done); return r.value; };
J.opcoes = (m, p, tudo) => inteiro(refletir(m, p, tudo));

const farto = (m, p, id) => { const x = p.farto && p.farto[id]; return x ? x.v * Math.pow(.5, (m.t - x.t) / 170) : 0; };
J.fartar = (m, p, id) => { const l = p.farto || (p.farto = {}), v = farto(m, p, id) + 1; for (const k in l) if (m.t - l[k].t > 900) delete l[k]; l[id] = { v, t: m.t }; };
const teimou = (m, p, nome) => { const x = p.tentou && p.tentou[nome]; return x && m.t - x.t < 90 && x.n > 1 ? (x.n - 1) * (x.n - 1) * 5 : 0; };
J.anotarPlano = (m, p, nome) => { const l = p.tentou || (p.tentou = {}); for (const k in l) if (m.t - l[k].t > 90) delete l[k]; const x = l[nome]; l[nome] = { t: m.t, n: x ? x.n + 1 : 1 }; };
const PALPITE = /^(conversar|desabafar|pedirConselho|aconselhar)$/;
function inclinar(m, p, l, modo) {
  if (modo === 'pensa') return 0; let mexeu = 0; const n = Math.min(l.length, 9);
  for (let i = 0; i < n; i++) {
    const o = l[i]; let v = 0; if (modo === 'repete') { const c = p.costume[o.id]; v = c ? c.f * 5 : 0; }
    else if (modo === 'imita') { if (!o.passos && !o.com) for (const q of m.gente) if (q !== p && q.acao && q.acao.id === o.id && q.idade > 9 && J.presente(q) && J.dist(m.mapa, q.c, p.c) < 9) v = Math.max(v, 2 + Math.max(0, J.af(p, q)) * .05 + Math.min(3, q.prestigio * .2)); }
    else if (o.com && PALPITE.test(o.id)) v = 2 + Math.max(0, (J.rel(p, o.com).conf || 0)) * .05;
    if (v > .5) { o.nota += v; mexeu = 1; if (modo === 'imita' && v > 4) o.partes.push({ txt: 'viu que os outros faziam', v }); }
  }
  if (mexeu) l.sort((a, b) => b.nota - a.nota); return mexeu;
}
J.escolher = (m, p, l) => {
  const modo = J.modo(m, p); inclinar(m, p, l, modo); const top = l.slice(0, 6), n = top.length; p.duvida = ''; if (n < 2) return top[0]; const max = top[0].nota, pressa = J.lim(((top[0].partes[0] || {}).u || 0) / 2.4, 0, 1), T = 2.2 + p.estresse * .07 + (p.nec.energia.nivel < 25 ? 3 : 0);
  const P = [], passos = Math.round(6 + (1 - pressa) * (6 + p.tr.org * 6)), alvo = 1.9 + (1 - pressa) * .9; for (let i = 0; i < n; i++) P.push(0); let k = 0, a = 0, b = 1;
  for (; k < passos; k++) {
    const olha = J.rnd(m), h = J.rnd(m) * 1e6 | 0; a = 0; b = -1; for (let i = 0; i < n; i++) { const o = top[i], q = o.partes[olha < .5 ? 0 : 1], foco = q && olha < .8 ? Math.min(6, q.v * .12) * (olha < .5 ? .5 : .35) : 0, z = ((h * (i * 7919 + 104729) + i * 7907 >>> 4) % 1000) / 1000 - .5; P[i] = P[i] * .97 + ((o.nota - max) * .5 + foco) / (T * 4.2) + z * 1.55; }
    for (let i = 1; i < n; i++) if (P[i] > P[a]) a = i; for (let i = 0; i < n; i++) if (i !== a && (b < 0 || P[i] > P[b])) b = i; if (P[a] - P[b] > alvo) break;
  }
  if (k === passos && P[a] - P[b] < .5 && pressa < .5 && Math.abs(top[a].nota - top[b].nota) < 5) p.duvida = J.nomeDe(top[b]); return top[a];
};

function* decidir(m, p) {
  const { l, naoDa, faltou } = yield* refletir(m, p); yield; for (const A of faltou) J.sentirFalta(p, A.serve, A.incomodo(p)); if (!l.length) return;
  let o = J.escolher(m, p, l); const melhor = l[0], antes = J.encerrar(m, p, o, l) || J.preparar(m, p, o) || J.abastecer(m, p, o), quis = o; if (antes) { const L = J.lugarDoPasso(m, p, antes.passos[0], J.campo(m.mapa, p.c)); if (L) { antes.local = L; antes.pra = quis; o = antes; } } o = J.desocupar(m, p, o);
  const vistos = {}; const outras = l.filter(x => { const k = J.nomeDe(x); return x !== o && k !== J.nomeDe(o) && !vistos[k] && (vistos[k] = 1); }).slice(0, 3);
  p.porque = {
    partes: o.partes.slice(0, 2), nota: o.nota, dist: o.dist, gosto: o.gosto, rep: o.rep, impulso: melhor !== o && o === quis && melhor.nota - o.nota > 9 ? J.nomeDe(melhor) : '',
    outras: outras.map(x => ({ id: x.id, com: x.com, nota: x.nota, nome: J.nomeDe(x), emoji: J.emojiDe(x) })), naoDa: naoDa.slice(0, 2),
  };
  if (p.duvida && o === quis) p.porque.duvida = p.duvida; J.iniciar(m, p, o); if (p.duvida && p.acao && J.rnd(m) < .3) p.acao.pausa = m.t + 1 + (J.rnd(m) * 2 | 0);
}
J.decidir = (m, p) => inteiro(decidir(m, p));

const ideias = new WeakMap();
const pronto = (m, p) => p.vivo && !p.acao && !p.conversa && !p.fora && !p.colo && !m.fim;
J.vaiPensar = (m, p) => { (m.pensa = m.pensa || []).push(p.id); };
J.pensar = (m, limite) => {
  const ini = limite ? performance.now() : 0; let i = ideias.get(m) || null;
  while (m.pensa && m.pensa.length) {
    const p = J.gente(m, m.pensa[0]); if (!i || i.de !== p.id) { if (!pronto(m, p)) { m.pensa.shift(); continue; } i = { de: p.id, g: decidir(m, p) }; ideias.set(m, i); }
    if (i.g.next().done) { i = null; ideias.delete(m); m.pensa.shift(); } if (limite && performance.now() - ini > limite) return m.pensa.length > 0;
  }
  return false;
};

J.acao = id => J.ACOES[id] || J.SOCIAIS[id];
J.explicar = (m, p) => {
  const q = p.porque; if (!q) return '';
  const x = q.partes[0]; let t = 'Foi o que apareceu para fazer.';
  if (x && x.n) { const v = Math.round(p.nec[x.n].nivel); t = 'Sentiu ' + J.NEC[x.n].falta + '.' + (v < p.nec[x.n].limite && p.acao && p.acao.fase === 'indo' ? ' Já passou do limite.' : ''); }
  else if (x) t = x.txt.charAt(0).toUpperCase() + x.txt.slice(1) + '.';
  if (q.impulso) t += ' Agiu por impulso: faria mais sentido ' + q.impulso + '.';
  return t;
};
})(MLS);
