(function (J) {
'use strict';
const lim = J.lim;
J.prepararJanelas = m => { m.jan = {}; m.janT = {}; for (const w of m.mapa.janelas) if (Math.abs(Math.imul(m.semente ^ w.c * 7919, 0x9E3779B1)) % 100 < 45 && !(w.v === 3) || w.v === 2) m.jan[w.c] = 1; };
J.abertas = (m, s) => { let n = 0; if (s && s.jan) for (const w of s.jan) if (m.jan[w.c]) n++; return n; };
J.arejado = (m, s) => Math.min(1, J.abertas(m, s) * .5);
J.temperaturaFora = m => m.clima.base + m.clima.amp * Math.cos((J.hora(m) - 14.5) / 12 * Math.PI) + (m.ceu ? m.ceu.dT : 0);
J.semClaridade = (m, s) => !!s && !m.luz && !J.BLOCOS[s.tipo].ar && !J.BLOCOS[s.tipo].natural && !m.mapa.salas.some(x => x.amb === s.amb && (x.jan.length || J.BLOCOS[x.tipo].ar));

J.querJanela = (m, p) => {
  const s = J.sala(m, p); if (!s || !s.jan.length || p.idade < 9) return null; const n = J.abertas(m, s), C = m.ceu ? J.CEUS[m.ceu.k] : { molha: 0 }, k = m.ceu ? m.ceu.k : '', h = J.hora(m), l = [];
  if (n) {
    if (C.molha >= 1) l.push([15 + p.tr.org * 14, 'a chuva estava entrando']); if (k === 'nevasca' || k === 'neve') l.push([14, 'a neve estava entrando']); if (k === 'vento') l.push([6 + p.tr.org * 5, 'o vento estava forte']);
    const T = J.temperatura(m, p.c); if (p.corpo.frio > 14 || T < 18.5) l.push([5 + p.corpo.frio * .25 + Math.max(0, 19 - T), 'estava entrando frio']); if (p.corpo.coceira > 25 && (h > 18 || h < 5)) l.push([9, 'estava cheio de mosquito']); if ((h > 22 || h < 4) && !J.dormindo(p)) l.push([3 + p.tr.org * 5 + p.emo.medo * .1 + (m.din.mortes ? 6 : 0), 'já era tarde']);
  } else if (!(C.molha >= 1)) {
    const T = J.temperatura(m, p.c), F = J.temperaturaFora(m); if (T > 25 && F < T + 2) l.push([(T - 25) * 4 + p.corpo.calor * .22, 'estava abafado']); if ((m.sujeira[s.id] || 0) > 36) l.push([4 + (m.sujeira[s.id] || 0) * .06, 'o cômodo precisava de ar']); if (h > 5.5 && h < 10 && k !== 'frio' && F > 14) l.push([3 + p.tr.org * 6, 'queria a luz da manhã']); if (p.estresse > 55 && F > 15) l.push([5, 'precisava de ar']);
  }
  let b = null; for (const x of l) if (!b || x[0] > b.v) b = { v: x[0], txt: x[1], abre: !n }; if (!b) return null; const u = m.janT[s.id]; if (u && m.t - u.t < 50 && !(C.molha >= 1 && n)) b.v *= u.p === p.id ? .1 : .5; return b;
};
J.LUGARES.janela = (m, p, campo) => perto(m, p, campo, m.mapa.janelas);
J.LUGARES.minhaJanela = (m, p, campo) => { const s = J.sala(m, p); return s ? perto(m, p, campo, s.jan) : null; };
function perto(m, p, campo, l) { let b = null; for (const w of l) { const a = [w.dentro].concat(m.mapa.livre[w.dentro] ? [] : m.mapa.viz(w.dentro)), L = J.casaLivre(m, p, campo, a.filter(c => m.mapa.livre[c]), c => -campo.d[c] - (c === w.dentro ? 0 : 1)); if (L && (!b || L.d < b.d)) { b = L; b.jan = w.c; } } return b; }
const aJanela = (m, p) => { const s = J.sala(m, p); let b = null; for (const w of s ? s.jan : []) if (!b || J.dist(m.mapa, p.c, w.dentro) < J.dist(m.mapa, p.c, b.dentro)) b = w; return b; };
const PAISAGEM = { chuva: 'olhando a chuva pela janela', temporal: 'vendo o temporal pela janela', neve: 'vendo a neve cair pela janela', nevasca: 'vendo a nevasca pela janela', garoa: 'olhando a garoa', neblina: 'procurando a rua na neblina', vento: 'vendo o vento sacudir tudo lá fora', nublado: 'olhando o céu fechado' };
Object.assign(J.ACOES, {
  mexerJanela: {
    nome: 'mexer na janela', emoji: '🪟', promete: {}, sempre: 1, dura: 2, repete: 1, gosto: 1, so: m => !!m.mapa.janelas.length, pode: (m, p) => J.querJanela(m, p) ? '' : '-', motivo: (m, p) => J.querJanela(m, p) || { v: 0, txt: '' },
    etapas: [{ em: ['minhaJanela'], dur: [1, 2], ger: (m, p) => J.abertas(m, J.sala(m, p)) ? 'fechando a janela' : 'abrindo a janela', fim: (m, p) => J.mudarJanela(m, p) }],
  },
  olharJanela: {
    nome: 'olhar pela janela', emoji: '🪟', promete: { sossego: 14, lazer: 10 }, dura: 10, gosto: .55, lazerSo: 1, so: m => !!m.mapa.janelas.length,
    motivo: (m, p) => ({ v: (m.din.saida !== 'livre' ? 5 : -2) + (m.ceu && /temporal|chuva|neblina/.test(m.ceu.k) ? 3 : 0) + (p.curio - .5) * 5 + (J.saudade(m, p) > 14 ? 4 : 0) + (p.idade < 12 ? 2 : p.idade > 70 ? 4 : 0) - (J.hora(m) > 22 || J.hora(m) < 5 ? 5 : 0), txt: m.din.saida !== 'livre' ? 'queria ver o lado de fora' : 'algo lá fora chamou a atenção' }),
    etapas: [{ em: ['janela'], dur: [6, 18], da: { sossego: 14, lazer: 10 }, papo: 1, junto: 1, ger: (m, p) => m.ceu && PAISAGEM[m.ceu.k] || (J.hora(m) > 18.5 || J.hora(m) < 5.5 ? 'olhando a noite pela janela' : m.onde.mar ? 'olhando o mar pela janela' : 'olhando o movimento pela janela'), fim: (m, p) => {
      if (m.din.saida !== 'livre') { p.esperanca = lim(p.esperanca + 1.5, 0, 100); if (J.rnd(m) < .1) J.contar(m, 1, p.nome + ' ficou um tempo olhando pela janela, como se esperasse alguém.', [p]); }
      else { const v = m.gente.filter(q => q !== p && q.fora && !q.fora.mora && !q.saiu && q.fora.ate - m.t < 25 && J.af(p, q) > 20); if (v.length) { J.sentir(p, 'alegria', 8); J.contar(m, 1, p.nome + ' viu pela janela que ' + v[0].nome + ' estava chegando.', [p, v[0]]); } }
    } }],
  },
});
J.mudarJanela = (m, p) => {
  const s = J.sala(m, p), w = aJanela(m, p); if (!w) return; const n = J.abertas(m, s), abre = !n; if (abre) m.jan[w.c] = 1; else for (const x of s.jan) delete m.jan[x.c];
  if (abre) { J.muda(p, 'sossego', 4); m.sujeira[s.id] = Math.max(0, (m.sujeira[s.id] || 0) - 2); }
  const u = m.janT[s.id], q = u && u.p !== p.id && J.gente(m, u.p); if (q && u.abre !== abre && m.t - u.t < 90 && J.acordado(q) && J.sala(m, q) === s) { J.queixar(m, q, p, 'a janela', 28); J.balao(m, q, '😒', 3); J.contar(m, 1, p.nome + (abre ? ' abriu' : ' fechou') + ' a janela que ' + q.nome + ' tinha acabado de ' + (abre ? 'fechar' : 'abrir') + '.', [p, q]); }
  m.janT[s.id] = { t: m.t, p: p.id, abre }; m.mexeuJan = (m.mexeuJan || 0) + 1;
};
const OCUPADO = /^(banheiro|improvisar|banho|dormir|cochilar|tratar|reuniao|quadro|velar|aSos|trocarRoupa|carinho)$/;
J.passarJanelas = m => {
  if (m.t % 5 || !m.mapa.janelas.length) return; const C = m.ceu ? J.CEUS[m.ceu.k] : { molha: 0 }, h = J.hora(m);
  for (const s of m.mapa.salas) {
    if (!s.jan.length || !J.abertas(m, s)) continue;
    if (C.molha >= 1) {
      m.sujeira[s.id] = lim((m.sujeira[s.id] || 0) + .5 * C.molha, 0, 100); if (m.t - (m.janT['x' + s.id] || -9999) < 40) continue; m.janT['x' + s.id] = m.t; const v = m.gente.filter(p => J.acordado(p) && p.idade > 9 && !p.conversa && !(p.acao && (OCUPADO.test(p.acao.id) || p.acao.passos)) && J.sala(m, p) && (J.sala(m, p) === s || J.sala(m, p).amb === s.amb)).sort((a, b) => b.tr.org - a.tr.org)[0];
      if (v && J.rnd(m) < .35 + v.tr.org * .6 && J.sala(m, v) === s) { J.largar(m, v); J.iniciar(m, v, { id: 'mexerJanela' }); v.porque = { partes: [{ txt: 'a chuva estava entrando', v: 1 }], outras: [], naoDa: [], nota: 0, dist: 0, gosto: 1, rep: 0 }; } else if (!v && J.rnd(m) < .5 && !(m.t - m.molhouT < 1440)) { m.molhouT = m.t; J.contar(m, 1, 'A chuva entrou pela janela ' + s.no + '.', []); }
    }
    if (m.t % 60 === 0 && (h > 18.5 || h < 5) && !/frio|chuva|temporal|vento/.test(m.ceu ? m.ceu.k : '')) for (const p of m.gente) if (J.presente(p) && J.sala(m, p) === s && J.rnd(m) < .16) p.corpo.coceira = lim(p.corpo.coceira + 26, 0, 100);
    if (m.din.saida === 'livre' && m.t % 30 === 0 && (h > 23 || h < 6) && J.rnd(m) < .012) { const p = m.gente.filter(q => J.dormindo(q) && J.sala(m, q) === s)[0]; if (p && p.tr.est < .7) { J.largar(m, p); p.cortado = 1; J.contar(m, 0, p.nome + ' acordou com um barulho da rua.', [p]); } }
  }
};
for (const n in J.NEC) J.NEC[n].satisfatores = Object.keys(J.ACOES).filter(id => (J.ACOES[id].promete || {})[n] > 0);
})(MLS);
