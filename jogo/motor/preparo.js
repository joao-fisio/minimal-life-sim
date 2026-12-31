(function (J) {
'use strict';
const lim = J.lim, T = J.COISAS, F = J.FALTAS, livre = m => m.din.saida === 'livre', sala = (m, c) => m.mapa.salas[m.mapa.salaDe[c]] || null, d = (m, a, b) => J.dist(m.mapa, a, b);
if (T.metal) { T.metal.unico = 2; T.metal.chance = .85; } F.enxuga.depois = 1; F.muda.depois = 1;
const EQUIPA = Object.keys(T).filter(t => T[t].ajuda && Object.keys(T[t].ajuda).length);
const acaso = (m, a, b) => { let h = Math.imul(m.semente ^ a * 7349, 0x5bd1e995); for (let i = 0; i < b.length; i++) h = Math.imul(h ^ b.charCodeAt(i), 16777619); return ((h ^ h >>> 15) >>> 0) % 1000 / 1000; };

const CHANCE = { facao: .45, enxada: .75, vara: .4, guardaChuva: .6, mochilaDeMao: .7, chapeu: .6, boiaDeBraco: .55, tesoura: .8, caixaDeFerramentas: .8, cesto: .6, regadorDeMao: .7, lanterna: .8 };
J.restam = (m, o, t) => { const D = T[t]; if (!D.unico) return 9; if (t === 'toalha' && o.cl.indexOf('chuveiro') >= 0) { const B = J.BLOCOS[m.mapa.salas[o.sala].tipo]; if (B.natural || B.ar) return 0; }
  return acaso(m, o.id, t) < (D.chance || CHANCE[t] || .92) ? D.unico - (m.saiu && m.saiu[o.id + t] || 0) : 0; };
J.tirou = (m, o, t, n) => { const S = m.saiu || (m.saiu = {}), k = o + t; S[k] = Math.max(0, (S[k] || 0) + n); if (!S[k]) delete S[k]; };
J.temTraje = (m, p, tr) => !tr || tr === 'toalha' || acaso(m, p.id + 31, tr) < (livre(m) ? .95 : !m.din.mortes ? .88 : tr === 'banho' && m.onde && m.onde.mar ? .4 : .16);

const PROP = { metal: ['liga', 'metal', 3], madeira: ['firma', 'mad', 1], pano: ['tece', 'pano', 1] };
J.materiaPrima = (m, p, t, x) => {
  const P = PROP[t]; if (!P || p.idade < 14 || !m.gasto || livre(m)) return null; let b = null, n = 0; for (const o of m.mapa.objs) {
    if (o.sumiu || o.t === 'saida' || m.uso[o.id] || m.dono[o.id] && m.dono[o.id] !== p.id || p.naoToca && m.t - (p.naoToca[o.id] || -9e9) < 600 || !((J.feitura(o)[P[1]] || 0) >= P[2])) continue; const s = d(m, x.c, o.c); if (s > 16 || !sala(m, o.c) || !sala(m, p.c) || sala(m, o.c).amb !== sala(m, p.c).amb || ++n > 20) continue;
    const custo = 5 + s * .4 + J.materia(o).peso * 5 / Math.max(.3, J.FORCA(p.idade)) + J.valeObjeto(m, o) * 1.1; if (custo < 24 && (!b || custo < b.custo)) b = { custo, o }; }
  return b ? { custo: b.custo, c: b.o.c, passos: [{ op: 'desmanchar', o: b.o.id, prop: P[0], t }] } : null;
};

const chave = o => o.id === 'plano' ? 'plano:' + (o.nome || '') : o.id === 'usar' ? 'usar:' + ((o.local ? o.local.o : o.obj) || 0) : o.id;
J.chaveDe = chave;
const alvoDe = (m, o) => { const u = o.passos && o.passos[o.passos.length - 1], id = u ? u.o : o.local ? o.local.o : o.obj; return id ? m.mapa.objs[id - 1] : null; };
const horasFora = A => (typeof A.dura === 'number' ? A.dura : 60) / 60;
J.exigencias = (m, p, o) => {
  const r = {}, poe = (k, v) => { if (v > .08) r[k] = Math.max(r[k] || 0, Math.min(1, v)); }, ult = o.passos && o.passos[o.passos.length - 1], A = ult ? null : J.ACOES[o.id], base = J.PEDE[ult ? ult.id || '' : o.id]; for (const k in base) poe(k, base[k]); if (!A && !ult) return r;
  const ob = alvoDe(m, o), M = ob ? J.materia(ob) : null, D = ob ? J.OBJ[ob.t] : null, fora = !!A && A.etapas.some(e => e.fora), c = fora ? p.c : ult && ult.c >= 0 ? ult.c : ob ? ob.c : o.local ? o.local.c : p.c, B = sala(m, c) && J.BLOCOS[sala(m, c).tipo], ar = fora || !!B && !!(B.ar || B.natural), u = D && D.usa;
  const dura = A && A.dura || (u && o.id === 'usar' ? u.dur && u.dur[1] : 0) || 8, dorme = o.id === 'dormir' || o.id === 'cochilar', h = J.hora(m), H = J.temperaturaFora(m), C = m.ceu ? J.CEUS[m.ceu.k] : {};
  if (M && M.agua > .5 && o.id !== 'banho' && (A && A.etapas[0].em.indexOf && /nadar|mergulho/.test(String(A.etapas[0].em)) || (D.em || D.piso) && (o.id === 'usar' || ult && ult.g === 'proprio'))) { poe('molha', 1); poe('enxuga', 1); if (!(B && B.natural)) poe('enxague', .8); if (p.idade < 10 && M.fundo > .4) poe('boia', 1); }
  if (M && ult && ult.op !== 'corpo') poe('maos', M.farpa * .9);
  if (ar && !(A && A.molha) && !dorme) {
    if (h > 8.5 && h < 16.5 && !C.molha && (C.escuro || 0) < .2) poe('sol', (H - 21) / 11 * lim(dura / 35, .15, 1)); if (C.molha) poe('chuva', (.3 + C.molha * .6) * lim(dura / 12, .3, 1)); if (H < 16) poe('aquece', (17 - H) / 13);
  }
  const noite = (h + (fora ? horasFora(A) * .5 : 0) + 24) % 24; if (noite > 18.6 || noite < 5.4) { if (fora) poe('clareia', livre(m) ? .1 : .9); else if (!m.luz && !dorme && dura > 5) poe('clareia', .7); }
  if (fora && !livre(m)) { poe('bebida', horasFora(A) / 4); poe('comida', horasFora(A) / 5); } else if (A && A.esforco && dura > 24) poe('bebida', .3);
  return r;
};

J.apoio = (m, p) => {
  const r = {}, soma = a => { for (const k in a) if (a[k] > (r[k] || 0)) r[k] = a[k]; }; for (const k of m.coisas) if (k.com === p.id) { soma(T[k.t].ajuda); if (k.cheio && k.n > 0) soma(T[k.cheio].ajuda); }
  soma(J.TRAJES[p.traje || ''].cobre); if ((p.maos || 0) < 30) r.asseio = 1; if (m.t - (p.enxagou || -999) < 25) r.enxague = 1; return r;
};
J.leva = (m, p, t) => m.coisas.find(k => k.com === p.id && k.t === t) || null;
const cuidado = (p, pressa) => lim(.34 + p.tr.org * .6 + (p.prevenido || 0) * .5 + (p.idade > 50 ? .1 : 0) - (p.idade < 13 ? .2 : 0) - pressa * .6 - p.estresse * .002, .06, 1.2);

const passoEstado = (m, p, x, passo, alvo, campo) => { const L = J.lugarDoPasso(m, p, passo, campo); return L ? { c: L.c, custo: (d(m, x.c, L.c) + d(m, L.c, alvo) - d(m, x.c, alvo)) * .5 + 1.5 } : null; };
J.preparar = (m, p, o) => {
  if (p.idade < 7 || !o.local || o.com || o.id === 'esperar' || o.id === 'reuniao' || o.id === 'quadro' || o.livreDePreparo || m.quadro) return null; const k = chave(o); for (const q in p.preparou) if (m.t - p.preparou[q] > 1440) delete p.preparou[q]; if ((p.preparou['§' + k] || -9999) > m.t - 100) return null;
  const quer = J.exigencias(m, p, o), tem = J.apoio(m, p), falta = {}; let n = 0; for (const x in quer) { const v = quer[x] * (1 - (tem[x] || 0)); if (v > .12) { falta[x] = v; n++; } } const L0 = J.lookPara(m, p, o); if (!n && !L0) return null;
  const A = J.ACOES[o.id], fora = !o.passos && A && A.etapas.some(e => e.fora), pressa = lim(((o.partes[0] || {}).u || 0) / 1.6, 0, 1), cuida = cuidado(p, pressa), preg = J.preguica(p) * (1 + pressa * .8), campo = J.campo(m.mapa, p.c), alvo = o.local.c, passos = [], pegos = [], porques = [];
  let x = J.partidaDe(m, p, campo), mao = m.coisas.filter(q => q.com === p.id && !T[q.t].veste).length, cabe = 2; for (const q of m.coisas) if (q.com === p.id) cabe += T[q.t].bolsos || 0;
  for (let i = 0; i < 6; i++) {
    let b = null; for (const t of EQUIPA) {
      const D = T[t]; if (pegos.indexOf(t) >= 0 || !D.veste && !D.bolsos && mao >= cabe || D.ate && p.idade > D.ate || D.veste && p.idade < 8 && !D.ate) continue; let v = 0, mv = 0, por = '', so = 1; for (const q in D.ajuda) if (falta[q]) { const z = falta[q] * D.ajuda[q] * F[q].vale; v += z; if (!F[q].depois) so = 0; if (z > mv) { mv = z; por = q; } } if (v * cuida < 2.2 || !J.conhece(p, t)) continue;
      const r = J.obterCom(m, p, t, x); if (!r || !r.passos.length || r.passos.some(q => q.op === 'comprar' || q.op === 'desmanchar' && v < 14) || so && d(m, r.c, alvo) < 4) continue;
      const g = v * cuida - Math.max(.4, r.custo + (d(m, r.c, alvo) - d(m, x.c, alvo)) * .5) * preg; if (g > 0 && (!b || g > b.g)) b = { g, t, r, por };
    }
    if (!b) break; for (const q of b.r.passos) passos.push(Object.assign({}, q, { leva: k })); x = { c: b.r.c, prof: 0, usa: b.r.usa, campo }; pegos.push(b.t); porques.push(b.por); const D = T[b.t]; cabe += D.bolsos || 0; if (!D.veste && !D.bolsos) mao++; for (const q in D.ajuda) if (falta[q]) { falta[q] *= 1 - D.ajuda[q]; if (falta[q] < .12) delete falta[q]; }
  }
  for (const tr in J.TRAJES) { const C = J.TRAJES[tr].cobre; let q = ''; for (const y in C) if (falta[y]) q = y; if (!q || tr === (p.traje || '') || !J.temTraje(m, p, tr)) continue; const s = passoEstado(m, p, x, { op: 'trajar', tr }, alvo, campo); if (!s || falta[q] * F[q].vale * Math.max(.55, cuida) < s.custo * preg) continue; passos.push({ op: 'trajar', tr, leva: k }); x = Object.assign({}, x, { c: s.c }); porques.push(q); delete falta[q]; }
  if (L0 && !passos.some(y => y.op === 'trajar')) { const s = passoEstado(m, p, x, L0.passo, alvo, campo); if (s && L0.g * Math.max(.6, cuida) > s.custo * preg) { passos.push(Object.assign({}, L0.passo)); x = Object.assign({}, x, { c: s.c }); porques.push('@' + L0.por); } }
  for (const [q, op] of [['enxague', 'ducha'], ['asseio', 'maos']]) { if (!falta[q]) continue; const s = passoEstado(m, p, x, { op }, alvo, campo); if (!s || falta[q] * F[q].vale * cuida < s.custo * preg * .8) continue; passos.push({ op }); x = Object.assign({}, x, { c: s.c }); porques.push(q); delete falta[q]; }
  p.preparou['§' + k] = passos.length ? m.t - 86 : m.t; const arrisca = !!fora && quer.defende > .6;
  if (fora) { p.partida = { id: o.id, nome: J.nomeDe(o), t: m.t, ate: m.t + (arrisca ? 110 : 40), falta: Object.assign({}, falta), arrisca, alvo: o.local.c }; if (arrisca && passos.length + m.gente.length > 1 && m.gente.some(q => q !== p && J.acordado(q) && q.idade > 12)) { passos.unshift({ op: 'avisar', k }); passos.push({ op: 'aguardar', k }); porques.push('defende'); } }
  if (!passos.length) return null; const txt = porques[0].charAt(0) === '@' ? J.POR_QUE_TROCA[porques[0].slice(1)] : F[porques[0]] ? F[porques[0]].diz : 'quis ir preparado';
  if (o.passos) return Object.assign({}, o, { passos: passos.concat(o.passos), partes: o.partes.slice(0, 1).concat({ txt, v: 6 }, o.partes.slice(1)) });
  J.abrir(m, p, k, 38); return { id: 'plano', com: 0, nota: o.nota, partes: [{ txt, v: 9 }].concat(o.partes.slice(0, 1)), dist: 0, gosto: 1, rep: 0, passos, nome: 'se preparar para ' + J.nomeDe(o), emoji: J.emojiDe(o), prepara: k };
};

const gente = (m, p, s) => m.gente.filter(q => q !== p && J.presente(q) && m.mapa.salaDe[q.alvo >= 0 ? q.alvo : q.c] === s).length, RESERVADO = { quarto: 9, banheiro: 8, vestiarioAcademia: 12, vestiarioEsportivo: 12, vestiarioLoja: 9, almoxarifado: 4, enfermaria: 3 };
const ondeVestir = (m, p, campo, tr) => {
  let b = null, bn = -1e9; const de = tr ? -1 : p.roupaEm == null ? -1 : p.roupaEm; for (const s of m.mapa.salas) { const L = J.casaLivre(m, p, campo, s.cels, c => J.encosto(m, c) - campo.d[c] * .2); if (!L) continue; const tem = c => (m.mapa.classes[c] || []).some(o => o.sala === s.id), n = (RESERVADO[s.tipo] || RESERVADO[J.como(s.tipo)] || (J.BLOCOS[s.tipo].ar || J.BLOCOS[s.tipo].natural ? -6 : 0)) + (tem('guarda') ? tr === 'banho' ? 2 : 6 : 0) + (tem('toalhas') ? 4 : 0) + (s.id === de ? p.traje === 'toalha' ? 5 : 15 : 0) - gente(m, p, s.id) * 7 * (.4 + p.pudor) - L.d * .42; if (n > bn) { bn = n; b = L; } } return b;
};
const vestir = (m, p, tr, calado) => {
  const antes = p.traje || ''; p.traje = tr; p.trajeT = m.t; if (tr) { if (!antes) { const s = sala(m, p.c); p.roupaEm = s ? s.id : null; } return; }
  p.roupaEm = null; for (const k of m.coisas) if (k.com === p.id && k.t === 'toalha') { k.livre = 1; k.leva = Math.min(k.leva || 0, m.t + 12); } const molhada = (p.ensopa || 0) > 28, f = J.trocarPecas(m, p, molhada ? 0 : antes === 'toalha' ? 16 : 50 - p.tr.org * 20); if (molhada && f.length) p.ensopa = 0; for (const k of m.coisas.slice()) if (k.com === p.id && k.t === 'mudaDeRoupa') J.sumirCoisa(m, k); if (!calado && f.nova) J.contar(m, 1, p.nome + ' achou roupa nova e vestiu.', [p]);
};
J.vestirTraje = vestir;
const lavaMao = ['pia', 'nascente'], ajudantes = (m, p) => m.gente.filter(q => q !== p && q.vivo && q.acao && q.acao.passos && q.acao.passos.some(x => x.op === 'equipar' && x.q === p.id));
J.ajudantesDe = ajudantes;
Object.assign(J.OPS, {
  trajar: { dur: [2, 5], escondido: 1, expoe: .9, ger: (m, p, x) => x.tr ? 'vestindo ' + J.TRAJES[x.tr].um : 'se vestindo', lugar: (m, p, x, campo) => ondeVestir(m, p, campo, x.tr), fim: (m, p, x) => { vestir(m, p, x.tr); J.sentir(p, 'vergonha', -6); } },
  ducha: { dur: [2, 4], expoe: .2, ger: () => 'tomando uma ducha rápida', lugar: (m, p, x, campo) => J.temAgua(m, 4) ? J.achar(m, p, ['chuveiro'], campo) : null, fim: (m, p) => { p.enxagou = m.t; p.sal = 0; p.agua = 100; p.corpo.suor = 0; J.muda(p, 'higiene', 22); J.gastaAgua(m, 2); } },
  maos: { dur: [1, 1], papo: 1, ger: () => 'lavando as mãos', lugar: (m, p, x, campo) => J.temAgua(m, 1) || m.mapa.classes.nascente ? J.achar(m, p, lavaMao, campo) : null, fim: (m, p) => { p.maos = 0; J.muda(p, 'higiene', 3); J.gastaAgua(m, .2); } },
  enxugar: { dur: [1, 3], papo: 1, ger: () => 'se enxugando', lugar: (m, p, x, campo) => J.LUGARES.aqui(m, p, campo), fim: (m, p) => { p.agua = Math.min(p.agua || 0, 5); p.efeitos = p.efeitos.filter(e => e.q !== 'molhado'); const k = J.leva(m, p, 'toalha') || J.leva(m, p, 'pano'); if (k) { k.livre = 1; k.leva = m.t + 60; k.usos = (k.usos || 0) + 1; } } },
  avisar: { dur: [2, 3], papo: 1, ger: (m, p) => 'avisando que vai sair', lugar: (m, p, x, campo) => { const q = m.gente.filter(y => y !== p && J.acordado(y) && y.idade > 6 && campo.d[y.c] >= 0 && campo.d[y.c] < 16).sort((a, b) => campo.d[a.c] - campo.d[b.c])[0]; return q && J.lugarPerto(m, p, q, campo) || J.LUGARES.aqui(m, p, campo); }, fim: (m, p) => anunciar(m, p) },
  aguardar: { dur: [8, 40], papo: 1, ate: (m, p) => m.t >= p.acao.ate || !ajudantes(m, p).length, ger: () => 'esperando ficar tudo pronto', lugar: (m, p, x, campo) => J.LUGARES.aqui(m, p, campo) },
  equipar: { dur: [1, 3], papo: 1, ger: (m, p, x) => 'entregando ' + T[x.t].um + ' a ' + J.gente(m, x.q).nome, lugar: (m, p, x, campo) => { const q = J.gente(m, x.q); return J.presente(q) ? J.lugarPerto(m, p, q, campo) : null; }, fim: (m, p, x) => equipar(m, p, x) },
  devolver: { dur: [1, 2], papo: 1, ger: (m, p, x) => (T[x.t].ajuda && T[x.t].ajuda.enxuga ? 'pendurando ' : 'guardando ') + T[x.t].um, lugar: (m, p, x, campo) => { const o = m.mapa.objs[x.o - 1]; return o && !o.sumiu ? J.lugarDeObjeto(m, p, o, campo) : null; }, fim: (m, p, x) => { for (const k of m.coisas.slice()) if (k.com === p.id && k.t === x.t) { J.sumirCoisa(m, k, 1); break; } J.muda(p, 'limpeza', 5); J.muda(p, 'proposito', 1); } },
});
function anunciar(m, p) {
  const v = p.partida; if (!v) return; v.avisou = 1; const W = J.testemunhas(m, p).filter(q => q.idade > 11); J.contar(m, 2, p.nome + (W.length ? ' avisou que vai sair e começou a juntar o que precisa.' : ' começou a juntar o que precisa para sair.'), [p].concat(W.slice(0, 2))); let n = 0;
  for (const q of W) { if (n > 2 || q.conversa || q.fora || q.carrega || q.acao && (/^(banheiro|banho|dormir|tratar|quadro|reuniao|plano)$/.test(q.acao.id) || q.acao.com)) continue; const l = J.pensarAjuda(m, q, J.campo(m.mapa, q.c)).sort((a, b) => b.nota - a.nota)[0]; if (!l || l.nota < 4) continue; const L = J.lugarDoPasso(m, q, l.passos[0], J.campo(m.mapa, q.c)); if (!L) continue; l.local = L; J.largar(m, q); J.iniciar(m, q, l); q.porque = { partes: l.partes, outras: [], naoDa: [], nota: l.nota, dist: 0, gosto: 1, rep: 0 }; n++; }
}
function equipar(m, p, x) {
  const q = J.gente(m, x.q), k = m.coisas.find(y => y.com === p.id && (y.t === x.t || y.cheio === x.t && y.n > 0)); if (!k || !J.presente(q) || d(m, p.c, q.c) > 3) return J.largar(m, p); k.com = q.id; k.dono = q.id; k.c = -1; k.leva = m.t + 160; k.livre = 0; k.para = q.partida ? q.partida.id : ''; if (q.partida) for (const y in T[x.t].ajuda || {}) if (q.partida.falta[y]) q.partida.falta[y] *= 1 - T[x.t].ajuda[y];
  J.gostar(q, p, 5); J.confiar(q, p, 7); J.gostar(p, q, 2); J.ajudou(p, 4); J.feito(p, 'equipou'); J.muda(q, 'afeto', 9); J.sentir(q, 'medo', -10); J.sentir(q, 'alegria', 8); J.lembrar(m, q, p, p.nome + (x.fez ? ' fez ' : ' trouxe ') + T[x.t].um + (q.partida ? ' antes da saída' : ' na hora do frio'), 7); J.fato(m, p, q, .5, q.partida ? p.nome + ' preparou ' + q.nome + ' para sair' : p.nome + ' levou ' + T[x.t].um + ' para ' + q.nome); if (!q.partida) { J.contar(m, 1, p.nome + ' levou ' + T[x.t].um + ' para ' + q.nome + ', que estava com frio.', [p, q]); return; }
  J.contar(m, x.fez ? 2 : 1, p.nome + (x.fez ? ' fez ' : ' separou ') + T[x.t].um + ' para ' + q.nome + ' levar.', [p, q]);
}

J.pensarAjuda = (m, p, campo) => {
  const l = []; if (p.idade < 10 || !sala(m, p.c)) return l; const preg = J.preguica(p);
  for (const q of m.gente) {
    const v = q.partida; if (q === p || !v || !J.acordado(q) || m.t > v.ate || !sala(m, q.c) || !v.avisou && !(q.resp === p.id || q.par === p.id || p.resp === q.id) || d(m, p.c, q.c) > 34) continue; const emp = J.gen(p) * .65 + Math.max(0, J.af(p, q)) * .007 + (q.resp === p.id ? .5 : 0) + (q.par === p.id ? .35 : 0) + (v.arrisca ? .2 : 0) - (p.rel[q.id] ? p.rel[q.id].mag * .012 : 0); if (emp < .35) continue;
    const vem = {}; for (const w of ajudantes(m, q)) for (const x of w.acao.passos) if (x.op === 'equipar') for (const y in T[x.t].ajuda) vem[y] = 1;
    let b = null; for (const t of EQUIPA) { const D = T[t]; if (D.ate && q.idade > D.ate || !J.conhece(p, t)) continue; let s = 0, mv = 0, por = ''; for (const y in D.ajuda) if (v.falta[y] > .12 && !vem[y]) { const z = v.falta[y] * D.ajuda[y] * F[y].vale; s += z; if (z > mv) { mv = z; por = y; } } if (s * emp < 5) continue; const r = J.obterDe(m, p, t, campo); if (!r || r.passos.some(y => y.op === 'comprar' || y.op === 'pedir')) continue; const fez = !D.vai && r.passos.some(y => y.op === 'fazer' && y.t === t), nota = s * emp * 1.25 + (fez ? 2 : 0) - r.custo * .62 * Math.sqrt(preg); if (nota > 3 && (!b || nota > b.nota)) b = { nota, t, r, fez, por }; }
    if (b) l.push({ id: 'plano', com: 0, nota: b.nota, partes: [{ txt: v.arrisca ? 'não queria ver ' + q.nome + ' sair desse jeito' : 'lembrou do que ' + q.nome + ' ia precisar', v: b.nota }], dist: 0, gosto: 1, rep: 0, passos: b.r.passos.map(y => Object.assign({}, y, { leva: 'ajuda' })).concat({ op: 'equipar', t: b.t, q: q.id, fez: b.fez ? 1 : 0 }), nome: (b.fez ? 'fazer ' : 'levar ') + T[b.t].um + ' para ' + q.nome, emoji: J.EMOJI_COISA[b.t] || '🎒' });
  }
  return l;
};

const parte = (quer, tem, qual) => { let a = 0, b = 0; for (const k in quer) if (F[k] && F[k][qual]) { const w = quer[k] * F[k].vale; a += w * (tem[k] || 0); b += w; } return b ? a / b : 0; };
J.aplicarApoio = (m, p, a) => { a.rende = a.prot = 0; const base = a.passos ? J.PEDE[(a.passos[a.i] || {}).id] : J.PEDE[a.id]; if (!base) return; const tem = J.apoio(m, p); a.rende = parte(base, tem, 'tarefa'); a.prot = parte(base, tem, 'protege'); if (a.rende && !p.fora) a.dur = Math.max(1, Math.round(a.dur * (1 - .26 * a.rende))); };
J.renderMais = (m, p, a, comida, agua) => { if (!a.rende) return; const x = m.comida - comida, y = m.agua - agua; if (x > 0) m.comida += x * .5 * a.rende; if (y > 0) m.agua += y * .4 * a.rende; };
J.usarNaRua = (m, p) => { for (const k of m.coisas.slice()) { if (k.com !== p.id) continue; const D = T[k.t]; if (D.ajuda && D.ajuda.comida && D.muda) { J.muda(p, 'fome', D.muda.fome || 30); J.sumirCoisa(m, k); } else if (k.cheio && k.n > 0 && T[k.cheio].ajuda && T[k.cheio].ajuda.bebida) { J.muda(p, 'sede', 55); k.cheio = ''; k.n = 0; } } };

J.terminouUso = (m, p, a) => { if (a.prepara) { p.preparou['§' + a.prepara] = m.t; return; } const k = chave(a); for (const x of m.coisas) if (x.com === p.id && (x.para === k || !x.para && x.leva && !a.passos)) { x.livre = 1; x.leva = 0; x.para = ''; } if (p.partida && p.partida.id === a.id) p.partida = null; const s = J.SUJA_MAOS[a.id]; if (s) p.maos = Math.max(p.maos || 0, s * (1 - .85 * (J.leva(m, p, 'luvas') ? 1 : 0))); };
const guardaDe = J.guardaDe = (m, p, k, campo) => { const o = k.de && m.mapa.objs[k.de - 1]; let b = null; if (o && !o.sumiu) { const L = J.lugarDeObjeto(m, p, o, campo); if (L && !L.divide) b = { o: o.id, c: L.c, d: L.d }; } if (!b || b.d > 14) for (const cl of J.FONTES[k.t] || []) if (J.SERVE[cl].guarda === 1) for (const y of m.mapa.classes[cl] || []) { const L = J.lugarDeObjeto(m, p, y, campo); if (L && !L.divide && (!b || L.d < b.d - 6)) b = { o: y.id, c: L.c, d: L.d }; } return b; };
J.pensarDepois = (m, p, campo) => {
  const l = []; if (p.idade < 6 || !sala(m, p.c)) return l; const s = sala(m, p.c), H = J.temperatura(m, p.c), ar = J.BLOCOS[s.tipo].ar || J.BLOCOS[s.tipo].natural, h = J.hora(m), preg = J.preguica(p), org = p.tr.org, molhado = p.agua || 0, roupa = p.ensopa || 0, frio = Math.max(0, 23 - H), olhos = p.traje ? J.olhares(m, p, s.id) : 0, passa = m.t - (p.trajeT || 0);
  const poe = (fecho, nota, passos, txt, nome, emoji) => { if (nota > 1) l.push({ id: 'plano', fecho, com: 0, nota, partes: [{ txt, v: nota }], dist: 0, gosto: 1, rep: 0, passos, nome, emoji, livreDePreparo: 1 }); }, campoDe = c => J.dist(m.mapa, p.c, c), aberto = k => J.emAberto(m, p, k) > 9;
  const volta = Object.keys(p.aberto).some(k => { if (!aberto(k)) return false; const q = J.PEDE[k] || {}; return /^(nadar|usar:)/.test(k) || q.conforto; }), seca = () => { let b = null; for (const t of ['toalha', 'pano']) { const r = J.obterDe(m, p, t, campo); if (r && !r.passos.some(y => y.op === 'comprar' || y.op === 'pedir') && (!b || r.custo * 1.1 < b.r.custo)) b = { r, t }; } return b; };
  if (molhado > 22 && !(p.traje === 'banho' && volta)) { const k = seca(), v = molhado * .13 + frio * .9 + (ar ? 0 : 3 + org * 8) - (ar && H > 25 ? 6 : 0); if (k) poe('agua', v - k.r.custo * .7 * preg, k.r.passos.map(y => Object.assign({}, y, { leva: 'seca' })).concat({ op: 'enxugar' }), frio > 5 ? 'estava com frio, com o corpo molhado' : 'estava pingando', 'se enxugar', '🧖'); }
  if (p.traje && !volta) {
    const X = J.TRAJES[p.traje], agua = p.traje === 'banho' && [p.c].concat(m.mapa.viz(p.c)).some(c => m.mapa.objEm[c] && J.materia(m.mapa.objEm[c]).agua > .5); let v = X.pudor * olhos * 6 + X.passa * Math.min(12, passa * .12) + (p.traje === 'toalha' ? 9 + p.pudor * 15 + frio * .7 - Math.max(0, H - 27) * .7 - (passa < 15 ? J.dela(p, 'demora') * 7 : 0) : p.traje === 'banho' ? 5 + frio * .8 + (agua ? -6 : 5) + (ar ? 0 : 5) : h > 5.5 && h < 21 ? 5 + org * 9 + Math.min(6, passa * .02) - (h < 9 ? 2 : 0) : -9); if (p.traje === 'pijama' && J.sonolencia(m, p) > -.1) v -= 12;
    const passos = []; if (p.traje === 'banho' && p.sal && m.mapa.classes.chuveiro && J.temAgua(m, 6) && J.lugarDoPasso(m, p, { op: 'ducha' }, campo)) passos.push({ op: 'ducha' }); if (passos.length || molhado > 22) { const k = seca(); if (k && k.r.custo < 9) { for (const y of k.r.passos) passos.push(Object.assign({}, y, { leva: 'seca' })); passos.push({ op: 'enxugar' }); } } passos.push({ op: 'trajar', tr: '' });
    const L = J.lugarDoPasso(m, p, passos[passos.length - 1], campo); if (L) poe('traje', v - L.d * .16, passos, olhos > .6 ? 'não queria ficar daquele jeito na frente dos outros' : frio > 6 ? 'estava com frio' : 'já era hora de se vestir', p.traje === 'pijama' ? 'tirar o pijama' : 'se vestir', '👕');
  } else if (!p.traje && roupa > 38 && p.idade > 5) { const L = J.lugarDoPasso(m, p, { op: 'trajar', tr: '' }, campo); if (L && J.trocaQue(m, p, 0).c) poe('roupa', roupa * .12 + frio * .8 - L.d * .3 * preg, [{ op: 'trajar', tr: '' }], 'a roupa estava encharcada', 'pôr uma roupa seca', '👕'); }
  if ((p.maos || 0) > 45 && (m.mapa.classes.pia || m.mapa.classes.nascente)) { const L = J.lugarDoPasso(m, p, { op: 'maos' }, campo); if (L) poe('maos', p.maos * .035 + org * 9 - L.d * .45 * preg - (m.din.agua && J.diasDeAgua(m) < 1 ? 8 : 0), [{ op: 'maos' }], 'as mãos estavam sujas', 'lavar as mãos', '🧼'); }
  return l;
};
J.arrepio = (m, p, H) => ((p.agua || 0) * .17 + (p.ensopa || 0) * .15) * lim((26 - H) / 10, 0, 1.3);
J.passarPreparo = m => {
  const C = m.ceu ? J.CEUS[m.ceu.k] : {}; for (const p of m.gente) {
    if (!p.vivo || p.fora || (m.t + p.id) % 5) continue; const H = J.temperatura(m, p.c), s = sala(m, p.c), ar = s && (J.BLOCOS[s.tipo].ar || J.BLOCOS[s.tipo].natural);
    if (ar && C.molha && !/neve|nevasca/.test(m.ceu.k) && !p.colo) { const cobre = J.apoio(m, p).chuva || 0, v = C.molha * 13 * (1 - cobre); p.agua = Math.min(100, (p.agua || 0) + v); if (!p.traje) p.ensopa = Math.min(100, (p.ensopa || 0) + v * .8); }
    else { if (p.agua) p.agua = Math.max(0, p.agua - 3 - Math.max(0, H - 14) * (ar ? .6 : .32)); if (p.ensopa) p.ensopa = Math.max(0, p.ensopa - 1 - Math.max(0, H - 14) * (ar ? .26 : .13)); }
    if ((p.agua || 0) > 45 && s && !ar) m.sujeira[s.id] = lim((m.sujeira[s.id] || 0) + .35, 0, 100);
    if (p.traje && p.traje !== 'pijama' && (p.acao && /^(quadro|reuniao|confessar)$/.test(p.acao.id) || m.t - p.trajeT > 420)) vestir(m, p, '', 1); if (p.partida && m.t > p.partida.ate + 30) p.partida = null;
  }
};
J.sairDoBanho = (m, p) => {
  p.agua = 100; p.ensopa = 0; p.sal = 0; p.maos = 0; p.enxagou = m.t; const perto = t => { for (const cl of J.FONTES[t] || []) for (const o of m.mapa.classes[cl] || []) if (d(m, p.c, o.c) < 5 && J.restam(m, o, t) > 0) return o; return null; };
  let k = J.leva(m, p, 'toalha') || m.coisas.find(x => !x.com && x.t === 'toalha' && x.c >= 0 && d(m, x.c, p.c) < 4) || null; if (!k) { const o = perto('toalha'); if (o) { k = J.novaCoisa(m, p, 'toalha'); k.de = o.id; J.tirou(m, o.id, 'toalha', 1); } } const pano = !k && J.leva(m, p, 'pano');
  if (k) { k.com = p.id; k.c = -1; k.livre = 1; k.leva = m.t + 120; p.agua = 6; } else if (pano) p.agua = 35;
  if (J.leva(m, p, 'mudaDeRoupa')) { p.traje = 'toalha'; vestir(m, p, ''); return 'muda'; } if (k) { p.traje = 'toalha'; p.trajeT = m.t; const s = sala(m, p.c); if (!livre(m) && s) p.roupaEm = null; return 'toalha'; }
  p.traje = ''; p.ensopa = pano ? 12 : 42; J.trocarPecas(m, p, 40); return 'molhado';
};
const molhado = J.molhado; J.molhado = (m, p) => { molhado(m, p); p.agua = 100; if (p.traje !== 'banho') { p.traje = ''; p.ensopa = 100; } const s = sala(m, p.c); p.sal = s && (J.BLOCOS[s.tipo].natural && !(m.onde && m.onde.mar)) ? 0 : 1; };
J.ACOES.nadar.molha = J.ACOES.banho.molha = 1; if (J.ACOES.brincarChuva) { J.ACOES.brincarChuva.molha = 1; const f = J.ACOES.brincarChuva.etapas[0].fim; J.ACOES.brincarChuva.etapas[0].fim = (m, p) => { f(m, p); J.molhado(m, p); p.sal = 0; }; }
Object.assign(J.EMOJI_COISA, { faca: '🔪', lanca: '🔱', coleteReforcado: '🦺', mochilaDeMao: '🎒', trouxa: '🎒', marmita: '🍱', toalha: '🧖', enxada: '⛏', tesoura: '✂', tocha: '🔥', vara: '🎣', curativo: '🩹', guardaChuva: '☔' });
})(MLS);
