(function (J) {
'use strict';
const lim = J.lim, SUOR = { exercitar: 3.4, horta: 1.5, limpar: 1, nadar: 0, montarCama: .6, brincar: 1.2, brincarNo: 1.2, explorar: 2, consertar: 1.2, cozinhar: .6, desmontar: 1.6 };
const FICCAO = { corte: { nome: 'corte', da: { dor: .8 }, dura: [1400, 4000], forca: [24, 60], cura: 3, por: 1 }, queimadura: { nome: 'queimadura', da: { dor: 1 }, dura: [1800, 5200], forca: [30, 66], cura: 3, por: 1 }, torcao: { nome: 'torção', da: { dor: 1 }, dura: [2600, 9000], forca: [36, 70], cura: 4, manca: 1 }, ralado: { nome: 'joelho ralado', da: { dor: 1 }, dura: [300, 1300], forca: [18, 42], cura: 1, por: 1 } };
Object.assign(J.MALES, FICCAO);
J.PERIGO = { cozinhar: ['corte', .006, 'queimadura', .005], consertar: ['corte', .012, 'queimadura', .004], montarFogo: ['queimadura', .02], montarCama: ['corte', .003], montarBacia: ['corte', .01], montarLatrina: ['torcao', .008], desmontar: ['corte', .012], exercitar: ['torcao', .009], horta: ['corte', .004], jogarJunto: ['torcao', .002], brincar: ['ralado', .012], brincarNo: ['ralado', .025, 'torcao', .002], explorar: ['torcao', .05, 'corte', .05], colher: ['torcao', .006, 'corte', .004], criar: ['corte', .004], limpar: ['torcao', .002], nadar: ['torcao', .003] };

J.prepararCorpo = m => {
  const nat = m.mapa.salas.some(s => J.BLOCOS[s.tipo].natural), h = Math.abs(Math.imul(m.semente ^ 0x51ed27, 0x9E3779B1)) % 1000 / 1000;  const neve = J.climaDe(m) === 'neve'; m.clima = { base: neve ? 7 + h * 5 : nat ? 23 + h * 5 : 15 + h * 13, amp: 3 + (h * 7 % 1) * (neve ? 2 : 4), iso: neve ? .34 : .72 }; m.coisas = []; m.nCoisa = 0; m.junto = {}; m.remedios = m.din.saida === 'livre' ? 999 : 2 + 3 * (m.mapa.classes.kit || []).length;
};
J.corpoNovo = (p, d) => {
  p.corpo = {}; for (const s in J.SENSA) p.corpo[s] = 0; p.males = []; p.efeitos = []; p.imune = {}; p.exp = {}; p.viu = {}; p.cre = {}; p.aberto = {}; p.segue = {}; p.antesFez = ''; p.antesFezT = -9999; p.cuidei = {}; p.pedi = {}; p.sei = {}; p.espero = null; p.prevenido = 0; p.preparou = {}; p.perdas = []; p.marcado = null;
  const ap = d.e && d.e.apres; p.gesta = d.gesta != null ? d.gesta : ap === 'a' ? 1 : ap === 'b' ? 0 : Math.abs(Math.imul(p.id * 7919 ^ (d.nome || '').length * 104729, 0x5bd1e995)) % 2; p.gravidez = p.idade >= 18 && d.gravida ? { sem: d.gravida, com: 0, soube: 1 } : null;
};
J.temperatura = (m, c) => {
  const s = m.mapa.salas[m.mapa.salaDe[c]], B = s && J.BLOCOS[s.tipo], ar = B && (B.ar || B.natural); let t = m.clima.base + m.clima.amp * Math.cos((J.hora(m) - 14.5) / 12 * Math.PI) * (ar ? 1 : .45); if (!ar) { const k = J.arejado(m, s); const iso = m.clima.iso || .72; t = t * (iso + .2 * k) + 22 * (1 - iso - .2 * k) + (s && s.quente || 0) * (1 - .6 * k) - (m.ceu && m.ceu.k === 'vento' ? 2 * k : 0); } else if (m.choveu && m.t - m.choveu < 90 && !m.ceu) t -= 4; if (m.ceu) t += m.ceu.dT * (ar ? 1 : .7 * (m.clima.iso || .72));
  if (t < 21 && s) for (const o of m.mapa.classes.calor || []) if (o.sala === s.id && J.dist(m.mapa, o.c, c) < 5) { t += 5; break; } return t;
};
const noEscuro = m => !m.luz && (J.hora(m) > 18.5 || J.hora(m) < 5.8);

J.adoecer = (m, p, t, calado) => {
  const D = J.MALES[t]; if (p.males.some(x => x.t === t) || p.males.length > 2 || (p.imune[t] || 0) > m.t) return null;
  const x = { t, f: J.entre(m, D.forca[0], D.forca[1]), ini: m.t, fim: m.t + Math.round(J.entre(m, D.dura[0], D.dura[1])), d: 0 }; p.males.push(x);
  if (!calado) J.contar(m, x.f > 58 || D.manca ? 2 : 1, p.nome + (FICCAO[t] ? { corte: ' se cortou.', queimadura: ' se queimou.', torcao: ' torceu o pé.', ralado: ' caiu e ralou o joelho.' }[t] : ' acordou o corpo com ' + D.nome + '.').replace('acordou o corpo com', J.dormindo(p) ? 'acordou com' : 'está com'), [p]); return x;
};
J.tratarMales = (m, p, por) => { let n = 0; for (const x of p.males) { const D = J.MALES[x.t]; if (!D.cura || (D.por && !por)) continue; x.d++; x.fim -= (x.fim - m.t) * .5 / Math.max(1, D.cura - x.d + 1); n++; } if (p.doente) { p.doente.tratado = 1; p.doente.ate -= 200; n++; } if (p.ferido && por) { p.ferido.tratado = 1; n++; } return n; };
J.arriscar = (m, p, id) => { const R = J.PERIGO[id]; if (!R) return; const k = (1 + (p.nec.energia.nivel < 25 ? 1.2 : 0) + (noEscuro(m) ? 1 : 0) + p.estresse * .008 + p.corpo.dor * .01 + (p.idade > 65 || p.idade < 8 ? .8 : 0)) * (1 - J.lim((p.costume[id] ? p.costume[id].f : 0) * .5, 0, .5)); for (let i = 0; i < R.length; i += 2) if (J.rnd(m) < R[i + 1] * k * (1 - .65 * (p.acao && p.acao.prot || 0))) { const x = J.adoecer(m, p, R[i]); if (x) { J.sentir(p, 'medo', 8); J.balao(m, p, '😣', 4); if (p.idade < 10) J.sentir(p, 'tristeza', 30); } return; } };

J.sentirCorpo = (m, p) => {
  if ((m.t + p.id) % 5) return; const C = p.corpo, A = {}, dorme = J.dormindo(p), a = p.acao, faz = a && a.fase === 'fazendo' ? J.ACOES[a.id] : null; for (const s in J.SENSA) A[s] = 0;
  if (p.males.length) p.males = p.males.filter(x => { if (m.t < x.fim) return true; const D = J.MALES[x.t]; if (D.cura > 4 && x.d && x.d < D.cura * .7 && !x.volta && J.rnd(m) < .4) { x.volta = 1; x.ini = m.t; x.fim = m.t + 1500; x.f *= .75; J.contar(m, 1, 'A ' + D.nome.replace(/^infecção/, 'infecção') + ' de ' + p.nome + ' voltou: o tratamento ficou pela metade.', [p]); return true; } p.imune[x.t] = m.t + (D.pega ? 28000 : 700); if (x.f > 50) J.contar(m, 0, p.nome + ' melhorou.', [p]); return false; });
  for (const x of p.males) { const D = J.MALES[x.t], g = (m.t - x.ini) / (x.fim - x.ini), k = Math.min(1, g * 7 + .25) * Math.min(1, (1 - g) * 3); for (const s in D.da) A[s] += x.f * D.da[s] * k; }
  if (p.doente) { A.febre += p.doente.tratado ? 38 : 64; A.dor += 20; } if (p.ferido) A.dor += p.ferido.tratado ? 28 : 56;
  if (p.gravidez) gestacao(m, p, A);
  if (!p.fora) {
    const T = J.temperatura(m, p.c), ar = J.arLivre(m, p.c), chove = ar && m.choveu && m.t - m.choveu < 90, fr = p.idade > 69 || p.idade < 4 ? 1.3 : 1;
    const veste = dorme ? 0 : J.agasalho(m, p), abafa = dorme ? 0 : J.abafa(m, p); A.frio = Math.max(0, 18 - T - veste * .75) * 8.5 * fr * (dorme ? 1.15 : faz && faz.esforco ? .4 : 1) + (chove && !((p.agua || 0) < 20) ? 14 : 0) + J.arrepio(m, p, T); A.calor = Math.max(0, T + abafa * .5 - 27) * 10 * fr + (faz && faz.esforco && T > 23 ? 12 : 0); if (!dorme && noEscuro(m)) A.escuro = p.medo === 'escuro' ? 78 : 46; else if (!dorme && !m.luz && J.semClaridade(m, J.sala(m, p))) A.escuro = p.medo === 'escuro' ? 60 : 24;
    const g = faz ? SUOR[a.id] != null ? SUOR[a.id] : faz.suor || (faz.esforco ? .5 : 0) : 0, v = g * 5 * (p.idade > 12 ? 1 : .5) + (p.efeitos.some(e => e.q === 'molhado') ? 0 : Math.max(0, T - 27) * 1.2); C.suor = lim(C.suor + (v > 1 ? v : -2.2), 0, 100); if (C.suor > 35) J.muda(p, 'higiene', -(C.suor - 35) * .014); if (g > 1) J.muda(p, 'sede', -g * .5);
    for (const k of m.coisas) { const D = J.COISAS[k.t]; if (!D.resta || (k.com ? k.com !== p.id : J.dist(m.mapa, k.c, p.c) > 1 || k.dono !== p.id && !dorme)) continue; for (const s in D.muda) if (A[s] != null) A[s] = Math.max(0, A[s] + D.muda[s]); else if (D.muda[s] < 0 && p.emo[s] != null) p.emo[s] = Math.max(0, p.emo[s] + D.muda[s] * .1); }
    const lei = dorme && a.obj && m.mapa.objs[a.obj - 1]; if (lei && lei.cl.indexOf('cama') >= 0) A.frio = Math.max(0, A.frio - 42); if (dorme && p.canto >= 0) A.frio += 6;
  }
  if (p.efeitos.length) { p.efeitos = p.efeitos.filter(e => e.ate > m.t); for (const e of p.efeitos) if (A[e.s] != null) A[e.s] = Math.max(0, A[e.s] + e.v); }
  let peso = 0; for (const s in J.SENSA) { if (s !== 'suor') C[s] = lim(C[s] + (A[s] - C[s]) * .3, 0, 100); if (s !== 'escuro') peso += C[s] * C[s] * 1e-4 * J.SENSA[s].peso; }
  if (peso > .02) { J.muda(p, 'sossego', -peso * (dorme ? .4 : 1.1)); J.tensionar(p, peso * .5); if (!dorme) p.nec.energia.nivel = Math.max(0, p.nec.energia.nivel - peso * .12); if (C.febre > 40) J.muda(p, 'sede', -.5); if (C.enjoo > 40) J.muda(p, 'fome', .5); }
  if (C.febre > 72 && m.din.mortes) p.saude = Math.max(p.idade < 18 ? 12 : 0, p.saude - .05);
  if ((m.t + p.id * 5) % 60 === 0 && p.idade > 0) hora(m, p);
};
function hora(m, p) {
  const k = m.din.imprevistos == null ? 1 : .5 + m.din.imprevistos * .5; for (const t in J.MALES) { const D = J.MALES[t]; if (D.risco && !p.fora && J.rnd(m) < D.risco(m, p) * k) { J.adoecer(m, p, t); return; } if (D.pega && !p.fora) for (const q of m.gente) if (q !== p && J.presente(q) && q.males.some(x => x.t === t) && m.mapa.salaDe[q.c] === m.mapa.salaDe[p.c] && J.dist(m.mapa, p.c, q.c) < 4 && J.rnd(m) < D.pega) { J.adoecer(m, p, t); return; } }
  for (const x of p.perdas) { const d = (m.t - x.t) / 1440 * Math.sqrt(m.din.vida || 1), f = x.v * Math.exp(-d / 14); if (f > 4 && J.rnd(m) < .16) J.sentir(p, 'tristeza', f * .5); } if (p.perdas.length && m.t - p.perdas[0].t > 1440 * 60) p.perdas.shift();
}
J.ardor = (p, s) => { const v = p.corpo[s] / 100; return v * Math.sqrt(v) * J.SENSA[s].peso; };

const PRAZO = [[8, 'desconfia que está esperando um bebê'], [20, 'já sente o bebê mexer'], [36, 'está na reta final da gravidez']];
function gestacao(m, p, A) {
  const g = p.gravidez, antes = g.sem; g.sem += 5 / 10080 * (m.din.vida || 1); for (const x of PRAZO) if (antes < x[0] && g.sem >= x[0]) { const q = g.com && J.gente(m, g.com); if (!g.soube) { g.soube = 1; J.sentir(p, 'alegria', 30); J.sentir(p, 'medo', 14); if (q && q.vivo) { J.sentir(q, 'alegria', 34); J.gostar(q, p, 6); J.gostar(p, q, 6); } } J.contar(m, 3, p.nome + ' ' + x[1] + '.', q ? [p, q] : [p]); }
  const s = g.sem; if (s > 5 && s < 15) A.enjoo += 34 + 16 * Math.cos((J.hora(m) - 8) / 12 * Math.PI); if (s > 24) { A.dor += (s - 24) * 1.4; A.calor += 5; } J.muda(p, 'fome', -.06 - s * .002); J.muda(p, 'banheiro', -s * .008); p.nec.energia.nivel = Math.max(0, p.nec.energia.nivel - .02 - s * .0006);
  if (!g.parto && s > 37 && J.rnd(m) < .004 * (m.din.vida || 1) * (s > 40.5 ? 5 : 1)) { g.parto = m.t + Math.round(J.entre(m, 180, 560)); J.contar(m, 3, p.nome + ' entrou em trabalho de parto.', [p]); J.sentir(p, 'medo', 26); if (p.acao && !p.fora) J.largar(m, p); for (const q of m.gente) if (J.presente(q) && q !== p) J.sentir(q, 'medo', 6); }
  if (g.parto) { A.dor += 40 + 44 * (1 - Math.max(0, g.parto - m.t) / 560); if (m.t >= g.parto) nascer(m, p); }
}
function nascer(m, p) {
  const g = p.gravidez, pai = g.com ? J.gente(m, g.com) : null, junto = m.gente.filter(q => q !== p && q.idade > 13 && J.acordado(q) && J.dist(m.mapa, q.c, p.c) < 6).sort((a, b) => (J.jeito(b) === 'cura' ? 50 : 0) + J.af(b, p) - (J.jeito(a) === 'cura' ? 50 : 0) - J.af(a, p))[0]; p.gravidez = null;
  const b = J.chegar(m, { idade: 0 }, pai && pai.vivo ? [p, pai] : [p], 'filho'); if (!b) return; const cuida = junto ? J.jeito(junto) === 'cura' ? 6 : 12 : 24; p.saude = lim(p.saude - cuida, 12, 100); p.nec.energia.nivel = Math.min(p.nec.energia.nivel, 16); p.males.push({ t: 'costas', f: 44, ini: m.t, fim: m.t + 5000, d: 0 });
  for (const q of [p, pai]) if (q && q.vivo) { J.sentir(q, 'alegria', 70); J.muda(q, 'proposito', 50); J.muda(q, 'afeto', 40); J.lembrar(m, q, b, 'viu ' + b.nome + ' nascer', 14); } if (junto) { J.gostar(p, junto, 12); J.confiar(p, junto, 18); J.ajudou(junto, 9); J.feito(junto, 'parto'); } for (const q of m.gente) if (J.presente(q) && q !== p) { J.sentir(q, 'alegria', 22); J.unir(q, 7); q.esperanca = lim(q.esperanca + 9, 0, 100); }
  J.contar(m, 3, 'Nasceu ' + b.nome + ', de ' + p.nome + (pai ? ' e ' + pai.nome : '') + (junto && junto !== pai ? '. ' + junto.nome + ' ajudou no parto.' : '.'), [p, b].concat(pai ? [pai] : []));
}
J.enlutar = (m, p) => { for (const q of m.gente) if (q !== p && q.vivo) { const v = 14 + Math.max(0, J.af(q, p)) * .8 + (q.resp === p.id || q.viuvo === p.id ? 30 : 0); q.perdas.push({ id: p.id, t: m.t, v, par: q.viuvo === p.id ? 1 : 0 }); } };
})(MLS);
