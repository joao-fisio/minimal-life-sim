(function (J) {
'use strict';
const lim = J.lim, C = J.CASA;
J.religar = M => {
  const n = M.W * M.H, visto = new Uint8Array(n), viz = M.viz; let maior = []; J.mexeu(M); M.usaveis = null;
  for (let i = 0; i < n; i++) M.livre[i] = (M.tipo[i] === C.CHAO || M.tipo[i] === C.PORTA) && !M.objEm[i] ? 1 : 0;
  for (let i = 0; i < n; i++) if (M.livre[i] && !visto[i]) { const f = [i], g = []; visto[i] = 1; while (f.length) { const k = f.pop(); g.push(k); for (const v of viz(k)) if (M.livre[v] && !visto[v]) { visto[v] = 1; f.push(v); } } if (g.length > maior.length) maior = g; }
  const lig = new Uint8Array(n); for (const k of maior) lig[k] = 1; for (let i = 0; i < n; i++) if (!lig[i]) M.livre[i] = 0;
  for (const s of M.salas) s.cels = []; for (let i = 0; i < n; i++) if (lig[i] && M.tipo[i] === C.CHAO && M.salaDe[i] >= 0) M.salas[M.salaDe[i]].cels.push(i);
  M.classes = {}; for (const o of M.objs) if (!o.sumiu && viz(o.c).some(v => lig[v])) for (const c of o.cl) (M.classes[c] = M.classes[c] || []).push(o); M.presos = null;
};
const presos = M => { if (M.presos) return M.presos; const r = {}; for (const o of M.objs) if (!o.sumiu && !M.viz(o.c).some(v => M.livre[v])) for (const c of o.cl) (r[c] = r[c] || []).push(o); return M.presos = r; };
const pregado = o => { const x = J.materia(o); return x.peso > .97 && !x.mexe || x.agua > .5 || x.alt > 2.5 || o.t === 'saida' || o.t === 'cama' || o.t === 'pe'; };
const esforco = (p, o) => (2 + J.materia(o).peso * 9) * (1.7 - J.FORCA(p.idade)) + J.freio(p) * 20;
const trilha = (m, p, campo) => { if (campo.T) return campo.T; const M = m.mapa, n = M.W * M.H, d = new Float32Array(n).fill(1e9), v = new Int32Array(n).fill(-1), f = [p.c]; d[p.c] = 0;
  while (f.length) { const k = f.shift(); for (const w of M.viz(k)) { if (M.tipo[w] !== C.CHAO && M.tipo[w] !== C.PORTA) continue; const o = M.objEm[w], x = d[k] + (o ? pregado(o) ? 1e6 : 4 + esforco(p, o) : .5); if (x < d[w] && x < 1e5) { d[w] = x; v[w] = k; f.push(w); } } } return campo.T = { d, v }; };
J.oQueAtrapalha = (m, p, classes, campo) => {
  const P = presos(m.mapa), M = m.mapa; if (p.idade < 11) return null; let b = null; for (const cl of classes) for (const o of P[cl] || []) { const T = trilha(m, p, campo); let c = -1; for (const w of M.viz(o.c)) if (T.d[w] < 1e5 && (c < 0 || T.d[w] < T.d[c])) c = w; if (c >= 0 && (!b || T.d[c] < b.d)) b = { d: T.d[c], c, quer: o }; } if (!b) return null;
  const T = trilha(m, p, campo); let x = null, n = 0; for (let k = b.c; k >= 0 && k !== p.c; k = T.v[k]) if (M.objEm[k]) { x = M.objEm[k]; n++; } return x && { o: x, n, d: b.d, quer: b.quer };
};
J.liberar = (m, p, id, A, campo, l, nota) => { const x = J.oQueAtrapalha(m, p, J.classesDe(m, p, A.etapas[0]), campo); if (!x || m.gente.some(q => q !== p && q.vivo && q.c === x.o.c)) return; const o = nota(x.d); if (o.nota < 0) return; const no = J.com('', J.OBJ[x.o.t].nome); Object.assign(o, { id: 'plano', nome: 'tirar ' + no + ' do caminho', emoji: '📦', passos: [{ op: 'arrastar', o: x.o.id }] }); o.partes.unshift({ txt: 'queria chegar em: ' + J.OBJ[x.quer.t].nome, v: 9 }); o.local = J.lugarDoPasso(m, p, o.passos[0], campo); if (o.local) l.push(o); };
const destino = (m, p, o) => { const M = m.mapa, f = J.campo(M, p.c); let b = -1; for (let c = 0; c < f.d.length; c++) if (f.d[c] > 0 && f.d[c] < 9 && (b < 0 || f.d[c] < f.d[b]) && J.cabeExtra(m, c, p) && !(M.salas[M.salaDe[c]].tipo === 'banheiro' && f.d[c] > 4)) b = c; return b; };
const por = (M, o, c) => { if (M.objEm[o.c] === o) delete M.objEm[o.c]; if (c < 0) { o.sumiu = 1; return; } o.c = c; o.sala = M.salas[M.salaDe[c]].id; M.objEm[c] = o; };
J.mover = (m, o, c) => { por(m.mapa, o, c); delete m.uso[o.id]; delete m.junto[o.id]; if (c < 0) delete m.dono[o.id]; if (o.x) o.x.c = c; m.movidos[o.id] = c; m.mexeu = (m.mexeu || 0) + 1; J.religar(m.mapa); for (const q of m.gente) if (q.canto >= 0 && !m.mapa.livre[q.canto]) q.canto = -1; };
J.refazerMovidos = m => { const l = Object.keys(m.movidos || {}); if (!l.length) return; for (const id of l) { const o = m.mapa.objs[id - 1]; if (m.mapa.objEm[o.c] === o) delete m.mapa.objEm[o.c]; } for (const id of l) por(m.mapa, m.mapa.objs[id - 1], m.movidos[id]); J.religar(m.mapa); };
J.OPS.arrastar = { dur: (m, p, x) => Math.round(2 + J.materia(m.mapa.objs[x.o - 1]).peso * 8), ger: (m, p, x) => 'arrastando ' + J.com('', J.OBJ[m.mapa.objs[x.o - 1].t].nome), papo: 1, esforco: 1,
  lugar: (m, p, x, campo) => { const o = m.mapa.objs[x.o - 1]; if (!o || o.sumiu) return null; let c = -1; for (const v of m.mapa.viz(o.c)) if (m.mapa.livre[v] && campo.d[v] >= 0 && (c < 0 || campo.d[v] < campo.d[c])) c = v; return c < 0 ? null : { o: 0, c, d: campo.d[c] }; },
  fim: (m, p, x) => { const o = m.mapa.objs[x.o - 1]; if (!o || o.sumiu || m.gente.some(q => q.vivo && q.c === o.c) || J.dist(m.mapa, p.c, o.c) > 2) return; const c = destino(m, p, o), no = J.com('', J.OBJ[o.t].nome); J.mover(m, o, c); p.corpo.suor = lim(p.corpo.suor + 8, 0, 100); J.muda(p, 'energia', -1); J.ajudou(p, 1); J.contar(m, 1, p.nome + (c < 0 ? ' empilhou ' + no + ' num canto' : ' arrastou ' + no) + ' para abrir caminho.', [p]); } };
})(MLS);
