(function (J) {
'use strict';
const lim = J.lim;
const curva = (i, a, b, c) => i < a ? .35 + .65 * i / a : i < b ? 1 : lim(1 - (i - b) / c, .18, 1), nasce = (p, k) => J.dela(p, 'cap ' + k);
const CAP = {
  forca: p => .45 * J.FORCA(p.idade) + .35 * nasce(p, 'forca') + .2 * J.pericia(p, 'exercitar'), folego: p => .4 * curva(p.idade, 18, 36, 45) + .3 * nasce(p, 'folego') + .15 * J.pericia(p, 'exercitar') + .15 * p.nec.energia.nivel / 100, agil: p => .5 * curva(p.idade, 13, 30, 42) + .4 * nasce(p, 'agil') + .1 * p.nec.energia.nivel / 100,
  calma: p => .45 * p.tr.est + .25 * (1 - p.estresse / 100) + .3 * nasce(p, 'calma'), memoria: p => .4 * curva(p.idade, 14, 45, 60) + .45 * nasce(p, 'memoria') + .15 * p.nec.energia.nivel / 100, logica: p => .35 * curva(p.idade, 16, 60, 60) + .4 * nasce(p, 'logica') + .15 * p.curio + .1 * J.pericia(p, 'ler'), mira: p => .35 * curva(p.idade, 14, 48, 50) + .5 * nasce(p, 'mira') + .15 * p.tr.est,
  cozinha: p => .35 * nasce(p, 'cozinha') + .4 * J.pericia(p, 'cozinhar') + .25 * (J.jeito(p) === 'cozinha' ? 1 : .2), cria: p => .5 * nasce(p, 'cria') + .3 * p.curio + .2 * Math.max(J.pericia(p, 'tocar'), J.pericia(p, 'criar')), carisma: p => .5 * p.tr.ext + .3 * nasce(p, 'carisma') + .2 * p.tr.gen, coragem: p => .75 * p.tr.cor + .25 * (1 - p.emo.medo / 100), conhece: (p, m) => { let n = 0, k = 0; for (const q of m.gente) if (q !== p && q.vivo && !q.saiu) { k++; n += lim(Math.abs(J.af(p, q)) / 60 + (p.sabeDe && p.sabeDe[q.id] ? .35 : 0), 0, 1); } return k ? n / k : .3; },
  tecnica: p => .4 * nasce(p, 'tecnica') + .35 * J.pericia(p, 'consertar') + .25 * p.tr.org, garra: p => .4 * nasce(p, 'garra') + .3 * p.tr.cor + .3 * (p.nec.proposito.nivel < 40 ? 1 : .4),
};
J.capacidade = (m, p, k) => lim(CAP[k](p, m), 0, 1);
J.CAPACIDADES = Object.keys(CAP);
const estado = p => lim(1 - Math.max(0, 40 - p.nec.energia.nivel) * .006 - Math.max(0, 30 - p.nec.fome.nivel) * .005 - p.corpo.dor * .003 - Math.max(0, p.estresse - 60) * .004 - (p.doente || p.ferido ? .16 : 0), .35, 1);

const lista = (m, n) => { const L = J.TEXTOS.listas[n].split('; '); return J.sortearNovo(m, L.map(t => ({ t, k: 'pl~' + t })), () => 1).t; }, objetoDe = (m, s) => { const o = m.mapa.objs.filter(x => x.sala === s.id && !x.sumiu && !J.OBJ[x.t].piso && !J.OBJ[x.t].nada && !/^(pe|saida|vaso)$/.test(x.t)), n = o.length ? J.OBJ[J.um(m, o).t].nome : ''; return n ? J.artigo(n) + ' ' + n : 'um tambor de lata'; };
J.temaDeProva = (m, arg) => { if (arg !== 'venda') return lista(m, 'tema'); const l = {}; for (const o of m.mapa.objs) if (!o.sumiu && !J.OBJ[o.t].piso && !J.OBJ[o.t].nada && !/^(pe|saida|vaso)$/.test(o.t)) l[o.t] = 1; const t = J.sortearNovo(m, Object.keys(l).map(t => ({ t, k: 'vd~' + t })), () => 1); return t ? J.artigo(J.OBJ[t.t].nome) + ' ' + J.OBJ[t.t].nome : 'o silêncio'; };
const GASTO = { posto: 15, percurso: 13, caca: 10, esconde: 6, duelo: 15, roda: 7, quiz: 3, sequencia: 3, cofre: 3, obra: 8, alvo: 4, palco: 6, caixas: 2, guia: 5, arrisca: 4, leilao: 2, mimica: 5, blefe: 2 };
const parte = t => { const x = t.split(' :: '), k = x[2].split(' '); return { nome: x[0], regra: x[1], mec: k[0], arg: k[1] }; };
J.montarProva = (m, s, op) => {
  op = op || {}; const j = m.jogo || {}, usei = j.gen || (j.gen = []), n = op.n || 6, cabe = b => { const M = J.DESAFIOS[b.mec]; return !(M.cabe && !M.cabe(m, n, b.arg)) && !(op.premio === 'time' && /^(esconde|caixas|roda|guia|arrisca|leilao|mimica|blefe)$/.test(b.mec)) && !(n < 3 && /^(roda|esconde)$/.test(b.mec)); }, L = {}; for (const g in J.GENEROS) { const l = J.GENEROS[g].base.map(parte).filter(cabe); if (l.length && (g !== 'conhecer' && g !== 'memoria' || J.dia(m) > 1 || g === op.genero)) L[g] = l; }
  let g = op.genero && L[op.genero] ? op.genero : ''; if (!g) { const k = Object.keys(L), novo = k.filter(x => usei.slice(-5).indexOf(x) < 0); g = J.um(m, novo.length ? novo : k); } usei.push(g); if (usei.length > 12) usei.shift();
  const so = op.nome ? L[g].filter(b => b.nome === op.nome) : [], b = J.sortearNovo(m, (so.length ? so : L[g]).map(x => ({ x, k: 'pv~' + x.nome })), () => 1).x, V = (op.viradas != null ? op.viradas : J.rnd(m) < .45) ? J.sortearNovo(m, J.VIRADAS.filter(v => v[2].test(b.mec) && !(v[3] === 'castigo' && op.premio === 'time')).map(x => ({ x, k: 'vi~' + x[0].slice(0, 24) })), () => 1) : null, v = V && V.x;
  const S = typeof s === 'function' ? s(g) : s, apt = Object.assign({}, J.DESAFIOS[b.mec].apt(b.arg)); if (v) for (const k in v[1]) apt[k] = (apt[k] || 0) + v[1][k]; return { g, nome: b.nome, sala: S.id, regra: b.regra.replace('{obj}', objetoDe(m, S)) + '.' + (v ? ' ' + v[0] : ''), mec: b.mec, arg: b.arg, apt, forma: J.DESAFIOS[b.mec].forma, gasto: GASTO[b.mec], efeitos: v && v[3] ? [v[3]] : [], emoji: J.GENEROS[g].emoji, premio: op.premio || '' };
};
J.quantasProvas = () => { let n = 0; for (const g in J.GENEROS) for (const t of J.GENEROS[g].base) { const b = parte(t); n += (/^(cena|historia|musica|venda|poema|desenho|discurso)$/.test(b.arg) ? J.TEXTOS.listas.tema.split(';').length : /\{obj\}/.test(t) ? 12 : 1) * (1 + J.VIRADAS.filter(v => v[2].test(b.mec)).length); } return n * Object.keys(J.PREMIOS).length; };
J.comecarProva = (m, P, comp) => {
  P.pt = {}; P.vivos = comp.map(p => p.id); P.fora = []; P.soma = {}; P.ini = m.t; let T = 0; for (const k in P.apt) T += P.apt[k]; const j = m.jogo || {};
  for (const p of comp) { let v = 0; for (const k in P.apt) v += J.capacidade(m, p, k) * P.apt[k]; P.pt[p.id] = lim((T ? v / T : .5) * estado(p) + (j.alvo && j.alvo.indexOf(p.id) >= 0 ? .06 : 0) + J.capacidade(m, p, 'garra') * .08, .05, 1); } return P;
};
J.machucarNaProva = (m, P) => { if (P.gasto < 11 || J.rnd(m) > .05) return null; const p = J.gente(m, J.um(m, P.fora.length ? P.fora : P.vivos)); if (!p) return null; J.adoecer(m, p, J.rnd(m) < .7 ? 'costas' : 'cabeca'); return p; };
})(MLS);
