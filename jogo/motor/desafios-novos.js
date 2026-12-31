(function (J) {
'use strict';
const lim = J.lim, G = (m, i) => J.gente(m, i), D = J.DESAFIOS, H = J.Desafio, fecha = H.fecha, tira = H.tira, dentro = H.dentro, cada = H.cada, fala = H.fala, ir = H.ir, acaso = H.acaso, torcida = H.torcida, um = (m, l) => J.um(m, l), nomes = l => J.nomes(l), W = m => m.mapa.W, mistura = (m, l) => l.map(x => [J.rnd(m), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const item = (m, n) => J.sortearNovo(m, J.TEXTOS.listas[n].split('; ').map(t => ({ t, k: 'xl~' + t })), () => 1).t;
const fila = (m, P, l, s, c) => { const u = {}, x = c % W(m), y = c / W(m) | 0, w = Math.min(6, Math.ceil(Math.sqrt(l.length * 2))); P.pos = {}; u[c] = 1; l.forEach((p, i) => { const k = H.perto(m, s, x + (i % w - (w - 1) / 2) * 1.5, y + 2 + (i / w | 0) * 1.5, u); P.pos[p.id] = k < 0 ? c : k; }); P.meio = c; };
const ordena = (v, f) => v.slice().sort((a, b) => f(b) - f(a) || a.id - b.id), acaba = (m, q, P, v, f) => { const o = ordena(v, f); return fecha(m, q, P, o[0].id, o.slice(1).reverse().map(p => p.id)) + 2; };

D.guia = {
  forma: 'dupla', apt: () => ({ calma: .4, carisma: .3, coragem: .3 }), cabe: (m, n) => n > 3, arruma: (m, P, l, s, c) => H.postos(m, P, l, s, c),
  anda: (m, q, P, g) => {
    const v = dentro(m, P); if (!P.duo) { const r = cada(m, P); P.duo = []; P.ob = {}; while (r.length > 1) { const a = r.shift(), b = ordena(r, x => J.af(a, x) * .02 + J.rel(a, x.id).conf * .03 + J.rnd(m))[0]; r.splice(r.indexOf(b), 1); P.duo.push(a.tr.cor < b.tr.cor ? [b.id, a.id] : [a.id, b.id]); } if (r[0]) P.duo[P.duo.length - 1].push(r[0].id); for (const d of P.duo) P.ob[d[0]] = 0; P.meta = 20; q.fase = P.duo.length + ' duplas. Quem está de venda só ouve.'; P.foco = P.duo[0].slice(0, 2); return 5; }
    let fim = null; const vivas = P.duo.filter(d => P.vivos.indexOf(d[0]) >= 0 && P.vivos.indexOf(d[1]) >= 0); if (!vivas.length) return fecha(m, q, P, P.vivos[0]);
    for (const d of vivas) { const a = G(m, d[0]), b = G(m, d[1]), c = lim(.35 + J.rel(a, b.id).conf * .006 + J.af(a, b) * .002, .1, .9), bate = J.rnd(m) < .2 * (1.5 - c) * (1.4 - P.pt[b.id]); if (bate) { P.ob[a.id] = Math.max(0, P.ob[a.id] - 2.5); P.caiu = { i: a.id, t: m.t }; P.bateu = d; } else P.ob[a.id] = Math.min(P.meta, P.ob[a.id] + 1.5 * (.5 + c * .8 + P.pt[a.id] * .5) * acaso(m, .7, 1.3)); if (P.ob[a.id] >= P.meta && (!fim || P.ob[a.id] > P.ob[fim[0]])) fim = d; }
    const o = vivas.slice().sort((x, y) => P.ob[y[0]] - P.ob[x[0]]); q.placar = o.map(d => ({ i: d[0], v: 'com ' + G(m, d[1]).nome + ', ' + Math.round(P.ob[d[0]] / P.meta * 100) + '%' }));
    if (fim) { const a = G(m, fim[0]), b = G(m, fim[1]); J.confiar(a, b, 10); J.confiar(b, a, 6); J.gostar(a, b, 5); J.gostar(b, a, 5); J.contar(m, 1, a.nome + ' chegou sem ver nada, só pela voz de ' + b.nome + '.', [a, b]); fala(m, a, 'guia.chega', { q: b }, '🙈', 5); q.fase = a.nome + ' e ' + b.nome + ' chegaram.'; const w = P.pt[a.id] >= P.pt[b.id] ? a : b; return fecha(m, q, P, w.id, o.filter(d => d !== fim).reverse().reduce((s, d) => s.concat(d), []).concat(fim.filter(i => i !== w.id))) + 3; }
    if (P.bateu) { const a = G(m, P.bateu[0]), b = G(m, P.bateu[1]); P.bateu = null; P.foco = [a.id, b.id]; q.fase = a.nome + ' esbarrou.'; if (J.rnd(m) < .6) { fala(m, a, 'guia.bate', { q: b }, '😵', 4); J.gostar(a, b, -1); } return 4; } P.foco = o[0].slice(0, 2); q.fase = G(m, o[0][0]).nome + ' vai na frente, com ' + G(m, o[0][1]).nome + ' guiando.'; if (J.rnd(m) < .4) { const d = um(m, vivas); fala(m, G(m, d[1]), 'guia.fala', { q: G(m, d[0]) }, '🗣️', 4); P.foco = d.slice(0, 2); } return 4;
  },
};

const COISA = { copos: ['copo', 'copos', 'A pilha de % foi ao chão.'], pedras: ['pedra', 'pedras', '% passou do limite e perdeu tudo.'], cartas: ['ponto', 'pontos', '% virou a carta errada.'], passos: ['passo', 'passos', 'A tábua quebrou debaixo de %.'] };
D.arrisca = {
  forma: 'pontos', apt: () => ({ calma: .35, coragem: .3, logica: .25 }), arruma: (m, P, l, s, c) => H.postos(m, P, l, s, c),
  anda: (m, q, P, g) => {
    const C = COISA[P.arg] || COISA.copos, v = dentro(m, P), n1 = n => n + ' ' + (n === 1 ? C[0] : C[1]); if (!P.ob) { P.ob = {}; P.parou = {}; P.rd = 0; for (const p of cada(m, P)) P.ob[p.id] = 0; P.meta = 14; q.fase = 'Dá para parar quando quiser. O risco cresce a cada rodada.'; return 5; } P.rd++;
    const max = Math.max.apply(null, v.map(p => P.ob[p.id])); let caiu = null, parou = null;
    for (const p of v) { if (P.parou[p.id]) continue; const risco = lim(.02 + P.rd * .035, 0, .6), atras = P.ob[p.id] < max ? .22 : 0, para = P.rd > 2 && J.rnd(m) < lim(risco * 2.2 * (1.5 - p.tr.cor) - atras, 0, .95); if (para) { P.parou[p.id] = 1; parou = p; continue; } if (J.rnd(m) < risco * (1.35 - P.pt[p.id] * .7)) { P.ob[p.id] = 0; P.parou[p.id] = 2; caiu = p; } else P.ob[p.id] += 1 + (J.rnd(m) < .3 ? 1 : 0); }
    const o = ordena(v, p => P.ob[p.id]); q.placar = o.map(p => ({ i: p.id, v: P.parou[p.id] === 2 ? 'perdeu tudo' : n1(P.ob[p.id]) + (P.parou[p.id] ? ', parou' : '') }));
    if (caiu) { P.caiu = { i: caiu.id, t: m.t }; P.foco = [caiu.id]; q.fase = C[2].replace('%', caiu.nome); J.contar(m, 1, q.fase, [caiu]); J.sentir(caiu, 'tristeza', 7); fala(m, caiu, 'arrisca.caiu', {}, '😱', 4); }
    if (v.every(p => P.parou[p.id]) || P.rd > 16) { if (!caiu) q.fase = o[0].nome + ' ficou com ' + n1(P.ob[o[0].id]) + '.'; return acaba(m, q, P, v, p => P.ob[p.id] * 10 + P.pt[p.id]); } if (caiu) return 5;
    const a = parou || um(m, v.filter(p => !P.parou[p.id])); P.foco = [a.id]; q.fase = parou ? parou.nome + ' parou com ' + n1(P.ob[parou.id]) + '.' : 'Rodada ' + P.rd + '. ' + v.filter(p => !P.parou[p.id]).length + ' ainda arriscam.'; if (parou || J.rnd(m) < .4) fala(m, a, parou ? 'arrisca.para' : 'arrisca.mais', {}, parou ? '🤚' : '😬', 4); else torcida(m, P, g); return 5;
  },
};

D.leilao = {
  forma: 'pontos', apt: () => ({ logica: .5, calma: .25, coragem: .1 }), arruma: fila,
  anda: (m, q, P, g) => {
    const v = dentro(m, P); if (!P.saldo) { P.saldo = {}; for (const p of cada(m, P)) P.saldo[p.id] = 100; P.lote = 0; q.fase = 'Cem moedas para cada um, e cinco lotes fechados.'; q.placar = v.map(p => ({ i: p.id, v: '100 moedas' })); return 5; }
    if (!P.val) { if (P.lote >= 5) { const o = ordena(v, p => P.saldo[p.id]); q.fase = o[0].nome + ' terminou com ' + P.saldo[o[0].id] + ' moedas.'; return acaba(m, q, P, v, p => P.saldo[p.id] + P.pt[p.id]); } P.lote++; P.val = 5 + J.rnd(m) * 75 | 0; q.fase = 'Lote ' + P.lote + ' de 5. Quem dá mais?'; P.lances = {}; for (const p of v) P.lances[p.id] = Math.min(P.saldo[p.id], Math.max(0, Math.round(P.val + acaso(m, -1, 1) * 45 * (1.35 - P.pt[p.id]) - 14 + p.tr.cor * 16))); const w = ordena(v, p => P.lances[p.id])[0]; P.dono = w.id; P.foco = [w.id]; P.aberto = 0; fala(m, w, 'leilao.lance', { r: String(P.lances[w.id]) }, '🪙', 5); return 6; }
    const w = G(m, P.dono), L = P.lances[P.dono]; if (!w) { P.val = 0; return 1; } P.aberto = 1; const lucro = P.val - L; P.saldo[w.id] += lucro; J.contar(m, lucro < -15 || lucro > 25 ? 1 : 0, w.nome + ' pagou ' + L + ' por um lote que valia ' + P.val + '.', [w]); q.fase = 'O lote valia ' + P.val + '. ' + w.nome + (lucro >= 0 ? ' ganhou ' + lucro : ' perdeu ' + -lucro) + '.'; if (Math.abs(lucro) > 8) fala(m, w, lucro > 0 ? 'leilao.bom' : 'leilao.ruim', {}, lucro > 0 ? '🤑' : '😩', 4); J.sentir(w, lucro > 0 ? 'alegria' : 'tristeza', 7); q.placar = ordena(v, p => P.saldo[p.id]).map(p => ({ i: p.id, v: P.saldo[p.id] + ' moedas' })); P.val = 0; return 6;
  },
};

const vez = (m, q, P, conta) => { const v = dentro(m, P); if (!P.ordem) { P.ordem = mistura(m, cada(m, P).map(p => p.id)); P.pts = {}; for (const i of P.ordem) P.pts[i] = 0; P.k = 0; q.fase = conta; return 5; } while (P.k < P.ordem.length && P.vivos.indexOf(P.ordem[P.k]) < 0) P.k++; if (P.k >= P.ordem.length) { const o = ordena(v, p => P.pts[p.id]); q.fase = o[0].nome + ' somou ' + P.pts[o[0].id] + '.'; return acaba(m, q, P, v, p => P.pts[p.id] + P.pt[p.id]); } return 0; }, pontos = (q, P, v) => { q.placar = ordena(v, p => P.pts[p.id]).map(p => ({ i: p.id, v: P.pts[p.id] + (P.pts[p.id] === 1 ? ' ponto' : ' pontos') })); }, volta = (m, P, p) => { ir(m, p, P.pos[p.id], 1.8); P.sobe = 0; P.k++; };
D.mimica = {
  forma: 'pontos', apt: () => ({ cria: .4, carisma: .3, conhece: .2 }), arruma: fila,
  anda: (m, q, P, g) => {
    const v = dentro(m, P); if (!P.sobe) { const t = vez(m, q, P, 'Só gestos. Quem falar perde a vez.'); if (t || P.venceu) return t; const p = G(m, P.ordem[P.k]); P.sobe = p.id; P.tema = item(m, 'gesto'); P.foco = [p.id]; ir(m, p, P.meio, 2); q.fase = 'Vez de ' + p.nome + '.'; P.tenta = 0; return 5; }
    const p = G(m, P.sobe); if (!p || P.vivos.indexOf(P.sobe) < 0) { P.sobe = 0; P.k++; return 1; } P.tenta++; const o = ordena(v.filter(x => x !== p), x => P.pt[x.id] * .6 + (J.rel(x, p.id).fam || 0) * .0004 + J.af(x, p) * .004 + J.rnd(m))[0]; if (!o) return acaba(m, q, P, v, x => P.pts[x.id]);
    if (J.rnd(m) < .22 + P.pt[p.id] * .3 + P.pt[o.id] * .15 + P.tenta * .08) { P.pts[p.id] += 2; P.pts[o.id] += 3 - Math.min(2, P.tenta - 1); P.foco = [o.id, p.id]; q.fase = o.nome + ' acertou: ' + P.tema + '.'; fala(m, o, 'mimica.acerta', { r: P.tema, q: p }, '💡', 5); J.gostar(p, o, 2.5); J.gostar(o, p, 2); J.sentir(p, 'alegria', 8); pontos(q, P, v); volta(m, P, p); return 5; }
    if (P.tenta > 2) { fala(m, p, 'mimica.nada', { r: P.tema }, '😩', 5); q.fase = 'Ninguém acertou. Era: ' + P.tema + '.'; pontos(q, P, v); volta(m, P, p); return 5; } q.fase = p.nome + ' faz um gesto. Ninguém acertou ainda.'; P.foco = [p.id]; return 3;
  },
};
D.blefe = {
  forma: 'pontos', apt: () => ({ carisma: .35, calma: .3, conhece: .25 }), arruma: fila,
  anda: (m, q, P, g) => {
    const v = dentro(m, P); if (!P.sobe) { const t = vez(m, q, P, 'Três histórias, uma mentira.'); if (t || P.venceu) return t; const p = G(m, P.ordem[P.k]); P.sobe = p.id; P.foco = [p.id]; ir(m, p, P.meio, 2); q.fase = 'Vez de ' + p.nome + '.'; P.dito = 0; return 4; }
    const p = G(m, P.sobe); if (!p || P.vivos.indexOf(P.sobe) < 0) { P.sobe = 0; P.k++; return 1; } if (!P.dito) { P.dito = 1; const l = [item(m, 'verdade'), item(m, 'verdade'), item(m, 'verdade')]; fala(m, p, 'blefe.conta', { r: l[0] + ', ' + l[1] + ' e ' + l[2] }, '🎭', 8); return 8; }
    const c = v.filter(x => x !== p && J.rnd(m) < lim(.33 + (P.pt[x.id] - P.pt[p.id]) * .5 + (J.rel(x, p.id).fam || 0) * .0002 - (1 - p.tr.est) * -.12, .08, .85)); for (const x of c) P.pts[x.id] += 2; const eng = v.length - 1 - c.length; P.pts[p.id] += eng; q.fase = c.length ? nomes(c.slice(0, 3)) + (c.length > 1 ? ' acharam' : ' achou') + ' a mentira de ' + p.nome + '.' : p.nome + ' enganou todo mundo.'; pontos(q, P, v);
    if (c.length && c.length >= eng) { const x = ordena(c, y => J.rel(y, p.id).fam || 0)[0]; P.foco = [x.id, p.id]; J.Palco.fala(m, x, 'blefe.pega', { x: p, q: p }, '👀', 5); } else { fala(m, p, 'blefe.engana', {}, '😏', 5); if (!c.length) J.contar(m, 1, p.nome + ' mentiu na frente de todos, e ninguém percebeu.', [p]); } for (const x of v) if (x !== p) { const r = J.rel(x, p.id); r.fam = (r.fam || 0) + 25; } volta(m, P, p); return 6;
  },
};
Object.assign(J.POSTOS, { gelo: [6, 17, .02, ['Puseram mais gelo.', 'Agora a outra mão.', 'Mais gelo, até o punho.']], parede: [4, 18, .02, ['Agora com um pé só.', 'Um peso no colo.', 'Mais peso.']], garrafas: [5, 17, .03, ['Mais água em cada garrafa.', 'Agora de olhos fechados.', 'Mais água.']], livro: [6, 12, .09, ['Mais um livro.', 'Agora andando sem sair do lugar.', 'Ligaram o vento.']] });
Object.assign(J.APT_POSTO, { gelo: { calma: .4, garra: .35, folego: .15 }, parede: { forca: .4, folego: .45 }, garrafas: { forca: .5, folego: .3 }, livro: { calma: .5, tecnica: .3 } }); Object.assign(J.TREMORES, { gelo: 'frio', parede: 'perna', garrafas: 'mao' });
Object.assign(J.OBRAS, { domino: ['peças em pé', 30, 'A fila de % caiu inteira.', .08, .1], barro: ['partes', 9, 'O busto de % perdeu a cabeça.', .08, .45], costura: ['retalhos', 8, 'A linha de % arrebentou.', .08, .7], barco: ['toras', 6, 'Uma tora de % se soltou.', .08, .5] });
})(MLS);
