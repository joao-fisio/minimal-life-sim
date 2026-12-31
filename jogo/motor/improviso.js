(function (J) {
'use strict';
const lim = J.lim, C = J.CASA, hora = m => J.hora(m), tem = (m, c) => !!(m.mapa.classes[c] && m.mapa.classes[c].length), quantos = (m, t) => { let n = 0; for (const x of m.extras) if (x.t === t && !x.tirado) n++; return n; };
Object.assign(J.OBJ, {
  monte: { nome: 'monte de mantimentos', classes: ['despensa'] }, fogareiro: { nome: 'fogareiro improvisado', classes: ['fogao'] }, bacia: { nome: 'bacia com água', classes: ['pia'] },
  abrigo: { nome: 'abrigo de folhas', em: 1, classes: ['palete'], sono: .84 },
  latrina: { nome: 'cantinho das necessidades', em: 1, classes: ['vaso'] }, ninho: { nome: 'cama de casacos', em: 1, classes: ['palete'], sono: .78 },
});

const aplicar = (M, x) => { const s = M.salas[M.salaDe[x.c]], o = { id: M.objs.length + 1, t: x.t, c: x.c, sala: s.id, cl: J.OBJ[x.t].classes.slice(), x }; J.mexeu(M); M.objs.push(o); M.objEm[x.c] = o; M.livre[x.c] = 0; s.cels = s.cels.filter(c => c !== x.c); for (const c of o.cl) (M.classes[c] = M.classes[c] || []).push(o); return o; };
const remover = (M, o) => { J.mexeu(M); for (const c of o.cl) { M.classes[c] = M.classes[c].filter(q => q !== o); if (!M.classes[c].length) delete M.classes[c]; } o.cl = []; o.sumiu = 1; if (M.objEm[o.c] !== o) return; delete M.objEm[o.c]; M.livre[o.c] = 1; const s = M.salas[o.sala]; s.cels = s.cels.concat(o.c).sort((a, b) => a - b); };
J.refazerExtras = m => { const l = m.extras.map(x => aplicar(m.mapa, x)); for (const o of l) if (o.x.tirado) remover(m.mapa, o); };
J.cabeExtra = (m, c, quem) => {
  const M = m.mapa; if (!M.livre[c] || !cabeNoMapa(M, c)) return false;
  for (const q of m.gente) if (q !== quem && q.vivo && (q.c === c || q.alvo === c || q.canto === c || q.rota.indexOf(c) >= 0)) return false;
  return true;
};
function cabeNoMapa(M, c) { const g = M.cabe || (M.cabe = {}); return g[c] == null ? g[c] = calcular(M, c) : g[c]; }
const calcular = (M, c) => {
  if (M.tipo[c] !== C.CHAO || !M.livre[c]) return false; const s = M.salas[M.salaDe[c]]; if (!s || c % M.W % 8 === 4 || (c / M.W | 0) % 8 === 4) return false;
  const v = M.viz(c), livres = v.filter(k => M.livre[k]); if (!livres.length || livres.some(k => M.tipo[k] === C.PORTA)) return false;
  for (const k of v) if (M.objEm[k] && M.viz(k).filter(w => M.livre[w]).length < 2) return false;
  M.livre[c] = 0; const f = J.medir(M, livres[0]); M.livre[c] = 1; return livres.every(k => f.d[k] >= 0);
};
J.porExtra = (m, t, c, p) => { const x = { t, c, por: p ? p.id : 0, em: m.t, uso: m.t }; m.extras.push(x); return aplicar(m.mapa, x); };
J.tirarExtra = (m, o) => { o.x.tirado = m.t; delete m.dono[o.id]; delete m.uso[o.id]; remover(m.mapa, o); };
J.encostado = m => { let b = null; for (const o of m.mapa.objs) if (o.x && !o.x.tirado && o.t !== 'monte' && !m.uso[o.id] && m.t - o.x.uso > 1500 && !m.gente.some(q => q.vivo && q.c === o.c) && (!b || o.x.uso < b.x.uso)) b = o; return b; };

const gosta = {
  fogareiro: { praia: 14, nascente: 6, mata: 2, patio: 14, cozinha: 10, praca: 8, almoxarifado: 3, corredor: -4, quarto: -8 }, bacia: { banheiro: 10, cozinha: 9, patio: 6, praca: 5, quarto: -3 },
  latrina: { mata: 12, nascente: -8, praia: 2, patio: 12, banheiro: 14, almoxarifado: 8, corredor: 1, escritorio: 0, cozinha: -14, praca: -10, quarto: -8, sala: -4 }, ninho: { mata: 4, praia: 5, nascente: 3, quarto: 8, sala: 5, escritorio: 4, almoxarifado: 4, enfermaria: 6, banheiro: -20, patio: -6, cozinha: -3 },
};
J.sitio = (m, p, t, campo) => {
  let b = -1, bn = -1e9; const em = J.OBJ[t].em;
  for (const s of m.mapa.salas) { if (!s.cels.length) continue; let gente = 0; for (const q of m.gente) if (q.canto >= 0 && m.mapa.salaDe[q.canto] === s.id) gente++; const base = (gosta[t][J.como(s.tipo)] || 0) - (t === 'latrina' ? gente * 5 : 0) + (t === 'ninho' ? J.companhia(m, p, s.id) - (p.malDormiu[s.id] || 0) * .5 : 0);
    for (const c of s.cels) { if (campo.d[c] < 0) continue; const muro = J.encosto(m, c), n = base + muro * (muro > 2 ? 1 : 2) - campo.d[c] * .12; if (n <= bn) continue; if (!J.cabeExtra(m, c, p)) continue; b = c; bn = n; } }
  if (b < 0) return null; if (em) return { o: 0, c: b, d: campo.d[b], sitio: b };
  let v = -1; for (const k of m.mapa.viz(b)) if (m.mapa.livre[k] && campo.d[k] >= 0 && (v < 0 || campo.d[k] < campo.d[v]) && !m.gente.some(q => q !== p && J.presente(q) && q.alvo === k)) v = k; return v < 0 ? null : { o: 0, c: v, d: campo.d[v], sitio: b };
};
const erguer = (m, p, t) => { const cs = J.OBJ[t].em ? [p.c] : m.mapa.viz(p.c).slice().sort((a, b) => m.mapa.viz(b).filter(v => !m.mapa.livre[v]).length - m.mapa.viz(a).filter(v => !m.mapa.livre[v]).length); for (const c of cs) if (J.cabeExtra(m, c, p)) return J.porExtra(m, t, c, p); return null; };

J.erguer = erguer;
J.DA_TERRA = { temas: ['natureza', 'ciencia', 'pesca'] }; const DO_FOGO = { jeito: ['conserto', 'cozinha'], temas: ['natureza', 'pesca', 'ciencia'] };
const sabe = J.sabe = (p, l) => { let v = (p.curio - .5) * .24; if (l.jeito && l.jeito.indexOf(J.jeito(p)) >= 0) v += .35; for (const t of l.temas || []) if (p.temas.indexOf(t) >= 0) v += .16; if (p.criacao === 'interior' || p.criacao === 'sitio') v += .14; return lim(v + (p.idade > 55 ? .08 : 0), 0, .65); };
J.arLivre = (m, c) => { const s = m.mapa.salas[m.mapa.salaDe[c]]; return !!(s && (J.BLOCOS[s.tipo].ar)); };
const mato = (m, c) => { const s = m.mapa.salas[m.mapa.salaDe[c]]; return !!(s && J.BLOCOS[s.tipo].natural); };
const dosOutros = (m, p, k) => { let s = 0, n = 0; for (const q of m.gente) if (q !== p && q.vivo) { s += q.falta[k]; n++; } return n ? s / n * J.gen(p) : 0; };
const vontade = (m, p, k, t, custo) => p.falta[k] * .4 + dosOutros(m, p, k) * .25 - custo - quantos(m, t) * 20;
const folga = (p, n) => Math.max(0, 60 - p.nec[n].nivel) * .08;
J.atrito = (m, p, k, a) => { const s = J.sala(m, p); if (!s) return; let v = Math.max(0, a.dist - 12) * .3 + Math.max(0, (m.sujeira[s.id] || 0) - 45) * .1; for (const q of m.gente) if (q !== p && J.presente(q) && p.rel[q.id] && m.mapa.salaDe[q.c] === s.id) v += p.rel[q.id].mag * .05; if (v > .5) J.sentirFalta(p, k, v); else p.falta[k] *= .92; };
const SERVE = { comer: ['fogo', p => 1 + Math.max(0, 60 - p.nec.fome.nivel) * .05], cozinhar: ['fogo', p => .8 + Math.max(0, 60 - p.nec.fome.nivel) * .03], banheiro: ['vaso', p => Math.max(0, 50 - p.nec.banheiro.nivel) * .16], lavarSe: ['pia', () => 2], lavarLouca: ['pia', () => 1.5], lavarRoupa: ['pia', () => 1.5] };
for (const id in SERVE) { J.ACOES[id].serve = SERVE[id][0]; J.ACOES[id].incomodo = SERVE[id][1]; }

const fazendo = (m, id, p) => m.gente.some(q => q !== p && q.vivo && q.acao && q.acao.id === id), obra = x => Object.assign({ esforco: 1, gosto: 1, promete: { proposito: 12 } }, x);
const leitoDe = (m, q) => { for (const id in m.dono) if (m.dono[id] === q.id) return J.descansoDe(m.mapa.objs[id - 1]); let b = .62; for (const o of m.mapa.objs) { const D = J.OBJ[o.t]; if (D.sono && D.sono - .04 > b && o.cl.length && !m.dono[o.id] && !o.x) b = D.sono - .04; } return b; };
const paraQuem = (m, p) => { let b = p, bn = -1e9; for (const q of m.gente) { if (!q.vivo || q.fora || q.idade < 3 || (q !== p && !(q.resp === p.id && q.idade < 12))) continue; const n = q.falta.cama + (.78 - leitoDe(m, q)) * 60 + (q !== p ? 6 : 0); if (n > bn) { bn = n; b = q; } } return b; };
const material = (m, q) => q.armario && (q.armario.c.length + q.armario.b.length > 2 || q.armario.c.some(x => /jaqueta|cardiga/.test(x.v.camada) || x.v.peca === 'moletom')) ? 'casacos e roupas' : m.mapa.salas.some(s => /mercado|almoxarifado|caixas/.test(J.como(s.tipo))) ? 'papelão e sacos' : 'almofadas e panos';

Object.assign(J.ACOES, {
  montarFogo: obra({
    nome: 'montar um fogareiro', emoji: '🔥', dura: 30, semLugar: 'não tem onde fazer fogo', pode: (m, p) => fazendo(m, 'montarFogo', p) ? '-' : '',
    motivo: (m, p, q, L) => { const h = hora(m); return { v: vontade(m, p, 'fogo', 'fogareiro', 14) + sabe(p, DO_FOGO) * 22 + p.tr.cor * 4 + folga(p, 'lazer') + (L && J.arLivre(m, L.c) ? 4 : 0) - (h < 6 || h > 22 ? 14 : 0) - Math.max(0, 3 - m.comida) * 5, txt: p.falta.fogo > 18 ? 'cansou de comida fria' : 'deu vontade de cozinhar no fogo' }; },
    etapas: [{ em: ['obraFogo'], dur: [16, 34], da: { proposito: 12, lazer: 4 }, ger: 'tentando montar um fogareiro', papo: 1, fim: (m, p) => {
      const ok = J.rnd(m) < .42 + sabe(p, DO_FOGO), tinha = tem(m, 'fogao'); if (!ok || !erguer(m, p, 'fogareiro')) { J.aprender(p, 'montarFogo', -.4); J.contar(m, 1, p.nome + ' tentou montar um fogareiro e não conseguiu.', [p]); return; }
      inventou(m, p, 'fogareiro', (mato(m, p.c) ? 'conseguiu fazer fogo esfregando gravetos.' : 'juntou latas e tijolos e montou um fogareiro ' + J.no(m, p) + '.') + (tinha ? '' : ' Agora dá para cozinhar.')); } }],
  }),
  montarBacia: obra({
    nome: 'improvisar uma pia', emoji: '💧', dura: 8, semLugar: 'não tem espaço', pode: (m, p) => fazendo(m, 'montarBacia', p) ? '-' : !J.temAgua(m, 2) ? 'falta água para encher a bacia' : '',
    motivo: (m, p) => ({ v: vontade(m, p, 'pia', 'bacia', 13) + p.tr.org * 6 + Math.min(8, m.louca.length * .3), txt: 'lavar as coisas estava complicado' }),
    etapas: [{ em: ['obraPia'], dur: [5, 10], da: { proposito: 12 }, ger: 'improvisando uma pia', papo: 1, fim: (m, p) => { if (!erguer(m, p, 'bacia')) return; J.gastaAgua(m, 1); inventou(m, p, 'bacia', 'encheu uma bacia para servir de pia ' + J.no(m, p) + '.'); } }],
  }),
  montarLatrina: obra({
    nome: 'separar um cantinho para as necessidades', emoji: '🚽', dura: 12, semLugar: 'não tem um canto reservado', pode: (m, p) => fazendo(m, 'montarLatrina', p) ? '-' : '',
    motivo: (m, p) => { const horta = tem(m, 'canteiro') ? sabe(p, J.DA_TERRA) * 18 + Math.max(0, 4 - m.adubo) * .8 : 0, seca = m.din.agua ? Math.max(0, 2.6 - J.diasDeAgua(m)) * 4 : 0; return { v: vontade(m, p, 'vaso', 'latrina', 17) + p.tr.org * 6 + horta + seca, txt: p.falta.vaso > 24 ? 'o banheiro virou um problema' : seca > 3 ? 'a descarga gasta água demais' : 'a horta precisa de adubo' }; },
    etapas: [{ em: ['obraLatrina'], dur: [7, 15], da: { proposito: 12 }, ger: 'separando um cantinho para as necessidades', fim: (m, p) => { const tinha = tem(m, 'vaso'); if (!erguer(m, p, 'latrina')) return; inventou(m, p, 'latrina', mato(m, p.c) ? 'escolheu um cantinho afastado na mata para as necessidades.' : tinha ? 'montou um banheiro seco ' + J.no(m, p) + '.' : 'pôs um balde atrás de um biombo: virou o cantinho das necessidades.'); } }],
  }),
  montarCama: obra({
    nome: 'forrar o chão para dormir', emoji: '🌙', promete: { proposito: 6, sossego: 6 }, dura: 9, semLugar: 'não tem canto livre',
    motivo: (m, p) => { const q = paraQuem(m, p), h = hora(m); let ruim = 0, fez = 0; for (const s in q.malDormiu) ruim += q.malDormiu[s]; for (const x of m.extras) if (x.por === p.id && !x.tirado && (x.t === 'ninho' || x.t === 'abrigo')) fez++;
      return { v: q.falta.cama * .35 + (.78 - leitoDe(m, q)) * 90 + ruim * .5 + p.tr.org * 5 + (h > 18 || h < 3 ? 6 : h > 5 && h < 10 ? -8 : 0) + (q !== p ? 6 : 0) + (p.idade < 14 ? Math.max(0, 70 - p.nec.lazer.nivel) * .22 : 0) - 12 - fez * (q === p ? 14 : 5), txt: q !== p ? q.nome + ' está dormindo mal' : ruim > 12 ? 'não aguenta mais o barulho à noite' : 'queria um canto melhor para deitar' }; },
    etapas: [{ em: ['obraCama'], dur: [6, 12], da: { proposito: 6, sossego: 6 }, ger: 'forrando o chão', fim: (m, p) => {
      const q = paraQuem(m, p), brinca = p.idade < 14 && q === p && leitoDe(m, p) > .7, m0 = mato(m, p.c), o = erguer(m, p, m0 ? 'abrigo' : 'ninho'); if (!o) return; J.feito(p, 'inventou'); J.sentir(p, 'alegria', 8);
      if (brinca) { J.muda(p, 'lazer', 16); J.contar(m, 1, p.nome + ' montou uma cabana de lençóis ' + J.no(m, p) + '.', [p]); return; }
      for (const id in m.dono) if (m.dono[id] === q.id) delete m.dono[id]; m.dono[o.id] = q.id; q.canto = -1; q.falta.cama *= .4; if (q !== p) { J.gostar(q, p, 5); J.confiar(q, p, 5); }
      J.contar(m, m.marcos.ninho ? 1 : 2, p.nome + (m0 ? ' juntou galhos e folhas e fez um abrigo' : ' forrou o chão com ' + material(m, q) + ' e fez uma cama ' + J.no(m, p)) + (q !== p ? ' para ' + q.nome : '') + '.', q !== p ? [p, q] : [p]); m.marcos.ninho = 1; } }],
  }),
  esvaziarBalde: {
    nome: 'esvaziar o balde do cantinho', emoji: '😷', promete: { proposito: 8, limpeza: 8 }, repete: 1, dura: 6, traco: 'org', esforco: 1, gosto: 1, so: m => m.balde > 0, pode: (m, p) => fazendo(m, 'esvaziarBalde', p) ? '-' : '',
    motivo: (m, p) => ({ v: (m.balde - 5) * 2.2 + (tem(m, 'canteiro') ? sabe(p, J.DA_TERRA) * 10 : 0), txt: tem(m, 'canteiro') ? 'o balde está cheio e a horta aproveita' : 'o balde do cantinho está cheio' }),
    etapas: [{ em: m => tem(m, 'canteiro') ? ['canteiro'] : ['porta', 'vazio'], dur: [4, 8], da: { proposito: 8, limpeza: 8, higiene: -14 }, ger: 'esvaziando o balde', fim: (m, p) => { m.balde = 0; J.ajudou(p, 4); J.feito(p, 'limpou'); if (tem(m, 'canteiro')) { m.adubo = Math.min(9, m.adubo + 3); J.contar(m, 1, p.nome + ' levou o balde para adubar a horta.', [p]); if (J.rnd(m) < .05) { const v = m.gente.filter(q => J.presente(q) && !q.doente && q.idade > 2); if (v.length) { const q = J.um(m, v); q.doente = { ate: m.t + 1900, tratado: 0 }; J.contar(m, 2, q.nome + ' passou mal: a verdura da horta não foi bem lavada.', [q]); } } } else J.contar(m, 0, p.nome + ' esvaziou o balde do cantinho.', [p]); } }],
  },
  adubar: {
    nome: 'levar os restos de comida para a horta', emoji: '🌱', promete: { proposito: 9, sossego: 3 }, dura: 6, gosto: 1, so: m => tem(m, 'canteiro') && m.restos > 0, pode: (m, p) => fazendo(m, 'adubar', p) ? '-' : '',
    motivo: (m, p) => ({ v: Math.min(9, m.restos * .6) * (.4 + p.tr.org * .5) + sabe(p, J.DA_TERRA) * 22 * Math.min(1, m.restos / 5) - (hora(m) < 6 || hora(m) > 19 ? 9 : 0) - 3, txt: 'os restos de comida viram adubo' }),
    etapas: [{ em: ['canteiro'], dur: [4, 8], da: { proposito: 9, sossego: 3 }, ger: 'adubando a horta', papo: 1, fim: (m, p) => { m.adubo = Math.min(9, m.adubo + Math.min(1.8, m.restos * .3)); m.restos = 0; J.ajudou(p, 1.5); J.contar(m, 0, p.nome + ' adubou a horta com os restos de comida.', [p]); } }],
  },
  desmontar: {
    nome: 'desmontar o que ninguém usa mais', emoji: '📦', promete: { limpeza: 8, proposito: 5 }, dura: 8, traco: 'org', gosto: 1, esforco: 1, so: m => !!J.encostado(m), pode: (m, p) => fazendo(m, 'desmontar', p) ? '-' : '',
    motivo: (m, p) => { const o = J.encostado(m); return { v: Math.min(16, (m.t - o.x.uso) / 420) - 4 - (o.x.por === p.id ? 0 : 2), txt: 'estava só ocupando espaço' }; },
    etapas: [{ em: ['encostado'], dur: [5, 10], da: { limpeza: 8, proposito: 5 }, ger: 'desmontando uma coisa velha', fim: (m, p) => { const o = J.encostado(m); if (!o || J.dist(m.mapa, p.c, o.c) > 2) return; J.tirarExtra(m, o); J.feito(p, 'limpou'); J.contar(m, 1, p.nome + ' desmontou: ' + J.OBJ[o.t].nome + '.', [p]); } }],
  },
});
function inventou(m, p, t, txt) {
  const nova = !m.marcos['fez ' + t]; m.marcos['fez ' + t] = 1; J.ajudou(p, nova ? 6 : 3); p.prestigio += nova ? 5 : 1; J.feito(p, 'inventou'); J.sentir(p, 'alegria', nova ? 18 : 9); J.balao(m, p, '💡', 4); J.contar(m, nova ? 3 : 1, p.nome + ' ' + txt, [p]); if (!nova) return;
  J.lembrar(m, p, null, 'teve uma ideia que ajudou todo mundo', 7); for (const q of m.gente) if (q !== p && J.presente(q)) { J.gostar(q, p, 3); J.confiar(q, p, 4); if (m.din.resgate) q.esperanca = lim(q.esperanca + 4, 0, 100); }
}

const media = (k, d) => m => { let s = 0, n = 0; for (const p of m.gente) if (p.vivo && p.idade > 6) { s += p.falta[k]; n++; } return lim(s / (n || 1) / d, 0, .9); };
Object.assign(J.PROBLEMAS, { banheiro: { nome: 'a situação do banheiro', medir: media('vaso', 70) }, fogo: { nome: 'a comida fria', medir: media('fogo', 78) } });
const encarrega = (id, ordem) => (m, g) => { const v = g.filter(p => p.idade > 15).sort((a, b) => ordem(b) - ordem(a))[0]; if (!v) return; v.promessa = { id, com: 0, ate: m.t + 700 }; J.contar(m, 1, v.nome + ' ficou de cuidar disso.', [v]); };
Object.assign(J.SOLUCOES, {
  cantinho: { para: 'banheiro', nome: 'separar um cantinho para as necessidades', emoji: '🚽', da: m => quantos(m, 'latrina') < 2, gosto: p => .35 + p.tr.org * .3 + p.falta.vaso * .004, faz: encarrega('montarLatrina', p => p.tr.org + p.tr.gen * .5 + p.falta.vaso * .01) },
  fogueira: { para: 'fogo', nome: 'dar um jeito de cozinhar no fogo', emoji: '🔥', da: m => quantos(m, 'fogareiro') < 2, gosto: p => .3 + p.tr.cor * .25 + sabe(p, DO_FOGO) + p.falta.fogo * .003, faz: encarrega('montarFogo', p => sabe(p, DO_FOGO) + p.tr.cor * .3) },
});

J.prepararImproviso = m => {
  m.extras = []; m.movidos = {}; m.mexeu = 0; m.balde = 0; m.adubo = 0; m.restos = 0; m.apertos = 0; if (tem(m, 'despensa')) return;
  let b = -1, bn = -1e9; for (const s of m.mapa.salas) for (const c of s.cels) { const n = m.mapa.viz(c).filter(v => !m.mapa.livre[v]).length * 2 + ({ cozinha: 6, praca: 5, almoxarifado: 5, sala: 2, banheiro: -20 }[J.como(s.tipo)] || 0); if (n > bn && J.cabeExtra(m, c, null)) { bn = n; b = c; } } if (b >= 0) J.porExtra(m, 'monte', b, null);
};
for (const n in J.NEC) J.NEC[n].satisfatores = Object.keys(J.ACOES).filter(id => (J.ACOES[id].promete || {})[n] > 0);
})(MLS);
