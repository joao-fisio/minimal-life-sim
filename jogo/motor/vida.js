(function (J) {
'use strict';
const lim = J.lim, livre = m => m.din.saida === 'livre', hash = (p, k) => (Math.imul(p.id * 7919 ^ k * 104729, 0x5bd1e995) >>> 0) % 1000 / 1000, nota = (m, n, t, q) => J.contar(m, n, t, q);
const curva = (i, l) => { for (let k = 1; k < l.length; k++) if (i <= l[k][0]) { const a = l[k - 1], b = l[k]; return a[1] + (b[1] - a[1]) * (i - a[0]) / (b[0] - a[0]); } return l[l.length - 1][1]; };
J.FORCA = i => curva(i, [[0, .02], [6, .2], [12, .5], [18, .85], [27, 1], [45, .92], [65, .7], [80, .45], [100, .22]]);
J.forcaDe = p => J.FORCA(p.idade) * (.75 + p.preparo * .5) * (1 - J.freio(p) * .6);
J.memoriaDe = p => curva(p.idade, [[0, .1], [5, .45], [12, .8], [22, 1], [50, .95], [70, .82], [85, .62], [100, .45]]) * (1 - p.esquece);
const RELOGIO = i => curva(i, [[0, -1], [9, -.4], [19, 1.4], [30, .5], [55, 0], [75, -1], [100, -1.3]]);
const SENTE = i => curva(i, [[0, 1.2], [9, 1], [14, 1.35], [19, 1.2], [30, 1], [65, .85], [100, .8]]);
J.freio = p => { let v = 0; for (const s in J.SENSA) v += p.corpo[s] / 100 * J.SENSA[s].freia; return Math.min(1, v * 2.2 + (p.gravidez && p.gravidez.sem > 26 ? .2 : 0)); };
J.pericia = (p, id) => 1 - Math.exp(-(p.vezes[id] || 0) / 14);

J.porIdade = p => {
  const i = p.idade, c = J.corpoDaIdade(i, p.condicao); p.vel = c.vel; p.descanso = c.descanso; p.boca = c.boca;
  for (const n in p.nec) { const k = p.nec[n]; let q = k.q0, w = k.p0; if (n === 'banheiro') q *= 1 + Math.max(0, i - 50) * .008; if (n === 'energia') { k.ritmo = c.ritmo * k.r0; k.queda = 0; k.peso = w; continue; }
    if (i < 13) { const x = i < 3 ? { fome: 1.7, sede: 1.2, banheiro: 2.3, afeto: 4, social: .5, lazer: 1.3 } : { fome: 1.15, lazer: 1.45, afeto: 1.8, higiene: 1.25 }; if (x[n]) q *= x[n]; if (n === 'proposito' || n === 'limpeza') { q *= i < 3 ? 0 : .4; w *= i < 3 ? .05 : .35; if (i < 3) k.nivel = Math.max(k.nivel, 80); } }
    k.queda = q; k.peso = w; }
  p.fase = p.fase0 + RELOGIO(i) - RELOGIO(p.idade0); p.turno = J.PAPEIS[p.papel].turno;
};
const trocarPapel = (p, novo) => { const a = J.PAPEIS[p.papel].gostos, b = J.PAPEIS[novo].gostos; for (const k in a) p.gostos[k] = (p.gostos[k] || 1) / a[k]; for (const k in b) p.gostos[k] = lim((p.gostos[k] || 1) * b[k], .15, 3.2); p.papel = novo; if (p.e) p.e.papel = novo; p.turno = J.PAPEIS[novo].turno; };
const DE_CRIANCA = i => i < 3 ? 'bebe' : i < 6 ? 'infantil' : i < 15 ? 'fundamental' : 'medio';
function amadurecer(m, p) {
  const e = p.e; if (!e) return; const r = () => J.rnd(m), i = p.idade; e.idade = i; e.fase = J.faseDe(i); if (i > 33) e.grisalho = lim(e.grisalho + .014, 0, 1); if (e.apres === 'b' && i > 28 && r() < .5) e.calvicie = lim((e.calvicie || 0) + .012, 0, 1);
  const ids = J.REDE.filter(n => n.v && e[n.id] != null && n.id !== 'papel' && n.id !== 'nome' && n.id !== 'fase' && !J.cabe(n.id, e[n.id], i)).map(n => n.id); if ([2, 4, 7, 13, 18].indexOf(i) >= 0) ids.push('corte', 'franja'); if (e.apres === 'b' && (i === 17 || i === 22)) ids.push('barba'); if (i === 47 && e.oculos === '') ids.push('oculos');
  if (ids.length) { const x = J.resortear(r, e, ids); for (const k of ids) e[k] = x[k]; for (const k of ['temas', 'habitos', 'manias']) { const n = { temas: 'tema', habitos: 'habito', manias: 'mania' }[k], v = {}; p[k] = [1, 2, 3].map(q => e[n + q]).filter(y => y && !v[y] && (v[y] = 1)); } for (const k of ['medo', 'forca', 'valor', 'brigar', 'coracao', 'sonho', 'comida', 'historia']) if (ids.indexOf(k) >= 0) p[k] = e[k]; }
  const roupa = p.vis.corRoupa; p.vis = Object.assign(J.visualDe(e), { corRoupa: roupa }); J.vestir(p);
}
function aniversario(m, p) {
  p.idade++; const i = p.idade; amadurecer(m, p); if (i < 18 && DE_CRIANCA(i) !== p.papel) trocarPapel(p, DE_CRIANCA(i)); if (i === 18) adulta(m, p); J.porIdade(p);
  for (const k of ['org', 'est', 'gen']) if (i > 17 && i < 66) p.tr[k] = lim(p.tr[k] + .0022, 0, 1);
  const redonda = i < 13 || i === 15 || i === 18 || i % 10 === 0; let lembrou = 0; for (const q of m.gente) if (q !== p && J.presente(q) && q.idade > 5 && J.af(q, p) > 14 && J.rnd(m) < (.25 + q.tr.org * .5 + J.af(q, p) * .004) * J.memoriaDe(q)) { lembrou++; J.gostar(p, q, 3); J.sentir(q, 'alegria', 6); }
  nota(m, redonda ? 2 : 1, p.nome + ' fez ' + i + (i === 1 ? ' ano.' : ' anos.') + (lembrou || i < 2 ? '' : ' Ninguém lembrou.'), [p]); if (lembrou) { J.sentir(p, 'alegria', 10 + lembrou * 4); J.muda(p, 'afeto', 14); } else if (i > 5 && m.gente.some(q => q !== p && J.presente(q))) { J.sentir(p, 'tristeza', 14); J.lembrar(m, p, null, 'ninguém lembrou do aniversário', -5); }
  if (i > 24 && i % 5 === 0) balanco(m, p);
}
function adulta(m, p) {
  p.criadoCom = {}; for (const q of m.gente) if (q !== p && q.idade !== 18) p.criadoCom[q.id] = q.criadoCom ? (q.criadoCom[p.id] = 1) : 1; const r = p.resp && J.gente(m, p.resp); p.pais = r ? [r.id] : p.pais || []; p.resp = 0; trocarPapel(p, J.rnd(m) < .35 + p.tr.org * .4 ? 'estudante' : 'procura'); nota(m, 2, p.nome + ' chegou à vida adulta.', r ? [p, r] : [p]);
}
function balanco(m, p) {
  const v = J.humor(p) * .5 + p.nec.proposito.nivel * .25 + p.nec.afeto.nivel * .25 + Math.min(12, p.marcos.length * 1.5); if (v > 50) { p.esperanca = lim(p.esperanca + 8, 0, 100); return; }
  J.sentir(p, 'tristeza', 16); p.inquieto = lim(p.inquieto + .5, 0, 1); nota(m, 1, p.nome + ' anda pensando no rumo da própria vida.', [p]);
}
const marcoDaVida = (m, p, txt) => J.marcoDaVida(m, p, txt);
J.marcoDaVida = (m, p, txt) => { p.marcos.push({ i: p.idade, txt }); if (p.marcos.length > 24) p.marcos.splice(1, 1); };

const PASSOS = [['engatinhar', .62, 'começou a engatinhar'], ['andar', 1.02, 'deu os primeiros passos'], ['falar', 1.5, 'disse as primeiras palavras'], ['desfralde', 2.75, 'largou a fralda'], ['ler', 6.3, 'aprendeu a ler'], ['bicicleta', 7.4, 'aprendeu a andar de bicicleta']];
function desenvolver(m, p) {
  if (p.idade > 9) return; const x = p.anos * (.92 + p.curio * .1) + Math.min(.25, p.estimulo * .002) * Math.min(1, p.anos); for (const s of PASSOS) { if (p.domina[s[0]] || x < s[1]) continue; p.domina[s[0]] = 1; if (p.anos - p.anos0 < .003 || p.anos > s[1] + 1.2) continue; marcoDaVida(m, p, s[2]); nota(m, 3, p.nome + ' ' + s[2] + '.', [p].concat(p.resp ? [J.gente(m, p.resp)] : [])); for (const q of m.gente) if (J.presente(q) && q !== p) J.sentir(q, 'alegria', 8 + Math.max(0, J.af(q, p)) * .3); }
}
J.ensinar = (m, p, o) => {
  if (J.rnd(m) > .05 + p.tr.gen * .03 + (p.idade > 60 ? .05 : 0)) return; let b = '', bn = .3; for (const id in p.vezes) { if (!J.ACOES[id] || !J.podeIdade(o, id)) continue; const d = J.pericia(p, id) - J.pericia(o, id); if (d > bn && J.ACOES[id].esforco) { bn = d; b = id; } }
  if (b) { o.vezes[b] = (o.vezes[b] || 0) + 4; J.confiar(o, p, 4); J.gostar(o, p, 2); J.muda(p, 'proposito', 8); J.lembrar(m, o, p, p.nome + ' ensinou a ' + J.ACOES[b].nome, 5); nota(m, 1, p.nome + ' ensinou ' + o.nome + ' a ' + J.ACOES[b].nome + '.', [p, o]); return; }
  for (const t in J.COISAS) if (J.COISAS[t].saber && J.conhece(p, t) && !J.conhece(o, t)) { o.viu[t] = 1; J.confiar(o, p, 3); nota(m, 1, p.nome + ' ensinou ' + o.nome + ' a preparar ' + J.COISAS[t].um + '.', [p, o]); return; }
};

J.SALARIO = { medicina: 4.6, direito: 3.6, engenharia: 3.7, contabilidade: 2.8, veterinaria: 3, jornalismo: 2.4, pesca: 1.7, fe: 1.4, atuacao: 1, fotografia: 1.4, internet: 1.6, aposentadoria: 1.3, estudante: .8, musica: 1, artes: 1, procura: .3, enfermagem: 2.9, ensino: 2.5, tecnologia: 3.4, pesquisa: 3, psicologia: 2.8 };
J.receber = (m, p, dia) => { if (!livre(m)) return; m.caixa += (J.SALARIO[p.papel] || 2.3) * (dia ? 1 : .8 + J.pericia(p, 'sairTrabalho') * .5); };
J.pagar = (m, v) => { if (livre(m)) m.caixa -= v; };
J.aperto = m => livre(m) ? lim(1 - m.caixa / (J.bocas(m) * 6), 0, 1) : 0;
function economia(m) {
  if (!livre(m)) return; J.pagar(m, J.bocas(m) * .55); for (const p of m.gente) if (p.vivo && p.idade > 17 && !p.mora && !J.PAPEIS[p.papel].turno) J.receber(m, p, 1); const a = J.aperto(m); if (a > .55) for (const p of m.gente) if (p.vivo && p.idade > 15 && !p.mora) J.tensionar(p, a * 4 * (.6 + p.tr.org));
  if (m.caixa < 0 && m.t - (m.cobrou || -99999) > 1440 * 6) { m.cobrou = m.t; nota(m, 2, 'As contas da casa atrasaram.', []); for (const p of m.gente) if (J.presente(p) && p.idade > 17) { J.tensionar(p, 12); J.sentir(p, 'medo', 10); } } m.caixa = Math.max(m.caixa, -J.bocas(m) * 5);
}
const escolheOficio = (m, p) => { const o = p.e ? J.probabilidades('papel', Object.assign({}, p.e, { idade: p.idade })) : { comercio: 1 }; let s = 0; const l = Object.keys(o).filter(k => J.PAPEIS[k] && ['procura', 'estudante', 'aposentadoria', 'bebe', 'infantil', 'fundamental', 'medio'].indexOf(k) < 0); for (const k of l) s += o[k]; let r = J.rnd(m) * s; for (const k of l) if ((r -= o[k]) <= 0) return k; return l[0] || 'comercio'; };

J.parente = (p, q) => !!(p.pais && p.pais.indexOf(q.id) >= 0 || q.pais && q.pais.indexOf(p.id) >= 0 || p.criadoCom && p.criadoCom[q.id] || q.criadoCom && q.criadoCom[p.id] || p.pais && q.pais && p.pais.some(i => q.pais.indexOf(i) >= 0));
const casalDe = (m, p) => { const q = p.par && J.gente(m, p.par); return q && q.vivo ? q : null; };
Object.assign(J.SOCIAIS, {
  pedirCasamento: { nome: 'pedir em casamento', emoji: '💍', promete: { afeto: 20, proposito: 14 }, sempre: 1, pode: (m, p, q) => p.par !== q.id || p.casado || p.idade < 21 || q.idade < 21 || J.af(p, q) < 58 || J.rel(p, q.id).conf < 25 || m.t - (p.fez.pedirCasamento || -99999) < 4000, motivo: (m, p, q) => ({ v: (J.af(p, q) - 58) * .4 + J.rel(p, q.id).conf * .06 + (p.valor === 'familia' ? 8 : 0) - (1 - p.tr.cor) * 8 - 6, txt: 'quer passar a vida com ' + q.nome }) },
  terminar: { nome: 'terminar', emoji: '💔', promete: {}, sempre: 1, pode: (m, p, q) => p.par !== q.id || J.af(p, q) > 20, motivo: (m, p, q) => ({ v: (20 - J.af(p, q)) * .5 + J.rel(p, q.id).mag * .2 + p.tr.cor * 6 - (p.casado ? 8 : 0) - 6, txt: 'o sentimento por ' + q.nome + ' acabou' }) },
});
J.PEDIDO = {
  pedirCasamento: (m, p, q) => {
    const sim = J.af(q, p) > 46 && J.rel(q, p.id).conf > 8 && J.rnd(m) < .5 + J.af(q, p) * .005; if (!sim) { J.sentir(p, 'tristeza', 24); J.sentir(p, 'vergonha', 14); J.gostar(p, q, -4); nota(m, 3, p.nome + ' pediu ' + q.nome + ' em casamento, e ' + q.nome + ' ainda não quer.', [p, q]); return 'fora'; }
    p.casado = q.casado = 1; for (const x of [[p, q], [q, p]]) { J.sentir(x[0], 'alegria', 55); J.gostar(x[0], x[1], 9); J.confiar(x[0], x[1], 12); J.muda(x[0], 'afeto', 40); marcoDaVida(m, x[0], 'casou com ' + x[1].nome); J.lembrar(m, x[0], x[1], 'casou com ' + x[1].nome, 14); } for (const w of m.gente) if (J.presente(w) && w !== p && w !== q) { J.sentir(w, 'alegria', 6 + Math.max(0, J.af(w, p) + J.af(w, q)) * .12); J.unir(w, 3); } nota(m, 3, p.nome + ' e ' + q.nome + ' se casaram.', [p, q]); return 'beijo';
  },
  terminar: (m, p, q) => { const c = p.casado; J.separar(m, p, q, 'o sentimento acabou', p); J.sentir(p, 'tristeza', 24); J.sentir(p, 'culpa', 16 * p.tr.gen); J.sentir(q, 'tristeza', 20 + Math.max(0, J.af(q, p)) * .6); J.tensionar(q, 14); J.magoar(q, p, 26); for (const x of [[p, q], [q, p]]) { marcoDaVida(m, x[0], 'separou de ' + x[1].nome); J.rel(x[0], x[1].id).fora = 1; J.rel(x[0], x[1].id).cd = m.t + 400; } for (const k of m.gente) if (k.vivo && k.idade < 18 && (k.resp === p.id || k.resp === q.id)) { J.sentir(k, 'tristeza', 26); J.sentir(k, 'medo', 12); } nota(m, 3, p.nome + (c ? ' e ' + q.nome + ' se separaram.' : ' terminou com ' + q.nome + '.'), [p, q]); return 'fora'; },
};
const herdar = (m, d, pais) => { const e = d.e; if (!e) return; const pega = k => { const v = J.um(m, pais.filter(x => x.e)).e[k]; if (v != null) e[k] = v; }, mistura = (k, r) => { let s = 0, n = 0; for (const x of pais) if (x.e) { s += x.e[k]; n++; } e[k] = Math.round(lim(s / n + (J.rnd(m) + J.rnd(m) - 1) * r, 0, 1) * 1000) / 1000; }; if (!pais.some(x => x.e)) return; mistura('pele', .12); mistura('subtom', .12); mistura('corCab', .14); mistura('curio', .3); for (const k of ['ext', 'gen', 'org', 'cor', 'est']) { mistura(k, .4); d.tr[k] = e[k]; } for (const k of ['textura', 'ruivo', 'nariz', 'labio', 'olho', 'sobr', 'criacao']) pega(k); d.curio = e.curio; d.criacao = e.criacao = e.criacao === 'estrangeiro' ? 'capital' : e.criacao; d.vis = J.visualDe(e); };
J.chegar = (m, fixo, pais, laco) => {
  const nomes = m.gente.map(q => q.nome); let d = null; for (let k = 0; k < 14; k++) { d = J.novaPessoa(() => J.rnd(m), pais.length ? [{ nome: pais[0].nome, idade: pais[0].idade, e: pais[0].e, uid: 1, filhos: pais[0].filhos }] : [], fixo); if (nomes.indexOf(d.nome) < 0) break; }
  if (laco === 'filho') herdar(m, d, pais); if (pais.length && fixo.idade < 18) d.sobrenome = pais[0].sobrenome; d.laco = laco || ''; if (laco === 'filho') d.anos = 0; const p = J.novoMembro(m, d, pais); if (p && fixo.idade < 18) for (const x of pais) x.filhos++; return p;
};
function amores(m, p) {
  const q = casalDe(m, p), ano = t => J.rnd(m) < 1 - Math.exp(-t * m.din.vida / 365), cheio = J.vivos(m).filter(x => !x.mora).length > 13;
  if (!livre(m) || p.idade < 20 || p.fora) return;
  if (!q && !cheio && p.idade < 82 && p.coracao !== 'fechado' && ano((p.coracao === 'procura' ? .16 : .06) * (.5 + p.tr.ext) * (p.idade > 55 ? .4 : 1) * (p.perdas.some(x => x.par) ? .3 : 1))) {
    const i = Math.round(lim(p.idade + J.entre(m, -5, 6), Math.max(20, p.idade / 2 + 8), Math.min(90, (p.idade - 7) * 2))), n = p.atrai === 'ninguem' ? null : J.chegar(m, Object.assign({ idade: i, atrai: p.atrai && p.atrai !== '-' ? p.atrai : 'ambos' }, p.atrai === 'outro' && p.apres !== 't' ? { apres: p.apres === 'a' ? 'b' : 'a' } : p.atrai === 'mesmo' ? { apres: p.apres } : {}), [], ''); if (!n) return; if (!J.podeNamorar(p, n)) return; J.unirPar(m, p, n); for (const x of [[p, n], [n, p]]) { J.rel(x[0], x[1].id).af = J.entre(m, 52, 74); J.rel(x[0], x[1].id).conf = 44; J.sentir(x[0], 'alegria', 40); marcoDaVida(m, x[0], 'foi morar com ' + x[1].nome); } nota(m, 3, p.nome + ' trouxe ' + n.nome + ' para morar junto.', [p, n]); return;
  }
  if (q && p.id < q.id && !cheio && !p.gravidez && !q.gravidez && p.idade > 26 && p.idade < 58 && J.af(p, q) > 50 && J.af(q, p) > 50 && ano((p.sonho === 'familia' || q.sonho === 'familia' ? .12 : .02) * (p.gesta || q.gesta ? .5 : 1.6) * (1 - J.aperto(m)))) { const k = J.chegar(m, { idade: J.rnd(m) * 8 | 0 }, [p, q], 'criacao'); if (k) { for (const x of [p, q]) { J.sentir(x, 'alegria', 50); J.muda(x, 'proposito', 40); marcoDaVida(m, x, 'adotou ' + k.nome); } nota(m, 3, p.nome + ' e ' + q.nome + ' adotaram ' + k.nome + '.', [p, q, k]); } }
}
function casa(m, p) {
  if (!livre(m) || !J.alcancaRua(m, p)) return; const ano = t => J.rnd(m) < 1 - Math.exp(-t * m.din.vida / 365);
  if (!p.mora && p.pais && p.pais.some(i => { const q = J.gente(m, i); return q.vivo && !q.mora; }) && p.idade > 19 && !p.gravidez && !m.gente.some(k => k.vivo && k.idade < 18 && k.resp === p.id) && !J.soComigo(m, p) && m.gente.filter(q => q.vivo && !q.mora && q.idade > 17).length > 1 && ano((J.PAPEIS[p.papel].turno && p.papel !== 'estudante' ? .28 : .08) * (p.valor === 'liberdade' ? 1.8 : 1) * (1.3 - J.af(p, J.gente(m, p.pais[0])) * .006))) {
    p.mora = 1; const q = casalDe(m, p); nota(m, 3, p.nome + ' saiu de casa para viver a própria vida.', [p]); marcoDaVida(m, p, 'saiu de casa'); for (const i of p.pais) { const r = J.gente(m, i); if (r.vivo) { J.sentir(r, 'tristeza', 20 + Math.max(0, J.af(r, p)) * .25); J.lembrar(m, r, p, p.nome + ' saiu de casa', -5); } } sair(m, p); if (q) { q.mora = 1; sair(m, q); }
  }
}
const sair = (m, p) => { if (p.carrega) J.descer(m, p); J.largar(m, p); for (const id in m.dono) if (m.dono[id] === p.id) delete m.dono[id]; p.canto = -1; p.fora = { ate: m.t + Math.round(J.entre(m, 3, 9) * 1440), ger: 'morando em outra casa', emoji: '🏠', mora: 1 }; p.alvo = -1; };
J.visita = (m, p) => {
  if (J.hora(m) < 9 || J.hora(m) > 19) return false; for (const n in p.nec) p.nec[n].nivel = Math.max(p.nec[n].nivel, 66); for (const e in p.emo) p.emo[e] *= .4; p.visitaAte = m.t + Math.round(J.entre(m, 180, 420)); nota(m, 1, p.nome + ' veio visitar.', [p]); for (const q of m.gente) if (J.presente(q) && q !== p && J.af(q, p) > 25) { J.sentir(q, 'alegria', J.af(q, p) * .3); J.muda(q, 'afeto', 14); } return true;
};
J.irEmbora = (m, p) => { if (!p.mora || !p.visitaAte || m.t < p.visitaAte || p.fora || p.conversa || J.dormindo(p)) return false; p.visitaAte = 0; nota(m, 0, p.nome + ' se despediu e foi para casa.', [p]); sair(m, p); return true; };

Object.assign(J.MALES, { colica: { nome: 'cólica', da: { dor: 1 }, dura: [500, 2600], forca: [16, 58], risco: (m, p) => p.gesta && !p.gravidez && p.idade > 11 && p.idade < 51 && (J.dia(m) + p.id * 5) % 28 < 2 ? .06 : 0 } });
const CRONICAS = { pressao: [38, .012], costas: [30, .012], joelho: [45, .012], diabetes: [40, .007], insonia: [30, .006] };
function corpoNosAnos(m, p) {
  const ano = t => J.rnd(m) < 1 - Math.exp(-t * m.din.vida / 365), i = p.idade; p.preparo = lim(p.preparo - .004 * Math.sqrt(m.din.vida), .05, 1); p.peso = lim(p.peso * .995 + (p.refeicoes > 3 ? .012 : 0) - p.preparo * .004, -1, 1);
  if (p.condicao === 'nenhuma' && i > 29) for (const c in CRONICAS) if (i >= CRONICAS[c][0] && ano(CRONICAS[c][1] * (1.35 - p.preparo * .7) * (1 + p.estresse * .005) * (1 + (i - 40) * .015))) { p.condicao = c; if (p.e) p.e.condicao = c; const H = J.CONDICOES[c]; for (const k in H.gostos || {}) p.gostos[k] = (p.gostos[k] || 1) * H.gostos[k]; nota(m, 2, p.nome + ' passou a conviver com ' + H.nome + '.', [p]); marcoDaVida(m, p, 'descobriu que tem ' + H.nome); break; }
  if (i > 72 && !p.esquece && ano(.008 * Math.exp((i - 72) * .1))) { p.esquece = .08; nota(m, 2, p.nome + ' tem esquecido as coisas.', [p]); } if (p.esquece) p.esquece = lim(p.esquece + .06 * m.din.vida / 365, 0, .75); if (p.esquece > .3 && J.rnd(m) < p.esquece * .3) { J.sentir(p, 'medo', 12); const q = m.gente.filter(x => x !== p && J.presente(x)); if (q.length) { const x = J.um(m, q); nota(m, 1, p.nome + ' confundiu ' + x.nome + ' com outra pessoa.', [p, x]); if (J.af(x, p) > 30) J.sentir(x, 'tristeza', 16); } }
  if (p.gesta && i > 45 && i < 55 && J.rnd(m) < .5) p.efeitos.push({ s: 'calor', v: 58, ate: m.t + 25, de: 'fase' });
  for (const k in p.cre) if (J.rnd(m) > J.memoriaDe(p) + .12) delete p.cre[k];
  if (i > 17 && ano(.00006 * Math.exp(i * .088) * (1.7 - p.saude * .007) * (p.condicao !== 'nenhuma' && i > 50 ? 1.25 : 1)) && (m.din.vida > 1 || m.din.mortes) && m.gente.some(q => q !== p && q.vivo && q.idade > 17 && !q.mora) && (!p.fora || p.fora.mora)) J.morrer(m, p, i > 74 ? 'à idade' : 'a um mal súbito');
}
function carreira(m, p) {
  if (!livre(m) || p.idade < 18) return; const ano = t => J.rnd(m) < 1 - Math.exp(-t * m.din.vida / 365), P = J.PAPEIS[p.papel];
  if (p.papel === 'estudante' && p.idade > 21 && ano(.3) || p.papel === 'procura' && p.idade < 70 && ano(1.4 * (.5 + p.tr.org))) { const antes = p.papel; trocarPapel(p, escolheOficio(m, p)); nota(m, 2, p.nome + (antes === 'estudante' ? ' terminou os estudos e começou a trabalhar com ' : ' conseguiu trabalho com ') + J.PAPEIS[p.papel].nome.toLowerCase() + '.', [p]); J.sentir(p, 'alegria', 30); J.muda(p, 'proposito', 30); marcoDaVida(m, p, 'começou a trabalhar com ' + J.PAPEIS[p.papel].nome.toLowerCase()); }
  else if (P.turno && p.papel !== 'estudante') {
    if (p.idade > 57 && ano((p.idade - 57) * .05)) { trocarPapel(p, 'aposentadoria'); nota(m, 3, p.nome + ' se aposentou.', [p]); marcoDaVida(m, p, 'se aposentou'); J.sentir(p, 'alegria', 24); J.muda(p, 'proposito', -20); p.nec.proposito.p0 *= 1.1; }
    else if (ano(.05 * (1.5 - p.tr.org) * (1 - J.pericia(p, 'sairTrabalho') * .6))) { trocarPapel(p, 'procura'); nota(m, 2, p.nome + ' perdeu o emprego.', [p]); marcoDaVida(m, p, 'perdeu o emprego'); J.sentir(p, 'tristeza', 32); J.sentir(p, 'vergonha', 20); J.tensionar(p, 26); }
    else if (p.inquieto > .4 && ano(.8)) { p.inquieto = 0; const n = escolheOficio(m, p); if (n !== p.papel) { trocarPapel(p, n); nota(m, 3, p.nome + ' largou tudo e recomeçou: agora trabalha com ' + J.PAPEIS[n].nome.toLowerCase() + '.', [p]); marcoDaVida(m, p, 'mudou de profissão'); p.esperanca = lim(p.esperanca + 20, 0, 100); } }
  }
  if (p.sonho && !p.realizou && J.SONHOS[p.sonho] && ano(.03 * (.4 + p.tr.org) * (.4 + p.nec.proposito.nivel / 80) * (1 - J.aperto(m)))) { p.realizou = p.sonho; nota(m, 3, p.nome + ' realizou um sonho antigo: ' + J.SONHOS[p.sonho] + '.', [p]); marcoDaVida(m, p, 'realizou o sonho de ' + J.SONHOS[p.sonho]); J.sentir(p, 'alegria', 60); p.inquieto = 0; J.muda(p, 'proposito', 50); }
}

J.vidaNova = (p, d) => { p.e = d.e ? Object.assign({}, d.e) : null; p.anos = p.anos0 = p.idade + (d.anos != null ? d.anos : hash(p, 3) * .98); p.idade0 = p.idade; p.preparo = lim(.55 - Math.max(0, p.idade - 40) * .006 + (p.gostos.exercitar || 1) * .1, .05, 1); p.peso = 0; p.esquece = 0; p.inquieto = 0; p.estimulo = 0; p.domina = {}; for (const s of PASSOS) if (p.anos > s[1] + .1) p.domina[s[0]] = 1; p.vezes = {}; p.marcos = []; p.casado = 0; p.pais = null; p.mora = 0; };
J.passarVida = m => {
  if (m.t % 1440 === 360) economia(m); if (m.t % 1440 !== 1020) return; const V = m.din.vida || 1;
  for (const p of m.gente.slice()) { if (!p.vivo) continue; p.anos += V / 365.25; while (p.idade < Math.floor(p.anos)) aniversario(m, p); p.senteIdade = SENTE(p.idade) / SENTE(p.idade0); desenvolver(m, p); corpoNosAnos(m, p); if (!p.vivo) continue; carreira(m, p); amores(m, p); casa(m, p); }
};
J.herdarDe = (m, p) => {
  const q = m.gente.filter(x => x !== p && x.vivo && x.idade > 7).sort((a, b) => J.af(b, p) - J.af(a, p))[0]; if (!q || J.af(q, p) < 20) return; for (const k of m.coisas) if (k.dono === p.id) { k.dono = q.id; if (!k.com) q.cre[k.id] = k.c; }
  let b = '', bf = .45; for (const id in p.costume) if (J.ACOES[id] && J.podeIdade(q, id) && p.costume[id].f > bf && !(q.costume[id] && q.costume[id].f > .3) && !/^sair|dormir|banheiro/.test(id)) { bf = p.costume[id].f; b = id; } if (b) { q.costume[b] = { h: p.costume[b].h, f: .45 }; nota(m, 1, q.nome + ' passou a ' + J.ACOES[b].nome + ' no horário em que ' + p.nome + ' fazia isso.', [q, p]); } if (q.par === p.id || p.casado) q.coracao = q.idade > 25 ? 'viuvez' : q.coracao;
};
})(MLS);
