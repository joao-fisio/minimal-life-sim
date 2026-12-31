(function (J) {
'use strict';
const Mo = J.Moveis, K = Mo.CONTORNO, acaso = Mo.acaso, tons = Mo.tons, L = 72, A = 88, CX = 28, CY = 70;
Mo.ALTA = { l: L, a: A, x: CX, y: CY };
const FRUTO = { macieira: '#e8503a', laranja: '#f08a3c', arvore: 0, ipe: '#ffe39a' };
const tela = () => new Array(L * A), poe = (P, x, y, c) => { x = Math.round(x) + CX; y = Math.round(y) + CY; if (x >= 0 && y >= 0 && x < L && y < A) P[y * L + x] = c; };
const disco = (P, cx, cy, rx, ry, T, n) => { for (let y = -ry; y <= ry; y++) { const w = rx * Math.sqrt(Math.max(0, 1 - y * y / (ry * ry + .6))); for (let x = -Math.round(w); x <= Math.round(w); x++) { const u = x / rx, v = y / ry, luz = -v * .8 - u * .45, r = acaso((x + 40) * 7 + (y + 40) * 131 + n); poe(P, cx + x, cy + y, luz > .62 - r * .3 ? T[1] : luz < -.42 + r * .22 ? T[2] : r > .95 ? T[1] : r < .06 ? T[2] : T[0]); } } };
const tronco = (P, y0, larg, T, inclina) => { for (let y = 13; y >= y0; y--) { const k = (13 - y) / (13 - y0), w = larg + (y > 9 ? (y - 9) * .8 : 0), m = 8 + inclina * k * k; for (let x = -w / 2; x < w / 2; x++) poe(P, m + x, y, x < -w / 2 + 1.5 ? T[1] : x > w / 2 - 2 ? T[2] : acaso(y * 3 + (x | 0) * 17) > .88 ? T[2] : T[0]); } };
const COPA = {
  redonda(P, s, n, T, M, fruto) {
    tronco(P, Math.round(-20 * s), 6 * s + 1, M, 0); const v = n % 3, l = [[[8, -36, 16, 13], [-6, -30, 11, 9], [22, -31, 11, 9], [0, -44, 12, 10], [17, -45, 11, 9], [9, -26, 13, 8]], [[8, -40, 14, 14], [-5, -33, 12, 10], [20, -28, 12, 8], [12, -49, 11, 8], [22, -39, 9, 8], [2, -25, 11, 7]], [[7, -34, 17, 11], [23, -36, 10, 10], [-7, -36, 10, 9], [8, -46, 14, 10], [14, -26, 12, 7]]][v];
    for (const q of l) disco(P, 8 + (q[0] - 8) * s, q[1] * s, Math.round(q[2] * s), Math.round(q[3] * s), T, n + q[0]);
    if (fruto) for (let i = 0; i < 11; i++) { const x = 8 + (acaso(n + i) - .5) * 36 * s, y = (-22 - acaso(n + i * 5) * 26) * s; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (P[(Math.round(y) + b + CY) * L + Math.round(x) + a + CX]) poe(P, x + a, y + b, a + b ? fruto : '#fffaf0'); }
  },
  cone(P, s, n, T, M) { tronco(P, -8, 5 * s + 1, M, 0); const topo = Math.round(-56 * s), base = -4, andar = 5; for (let y = topo; y <= base; y++) { const k = (y - topo) / (base - topo), f = (k * andar) % 1, w = 2 + k * 19 * s * (.62 + f * .5); for (let x = -Math.round(w); x <= Math.round(w); x++) { const r = acaso((x + 40) * 5 + (y + 70) * 97 + n); poe(P, 8 + x, y, f < .16 && k > .1 ? T[2] : x < -w * .3 + r * 3 && f > .3 ? T[1] : x > w * .45 ? T[2] : r > .92 ? T[1] : T[0]); } } },
  palma(P, s, n, T, M) {
    const inc = (n % 2 ? 1 : -1) * 5 * s, topo = Math.round(-44 * s), cx = 8 + inc; for (let y = 13; y >= topo; y--) { const k = (13 - y) / (13 - topo), m = 8 + inc * k * k, w = y > 9 ? 6 : 4; for (let x = 0; x < w; x++) poe(P, m - w / 2 + x, y, y % 4 === 0 ? M[2] : x === 0 ? M[1] : x === w - 1 ? M[2] : M[0]); }
    const F = [[-1, 24, 6, 20], [1, 24, 6, 20], [-1, 21, 14, 15], [1, 21, 14, 15], [-1, 13, 18, 10], [1, 13, 18, 10], [-1, 15, 0, 21], [1, 15, 0, 21]]; F.forEach((q, j) => { const N = 40; for (let i = 0; i <= N; i++) { const k = i / N, x = cx + q[0] * q[1] * s * k, y = topo - q[2] * s * k * 1.3 + q[3] * s * k * k * 1.35, e = Math.max(1, Math.round((j < 6 ? 4 : 5) * Math.sin(Math.PI * (.18 + k * .8)))); for (let b = 0; b < e; b++) poe(P, x, y + b, b === 0 ? T[1] : b >= e - 1 && e > 2 ? T[2] : T[0]); if (i % 4 === 0 && k > .25) { poe(P, x, y + e, T[0]); poe(P, x, y + e + 1, T[2]); } } });
    for (const q of [[-3, 1], [1, 2], [-1, 4]]) for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) if ((a % 3 || b % 3)) poe(P, cx + q[0] + a, topo + q[1] + b, a + b < 3 ? '#a96e42' : '#7a4a28');
  },
  bambu(P, s, n, T) { for (let i = 0; i < 8; i++) { const x0 = 1 + i * 2, h = (40 + acaso(n + i * 3) * 16) * s, inc = (i - 3.5) * 1.5 * s; for (let y = 13 - i % 3; y > -h; y--) { const k = (13 - y) / (13 + h), x = x0 + inc * k * k; poe(P, x, y, y % 7 === 0 ? T[2] : T[1]); poe(P, x + 1, y, y % 7 === 0 ? T[2] : T[0]); if (y % 9 === 3 && k > .35) for (let a = 1; a < 6; a++) { const d = (i + (y & 1)) % 2 ? 1 : -1; poe(P, x + d * a, y - (a < 3 ? 1 : 0) + (a > 4 ? 1 : 0), a % 2 ? '#62b56a' : '#4f9a48'); } } } },
};
const PORTE = { arvore: ['redonda', 1, '#4a8a42', '#7a5232'], coqueiro: ['palma', 1.05, '#4f9a48', '#a97b48'], pinheiro: ['cone', 1, 0, '#6b4a30'], ipe: ['redonda', .92, 0, '#6b5240'], macieira: ['redonda', .74, 0, '#7a5232'], laranjeira: ['redonda', .74, 0, '#7a5232'], bananeira: ['palma', .66, 0, '#8fae5a'], bambuzal: ['bambu', 1, 0, '#8fb84a'] };
Mo.ehAlta = t => !!PORTE[t];
const feito = {};
Mo.alta = (r, t, n, d, s) => {
  const D = J.OBJ[t], G = PORTE[t], k = [t, n % 6, d, s].join(); let l = feito[k];
  if (!l) {
    const P = tela(), T = tons(G[2] || D.cor), M = tons(G[3]), g = { l: 1, c: 2, e: 4 }[d] || 0; COPA[G[0]](P, G[1] * s, n % 6 + g, T, M, FRUTO[D.tipo || t] || 0); const Q = P.slice(); for (let y = 0; y < A; y++) for (let x = 0; x < L; x++) if (!P[y * L + x]) for (const v of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = x + v[0], b = y + v[1]; if (a >= 0 && b >= 0 && a < L && b < A && P[b * L + a]) { Q[y * L + x] = K; break; } }
    l = []; const vira = d === 'c' || d === 'e'; for (let y = 0; y < A; y++) for (let x = 0; x < L;) { const c = Q[y * L + x]; let w = 1; while (x + w < L && Q[y * L + x + w] === c) w++; if (c) l.push([c, vira ? 16 - (x - CX) - w : x - CX, y - CY, w]); x += w; } feito[k] = l;
  }
  for (const q of l) r(q[0], q[1], q[2], q[3], 1);
};
Mo.porte = (M, c) => { let n = 0; for (let k = 1; k <= 4; k++) { const i = c - k * M.W; if (i < 0) { n = 4; break; } const s = M.salas[M.salaDe[i]], B = s && J.BLOCOS[s.tipo]; if (s ? !(B.ar || B.natural) : M.tipo[i] === J.CASA.PAREDE && k < 4 && (() => { const v = M.salas[M.salaDe[i - M.W]], b = v && J.BLOCOS[v.tipo]; return v && !(b.ar || b.natural); })()) break; n++; } return n >= 4 ? 1 : n >= 2 ? .76 : .56; };
})(MLS);
