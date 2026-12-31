(function (J) {
'use strict';
const Mo = J.Moveis, K = Mo.CONTORNO, P = Mo.PRODUTO, acaso = Mo.acaso, F = Mo.FORMAS, tons = Mo.tons, APAGADO = '#59666e';
const cor = s => { if (s === 'K') return K; if (s === '~') return 'rgba(255,255,255,.35)'; if (s === 'z') return 'rgba(43,28,47,.2)'; if (s[0] === '#') return s; const i = s.length > 1 ? +s[1] : 0; return tons(J.TINTAS[s[0]])[i]; };
const ler = s => {
  const l = []; for (const parte of s.split(';')) {
    let q = parte.trim(); if (!q) continue; const T = { op: 'r' }; if (q[0] === '@') { T.op = '@'; T.de = q.slice(1).split(':'); l.push(T); continue; }
    if (q[0] === '=') { T.rep = 1; q = q.slice(1); } if ('[(|_{:^'.indexOf(q[0]) >= 0) { T.op = q[0]; q = q.slice(1); } if (q[0] === '*') { T.luz = 1; q = q.slice(1); }
    const x = q.trim().split(/\s+/); if (T.op !== '_' && T.op !== ':' && T.op !== '^') { T.c = x.shift(); if (!/^[0-3]$/.test(T.c)) { T.fixa = cor(T.c); if (T.op !== 'r' && T.op !== '|') T.t = T.c === 'K' ? tons('#39454f') : tons(T.c[0] === '#' ? T.c : J.TINTAS[T.c[0]]); } } T.n = x.map(Number);
    if (T.op === '^' && l.length && l[l.length - 1].op === '^') l[l.length - 1].copa.push(T.n); else { if (T.op === '^') T.copa = [T.n]; l.push(T); }
  } return l;
};
const cx = (r, x, y, w, h, t) => { r(K, x, y, w, h); r(t[0], x + 1, y + 1, w - 2, h - 2); r(t[1], x + 1, y + 1, w - 2, 1); r(t[2], x + 1, y + h - 2, w - 2, 1); r(t[2], x + w - 2, y + 2, 1, h - 3); };
const bola = (r, x, y, d, t) => { r(K, x + 1, y, d - 2, d); r(K, x, y + 1, d, d - 2); r(t[0], x + 1, y + 1, d - 2, d - 2); if (d > 4) { r(t[1], x + 2, y + 1, d - 5, 1); r(t[1], x + 1, y + 2, 1, d - 5); r(t[2], x + 2, y + d - 2, d - 4, 1); } };
const copa = (r, l, t) => { for (const q of l) { r(K, q[0] - 1, q[1], q[2] + 2, q[3]); r(K, q[0], q[1] - 1, q[2], q[3] + 2); } for (const q of l) { r(t[0], q[0], q[1], q[2], q[3]); r(t[1], q[0], q[1], q[2] - 2, 2); r(t[2], q[0] + 1, q[1] + q[3] - 2, q[2] - 1, 2); } };
const risca = (r, l, t, e, o) => {
  for (const T of l) {
    if (T.op === '@') { F[T.de[0]](r, t, e, { tipo: T.de[1], alt: o.alt }); continue; } const q = T.n, c = T.luz && !e.luz ? APAGADO : T.fixa || t[+T.c], tt = T.t || t;
    if (T.op === 'r') { if (T.rep) for (let i = 0; i < q[4]; i++) r(c, q[0] + i * q[5], q[1] + i * q[6], q[2], q[3]); else r(c, q[0], q[1], q[2], q[3]); }
    else if (T.op === '[') cx(r, q[0], q[1], q[2], q[3], tt); else if (T.op === '(') bola(r, q[0], q[1], q[2], tt); else if (T.op === '|') { r(K, q[0] - 1, q[1], 3, q[2]); r(c, q[0], q[1], 1, q[2] - 1); }
    else if (T.op === '_') r(K, q[0], 13, q[1], 2); else if (T.op === '^') copa(r, T.copa, t);
    else if (T.op === '{') { const a = e.viz.l ? 0 : 1, w = 16 - a - (e.viz.r ? 0 : 1); r(K, 0, q[0], 16, q[1]); r(tt[0], a, q[0] + 1, w, q[1] - 2); r(tt[1], a, q[0] + 1, w, 1); if (q[1] > 5) r(tt[2], a, q[0] + q[1] - 2, w, 1); }
    else for (let i = 0; i * q[4] < q[2] - 1; i++) { const n = e.n + q[1], k = P[(acaso(n + i * 7) * 7) | 0], h = q[3] - (acaso(n + i * 3) * 2 | 0); r(k, q[0] + i * q[4], q[1] + q[3] - h, q[4] - 1, h); r('rgba(255,255,255,.4)', q[0] + i * q[4], q[1] + q[3] - h + 1, 1, 1); }
  }
};
Mo.risca = risca; Mo.lerRisco = ler;
for (const id in J.OBJ) { const o = J.OBJ[id]; if (o.risco) { const t = tons(o.cor), l = ler(o.risco); Mo.OBJ[id] = (r, e) => risca(r, l, t, e, o); } else if (o.molde) { let t, l; Mo.OBJ[id] = (r, e) => { if (!l) { t = tons(o.cor); l = ler(J.riscoDoAcervo(o)); } risca(r, l, t, e, o); }; } }
})(MLS);
