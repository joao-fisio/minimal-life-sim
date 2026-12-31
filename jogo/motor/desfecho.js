(function (J) {
'use strict';
const lim = J.lim, T = J.COISAS, F = J.FALTAS, sala = (m, c) => m.mapa.salas[m.mapa.salaDe[c]] || null, d = (m, a, b) => J.dist(m.mapa, a, b);
const pressa = o => lim(((o.partes && o.partes[0] || {}).u || 0) / 1.6, 0, 1);

const ocupa = o => { const A = J.ACOES[o.id]; if (!A) return o.passos ? .8 : .3; if (A.esforco || A.molha || J.SUJA_MAOS[o.id] || A.promete && A.promete.energia > 10) return 1; for (const k in J.PEDE[o.id]) if (F[k] && F[k].tarefa) return 1; return .5; };
const cita = (l, k) => !!l && l.some(x => x.k === k.id || x.t && (x.t === k.t || x.t === k.cheio && k.n > 0 || x.t[0] === '@' && T[k.t][x.t.slice(1)]));
const ajudam = (a, quer) => { let v = 0; for (const q in a) if (quer[q]) v = Math.max(v, quer[q] * a[q]); return v; };
J.aindaServe = (m, p, k, o, quer) => {
  const D = T[k.t], A = J.ACOES[o.id], c = o.local ? o.local.c : p.c; if (cita(o.passos, k) || k.para && (k.para === J.chaveDe(o) || k.para === o.prepara)) return 1;
  let v = Math.max(ajudam(D.ajuda, quer), k.cheio && k.n > 0 ? ajudam(T[k.cheio].ajuda, quer) : 0); if (v > .2) return 1; const livre = 1 - ocupa(o);
  if (D.quente || D.resta) { const alivia = lim((D.quente ? Math.max(0, 20 - J.temperatura(m, c)) / 6 : 0) + (D.muda ? J.valorDe(p, D.muda, 1).v / 8 : 0), 0, 1); if (D.veste && alivia > .15) return 1; v = Math.max(v, alivia * (livre + .1)); }
  if (k.para) v = Math.max(v, (p.partida && p.partida.id === k.para ? 1 : J.emAberto(m, p, k.para) / 38) * (.35 + livre) * (A && A.dura > 15 ? .3 : 1));
  const bom = k.cheio && k.n > 0 && !k.sujo ? T[k.cheio].muda : D.come ? D.muda : null; if (bom && !D.trata) v = Math.max(v, (.2 + .5 * J.dela(p, 'na mão') + J.valorDe(p, bom, 1).v * .05) * livre);
  return D.veste ? v + .1 : v;
};

const apoio = (m, p, campo) => { const s = sala(m, p.c); if (!s) return null; let b = null; for (const c of s.cels) if (campo.d[c] >= 0 && campo.d[c] < 6 && m.mapa.livre[c] && (!b || campo.d[c] < b.d) && m.mapa.viz(c).some(v => J.apoiaCoisa(m, v))) b = { c, d: campo.d[c] }; return b; };
J.OPS.apoiar = { dur: [1, 1], papo: 1, ger: (m, p, x) => 'deixando ' + T[x.t].um + ' num canto', lugar: (m, p, x, campo) => campo.d[x.c] >= 0 ? { o: 0, c: x.c, d: campo.d[x.c] } : null, fim: (m, p, x) => { const k = m.coisas.find(y => y.id === x.k && y.com === p.id); if (k) solta(m, p, k); } };
const solta = (m, p, k) => { if (k.para) delete p.preparou['§' + k.para]; J.pousarCoisa(m, p, k); k.leva = 0; k.livre = 0; k.para = ''; };
J.desocupar = (m, p, o, so) => {
  let l = null, quer = null, quer2 = null; const pra = o.pra; for (const k of m.coisas) if (k.com === p.id) { if (!quer) { quer = J.exigencias(m, p, o); quer2 = pra ? J.exigencias(m, p, pra) : null; } if (Math.max(J.aindaServe(m, p, k, o, quer), pra ? J.aindaServe(m, p, k, pra, quer2) : 0) < .2 + ocupa(o) * .2) (l = l || []).push(k); }
  if (!l) return o; const campo = J.campo(m.mapa, p.c), alvo = ((pra || o).local || o.local || { c: p.c }).c, org = p.tr.org, corre = Math.max(pressa(o), pra ? pressa(pra) : 0), preg = J.preguica(p), passos = []; let x = p.c, nome = '';
  for (const k of l) {
    const D = T[k.t]; let ok = null; if (!so && p.idade > 5 && !D.lixo && passos.length < 6 && !(k.tentou > m.t - 60)) {
      const L = J.guardaDe(m, p, k, campo), W = k.sujo ? J.ondeLava(m, p, x, campo) : null, a = W ? W.c : L ? L.c : -1, b = L ? L.c : a; if (a >= 0) {
        const custo = ((d(m, x, a) + d(m, a, b) + d(m, b, alvo) - d(m, x, alvo)) * .5 + (W ? 2.5 : 1)) * preg, vale = 1.5 + org * 14 + J.norma(m) * (D.meu ? 1.5 : 3) - corre * 16 + (J.rnd(m) - .5) * 7; if (custo < vale) { ok = []; if (W) ok.push({ op: 'lavar', t: k.t, k: k.id, o: W.o }); if (L) ok.push({ op: 'devolver', t: k.t, o: L.o }); x = b; } }
      if (!ok && corre < .5 && org > .2 && !m.mapa.viz(p.c).some(v => J.apoiaCoisa(m, v))) { const A = apoio(m, p, campo); if (A) { ok = [{ op: 'apoiar', t: k.t, k: k.id, c: A.c }]; x = A.c; } } }
    if (!ok) { solta(m, p, k); continue; } k.tentou = m.t; for (const y of ok) passos.push(y); if (!nome) nome = (ok[0].op === 'lavar' ? 'lavar ' : ok[0].op === 'apoiar' ? 'largar ' : 'guardar ') + D.um; }
  if (!passos.length) return o; const local = J.lugarDoPasso(m, p, passos[0], campo); if (!local) { for (const k of l) if (k.com === p.id) solta(m, p, k); return o; }
  if (o.passos) return Object.assign({}, o, { passos: passos.concat(o.passos), local }); J.abrir(m, p, J.chaveDe(o), 38);
  return { id: 'plano', com: 0, nota: o.nota, partes: [{ txt: 'já tinha acabado de usar', v: 6 }].concat((o.partes || []).slice(0, 1)), dist: local.d, gosto: 1, rep: 0, passos, local, nome, emoji: '📦', livreDePreparo: 1, fecho: 'maos' };
};
const iniciar = J.iniciar; J.iniciar = (m, p, o) => { J.desocupar(m, p, o, 1); iniciar(m, p, o); };

const destoa = (m, p, o, e) => {
  if (e.fecho !== 'traje') return 1; const X = J.TRAJES[p.traje || ''], quer = J.exigencias(m, p, o), A = J.ACOES[o.id]; if (!p.traje) return 1; for (const q in X.cobre) if (quer[q]) return 0; if (o.passos && o.passos.some(x => x.op === 'trajar')) return 0;
  const s = sala(m, o.local ? o.local.c : p.c), C = s && J.COSTUMES[s.tipo]; if (p.traje === 'toalha' && C && C.toalha > .2) return 0; return lim(.35 + (X.passa || 0) * .5 + (X.pudor || 0) * (s ? J.olhares(m, p, s.id) : 0) * .5 + (A && A.esforco ? .3 : 0), 0, 1.3);
};
J.encerrar = (m, p, o, l) => {
  const A = J.ACOES[o.id]; if (o.fecho || p.idade < 6 || m.quadro || A && (A.urgente || A.molha)) return null; let b = null; const corre = pressa(o); for (const e of l) if (e.fecho && e.local) { const n = e.nota * destoa(m, p, o, e); if (n > 4 + corre * 24 && (!b || n > b.n)) b = { n, e }; }
  if (!b) return null; J.abrir(m, p, J.chaveDe(o), 30); return Object.assign({}, b.e, { pra: o });
};

const largada = (m, k, idade) => !k.com && m.t - k.em > (idade || 30) && !k.chuva && !J.precisaDela(m, J.gente(m, k.dono), k), some = (m, k) => J.sumirCoisa(m, k, 1);
J.recolher = (m, f, n) => { let q = 0; for (const k of m.coisas.slice()) if (q < n && largada(m, k) && f(k)) { some(m, k); q++; } return q; };
J.loucaLargada = m => { let n = 0; for (const k of m.coisas) if (!k.com && k.sujo && (T[k.t].prato || T[k.t].recipiente)) n++; return n; };
const E = id => J.ACOES[id].etapas[0], antes = (o, k, f) => { const g = o[k]; o[k] = (m, p) => { f(m, p); if (g) g(m, p); }; };
antes(E('limpar'), 'cada', (m, p) => { if (m.t % 2) return; const s = m.mapa.salaDe[p.c]; J.recolher(m, k => m.mapa.salaDe[k.c] === s, 1); });
antes(E('lavarLouca'), 'fim', m => { J.recolher(m, k => k.sujo && (T[k.t].prato || T[k.t].recipiente), 9); });
antes(E('lavarRoupa'), 'fim', m => { J.recolher(m, k => T[k.t].cobre && !T[k.t].resta, 8); });
const passar = J.passarPreparo; J.passarPreparo = m => {
  passar(m); if (m.t % 30) return; for (const k of m.coisas.slice()) {
    if (k.com) { const p = J.gente(m, k.com); if (!p || p.vivo && !(p.fora && p.fora.mora)) continue; if (p.c >= 0 && !p.fora) { k.com = 0; k.c = p.c; k.em = m.t; } else some(m, k); continue; }
    if (m.t - k.em > 120 && T[k.t]) { const s = m.mapa.salaDe[k.c]; if (m.mapa.salas[s]) m.sujeira[s] = lim((m.sujeira[s] || 0) + (k.sujo || T[k.t].lixo ? .5 : .25), 0, 100); } }
};
})(MLS);
