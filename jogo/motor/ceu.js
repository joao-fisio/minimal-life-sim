(function (J) {
'use strict';
const lim = J.lim;
J.CEUS = {
  sol: { nome: 'sol', t: 1.5, escuro: 0, dura: [4, 14] }, calor: { nome: 'calor forte', t: 5, escuro: 0, dura: [4, 12] }, nublado: { nome: 'céu fechado', t: -1, escuro: .12, dura: [3, 10] }, garoa: { nome: 'garoa', t: -2.5, escuro: .16, dura: [2, 7], molha: .4 },
  chuva: { nome: 'chuva', t: -4, escuro: .22, dura: [2, 8], molha: 1 }, temporal: { nome: 'temporal', t: -5.5, escuro: .34, dura: [1, 3], molha: 2 }, vento: { nome: 'ventania', t: -2.5, escuro: .05, dura: [2, 6] }, neblina: { nome: 'neblina', t: -2, escuro: .12, dura: [2, 5] }, frio: { nome: 'frio', t: -8.5, escuro: .06, dura: [6, 18] },
  neve: { nome: 'neve', t: -5, escuro: .1, dura: [3, 11] }, nevasca: { nome: 'nevasca', t: -10, escuro: .26, dura: [1, 4] },
};
const LUGAR = {
  cidade: { sol: [6, 7, 5, 7], calor: [5, 1, 0, 2], nublado: [3, 4, 4, 3], garoa: [1, 2, 2, 2], chuva: [3, 2, 1.5, 3], temporal: [2.4, .6, .3, 1.4], vento: [.6, 1.4, 1.2, 1], neblina: [0, .8, 1.4, .3], frio: [0, 1.4, 5, .4] },
  praia: { sol: [8, 7, 6, 7], calor: [6, 3, 1, 3], nublado: [2, 3, 3, 2.5], garoa: [1, 1, 1.4, 1], chuva: [2.4, 2, 2, 2], temporal: [2, 1, .8, 1.2], vento: [1.6, 2, 2.4, 2], neblina: [0, .3, .6, .2], frio: [0, 0, .6, 0] },
  mata: { sol: [5, 5, 5, 5], calor: [4, 1.5, .3, 2], nublado: [3, 3, 3, 3], garoa: [2, 2, 2, 2], chuva: [4, 2.4, 1.6, 3], temporal: [2.4, 1, .5, 1.6], vento: [.7, 1, 1, 1], neblina: [.7, 1.6, 2, 1], frio: [0, 1, 3, .4] },
  deserto: { sol: [7, 8, 7, 8], calor: [8, 5, 2, 5], nublado: [.6, 1, 1.4, 1], garoa: [0, .1, .2, .1], chuva: [.1, .2, .3, .1], temporal: [.15, .1, .1, .1], vento: [2, 2, 2.4, 2.4], neblina: [0, .1, .4, .1], frio: [0, .6, 2.4, .5] },
  neve: { sol: [5, 4, 3, 4], calor: [0, 0, 0, 0], nublado: [4, 4, 4, 4], garoa: [.6, .4, .1, .5], chuva: [.6, .3, 0, .4], temporal: [.2, .1, 0, .1], vento: [2, 2.6, 3, 2.4], neblina: [1, 1.4, 1.6, 1.2], frio: [2, 4, 5, 3], neve: [2, 6, 9, 5], nevasca: [.1, .8, 2.4, .8] },
};
LUGAR.marte = { sol: [8, 8, 7, 8], frio: [3, 4, 6, 4], vento: [2, 2, 2.4, 2] };
const meios = new WeakMap(), meioDe = m => { if (m.din.meio != null) return m.din.meio; const b = (m.planta && m.planta.blocos || []).filter(Boolean), n = re => b.filter(x => re.test(x)).length; return n(/^salaTorpedos$/) ? 'fundo' : n(/Nave$|^ponteComando$/) > 1 ? m.din.lugar === 'deserto' ? 'marte' : 'espaco' : n(/^cabineAviao$/) * 2 >= b.length ? 'nuvens' : n(/^(mina|tunel|metro|caverna)$/) > 1 && !b.some(x => J.BLOCOS[x].ar || J.BLOCOS[x].natural && !/^(caverna|nascente)$/.test(x)) ? 'subsolo' : ''; };
J.meio = m => { if (!m.planta) return ''; let q = meios.get(m.planta); if (q == null) meios.set(m.planta, q = meioDe(m)); return q; };
J.semCeu = m => /^(espaco|fundo|nuvens|subsolo)$/.test(J.meio(m)); const tabela = m => LUGAR[J.meio(m) === 'marte' ? 'marte' : m.ceu.lugar];
J.ESTACOES = ['verão', 'outono', 'inverno', 'primavera'];
const climaDe = m => { const b = (m.planta.blocos || []).filter(Boolean), n = re => b.filter(x => re.test(x)).length; return n(/neve/) ? 'neve' : n(/deserto/) ? 'deserto' : n(/praia|coqueiral|conves/) ? 'praia' : n(/mata|clareira|encosta|nascente|caverna|fazenda|pasto/) ? 'mata' : 'cidade'; };
J.climaDe = m => m.din.lugar || climaDe(m);
J.estacao = m => { if (m.din.estacao >= 0) return m.din.estacao; const E = m.ceu ? m.ceu.e0 : 0; return Math.floor(E + (m.t - m.ini) / 1440 * (m.din.vida || 1) / 91) % 4; };
const PUXA = { cidade: [1.5, 0, -5, 0], praia: [1, 0, -3, 0], mata: [1, -.5, -4.5, 0], deserto: [2, 0, -5, 0], neve: [3, 0, -4, 0] }, daEstacao = m => (PUXA[m.ceu.lugar] || PUXA.cidade)[J.estacao(m)] || 0;
J.chovendo = m => !!(m.ceu && J.CEUS[m.ceu.k].molha && !J.semCeu(m));
const ceuAberto = m => m.temAr != null ? m.temAr : (m.temAr = m.mapa.salas.some(s => J.BLOCOS[s.tipo].ar || J.BLOCOS[s.tipo].natural) ? 1 : 0);
J.prepararCeu = m => { const h = Math.abs(Math.imul(m.semente ^ 0x2f6b13, 0x9E3779B1)); m.ceu = { k: 'sol', ate: 0, e0: h % 400 / 100, dT: 0, lugar: J.climaDe(m) }; m.ceu.k = J.semCeu(m) ? 'sol' : m.din.tempo || sorteio(m, ''); m.ceu.dT = J.CEUS[m.ceu.k].t + daEstacao(m); m.ceu.manto = m.ceu.lugar === 'neve' ? .5 : 0; m.ceu.ate = m.t + 180 + h % 300; };
function sorteio(m, antes) {
  const L = tabela(m), e = J.estacao(m), h = J.hora(m), noite = h < 6 || h > 18.5, w = {}; let s = 0;
  for (const k in L) {
    let v = L[k][e]; if (k === antes) v *= .15; if (k === 'calor' && noite) v = 0; if (k === 'neblina' && h > 9 && h < 20) v = 0;
    if (k === 'temporal') v *= antes === 'calor' ? 3.4 : antes === 'nublado' ? 1.8 : antes === 'vento' ? 1.7 : .5; if (k === 'chuva' || k === 'garoa') v *= antes === 'nublado' ? 2.2 : antes === 'sol' || antes === 'calor' ? .5 : 1; if (k === 'nublado') v *= antes === 'chuva' || antes === 'temporal' ? 1.8 : 1; if (k === 'sol') v *= antes === 'nublado' ? 1.4 : 1;
    w[k] = v; s += v;
  }
  let r = J.rnd(m) * s; for (const k in w) if ((r -= w[k]) <= 0) return k; return 'sol';
}
const FRASE = { temporal: 'Caiu um temporal.', chuva: 'Começou a chover.', garoa: 'Caiu uma garoa fina.', calor: 'O calor apertou.', frio: 'Esfriou de repente.', vento: 'O vento ficou forte.', neblina: 'A neblina baixou.', neve: 'Começou a nevar.', nevasca: 'Uma nevasca fechou tudo.' };
J.mudarCeu = (m, k, horas) => {
  const antes = m.ceu.k, C = J.CEUS[k]; m.ceu.k = k; m.ceu.ate = m.t + Math.round((horas || J.entre(m, C.dura[0], C.dura[1])) * 60); if (k === antes) return;
  const poeira = J.meio(m) === 'marte'; if (poeira && k === 'vento') J.contar(m, 2, 'Uma tempestade de poeira cobriu a base.', []); else if (poeira && antes === 'vento') J.contar(m, 0, 'A poeira baixou.', []); else if (FRASE[k]) J.contar(m, k === 'temporal' || k === 'nevasca' ? 2 : 1, FRASE[k], []); else if (J.CEUS[antes].molha) J.contar(m, 0, 'A chuva passou.', []); else if (/neve|nevasca/.test(antes)) J.contar(m, 0, 'Parou de nevar.', []);
  for (const p of m.gente) if (J.acordado(p)) { const gosta = J.dela(p, 'tempo ' + k) - (C.molha || k === 'frio' ? .5 : .25); J.sentir(p, gosta > 0 ? 'alegria' : 'tristeza', Math.abs(gosta) * 10); if (k === 'temporal') { J.temer(p, 'trovao', 30); if (p.idade < 9) J.sentir(p, 'medo', 18); } }
  if (C.molha && !J.CEUS[antes].molha) molharVaral(m);
  if (k === 'temporal' && m.luz && ceuAberto(m) && J.rnd(m) < .12) J.imprevisto(m, 'apagao');
};
function molharVaral(m) {
  const fora = (m.varal || []).filter(x => { const s = m.mapa.salas[x.s]; return s && (J.BLOCOS[s.tipo].ar || J.BLOCOS[s.tipo].natural); }); if (!fora.length) return;
  const perto = m.gente.filter(p => J.acordado(p) && p.idade > 9 && J.dist(m.mapa, p.c, m.mapa.salas[fora[0].s].cels[0] || p.c) < 14).sort((a, b) => b.tr.org - a.tr.org)[0];
  if (perto && J.rnd(m) < .25 + perto.tr.org * .7) { J.ajudou(perto, 2); J.contar(m, 1, perto.nome + ' correu para salvar a roupa do varal.', [perto]); return; }
  for (const x of fora) x.ate += 300; for (const p of m.gente) if (p.armario) for (const q of ['c', 'b']) for (const x of p.armario[q] || []) if (x.seca > m.t) x.seca += 300; J.contar(m, 1, 'A chuva molhou de novo a roupa do varal.', []);
}
J.passarCeu = m => {
  if (J.semCeu(m)) { const x = m.ceu; x.k = 'sol'; x.dT = x.poca = x.manto = 0; return; }
  const C = J.CEUS[m.ceu.k]; if (m.t % 5 === 0) m.ceu.dT += (C.t + daEstacao(m) - m.ceu.dT) * .06;
  if (C.molha > .5) m.choveu = m.t;
  if (m.t % 10 === 0) { const x = m.ceu, n = m.ceu.k === 'nevasca' ? .05 : m.ceu.k === 'neve' ? .025 : -.004 * Math.max(0, J.temperaturaFora(m) + 2); x.poca = lim((x.poca || 0) + (C.molha ? .05 * C.molha : m.ceu.k === 'sol' || m.ceu.k === 'calor' ? -.03 : -.012), 0, 1); x.manto = lim((x.manto || 0) + n, 0, 1); }
  if (m.t % 60 === 0) {
    if (C.molha && m.din.agua && ceuAberto(m)) m.agua += J.vivos(m).length * .5 * C.molha; if (C.molha > .5) m.regou = m.t;
    if (!m.din.tempo && (m.t >= m.ceu.ate || m.ceu.k === 'calor' && J.hora(m) > 19)) J.mudarCeu(m, sorteio(m, m.ceu.k));
    const h = J.hora(m); if (h > 9 && h < 17) for (const p of m.gente) if (J.acordado(p)) { const ar = J.arLivre(m, p.c); if (m.ceu.k === 'sol' && ar) J.sentir(p, 'alegria', 1.6); else if (C.escuro > .15) J.muda(p, 'lazer', -.7); }
  }
};
J.LUGARES.chuvaFora = (m, p, campo) => { let b = null, bn = -1e9; for (const s of m.mapa.salas) { const B = J.BLOCOS[s.tipo]; if (!B.ar && !B.natural) continue; const L = J.casaLivre(m, p, campo, s.cels, c => -campo.d[c]); if (L && -L.d > bn) { bn = -L.d; b = L; } } return b; };
J.ACOES.brincarChuva = {
  nome: 'tomar banho de chuva', emoji: '🌧', promete: { lazer: 26, higiene: 10 }, dura: 16, gosto: .7, so: m => !!ceuAberto(m),
  pode: (m, p) => !m.ceu || (m.ceu.k !== 'chuva' && m.ceu.k !== 'garoa') || J.hora(m) < 7 || J.hora(m) > 21 || p.doente || m.din.mortes && J.temperatura(m, p.c) < 15 ? '-' : '',
  motivo: (m, p) => ({ v: (p.idade < 13 ? 9 : p.idade < 26 ? 1 : -4) + (J.dela(p, 'tempo chuva') - .5) * 12, txt: p.idade < 13 ? 'chuva é brinquedo' : 'deu vontade de sentir a chuva' }),
  etapas: [{ em: ['chuvaFora'], dur: [8, 24], da: { lazer: 26, higiene: 10, sossego: 6 }, ger: 'tomando banho de chuva', papo: 1, junto: 1, fim: (m, p) => { J.sentir(p, 'alegria', 16); J.contar(m, 1, p.nome + ' tomou banho de chuva.', [p]); if (J.rnd(m) < .07) J.adoecer(m, p, 'resfriado'); } }],
};
})(MLS);
