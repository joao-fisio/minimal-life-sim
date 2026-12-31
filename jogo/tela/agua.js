(function (J) {
'use strict';
const A = J.Atuacao, E = J.Efeitos, B = J.Boneco, K = J.Moveis.CONTORNO, U = 16, piso = Math.floor, S = Math.sin, C = Math.cos, W = J.Agua = {};
const ac = n => { const v = S(n * 127.1 + 11.7) * 43758.5453; return v - piso(v); }, vai = (t, v, i, n) => { const f = t * v + i / n; return f - piso(f); }, br = a => 'rgba(255,255,255,' + a.toFixed(2) + ')', az = a => 'rgba(190,232,248,' + a.toFixed(2) + ')';
const temAgua = o => !!o && !o.sumiu && (/^(mar|lago)$/.test(o.t) || J.OBJ[o.t].classes.indexOf('nadar') >= 0 && J.OBJ[o.t].forma === 'agua');

A.naAgua = (c, q) => {
  const R = c.R, p = c.p, M = c.M, v = c.v, ob = temAgua(c.em) ? c.em : c.ob || c.em, onde = ob ? ob.c : p.c; R.sobre = 1;
  if (q.agua === 'nado') {
    const lin = piso(onde / M.W); let a = onde % M.W, b = a; const e = x => temAgua(M.objEm[lin * M.W + x]); while (e(a - 1) && onde % M.W - a < 5) a--; while (e(b + 1) && b - onde % M.W < 5) b++; const L = Math.max(0, (b - a + 1) * U - 30), raia = (p.id * 7 % 3 - 1) * 2, k = piso(c.t / 9 + c.s), modo = p.idade < 9 ? 'boia' : L < 14 ? ['pe', 'costas', 'pe', 'mergulho'][k % 4] : ['crawl', 'crawl', 'crawl', 'costas', 'crawl', 'mergulho'][k % 6], vel = modo === 'crawl' ? 11 : modo === 'costas' ? 6 : modo === 'boia' ? 4 : 0;
    if (v.nx == null || v.na !== a) { v.nx = L * ((p.id * .37 + .2) % 1); v.nd = p.id % 2 ? 1 : -1; v.na = a; v.nt = c.t; } const dt = Math.max(0, Math.min(.2, c.t - v.nt)); v.nt = c.t; if (L) { v.nx += v.nd * vel * dt; if (v.nx > L) { v.nx = L; v.nd = -1; } if (v.nx < 0) { v.nx = 0; v.nd = 1; } }
    const anda = modo === 'crawl' || modo === 'costas'; R.x = L ? a * U + 15 + v.nx + (anda ? v.nd * 9 : 0) : (onde % M.W) * U + 8 + S(c.t * .5 + c.s) * 2; const ab = temAgua(M.objEm[onde + M.W]) ? 1 : 0, ac2 = temAgua(M.objEm[onde - M.W]) ? 1 : 0; R.y = lin * U + (ab ? 11 + raia : 8 + raia * .4); const area = [a * U + 3, (lin - ac2) * U + 3, (b + 1) * U - 3, (lin + 1 + ab) * U - 4]; R.d = v.nd > 0 ? 'l' : 'e'; R.pose = 'andar'; R.corpo = 10; R.agua = { modo, f: c.t * (modo === 'costas' ? .55 : .95) + c.s, d: v.nd, s: c.s, area }; if (modo === 'pe' || modo === 'boia') R.d = 'f'; if (modo === 'mergulho') R.agua.k = (c.t + c.s * 9) % 9 / 9; return;
  }
  R.d = 'f'; const x0 = (onde % M.W) * U, y0 = piso(onde / M.W) * U; if (v.bt == null || c.t - v.bu > 2) v.bt = c.t; v.bu = c.t; const f = (c.t - v.bt) / 11 % 1, fase = f < .22 ? 0 : f < .66 ? 1 : f < .9 ? 2 : 3, esp = fase === 0 ? 0 : fase === 1 ? (f - .22) / .44 : fase === 2 ? 1 - (f - .66) / .24 : 0; R.x = x0 + 8;
  R.agua = { modo: q.agua, fase, esp, s: c.s, vidro: q.vidro, menor: p.idade < 18, ob };
  if (q.agua === 'tina') { R.y = y0 + 10; R.pose = 'sentar' + (fase === 1 ? 'Agir' : fase === 2 ? 'Falar' : fase === 3 ? 'Piscar' : ''); R.n = piso(c.t * 3) % 2; if (/^sentar(Piscar)?$/.test(R.pose)) R.n = 0; }
  else if (q.agua === 'molho') { R.y = y0 + 13; R.pose = piso(c.t / 4 + c.s) % 3 ? 'piscar' : 'andar'; R.n = 0; R.agua.nivel = q.nivel || 13; if (q.anda) R.x += S(c.t * .8 + c.s) * 3; }
  else { R.y = y0 + (q.y || 12); R.pose = fase === 1 ? 'agir' : fase === 3 ? 'andar' : 'festa'; R.n = fase === 3 ? 0 : piso(c.t * (fase === 1 ? 4 : 1.6)) % 2; if (fase === 3) R.x += S(c.t * 22) * .7; }
};

function ondas(r, t, l, s, forte) { for (let i = 0; i < 3; i++) { const f = vai(t, .45, i, 3), w = l * (.7 + f * .9), a = (1 - f) * (forte || .55), y = -1 + f * 3; r(br(a), -w, y, w * .55, 1); r(br(a), w * .45, y, w * .55, 1); r(br(a * .7), -w * .5, y + 1 + f * 2, w, 1); } r(br(.85), -l * .55 + S(t * 3 + s) * 1.5, 0, l * .5, 1); r(br(.7), l * .1 - S(t * 2.4 + s) * 1.5, 1, l * .4, 1); }
function respingo(r, t, x, n, h, s) { for (let i = 0; i < n; i++) { const f = vai(t, 1.9, i, n), g = ac(piso(t * 1.9 + i / n) * 3 + i + s), dx = (g - .5) * 9 * f, y = -h * (f * 4 * (1 - f)) * (.5 + g * .5); r(i % 3 ? '#ffffff' : '#bfe8f7', x + dx, y, f < .6 ? 2 : 1, f < .6 ? 2 : 1); } }
function linha(r, cor, x0, y0, x1, y1, g) { const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let i = 0; i <= n; i++) r(cor, x0 + (x1 - x0) * i / n - g / 2, y0 + (y1 - y0) * i / n - g / 2, g, g); }
function bola(r, x, y, d) { r('#ffffff', x + 1, y, d - 2, d); r('#ffffff', x, y + 1, d, d - 2); r('#cfe8f3', x + d - 2, y + d - 2, 1, 1); r('#e6f5fb', x + 1, y + d - 1, d - 2, 1); }
const recorte = (P, x, y0, y1, faz) => { const g = P.g; g.save(); g.beginPath(); g.rect(P.ox + (x - 22) * P.px, P.oy + y0 * P.px, 44 * P.px, (y1 - y0) * P.px); g.clip(); faz(); g.restore(); };
function dentro(P, G, faz) { const g = P.g, q = G.area; if (!q) { faz(); return; } g.save(); g.beginPath(); g.rect(P.ox + q[0] * P.px, P.oy + q[1] * P.px, (q[2] - q[0]) * P.px, (q[3] - q[1]) * P.px); g.clip(); faz(); g.restore(); }
const vis = p => p.vis || B.visual(p), tom = (c, k) => { const n = parseInt(c.slice(1), 16), q = v => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); return 'rgb(' + q(n >> 16) + ',' + q(n >> 8 & 255) + ',' + q(n & 255) + ')'; }, hex = c => /^#[0-9a-f]{6}$/i.test(c || '') ? c : '#d9a27a', ralo = (c, a) => { const n = parseInt(hex(c).slice(1), 16); return 'rgba(' + (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; };

function crawl(P, R, p) {
  const { t } = P, G = R.agua, v = vis(p), pele = hex(v.pele), roupa = hex(v.corRoupa), x = R.x, y = R.y, d = G.d, lap = P.lapis(x, y), r = d > 0 ? lap : E.espelho(lap), alt = B.altura(p, 'andar'), sobe = S(t * 3.4 + G.s) * .6, ch = Math.min(1, alt / 26), bate = S(t * 15 + G.s), T = P.lapis(x, y);
  dentro(P, G, () => { for (let i = 0; i < 4; i++) { const f = vai(t, .9, i, 4), w = 3 + f * 5; r(br(.55 * (1 - f)), -14 - f * 14, 1 + f * 4, w, 1); r(br(.45 * (1 - f)), -14 - f * 14, 1 - f * 3, w, 1); }
  r(ralo(pele, .38), -22 * ch, 1 + bate * 1.3, 11, 2); r(ralo(pele, .3), -22 * ch, 3 - bate * 1.3, 11, 2); r(ralo(roupa, .55), -13 * ch, 1, 7, 4); r(ralo(roupa, .45), -7, 1, 7, 4); });
  const braco = (f, longe) => { const a = f * 6.283, sx = -3, sy = -2 + sobe, hx = sx + C(a) * 9, hy = sy - S(a) * 8, ex = sx + C(a + .55) * 5, ey = sy - S(a + .55) * 5.4, cor = longe ? tom(pele, -.18) : pele; if (S(a) > -.12) { linha(r, K, sx, sy, ex, ey, 4); linha(r, K, ex, ey, hx, hy, 4); linha(r, cor, sx, sy, ex, ey, 2); linha(r, cor, ex, ey, hx, hy, 2); } else { linha(r, ralo(pele, .34), sx, 1, hx, Math.max(2, hy), 2); } const e = f - piso(f); if (e < .1 || e > .93) respingo(r, t * 1.4, 7, 5, 6, G.s); };
  const f = G.f - piso(G.f), z = (G.f + .5) - piso(G.f + .5); braco(z, 1);
  r(K, -13 * ch, -3 + sobe, 11, 3); r(tom(roupa, .12), -12 * ch, -2 + sobe, 9, 1); r(roupa, -12 * ch, -1 + sobe, 9, 2); r(tom(roupa, -.25), -14 * ch, 0, 4, 1);
  const respira = piso(G.f) % 2 === 0 && f > .1 && f < .55, desce = respira ? 13 : 11; recorte(P, x, y - 40, y + 1, () => B.desenhar(P.g, p, respira ? 'falar' : 'piscar', respira ? 'f' : d > 0 ? 'l' : 'e', respira ? 1 : 0, 0, P.ox + (x + 3 * d) * P.px, P.oy + (y + alt - desce + sobe) * P.px, P.px));
  braco(f, 0); r(br(.95), 6 + S(t * 5) * 1, 0, 4, 1); r(br(.8), -12 + S(t * 4), 1, 6, 1); r(br(.7), -3, 1, 7, 1); respingo(r, t * 1.2, -20 * ch, 7, 8, G.s + 5); r(br(.9), -23 * ch, 0, 6, 1); void T;
}
function deCostas(P, R, p, parado) {
  const { t, g, px } = P, G = R.agua, x = R.x, y = R.y, d = G.d, r0 = P.lapis(x, y), r = d > 0 ? r0 : E.espelho(r0), alt = B.altura(p, 'festa'), n = piso(t * (parado ? .8 : 2.2)) % 2, bal = S(t * 1.7 + G.s) * .7; dentro(P, G, () => ondas(P.lapis(x, y + 3), t, 14, G.s, .4));
  g.save(); g.translate(P.ox + x * px, P.oy + (y + bal) * px); g.rotate(d * Math.PI / 2); B.desenhar(g, p, n ? 'festa' : 'piscar', 'f', n ? piso(t * 1.1) % 2 : 0, 1, 0, alt / 2 * px, px); g.restore();
  for (let i = 0; i < 7; i++) r(i % 2 ? br(.7) : az(.8), -12 + i * 4 + S(t * 2 + i) * 1.2, 4 + (i % 3) + bal, 4, 1); r('rgba(95,180,220,.42)', -13, 3 + bal, 20, 3); r(br(.6), -13 + S(t * 3) * 2, 3 + bal, 8, 1); if (!parado) respingo(r, t, -14, 4, 5, G.s);
}
function emPe(P, R, p, boia) {
  const { t } = P, G = R.agua, x = R.x, y = R.y, alt = B.altura(p, 'andar'), sobe = S(t * 2.6 + G.s) * 1, r = P.lapis(x, y), v = vis(p); dentro(P, G, () => { ondas(r, t, boia ? 13 : 10, G.s); r(ralo(v.corRoupa, .4), -4, 2, 8, 4); });
  if (boia) { r(K, -10, -4 + sobe, 20, 5); r('#e8503a', -9, -3 + sobe, 18, 3); r('#fffaf0', -5, -3 + sobe, 4, 2); r('#fffaf0', 5, -3 + sobe, 3, 2); }
  const n = piso(t * (boia ? 3.5 : 2)) % 2; recorte(P, x, y - 40, y + 1 + sobe, () => B.desenhar(P.g, p, boia ? 'festa' : n ? 'agir' : 'falar', 'f', n, 1, P.ox + x * P.px, P.oy + (y + alt - (boia ? 17 : 15) + sobe) * P.px, P.px));
  if (boia) { r(K, -11, -1 + sobe, 22, 6); r(K, -9, 4 + sobe, 18, 2); r('#e8503a', -10, 0 + sobe, 20, 4); r('#ff7a62', -10, 0 + sobe, 20, 1); r('#fffaf0', -7, 0 + sobe, 4, 4); r('#fffaf0', 3, 0 + sobe, 4, 4); r('#c23a28', -9, 4 + sobe, 18, 1); if (n) { respingo(r, t, -11, 4, 6, G.s); respingo(r, t + .3, 11, 4, 6, G.s + 2); } }
  else { for (const l of [-1, 1]) r(br(.8), l * (6 + n) - 2, sobe, 4, 1); r(az(.9), -5, 0 + sobe, 10, 1); }
}
function mergulho(P, R, p) {
  const k = R.agua.k, { t } = P, x = R.x, y = R.y, r = P.lapis(x, y), alt = B.altura(p, 'andar'); if (k > .66 || k < .12) { emPe(P, R, p, 0); if (k > .66 && k < .74) { respingo(r, t * 1.3, 0, 12, 14, 3); } return; } dentro(P, R.agua, () => ondas(r, t, 9, R.agua.s));
  if (k < .3) { const f = (k - .12) / .18, afunda = f * f * 17; recorte(P, x, y - 40, y + 1, () => { const g = P.g; g.save(); g.translate(P.ox + x * P.px, P.oy + (y + afunda) * P.px); g.scale(1, -1); B.desenhar(g, p, 'andar', 'f', 1 + piso(t * 7) % 2, 0, 0, 13 * P.px, P.px); g.restore(); }); respingo(r, t, 0, 9, 10, 1); void alt; }
  else dentro(P, R.agua, () => { const s = S(t * 1.5) * 5; r(ralo(vis(p).pele, .22), s - 9, 4, 12, 3); r(ralo(vis(p).corRoupa, .3), s - 6, 4, 7, 3); for (let i = 0; i < 6; i++) { const f = vai(t, .8, i, 6); r(br(.9 * (1 - f * .5)), s + (ac(i * 7) - .5) * 9 + S(t * 4 + i), 5 - f * 6, 2, 2); } });
}

const TUFOS = [[-5, .3, 4], [0, .28, 4], [3, .3, 4], [-4, .18, 4], [1, .19, 4], [-6, .38, 4], [4, .38, 4], [-2, .36, 4], [-6, .22, 3], [4, .2, 4], [-3, .08, 3], [2, .1, 3]];
function espuma(r, t, alt, f, cai) { const n = Math.ceil(TUFOS.length * Math.min(1, f * 1.4)); for (let i = 0; i < n; i++) { const q = TUFOS[i], d = Math.max(3, Math.round(q[2] * Math.min(1, .55 + f * .6))); bola(r, q[0] + S(t * 2 + i) * .4, Math.min(-3, -alt * q[1] + cai * 12 * (.6 + ac(i))) - d / 2, d); } }
function touca(r, t, alt, f, d) { if (f < .12) return; const h = Math.round(2 + f * 4); for (const q of [[-6, 0, 5], [-2, -2, 6], [2, 0, 5], [-4, -h + 1, 5], [0, -h, 4]]) bola(r, q[0] + S(t * 3 + q[0]) * .3, -alt - 1 + q[1] + (d || 0), q[2]); }
function vapor(r, t, s, n, a0) { for (let i = 0; i < n; i++) { const f = vai(t, .16, i, n), w = 6 + f * 7, x = (ac(i * 5 + s) - .5) * 18 + S(t * .8 + i) * 2, y = -2 - f * 32, a = a0 * S(f * 3.14); r('rgba(240,250,253,' + a.toFixed(2) + ')', x - w / 2, y, w, w * .5); r('rgba(240,250,253,' + (a * .8).toFixed(2) + ')', x - w / 2 + 1, y - 1, w - 2, w * .5 + 2); } }
function ducha(P, R, p, faz) {
  const { t } = P, G = R.agua, x = R.x, y = R.y, r = P.lapis(x, y), alt = B.altura(p, R.pose), cai = G.fase === 2 ? 1 - G.esp : 0;
  r('rgba(150,210,235,.45)', -8, -1, 16, 4); r('rgba(150,210,235,.45)', -6, -2, 12, 6); for (let i = 0; i < 9; i++) { const f = vai(t, 2.1, i, 9); r(az(.75), -7 + i * 1.8, -alt - 9 + f * (alt + 8), 1, 4); } vapor(r, t, G.s, 4, .5); faz();
  espuma(r, t, alt, Math.max(.34, G.esp), cai); touca(r, t, alt, G.esp, cai * 6);
  for (let i = 0; i < 10; i++) { const f = vai(t, 2.4, i, 10), a = -8 + ac(i * 3 + 1) * 16; r(i % 3 ? az(.85) : br(.95), a, -alt - 9 + f * (alt + 9), 1, 3); }
  for (let i = 0; i < 5; i++) { const f = vai(t, 2.7, i, 5), l = i % 2 ? 1 : -1; r(br(.9 - f * .6), l * (2 + f * 6), -alt - 1 - S(f * 3.14) * 3, 1, 1); r(br(.9 - f * .6), l * (3 + f * 6), 1 - S(f * 3.14) * 4, 1, 1); } r(br(.8), -7 + S(t * 6), 1, 5, 1); r(br(.8), 2 - S(t * 5), 2, 5, 1);
  if (G.vidro) box(r, t, G.menor, alt); else vapor(r, t + 3, G.s + 4, 3, .4); if (G.fase === 2) for (let i = 0; i < 4; i++) { const f = vai(t, .8, i, 4); bola(r, -7 + i * 4, -8 + f * 9, 3); }
}
function box(r, t, fechado, alt) { const L = -10, T = -alt - 7, H = alt + 10, k0 = Math.round(alt * .5) + 8, forte = fechado ? .9 : .7; r('rgba(205,236,244,.13)', L, T, 20, H); for (let j = k0 - 3; j < H; j++) r('rgba(226,243,248,' + Math.min(forte, (j - k0 + 4) / 7 * forte).toFixed(2) + ')', L, T + j, 20, 1); r('rgba(255,255,255,.5)', L + 2, T + 3, 1, 10); r('rgba(255,255,255,.35)', L + 4, T + 3, 1, 6); for (let i = 0; i < 5; i++) { const f = vai(t, .13, i, 5), a = L + 2 + ac(i * 9) * 16; r('rgba(140,196,216,.8)', a, T + k0 + f * (H - k0 - 3), 1, 2); r('rgba(150,200,218,.35)', a, T + k0, 1, f * (H - k0 - 3)); } r('#7f929c', L - 1, T - 1, 22, 1); r('#c9d6db', L - 1, T, 22, 1); r('#7f929c', L - 1, T, 1, H + 1); r('#7f929c', L + 20, T, 1, H + 1); r('#7f929c', L - 1, T + H, 22, 1); r('#5b6b74', L + 17, T + (H >> 1), 1, 5); }
function tina(P, R, p, faz) {
  const { t } = P, G = R.agua, x = R.x, y = R.y, r = P.lapis(x, y), alt = B.altura(p, R.pose), sobe = S(t * 1.6) * .4; vapor(r, t, G.s, 4, .5); recorte(P, x, y - 40, y - 2, faz); touca(r, t, alt, G.esp, 0);
  for (let i = 0; i < 9; i++) { const d = 4 + (i * 7 % 3); bola(r, -9 + i * 2 + S(t + i) * .4, -5 - (i * 5 % 4) + (i > 2 && i < 6 ? 2 : 0) + sobe, d); } P.faixa(G.ob, 9, 16);
  const pt = S(t * 1.1) * 1.4; r(K, 3 + pt, -8 + sobe, 5, 4); r('#ffd23f', 4 + pt, -7 + sobe, 3, 3); r(K, 5 + pt, -10 + sobe, 4, 3); r('#ffd23f', 6 + pt, -9 + sobe, 2, 2); r('#f08a3c', 8 + pt, -8 + sobe, 1, 1); if (G.fase === 3) { r(vis(p).pele, -9, -7, 2, 4); r(K, -10, -8, 4, 1); r(K, -10, -7, 1, 4); r(K, -7, -7, 1, 3); }
  E.FX.bolha(P.lapis(x + 14, y - 8), t, G.s); E.FX.bolha(P.lapis(x - 14, y - 6), t + 1, G.s + 3);
}
function molho(P, R, p, faz) { const { t } = P, G = R.agua, x = R.x, y = R.y, n = G.nivel, r = P.lapis(x, y - n), v = vis(p); r(ralo(v.pele, .32), -4, 1, 8, Math.min(8, n - 3)); recorte(P, x, y - 40, y - n + 1, faz); ondas(r, t, 11, G.s, .6); vapor(P.lapis(x, y - n), t, G.s, 3, .45); }
function queda(P, R, p, faz) { const { t } = P, G = R.agua, x = R.x, y = R.y, r = P.lapis(x, y), alt = B.altura(p, R.pose); faz(); espuma(r, t, alt, Math.max(.3, G.esp), 0); for (let i = 0; i < 16; i++) { const f = vai(t, 1.8, i, 16), a = -9 + ac(i * 3 + 2) * 18; r(i % 3 ? 'rgba(190,232,248,.62)' : br(.8), a, -alt - 8 + f * (alt + 9), i % 4 ? 1 : 2, 6); } if (G.menor) for (let j = 0; j < 14; j++) r('rgba(222,243,250,' + (.35 + j * .035).toFixed(2) + ')', -8 + S(t * 6 + j) * .6, -14 + j, 16, 1); for (let i = 0; i < 7; i++) bola(r, -10 + i * 3 + S(t * 4 + i), -2 - (i % 2) * 2, 4); vapor(r, t, G.s, 3, .5); respingo(r, t, 0, 8, 7, G.s); }

W.desenhar = (P, R, p, faz) => { const k = R.agua.modo; if (k === 'crawl') crawl(P, R, p); else if (k === 'costas') deCostas(P, R, p, 0); else if (k === 'pe') emPe(P, R, p, 0); else if (k === 'boia') emPe(P, R, p, 1); else if (k === 'mergulho') mergulho(P, R, p); else if (k === 'tina') tina(P, R, p, faz); else if (k === 'molho') molho(P, R, p, faz); else if (k === 'queda') queda(P, R, p, faz); else ducha(P, R, p, faz); };

Object.assign(E.TAPA, {
  porta(r, t) { r(K, -1, -4, 3, 19); r('#8b9aa1', 0, -3, 1, 17); r(K, 14, -4, 3, 19); r('#8b9aa1', 15, -3, 1, 17); r(K, 2, 1, 12, 10); r('#5f9fb3', 2, 2, 12, 8); r('#7fbccd', 2, 2, 12, 1); r('#4a8295', 2, 9, 12, 1); r('#4a8295', 7, 3, 1, 6); r('#e8503a', 11, 5, 2, 2); r('#fffaf0', 11, 5, 1, 1); },
  tapume(r) { r(K, -2, 3, 20, 12); for (let i = 0; i < 4; i++) { r(i % 2 ? '#c08d4e' : '#cf9d5c', -1 + i * 4.6, 4 - (i % 2), 4, 10); r('#e4bb80', -1 + i * 4.6, 4 - (i % 2), 4, 1); r('#8a5d30', 0 + i * 4.6, 8, 1, 1); } r('#a97843', -1, 11, 18, 1); },
  moita(r, t) { const x = S(t * 5) > .7 ? 1 : 0; for (const q of [[-4, 5, 9, 9], [4, 3, 9, 11], [11, 6, 8, 8]]) { r(K, q[0] - 1 + x, q[1], q[2] + 2, q[3]); r(K, q[0] + x, q[1] - 1, q[2], q[3] + 2); } for (const q of [[-4, 5, 9, 9], [4, 3, 9, 11], [11, 6, 8, 8]]) { r('#3f8f4c', q[0] + x, q[1], q[2], q[3]); r('#62b56a', q[0] + x, q[1], q[2] - 2, 2); r('#2f6e3a', q[0] + 1 + x, q[1] + q[3] - 2, q[2] - 1, 2); } for (const q of [[-1, 9], [7, 7], [14, 9], [3, 12], [10, 12]]) r('#8fd07c', q[0] + x, q[1], 2, 1); r('#f49ac1', 6 + x, 5, 1, 1); r('#f49ac1', 13 + x, 8, 1, 1); },
  bacia(r, t) { r(K, -1, 6, 18, 7); r(K, 1, 12, 14, 3); r('#7fa6d8', 0, 7, 16, 5); r('#a9c6ea', 0, 7, 16, 1); r('#5f86b8', 2, 12, 12, 2); for (let k = 0; k < 7; k++) bola(r, -1 + k * 2.4 + S(t * 2 + k) * .4, 3 + (k * 3 % 3) - (k === 0 || k === 6 ? 1 : 0), 4); const y = 2 + S(t * 3) * .6; r(K, 12, y - 1, 5, 4); r('#ffd23f', 13, y, 3, 2); r('#f08a3c', 16, y, 1, 1); if (S(t * 7) > .3) { r('#bfe8f7', 1, -1, 1, 2); r('#bfe8f7', 14, -2, 1, 2); r('#ffffff', 4, -2, 1, 1); } },
  toalha(r) { r(K, 4, 9, 9, 6); r('#fffaf0', 5, 10, 7, 4); r('#dfe8eb', 5, 13, 7, 1); r('#8fc3ea', 5, 10, 1, 1); r('#8fc3ea', 11, 10, 1, 1); r('#f49ac1', 8, 11, 1, 1); },
});
delete E.TAPA.cortina; delete E.TAPA.espuma; delete E.TAPA.agua;
})(MLS);
