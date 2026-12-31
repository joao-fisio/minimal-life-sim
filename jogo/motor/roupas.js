(function (J) {
'use strict';
const lim = J.lim, LIMPA = 24, CIMA = ['peca', 'estampa', 'cor2', 'camada'], BAIXO = ['baixo', 'corBaixo'];
const pega = (v, l) => { const o = {}; for (const k of l) o[k] = v[k]; return o; }, livre = m => m.din.saida === 'livre';
J.bebes = m => m.gente.filter(p => p.vivo && p.idade < 3).length;

J.montarArmario = (m, p, d) => {
  const vis = p.vis || (p.vis = {}), em = livre(m) ? [4, 3] : m.din.mortes ? [1, 1] : [3, 2], r0 = { s: (m.semente ^ p.id * 7919) | 0 }, r = () => J.rnd(r0); vis.corRoupa = p.cor;
  if (m.din.mortes && r() < .4) em[r() < .5 ? 0 : 1]++; if (p.idade < 6) { em[0] += 1; em[1] += 1; }
  const cima = [{ s: r() * 14, seca: 0, v: Object.assign({ corRoupa: p.cor }, pega(vis, CIMA)) }], baixo = [{ s: r() * 14, seca: 0, v: pega(vis, BAIXO) }], e = d.e;
  if (/^vestido/.test(vis.peca) && e) baixo[0].v = { baixo: e.baixo, corBaixo: vis.corBaixo };
  while (cima.length < em[0]) { if (e) { const x = J.resortear(r, e, ['peca', 'estampa', 'matiz', 'sat', 'clar', 'harmonia', 'camada']); cima.push({ s: 0, seca: 0, v: Object.assign({ corRoupa: J.corDaRoupa(x) }, pega(J.visualDe(x), CIMA)) }); } else cima.push({ s: 0, seca: 0, v: Object.assign({}, cima[0].v, { corRoupa: J.hsl(r(), .5, .5) }) }); }
  while (baixo.length < em[1]) { if (e) { const x = J.resortear(r, Object.assign({}, e, { peca: 'camiseta' }), ['baixo', 'corBaixo']); baixo.push({ s: 0, seca: 0, v: pega(J.visualDe(x), BAIXO) }); } else baixo.push({ s: 0, seca: 0, v: Object.assign({}, baixo[0].v) }); }
  p.armario = { c: cima, b: baixo }; p.veste = { c: 0, b: 0 };
};
const usa = (p, q) => p.armario[q][p.veste[q]], inteira = p => /^vestido/.test(usa(p, 'c').v.peca);
J.roupaDe = usa;
J.vestir = p => {
  const c = usa(p, 'c'), b = usa(p, 'b'), v = Object.assign({}, p.vis, c.v, b.v, p.armario.p ? usa(p, 'p').v : null); if (inteira(p)) v.baixo = 'vestido'; if (c.v.peca === 'macacao') v.baixo = 'calca'; if (c.v.peca === 'jardineira') v.baixo = 'short';
  v.mc = c.s > 58 ? 1 : 0; v.mb = (inteira(p) ? c.s : b.s) > 58 ? 1 : 0; p.vis = v;
};

const SUJA = { cozinhar: [4, 1], limpar: [6, 6], horta: [7, 13], consertar: [7, 5], brincar: [5, 7], lavarLouca: [2, .5], comer: [1, 0], lanchar: [.8, 0], explorar: [4, 5], dormir: [-.12, -.1], cochilar: [-.1, -.1] };
J.sujarRoupa = (p, c, b) => { if (!p.armario) return; const f = p.idade < 13 ? 1.6 : 1; if (!(p.sem && p.sem.c)) usa(p, 'c').s = lim(usa(p, 'c').s + c * f, 0, 100); usa(p, 'b').s = lim(usa(p, 'b').s + b * f, 0, 100); };
J.vestuario = m => {
  if (m.t % 10) return;
  for (const p of m.gente) { if (!p.vivo || !p.armario) continue; const a = p.acao, x = a && a.fase === 'fazendo' && SUJA[a.id] || [0, 0], bebe = p.idade < 7 && a && /^(comer|lanchar)$/.test(a.id) ? 5 : 0; const cobre = p.traje ? 0 : 1 - .7 * (x[0] > 2 && J.leva && J.leva(m, p, 'avental') ? 1 : 0); J.sujarRoupa(p, (.25 + x[0] + bebe) * cobre, (.18 + x[1] + bebe * .4) * cobre);
    const pior = Math.max(usa(p, 'c').s, inteira(p) ? 0 : usa(p, 'b').s); if (pior > 50 && !p.fora) J.muda(p, 'higiene', -(pior - 50) * .006);
    if ((usa(p, 'c').s > 58 ? 1 : 0) !== (p.vis.mc || 0) || ((inteira(p) ? usa(p, 'c').s : usa(p, 'b').s) > 58 ? 1 : 0) !== (p.vis.mb || 0)) J.vestir(p); }
  if (m.varal.length) m.varal = m.varal.filter(x => x.ate > m.t);
};

const limpas = (m, p, q) => { const l = []; p.armario[q].forEach((x, i) => { if (i !== p.veste[q] && x.s < LIMPA && x.seca <= m.t) l.push(i); }); return l; };
J.trocaQue = (m, p, minimo) => { const o = { c: false, b: false, falta: false }; if (!p.armario) return o; for (const q of ['c', 'b']) { if (q === 'b' && inteira(p)) continue; if (usa(p, q).s < minimo) continue; if (limpas(m, p, q).length || m.roupas > 0) o[q] = true; else o.falta = true; } if (o.c && o.b && m.roupas < 2 && !limpas(m, p, 'c').length && !limpas(m, p, 'b').length) o.b = false; return o; };
const tolera = p => 50 - p.tr.org * 20;
J.trocarPecas = (m, p, minimo) => {
  const o = J.trocaQue(m, p, minimo), feito = []; if (!o.c && !o.b) return feito;
  for (const q of ['c', 'b']) { if (!o[q]) continue; let l = limpas(m, p, q);
    if (!l.length) { m.roupas--; const v = Object.assign({}, usa(p, q).v); if (q === 'c') { v.corRoupa = J.hsl(J.rnd(m), .5, .46 + J.rnd(m) * .2); v.estampa = J.um(m, ['lisa', 'listras', 'faixa']); v.peca = 'camiseta'; v.camada = ''; } p.armario[q].push({ s: 0, seca: 0, v }); l = [p.armario[q].length - 1]; o.nova = 1; }
    p.veste[q] = J.escolherPeca && p.idade > 2 ? J.escolherPeca(m, p, q, l) : J.um(m, l); feito.push(q); }
  J.vestir(p); J.feito(p, 'trocou'); feito.nova = o.nova; return feito;
};
const quais = f => f.length > 1 ? 'de roupa' : f[0] === 'c' ? 'a parte de cima' : 'a parte de baixo';
Object.assign(J.ACOES, {
  trocarRoupa: {
    nome: 'trocar de roupa', emoji: '👕', promete: { higiene: 14 }, repete: 1, dura: 4, sozinho: 1, gosto: 1,
    pode: (m, p) => { const o = J.trocaQue(m, p, tolera(p)); return o.c || o.b ? '' : o.falta && Math.max(usa(p, 'c').s, usa(p, 'b').s) > 70 ? 'não tem roupa limpa' : '-'; },
    motivo: (m, p) => { const c = usa(p, 'c').s, b = inteira(p) ? 0 : usa(p, 'b').s, s = Math.max(c, b); return { v: 3 + Math.max(0, s - tolera(p)) * .34 * (.5 + p.tr.org) + p.emo.vergonha * .08, txt: (c > 40 && b > 40 ? 'a roupa estava suja' : c >= b ? 'a peça de cima estava suja' : 'a peça de baixo estava suja') }; },
    etapas: [{ em: ['vestiario'], dur: [2, 5], da: { higiene: 14, sossego: 2 }, ger: 'trocando de roupa atrás do biombo', escondido: 1, fim: (m, p) => { const f = J.trocarPecas(m, p, tolera(p)); if (f.length) J.contar(m, f.nova ? 1 : 0, p.nome + (f.nova ? ' achou roupa nova na prateleira e trocou ' : ' trocou ') + quais(f) + '.', [p]); } }],
  },
  lavarRoupa: {
    nome: 'lavar roupa', emoji: '👚', promete: { limpeza: 12, proposito: 8 }, dura: 20, traco: 'org', esforco: 1, gosto: 1,
    pode: (m, p) => { const l = J.roupaSuja(m, p); return l.n < 2 && !l.panos ? '-' : !J.temAgua(m, 4) || (m.din.agua && J.diasDeAgua(m) < (l.panos ? 1 : 2)) ? 'falta água para lavar roupa' : ''; },
    motivo: (m, p) => { const l = J.roupaSuja(m, p); return { v: Math.min(15, l.n * 1.5) * (.4 + p.tr.org) + (l.panos ? 8 + l.panos * 2.5 : 0), txt: l.panos ? 'as fraldas de pano acabaram' : 'a roupa suja juntou' }; },
    etapas: [{ em: ['pia'], dur: [12, 24], da: { limpeza: 12, proposito: 8, higiene: -2 }, ger: 'lavando roupa', papo: 1, fim: (m, p) => {
      const l = J.roupaSuja(m, p), fora = m.mapa.salas.find(s => J.BLOCOS[s.tipo].ar && s.cels.length), s = fora || J.sala(m, p), seca = m.t + (fora ? 180 : 300);
      for (const x of l.pecas) { x.s = 0; x.seca = x.uso ? 0 : seca; delete x.uso; if (s && m.varal.length < 14) m.varal.push({ s: s.id, cor: x.v.corRoupa || x.v.corBaixo, tipo: x.v.corRoupa ? 'c' : 'b', ate: seca }); }
      if (m.panos.s) { if (s) for (let k = 0; k < Math.min(4, m.panos.s); k++) m.varal.push({ s: s.id, cor: '#f3efe4', tipo: 'p', ate: seca }); m.panos.l += m.panos.s; m.panos.s = 0; }
      for (const q of m.gente) if (q.vivo && q.armario) J.vestir(q); J.gastaAgua(m, 3 + l.n * .3); J.ajudou(p, 2); J.feito(p, 'lavouRoupa'); J.contar(m, l.n > 3 || l.panos ? 1 : 0, p.nome + ' lavou ' + (l.panos && !l.n ? 'as fraldas de pano' : 'a roupa') + ' e pôs para secar.', [p]);
    } }],
  },
});
J.roupaSuja = (m, p) => {
  const pecas = []; let n = 0; for (const q of m.gente) { if (!q.vivo || !q.armario) continue; const minha = q === p || q.idade < 14 && q.resp === p.id; if (!minha && !(p.par === q.id || J.parente(p, q))) continue; for (const k of ['c', 'b']) { const l = q.armario[k]; l.forEach((x, i) => { const uso = i === q.veste[k]; if (uso && k === 'b' && inteira(q)) return; if (uso && !minha) return; if (x.s > (uso ? 62 : LIMPA) && (!uso || l.length === 1)) { if (uso) x.uso = 1; pecas.push(x); n += minha ? 1 : .5; } }); } }
  const cuida = m.gente.some(q => q.vivo && q.idade < 3 && (q.resp === p.id || J.af(p, q) > 20)); return { n, pecas, panos: m.fraldas < 1 && m.panos.l < 2 && m.panos.s > 0 && cuida ? m.panos.s : 0 };
};

J.SOCIAIS.vestir = { nome: 'trocar a roupa', emoji: '👕', promete: { proposito: 6 }, sempre: 1, cuida: 1,
  pode: (m, p, q) => { const o = J.trocaQue(m, q, 34); return !(o.c || o.b); },
  motivo: (m, p, q) => { const s = Math.max(usa(q, 'c').s, inteira(q) ? 0 : usa(q, 'b').s); return { v: (4 + Math.max(0, s - 34) * .55) * (q.resp === p.id ? 1.7 : .35 + J.gen(p) * .8), txt: 'a roupa de ' + q.nome + ' estava suja' }; },
  faz: (m, p, q) => { const f = J.trocarPecas(m, q, 34); J.muda(q, 'higiene', 14); J.muda(q, 'sossego', 4); J.gostar(q, p, 1.5); J.confiar(q, p, 1); J.ajudou(p, .8); if (q.resp !== p.id) J.feito(p, 'cuidouCrianca'); if (f.length) J.contar(m, J.rnd(m) < .2 ? 1 : 0, p.nome + ' trocou ' + (f.length > 1 ? 'a roupa' : quais(f)) + ' de ' + q.nome + '.', [p, q]); J.gesto(m, [p, q], 'vestir', 4); } };

J.montarFraldas = m => { const n = J.bebes(m), mercados = m.mapa.salas.filter(s => J.como(s.tipo) === 'mercado').length; m.varal = []; m.roupas = m.din.mortes ? mercados * 3 : 0; m.panos = { l: 0, s: 0 }; m.fraldas = !n ? 0 : livre(m) ? 14 * n : m.din.chega ? 8 * n : Math.round(m.din.dias * 2.4 * n) + mercados * 5; };
J.usarFralda = (m, p, q) => {
  if (m.fraldas > 0) { m.fraldas--; if (m.fraldas === 0) { m.panos = { l: 4 * J.bebes(m), s: 0 }; J.contar(m, 3, 'Acabaram as fraldas. ' + p.nome + ' rasgou um lençol e fez fraldas de pano.', [p, q]); J.tensionar(p, 8); } return 1; }
  if (m.panos.l > 0) { m.panos.l--; m.panos.s++; return .8; }
  J.tensionar(p, 5); J.muda(q, 'sossego', -10); if (m.t - (m.semPano || -9999) > 1400) { m.semPano = m.t; J.contar(m, 2, 'Não sobrou fralda nem pano limpo para ' + q.nome + '.', [q, p]); } return .3;
};
J.comprarFraldas = m => { const n = J.bebes(m); if (n && m.fraldas < 10 * n) m.fraldas += 16 * n; };
for (const n in J.NEC) J.NEC[n].satisfatores = Object.keys(J.ACOES).filter(id => (J.ACOES[id].promete || {})[n] > 0);
})(MLS);
