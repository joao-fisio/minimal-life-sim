(function (J) {
'use strict';
const D = J.Dialogo = { foco: 0, atual: null, antes: null, n: 0, longe: false }, h = J.h, $ = id => document.getElementById(id), FOLGA = [1.4, 1, .72];
let fila = [], lido = 0, agora = 0, conv = null, cabeca = '', calou = 0;
D.leitura = t => Math.max(2000, 950 + t.length * 62) * (FOLGA[J.Ajuste.ler('leitura')] || 1);
D.zerar = m => { fila = []; lido = m ? m.seq : 0; agora = 0; conv = null; cabeca = ''; D.foco = 0; D.atual = D.antes = null; D.n = 0; D.longe = false; pintar(); };

function escolher(m, ver) {
  if (ver.vel >= 2 || ver.longe) return 0; const de = i => { const p = J.gente(m, i); return p && p.conversa ? m.conversas.filter(c => c.id === p.conversa)[0] : null; }, vale = c => c && c.tipo !== 'gesto' ? c.id : 0;
  if (m.quadro && (ver.modo === 'diretor' && !ver.foco || m.quadro.quem.some(i => ver.onde(i) >= 0))) return 'q';
  if (ver.sel) { for (const i of ver.sel) { const c = vale(de(i)); if (c) return c; } return 0; }
  if (ver.modo !== 'livre') { const P = ver.plano; if (!P) return 0; if (P.c && m.conversas.some(c => c.id === P.c)) return P.c; for (const i of P.ids || []) { const c = vale(de(i)); if (c) return c; } return 0; }
  let b = 0, bd = 1e9; for (const c of m.conversas) { if (!vale(c)) continue; let d = -1; for (const i of c.quem) { const x = ver.onde(i); if (x >= 0 && (d < 0 || x < d)) d = x; } if (d < 0) continue; if (c.id === D.foco) d *= .55; if (d < bd) { bd = d; b = c.id; } } return b;
}
D.olhar = (m, ver) => {
  D.longe = ver.longe || ver.vel >= 2; const k = escolher(m, ver); conv = k && k !== 'q' ? m.conversas.filter(c => c.id === k)[0] || null : null; if (k === D.foco) return;
  if (D.foco && D.lendo() && !D.longe && ver.modo === 'diretor') { conv = null; for (const c of m.conversas) if (c.id === D.foco) conv = c; return; } const era = D.foco; D.foco = k; fila = []; if (!k || era) { D.antes = null; if (D.atual) { D.atual = null; } }
  if (k) { const l = (m.falas || []).filter(f => k === 'q' ? !f.c && m.quadro.quem.indexOf(f.p) >= 0 && m.t - f.t < 3 : f.c === k && m.t - f.t < 12); fila = l.slice(l.length < 4 && k !== 'q' ? 0 : -2); }
  pintar(m);
};
D.ouvir = (m, ver) => {
  for (const f of m.falas || []) {
    if (f.n <= lido) continue; const meu = D.foco === 'q' ? !f.c && m.quadro && m.quadro.quem.indexOf(f.p) >= 0 : D.foco ? f.c === D.foco : false; if (meu) { fila.push(f); continue; }
    if (!D.foco && !f.c && !D.longe && !fila.length && !(D.atual && agora < D.atual.ate) && ver.onde(f.p) >= 0 && (ver.modo === 'livre' || !ver.plano || !ver.plano.ids.length || ver.plano.ids.indexOf(f.p) >= 0)) fila.push(f);
  }
  if (m.falas && m.falas.length) lido = Math.max(lido, m.falas[m.falas.length - 1].n); if (fila.length > 6) fila = fila.slice(-6);
};
D.passo = (m, dt) => {
  agora += dt * 1000; if (D.atual && agora < D.atual.ate) return;
  if (fila.length) { const f = fila.shift(), p = J.gente(m, f.p); if (!p) return; D.antes = D.atual && D.foco && agora - D.atual.ate < 6000 ? D.atual : null; D.atual = { p: p.id, txt: f.txt, ini: agora, ate: agora + D.leitura(f.txt), solta: !D.foco }; D.n++; calou = 0; if (J.Som) J.Som.fala(p, f.txt); if (J.NaTela) { const t = J.agora(); J.NaTela.por(m, 'fala', { txt: f.txt, quem: [p.id] }, t, t + D.atual.ate - D.atual.ini); if (conv) J.NaTela.ouvir(m, conv.quem, t); } pintar(m); return; }
  if (D.atual && agora - D.atual.ate > (D.foco === 'q' ? 1200 : conv ? 5000 : 500)) { D.atual = D.antes = null; pintar(m); }
};
D.falando = () => !!(D.atual || fila.length); D.lendo = () => !!(D.atual && agora < D.atual.ate) || fila.length > 0;
D.ritmo = (m, normal, sobra) => {
  if (D.longe || !D.atual) return normal; if (fila.length > 1) return 0; if (fila.length) return .15; const falta = (D.atual.ate - agora) / 1000; if (falta <= .05) return normal; if (D.atual.solta) return normal * .6; if (D.foco === 'q') return .3;
  return conv ? Math.min(normal, Math.max(.05, conv.prox - m.t - sobra) / falta) : normal * .5;
};
const claro = p => ({ style: 'color:' + J.corClara(p.cor) });
function pintar(m) {
  const el = $('dialogo'); if (!el) return; const a = D.atual, mostra = !!(m && a && J.Ajuste.ler('falas') !== 'balao'); el.hidden = !mostra; if (!mostra) { cabeca = ''; J.trocar(el); return; }
  const p = J.gente(m, a.p), b = D.antes, q = b && J.gente(m, b.p), l = [], tit = conv ? J.nomes(conv.quem.map(i => J.gente(m, i))) : D.foco === 'q' && m.quadro ? m.quadro.tit : '', tema = conv && conv.tipo === 'papo' && conv.temas.length ? conv.temas[conv.temas.length - 1] : conv && conv.tipo === 'briga' ? 'uma discussão' : '';
  if (tit && !a.solta) l.push(h('p', { class: 'assunto' }, tit, tema ? h('span', {}, tema) : null)); if (q) l.push(h('p', { class: 'dita' }, h('b', claro(q), q.nome), b.txt)); l.push(h('p', { class: 'dizendo' }, h('b', claro(p), p.nome), a.txt)); J.trocar(el, ...l);
}
D.pintar = pintar;
})(MLS);
