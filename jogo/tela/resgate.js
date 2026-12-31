(function (J) {
'use strict';
const A = J.Atuacao, B = J.Boneco, E = J.Efeitos, K = '#2b1c2f', S = Math.sin, abs = Math.abs, piso = Math.floor, U = 16;
const Rg = J.Resgate = {};
A.SALVO = {
  escuta: c => ({ pose: 'andar', n: 0, d: ['f', 'l', 'f', 'e'][piso(c.t * .8 + c.s) & 3] }), espera: c => piso(c.t / 2 + c.s) % 3 ? { pose: 'festa', vel: 3, d: 'f' } : { pose: 'falar', vel: 3, d: 'f' }, corre: () => ({ pose: 'festa', vel: 5, pula: 2, d: 'f' }), chora: () => ({ pose: 'chorar', vel: 2, fx: ['lagrima'] }), paralisa: () => ({ pose: 'susto', vel: 0, n: 0 }), fraco: () => ({ pose: 'cabisbaixo', senta: 1, fx: ['suor'] }),
  cuidado: () => ({ pose: 'cruzar', senta: 0 }), abraca: () => ({ pose: 'abracar', vel: .7, d: 'l', fx: ['coracao'] }), segue: () => ({ pose: 'andar' }), mao: () => ({ pose: 'andar' }), maca: () => ({ pose: 'andar' }), adeus: c => ({ pose: piso(c.t / 3) % 2 ? 'cabisbaixo' : 'agachar', vel: .6, prop: piso(c.t / 3) % 2 ? '' : 'flor' }), salvo: () => ({ pose: 'andar' }),
};
const FARDA = { barco: ['#f0762e', '#27476b', '#fff3d9'], helicoptero: ['#d9452f', '#2f3a4a', '#fff3d9'], porta: ['#c8392e', '#3a3a44', '#ffd23f'], corda: ['#e39a2b', '#39424d', '#fff3d9'] };
const vestida = {}; const vis = (x, tipo) => { const k = tipo + x.papel; if (x.kd && x.kd.k === k) return x.kd.p; const f = FARDA[tipo], v = Object.assign({}, x.vis, { peca: 'camisa', estampa: '', camada: '', baixo: 'calca', corRoupa: x.papel === 'medico' ? '#f4f2ea' : f[0], cor2: f[2], corBaixo: f[1], calcado: 'bota', corCalcado: '#2b2730', chapeu: '', joia: '' }), p = { id: x.id, nome: x.nome, idade: x.idade, cor: v.corRoupa, vis: v }; Object.defineProperty(x, 'kd', { value: { k, p }, enumerable: false, configurable: true, writable: true }); return p; };
const capacete = (r, d, tipo, papel) => { const c = papel === 'medico' ? '#ffffff' : tipo === 'barco' ? '#ffd23f' : tipo === 'corda' ? '#ffb52e' : '#e8503a'; r(K, -6, -2, 12, 6); r(c, -5, -1, 10, 4); r('rgba(255,255,255,.55)', d === 'e' ? 1 : -4, -1, 3, 1); r(K, -7, 3, 14, 1); if (papel === 'medico') { r('#e0453a', -1, -1, 2, 4); r('#e0453a', -2, 0, 4, 2); } else if (d !== 'c') r('#fff6c9', d === 'l' ? 3 : d === 'e' ? -5 : -1, 1, 2, 2); };
E.FX.manta = (r, t) => { const b = piso(t * 3) % 3; r(K, -8, 9, 16, 9); r('#e9a23a', -7, 10, 14, 7); r('#ffd77a', -7, 10, 14, 1); for (let i = 0; i < 4; i++) r(i % 3 === b ? '#fff6d8' : '#c97f22', -6 + i * 4, 11 + i % 2, 1, 5); r('#e9a23a', -5, 8, 10, 2); };

function barco(r, t, vaga) {
  const b = Math.round(S(t * 2.2)) * .5; for (let i = 0; i < 5; i++) { const f = (t * .9 + i / 5) % 1; r('rgba(255,255,255,' + (.6 - f * .6).toFixed(2) + ')', -15 - f * 9 * vaga, -8 + i * 4 - f * 10 * vaga, 4 + f * 4, 1); r('rgba(255,255,255,' + (.6 - f * .6).toFixed(2) + ')', 11 + f * 9 * vaga, -8 + i * 4 - f * 10 * vaga, 4 + f * 4, 1); }
  r(K, -13, -22 + b, 26, 32); r(K, -10, 10 + b, 20, 4); r(K, -6, 14 + b, 12, 3); r('#f0762e', -12, -21 + b, 5, 30); r('#f0762e', 7, -21 + b, 5, 30); r('#ff9a55', -12, -21 + b, 2, 30); r('#c4551a', 10, -21 + b, 2, 30); r('#f0762e', -9, 8 + b, 18, 5); r('#f0762e', -5, 12 + b, 10, 4); r('#ff9a55', -5, 12 + b, 8, 1); r('#39424d', -7, -20 + b, 14, 28); r('#4b5765', -6, -19 + b, 12, 26); r('#fff3d9', -12, -6 + b, 5, 4); r('#fff3d9', 7, -6 + b, 5, 4);
  r(K, -5, -12 + b, 10, 8); r('#e8eef1', -4, -11 + b, 8, 6); r('#8fd3f2', -3, -8 + b, 6, 2); r(K, -4, -27 + b, 8, 7); r('#2f3a4a', -3, -26 + b, 6, 5); r(piso(t * 5) % 2 ? '#ffd23f' : '#fff6d8', -1, -15 + b, 3, 3);
}
function helice(r, t, x, y, w) { const f = piso(t * 22) % 4, k = [1, .72, .3, .72][f]; r('rgba(43,28,47,.75)', x - w * k, y, w * 2 * k, 2); r('rgba(230,236,240,.5)', x - w * k, y, w * 2 * k, 1); r('rgba(120,130,145,.25)', x - w, y - 1, w * 2, 4); r(K, x - 2, y - 2, 4, 6); }
function heli(r, t) {
  r(K, -24, -16, 40, 21); r(K, 14, -11, 30, 7); r(K, 40, -21, 7, 17); r(K, -20, 5, 32, 3); r('#d9452f', -23, -15, 38, 19); r('#f26a52', -23, -15, 38, 3); r('#a92f20', -23, 1, 38, 3); r('#fff3d9', -23, -4, 38, 3); r('#d9452f', 15, -10, 27, 5); r('#a92f20', 15, -6, 27, 1); r('#d9452f', 41, -20, 5, 15); r('#fff3d9', 41, -16, 5, 3);
  r(K, -23, -13, 13, 10); r('#8fd3f2', -22, -12, 11, 8); r('#d8f2fb', -21, -12, 3, 8); r(K, -6, -11, 14, 14); r('#39424d', -5, -10, 12, 13); r('#fff', 9, -10, 5, 5); r('#e0453a', 11, -10, 1, 5); r('#e0453a', 9, -8, 5, 1); r('#59626d', -18, 9, 2, 3); r('#59626d', 6, 9, 2, 3); r(K, -22, 12, 34, 2); r(piso(t * 4) % 2 ? '#ff5a3c' : '#7a2018', 43, -23, 2, 2);
  helice(r, t, -2, -20, 38); const f = piso(t * 26) % 2; r('rgba(43,28,47,.7)', 45, f ? -20 : -14, 2, f ? 12 : 3);
}
function carro(r, t, azul) {
  const c = azul ? ['#f4f2ea', '#ffffff', '#cfcabd', '#d9452f'] : ['#c8392e', '#e85f4d', '#93241b', '#fff3d9']; r(K, -30, -24, 60, 28); r(c[0], -29, -23, 58, 24); r(c[1], -29, -23, 58, 3); r(c[2], -29, -3, 58, 4); r(c[3], -29, -9, 58, 3); r(K, 14, -20, 14, 11); r('#8fd3f2', 15, -19, 12, 9); r('#d8f2fb', 16, -19, 3, 9); for (let i = 0; i < 3; i++) { r(K, -26 + i * 12, -19, 10, 8); r(azul ? '#cfe6f0' : '#aab4bb', -25 + i * 12, -18, 8, 6); }
  if (azul) { r('#e0453a', -8, -21, 3, 11); r('#e0453a', -12, -17, 11, 3); } else { r(K, -28, -29, 44, 5); r('#cfd6da', -27, -28, 42, 1); r('#cfd6da', -27, -26, 42, 1); for (let i = 0; i < 9; i++) r('#cfd6da', -25 + i * 5, -28, 1, 3); }
  for (const x of [-19, 17]) { r(K, x - 5, -1, 10, 9); r('#59626d', x - 2, 2, 4, 4); } const f = piso(t * 6) % 2; r(K, 15, -28, 12, 4); r(f ? '#ff3b2f' : '#6e1713', 16, -27, 5, 2); r(f ? '#1b2f73' : '#4f8dff', 21, -27, 5, 2);
}
const maca = r => { r(K, -19, -9, 38, 5); r('#e8503a', -18, -8, 36, 3); r('#fff3d9', -18, -8, 36, 1); r(K, -14, -4, 2, 4); r(K, 12, -4, 2, 4); r('#59626d', -15, -1, 4, 3); r('#59626d', 11, -1, 4, 3); };

let t0 = 0; const V = {};
const passo = (o, x) => { const v = V[x.id] || (V[x.id] = { d: 'f' }); if (o.dx || o.dy) v.d = o.dx > 0 ? 'l' : o.dx < 0 ? 'e' : o.dy < 0 ? 'c' : 'f'; return v.d; };
const ALTO = 74;
Rg.fora = (M, v) => { const x = v % M.W, y = v / M.W | 0, l = M.viz(v).filter(k => M.livre[k]); let dx = 0, dy = 1; if (l.length) { dx = x - l[0] % M.W; dy = y - (l[0] / M.W | 0); } if (!dx && !dy) dy = 1; return { dx, dy }; };
Rg.desenhar = (P) => {
  const { g, m, M, px, t, f, lapis, poe, onde } = P, Q = m.salvando, T = Q.tipo, k = J.veiculo(m, f), cx = (Q.c % M.W) * U + 8, cy = (Q.c / M.W | 0) * U + 13, vx = (Q.v % M.W) * U + 8, vy = (Q.v / M.W | 0) * U + 8; t0 = t; const lento = 1 - (1 - k) * (1 - k);
  if (k > 0 && T === 'barco') { const y = vy - 4 - (1 - lento) * 150; poe(vy - 6, () => barco(lapis(vx, y), t, k < 1 ? 1.6 : .5)); }
  if (k > 0 && T === 'porta') { const F = Rg.fora(M, Q.v), lado = F.dx || 1, x = vx + F.dx * 44 + (1 - lento) * 170 * lado, y = vy + F.dy * 34 + (F.dy < 0 ? 0 : 8); poe(F.dy < 0 ? -1e6 : 1e6 - 2, () => { carro(lapis(x, y), t, m.gente.length % 2); }); }
  if (T === 'helicoptero' && k > 0) { const s = .5 + lento * .5; poe(cy - 400, () => { const r = lapis(cx, cy); r('rgba(20,14,34,' + (.26 * lento).toFixed(2) + ')', -26 * s, -5 * s, 52 * s, 9 * s); r('rgba(20,14,34,' + (.2 * lento).toFixed(2) + ')', -20 * s, -8 * s, 40 * s, 15 * s); for (let i = 0; i < 12; i++) { const q = (t * .8 + i / 12) % 1, a = i * 2.4 + t * .4; r('rgba(236,222,190,' + ((1 - q) * .5 * lento).toFixed(2) + ')', Math.cos(a) * (12 + q * 40), S(a) * (6 + q * 22), 2, 2); } }); }
  const sobe = Q.sobe = Q.sobe || [], ergue = T === 'helicoptero' || T === 'corda', topo = cy - ALTO - (1 - lento) * 120; if (ergue && k > .98) poe(cy - .5, () => { const r = lapis(cx, 0); r(K, 0, topo + 6, 1, cy - topo - 8); r('#d8b46a', 0, topo + 6, .6, cy - topo - 8); });
  if (T === 'corda' && k > 0) poe(1e6 - 3, () => { g.save(); g.globalCompositeOperation = 'lighter'; const r = lapis(cx, cy); for (let i = 0; i < 5; i++) r('rgba(255,240,196,' + (.07 * k).toFixed(3) + ')', -6 - i * 3, -ALTO - 46, 12 + i * 6, ALTO + 48 - i); g.restore(); for (let i = 0; i < 10; i++) { const q = (t * .35 + i / 10) % 1; r('rgba(255,246,216,' + (.8 - q * .8).toFixed(2) + ')', S(i * 7 + t) * 13, -ALTO + q * (ALTO - 4), 1, 1); } });
  if (ergue) for (const p of m.gente) if (p.fora && p.fora.salvo && m.t - p.fora.salvo < 4 && p.fora.ger && !p.colo && Q.fase !== 'fim') { const q = Math.min(1, (m.t - p.fora.salvo + f) / 4), y = cy - q * (ALTO - 4); poe(cy + .2, () => { g.save(); g.globalAlpha = Math.min(1, (1 - q) * 5); B.desenhar(g, p, 'festa', 'f', 0, 1, P.ox + cx * px, P.oy + y * px, px); g.restore(); const r = lapis(cx, y); r('#e8503a', -5, -12, 10, 1); r('#e8503a', -1, -26, 2, 10); }); }
  if (T === 'helicoptero' && k > 0) poe(1e6 - 1, () => heli(lapis(cx - 4 + S(t * 1.1) * 2 + (1 - lento) * 190, topo + S(t * 1.7) * 1.5), t));
  for (const x of Q.eq) {
    if (!x.dentro) continue; const o = J.Desenho.onde(m, x, f), d = passo(o, x), mexe = o.dx || o.dy, p = x.com ? J.gente(m, x.com) : null, v = vis(x, T); let X = o.x * U, y = (o.y - .5) * U + 13, pose = 'andar', n = mexe ? [1, 0, 2, 0][piso((o.x + o.y) * 2) & 3] : 0, dd = d; const w = piso(t * 3 + x.id) % 2;
    const desce = ergue ? Math.max(0, 1 - (m.t + f - (x.entrou || 0)) / 1.6) : 0; if (desce) { y -= desce * ALTO; pose = 'festa'; dd = 'f'; n = 0; }
    let mao = ''; if (!mexe && !desce) { if (x.faz === 'cuida' && p) { const q = onde[p.id]; if (q) { const dx = q.x * U - X; dd = abs(dx) > 5 ? dx > 0 ? 'l' : 'e' : 'l'; if (abs(dx) < 9 && abs(q.y * U - o.y * U) < 6) X -= 11; } pose = x.maca || p.idade < 7 ? 'agachar' : p.salva.e === 'abraca' ? 'abracar' : 'consolar'; n = w; mao = x.maca ? 'kit' : ''; } else if (x.faz === 'ajuda') { pose = 'agachar'; n = w; mao = 'kit'; } else if (x.faz === '') { pose = piso(t / 2 + x.id) % 3 ? 'falar' : 'apontar'; n = w; dd = 'f'; } }
    const leva = x.faz === 'leva' && x.maca && p; x.tela = { x: X, y };
    if (leva) { const s = d === 'e' ? -1 : 1; poe(y - .4, () => { B.desenhar(g, v, 'carregar', d === 'e' ? 'e' : 'l', n, 0, P.ox + (X - 21) * px, P.oy + y * px, px); capacete(lapis(X - 21, y - B.altura(v, 'andar')), 'l', T, x.papel); maca(lapis(X, y)); g.save(); g.translate(P.ox + (X + 12 * s) * px, P.oy + (y - 12) * px); g.rotate(s * Math.PI / 2); B.desenhar(g, p, 'piscar', 'f', 0, 0, 0, 13 * px, px); g.restore(); const r = lapis(X - (s > 0 ? 13 : 1), y - 14); r(K, 0, 0, 14, 8); r('#e9a23a', 0, 1, 14, 6); r('#ffd77a', 0, 1, 14, 1); r('#e8503a', 5, 0, 2, 8); }); continue; }
    poe(y, () => { B.desenhar(g, v, pose, dd, n, 0, P.ox + X * px, P.oy + y * px, px); capacete(lapis(X, y - B.altura(v, pose)), dd, T, x.papel); if (mao && E.MAO[mao]) { const q = B.mao(v, pose, dd, n); E.MAO[mao](lapis(X + q.x, y + q.y), 0); } if (x.papel === 'medico' && mexe && !x.com) E.MAO.kit(lapis(X + (d === 'e' ? -5 : 5), y - 9), 0); });
  }
};
Rg.luzes = P => {
  const { g, m, M, px, t, f } = P, Q = m.salvando, k = J.veiculo(m, f); if (k <= 0) return; const T = Q.tipo, em = T === 'barco' ? Q.v : Q.c, x = P.ox + ((em % M.W) + .5) * 16 * px, y = P.oy + ((em / M.W | 0) + .5) * 16 * px, facho = (a, b, r, c) => { const s = g.createRadialGradient(a, b, 0, a, b, r); s.addColorStop(0, c); s.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = s; g.fillRect(a - r, b - r, r * 2, r * 2); };
  g.save(); g.globalCompositeOperation = 'lighter'; const b = piso(t * 6) % 2, r = 78 * px * k; if (T === 'porta') { facho(x - 10 * px, y, r, b ? 'rgba(255,60,44,.34)' : 'rgba(255,60,44,.05)'); facho(x + 10 * px, y, r, b ? 'rgba(70,120,255,.05)' : 'rgba(70,120,255,.36)'); } else facho(x + S(t * .9) * 10 * px, y + 20 * px, r, 'rgba(255,240,200,.26)'); g.restore();
};
Rg.olhar = (m, t) => {
  const Q = m.salvando, M = m.mapa, p = c => ({ x: c % M.W + .5, y: (c / M.W | 0) + .5 }), e = p(Q.c), v = p(Q.v), alto = Q.tipo === 'helicoptero' || Q.tipo === 'corda', cena = [e, v].concat(alto ? [{ x: e.x, y: e.y - 5 }] : []); if (Q.fase === 'vem' && m.t - Q.t0 < 4) { const l = m.gente.filter(J.presente); return l.length ? { pts: l.map(q => p(q.c)), f: 2 } : { pts: cena, f: 2 }; }
  if (Q.fase !== 'socorre') return { pts: cena, f: alto || Q.tipo === 'porta' ? 3.4 : 3 }; const l = Q.eq.filter(x => x.dentro && (x.faz === 'cuida' || x.faz === 'leva') && x.com && J.presente(J.gente(m, x.com))); if (!l.length || piso(t / 6500) % 4 === 3) return { pts: cena, f: 2.6 }; const x = l[piso(t / 6500) % l.length], q = J.gente(m, x.com); return { pts: [p(x.c), p(q.c)], f: 2.7, ids: [q.id] };
};
})(MLS);
