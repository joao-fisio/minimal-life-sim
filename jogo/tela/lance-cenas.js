(function (J) {
'use strict';
const N = J.Cenas = {}, lim = J.lim, B = J.Boneco, CO = J.CORES_DO_LANCE, S = Math.sin, PI = Math.PI;
let g, W, H, R, X, Y, T, D, C, V, sem = 1;
const ac = i => { const v = S(i * 127.1 + sem * 311.7) * 43758.5453; return v - Math.floor(v); }, sai = u => 1 - Math.pow(1 - lim(u, 0, 1), 3), liso = u => { u = lim(u, 0, 1); return u * u * (3 - 2 * u); }, mola = u => { u = lim(u, 0, 1); return 1 + Math.pow(1 - u, 2) * S(u * 11) * .5 - Math.pow(1 - u, 4); }, quica = u => { u = lim(u, 0, 1); const n = 7.5625, d = 2.75; return u < 1 / d ? n * u * u : u < 2 / d ? n * (u -= 1.5 / d) * u + .75 : u < 2.5 / d ? n * (u -= 2.25 / d) * u + .9375 : n * (u -= 2.625 / d) * u + .984375; };
const cx = (cor, x, y, w, h) => { g.fillStyle = cor; g.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.ceil(w)), Math.max(1, Math.ceil(h))); }, px = () => Math.max(1, Math.round(R / 34)), poli = (cor, l) => { g.fillStyle = cor; g.beginPath(); l.forEach((p, i) => { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.closePath(); g.fill(); };

const guardados = {}, folha = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
N.ator = (k, cores) => { const A = J.ATORES[k], id = k + (/[xyz]/.test(A.join('')) ? cores.join() : ''); if (guardados[id]) return guardados[id]; const c = folha(A[0].length, A.length), q = c.getContext('2d'); A.forEach((l, y) => { for (let x = 0; x < l.length; x++) { const e = l.charAt(x), cor = e === 'x' ? cores[1] : e === 'y' ? cores[2] : e === 'z' ? cores[3] : CO[e]; if (cor) { q.fillStyle = cor; q.fillRect(x, y, 1, 1); } } }); return (guardados[id] = c); };
const gente = {}; N.esquece = () => { for (const k in gente) delete gente[k]; };
const pessoa = (tipo, p, pose, lado) => { const id = tipo + p.id + pose + lado; if (gente[id]) return gente[id]; const c = folha(36, 64), q = c.getContext('2d'); B.desenhar(q, p, p.idade < 1 ? 'sentar' : pose, p.idade < 1 ? 'f' : lado, 0, p.humor == null ? 1 : p.humor, 18, 60, 2); if (tipo === 'vulto') { q.globalCompositeOperation = 'source-in'; q.fillStyle = '#120b18'; q.fillRect(0, 0, 36, 64); q.globalCompositeOperation = 'source-over'; } if (tipo !== 'rosto') return (gente[id] = c); const d = q.getImageData(0, 0, 36, 64).data; let topo = 0; fora: for (let y = 0; y < 64; y++) for (let x = 0; x < 36; x++) if (d[(y * 36 + x) * 4 + 3] > 40) { topo = y; break fora; } const e = folha(36, 34); e.getContext('2d').drawImage(c, 0, topo, 36, 34, 0, 0, 36, 34); return (gente[id] = e); };

const M = N.MOVE = {
  cai: (t, o) => { o.y -= (1 - quica(t / .8)) * 3; }, desce: (t, o, a) => { o.y -= (1 - liso(t / (D * .8))) * (+a || 2.6); o.r += S(t * 2.2) * .12; }, sobe: (t, o) => { o.y += (1 - mola(t / .6)) * 2.4; }, esq: (t, o) => { o.x -= (1 - sai(t / .5)) * 3; }, dir: (t, o) => { o.x += (1 - sai(t / .5)) * 3; },
  passa: (t, o, a) => { o.x += -2.6 + 5.2 * lim(t / (D * (+a || .95)), 0, 1); }, volta: (t, o, a) => { o.x += 2.6 - 5.2 * lim(t / (D * (+a || .95)), 0, 1); }, foge: (t, o, a) => { o.x += Math.pow(t / D, 2) * (+a || 3); }, avoa: (t, o, a) => { o.y -= Math.pow(t / D, 1.6) * (+a || 2.6); o.x += S(t * 2.4) * .08; },
  pula: (t, o) => { o.e *= Math.max(.01, mola(t / .5)); }, cresce: (t, o, a) => { o.e *= 1 + (+a || .3) * t / D; }, encolhe: (t, o, a) => { o.e *= Math.max(.05, 1 - (+a || .5) * liso(t / D)); }, bate: (t, o) => { const u = lim(t / .22, 0, 1); o.e *= 3.4 - 2.4 * u * u; o.a *= u; if (t > .22) { const k = Math.max(0, 1 - (t - .22) / .3); o.x += S(t * 90) * .04 * k; o.y += Math.cos(t * 77) * .04 * k; } },
  treme: (t, o, a) => { const f = +a || .05; o.x += (ac(Math.floor(t * 26)) - .5) * f * 2; o.y += (ac(Math.floor(t * 26) + 50) - .5) * f * 2; }, pendura: (t, o, a) => { o.r += S(t * 5) * (+a || .4) * Math.max(.25, 1 - t / D * .7); o.pe = -1; }, balanca: (t, o, a) => { o.r += S(t * 4) * (+a || .14); }, gira: (t, o, a) => { o.sx *= Math.cos(t * (+a || 5)); }, roda: (t, o, a) => { o.r += t * (+a || 2); }, tomba: (t, o, a) => { o.r += quica((t - .5) / .7) * (+a || 1.4) * (t > .5 ? 1 : 0); o.pe = 1; }, inclina: (t, o, a) => { o.r += +a || .2; },
  pulsa: (t, o, a) => { const b = (t * 1.3) % 1; o.e *= 1 + (b < .12 ? b / .12 : b < .3 ? 1 - (b - .12) / .18 : b < .4 ? (b - .3) / .1 * .6 : Math.max(0, .6 - (b - .4) * 3)) * (+a || .16); }, flutua: (t, o, a) => { o.y += S(t * 2.4) * (+a || .08); }, nasce: (t, o, a) => { o.a *= lim(t / (+a || .5), 0, 1); }, some: (t, o, a) => { const f = +a || .6; o.a *= 1 - lim((t / D - f) / (1 - f), 0, 1); }, pisca: (t, o, a) => { if ((t * (+a || 3)) % 1 > .55) o.a = 0; }, espelha: (t, o) => { o.sx *= -1; }, chega: (t, o, a) => { o.x += (+a || .3) * liso(t / (D * .45)); }, golpe: (t, o, a) => { const u = (t * 1.9) % 1; o.r += (u < .3 ? u / .3 : 1 - (u - .3) / .7) * (+a || -.8); o.pe = 1; }, estica: (t, o, a) => { o.sx *= 1 + S(t * 9) * (+a || .08); o.sy *= 1 - S(t * 9) * (+a || .08); },
  corre: (t, o) => { o.y -= Math.abs(S(t * 11)) * .09; o.r += S(t * 11) * .06; }, vai: (t, o, a) => { const v = String(a || '0/0').split('/'), u = sai(t / (D * .5)); o.x += +v[0] * u; o.y += (+v[1] || 0) * u; },
};
const PINTA = { racha: 1, junta: 1, chove: 1, explode: 1, fila: 1, sobem: 1, enche: 1, esvazia: 1, troca: 1, orbita: 1, rasga: 1 };
const por = (c, o, sx0, sy0, sw, sh) => { const w0 = sw || c.width, h0 = sh || c.height, s = R * o.e * 1.7 / Math.max(c.width, c.height, 13), w = w0 * s, h = h0 * s; if (o.a <= 0 || s <= 0) return; g.save(); g.globalAlpha = lim(o.a, 0, 1) * o.g; g.translate(X + o.x * R, Y + o.y * R + (o.pe || 0) * h / 2); g.rotate(o.r); if (o.sx !== 1 || o.sy !== 1) g.scale(Math.abs(o.sx) < .06 ? .06 : o.sx, o.sy); g.imageSmoothingEnabled = false; g.drawImage(c, sx0 || 0, sy0 || 0, w0, h0, -w / 2, -h / 2 - (o.pe || 0) * h / 2, w, h); g.restore(); };
const copia = (o, m) => Object.assign({}, o, m), LARGO = c => R * 1.7 / Math.max(c.width, c.height, 13) * c.width / R;
const pintar = { racha: (c, o, t, a) => { const f = +a || .35, u = sai((t - D * f) / .5) * (t > D * f ? 1 : 0), m = c.width / 2, d = LARGO(c) * o.e / 4; por(c, copia(o, { x: o.x - d - u * .22, r: o.r - u * .2, y: o.y + u * .1 }), 0, 0, m, c.height); por(c, copia(o, { x: o.x + d + u * .22, r: o.r + u * .2, y: o.y + u * .1 }), m, 0, m, c.height); },
  rasga: (c, o, t) => pintar.racha(c, copia(o, { y: o.y }), t, .3), junta: (c, o, t) => { const u = 1 - sai(t / (D * .4)), m = c.width / 2, d = LARGO(c) * o.e / 4; por(c, copia(o, { x: o.x - d - u * 1.6, r: o.r - u }), 0, 0, m, c.height); por(c, copia(o, { x: o.x + d + u * 1.6, r: o.r + u }), m, 0, m, c.height); },
  chove: (c, o, t, a) => { const n = +a || 14; for (let i = 0; i < n; i++) { const v = .5 + ac(i) * .8, u = (ac(i + 20) + t * v * .5) % 1; por(c, copia(o, { x: (ac(i + 40) - .5) * 2 * Math.max(1, W / R / 2.1), y: -1.5 + u * 3, r: t * (ac(i + 60) - .5) * 4, e: o.e * (.6 + ac(i + 80) * .7) })); } }, sobem: (c, o, t, a) => { const n = +a || 9; for (let i = 0; i < n; i++) { const u = (ac(i + 20) * .9 + t * (.24 + ac(i) * .3)) % 1.1; por(c, copia(o, { x: (ac(i + 40) - .5) * 2.4 + S(t * 2 + i) * .06, y: 1.5 - u * 3, e: o.e * (.7 + ac(i + 80) * .6) })); } },
  explode: (c, o, t, a) => { const n = +a || 12, u = sai(t / (D * .5)); for (let i = 0; i < n; i++) { const b = i / n * 6.283 + ac(i), d = u * (.7 + ac(i + 9) * .8); por(c, copia(o, { x: o.x + Math.cos(b) * d, y: o.y + S(b) * d + u * u * .25, r: b + t * 2, a: o.a * (1 - Math.max(0, t / D - .6) * 2) })); } }, orbita: (c, o, t, a) => { const n = +a || 5; for (let i = 0; i < n; i++) { const b = i / n * 6.283 + t * 1.2; por(c, copia(o, { x: o.x + Math.cos(b) * .85, y: o.y + S(b) * .5 })); } },
  fila: (c, o, t, a) => { const n = +a || 4, l = Math.min(.62, 2 / n); for (let i = 0; i < n; i++) { const q = t - i * D * .3 / n; if (q > 0) por(c, copia(o, { x: o.x + (i - (n - 1) / 2) * l, e: o.e * Math.max(.01, mola(q / .4)) })); } },
  enche: (c, o, t, a) => { const u = liso(t / (D * (+a || .6))), h = Math.max(1, Math.round(c.height * u)), s = LARGO(c) * o.e / c.width; por(c, copia(o, { a: o.a * .16 })); por(c, copia(o, { y: o.y + (c.height - h) * s / 2 }), 0, c.height - h, c.width, h); }, esvazia: (c, o, t, a) => { const u = 1 - liso((t - .4) / (D * (+a || .5))), w = Math.max(1, Math.round(c.width * u)), s = LARGO(c) * o.e / c.width; if (u > .02) por(c, copia(o, { x: o.x - (c.width - w) * s / 2 }), 0, 0, w, c.height); },
  troca: (c, o, t, a) => { const v = String(a).split('/'), f = +v[1] || .4, d = t - D * f; if (d < 0) return por(c, o); por(N.ator(v[0], C), copia(o, { e: o.e * (d < .3 ? 1 + .18 * S(d / .3 * PI) : 1) })); if (d < .14 && V.sobrio !== 1) { g.globalAlpha = (.14 - d) / .14 * .35; cx('#ffffff', 0, 0, W, H); g.globalAlpha = 1; } } };

const luz = (x, y, r, cor, a) => { if (r <= 1 || a <= 0) return; const f = g.createRadialGradient(x, y, 1, x, y, r); f.addColorStop(0, 'rgba(' + cor + ',' + lim(a, 0, 1).toFixed(3) + ')'); f.addColorStop(1, 'rgba(' + cor + ',0)'); g.fillStyle = f; g.fillRect(x - r, y - r, r * 2, r * 2); };
const E = N.EFEITO = {
  luz: (t, o, a) => luz(X + o.x * R, Y + o.y * R, R * 1.5 * o.e * (1 + S(T * 9) * .04), a === 'fria' ? '150,205,255' : a === 'rosa' ? '255,150,180' : '255,200,120', .75 * o.a), breu: (t, o, a) => { g.globalAlpha = (+a || .7) * o.a; cx('#05030a', 0, 0, W, H); g.globalAlpha = 1; },
  brilho: (t, o, a) => { const s = px() * 2; for (let i = 0; i < (+a || 9); i++) { const v = (t * 1.4 + ac(i)) % 1, x = X + (o.x + (ac(i + 10) - .5) * 2.1 * o.e) * R, y = Y + (o.y + (ac(i + 30) - .5) * 1.7 * o.e) * R, e = s * S(v * PI); if (e < .5) continue; cx('#fff6d0', x - e * 1.5, y - e / 4, e * 3, e / 2); cx('#fff6d0', x - e / 4, y - e * 1.5, e / 2, e * 3); } },
  chuva: (t, o, a) => { g.fillStyle = 'rgba(190,220,250,.65)'; const s = px(), n = +a || 70; for (let i = 0; i < n; i++) { const y = (ac(i + 50) + T * (1.2 + ac(i))) % 1, x = (ac(i + 99) + y * .12) % 1; g.fillRect(x * W, Y + (y * 3 - 1.5) * R, s, s * 7); } }, neve: (t, o, a) => { g.fillStyle = 'rgba(255,255,255,.9)'; const s = px(), n = +a || 60; for (let i = 0; i < n; i++) { const e = s * (1 + i % 3), y = (ac(i + 50) + T * (.12 + ac(i) * .2)) % 1, x = (ac(i + 99) + S(T + i) * .03 + T * .08 + 1) % 1; g.fillRect(x * W, Y + (y * 3 - 1.5) * R, e, e); } }, vento: () => { g.fillStyle = 'rgba(255,255,255,.35)'; const s = px(); for (let i = 0; i < 22; i++) { const x = (ac(i) + T * (.5 + ac(i + 9))) % 1.3 - .15; g.fillRect(x * W, Y + (ac(i + 30) * 3 - 1.5) * R + S(T * 4 + i) * s * 2, s * (10 + ac(i + 5) * 20), s); } },
  raio: (t, o, a) => { const k = Math.floor(t * 2.6), f = (t * 2.6) % 1; if (f > .42) return; const s = px() * 2; let x = X + (o.x + (ac(k * 7) - .5) * (+a || 1.6)) * R, y = Y - R * 1.4; for (let i = 0; i < 16; i++) { const n = x + (ac(k * 31 + i) - .5) * R * .34, h = R * .17; poli('#fff8d8', [[x - s, y], [x + s, y], [n + s, y + h], [n - s, y + h]]); x = n; y += h; } g.globalAlpha = (.42 - f) * .5; cx('#eaf0ff', 0, 0, W, H); g.globalAlpha = 1; },
  fogo: (t, o, a) => { const s = px() * 3, n = Math.ceil((+a || 2.4) * R / s), v = lim(t / .7, .1, 1) * o.e; for (let i = 0; i < n; i++) { const x = X + o.x * R + (i - n / 2) * s, b = Y + (o.y + .75) * R, m = 1 - Math.pow(Math.abs(i - n / 2) / (n / 2), 2) * .6, h = (5 + 5 * Math.abs(S(T * 5 + i * 1.7)) + 4 * Math.abs(S(T * 8.3 + i * .6))) * s * m * v * .8; cx('#c23a22', x, b - h, s, h); cx('#ff8a3a', x, b - h * .72, s, h * .72); cx('#ffc24a', x, b - h * .45, s, h * .45); cx('#fff2c0', x, b - h * .2, s, h * .2); } },
  fumo: (t, o, a) => { const s = px(); for (let i = 0; i < 12; i++) { const u = (t * .35 + ac(i)) % 1, e = s * (4 + u * 12); g.globalAlpha = (1 - u) * .5 * o.a; cx(a || '#b8b2c2', X + (o.x + S(u * 5 + i) * .22 + (ac(i + 9) - .5) * .4) * R - e / 2, Y + (o.y - u * 1.6) * R, e, e); } g.globalAlpha = 1; },
  confete: (t, o, a) => { const s = px() * 2, L = [C[1], C[2], C[3], '#ff8fae', '#7fe0d8', '#ffc24a']; for (let i = 0; i < (+a || 70); i++) { const u = (ac(i + 50) + t * (.28 + ac(i) * .3)) % 1, x = (ac(i + 99) + S(t * 3 + i) * .02) * W; cx(L[i % 6], x, Y + (u * 3 - 1.5) * R, s * Math.abs(S(t * 6 + i)) + 1, s * 1.5); } }, fogos: (t, o, a) => { const n = +a || 5, s = px() * 1.6; for (let i = 0; i < n; i++) { const q = t - i * D * .15, u = q / .95; if (u < 0 || u > 1.25) continue; const x = X + (ac(i) - .5) * R * 2.4, y = Y - (.2 + ac(i + 5) * .75) * R; if (u < .3) { cx('#fff2c0', x, y + (1 - u / .3) * R * 1.5, s, s * 5); continue; } const r = sai((u - .3) / .7) * R * .72; g.globalAlpha = lim((1.25 - u) * 2, 0, 1); for (let k = 0; k < 18; k++) { const b = k / 18 * 6.283; for (const f of [1, .62]) cx([C[2], '#ff8fae', '#7fe0d8', C[3]][(i + k) % 4], x + Math.cos(b) * r * f, y + S(b) * r * f + u * u * R * .14, s, s); } g.globalAlpha = 1; } },
  poeira: (t, o, a) => { const s = px() * 1.5; for (let i = 0; i < (+a || 26); i++) { const u = (t * .7 + ac(i)) % 1; g.globalAlpha = (1 - u) * .7; cx('#d8c4a4', X + (ac(i + 7) - .5) * R * 2.6, Y + (-1.4 + u * 2.6) * R, s * (1 + i % 2), s * (1 + i % 2)); } g.globalAlpha = 1; }, rachar: (t) => { const s = px() * 1.4, u = sai(t / (D * .55)); for (let k = 0; k < 7; k++) { let b = k / 7 * 6.283 + ac(k), x = X, y = Y; const n = Math.floor(u * 15); for (let i = 0; i < n; i++) { b += (ac(k * 40 + i) - .5) * 1.3; const nx = x + Math.cos(b) * R * .13 * (1 + k % 3 * .3), ny = y + S(b) * R * .13; const e = s * (2.4 - i * .12); poli('#0c0810', [[x - e, y - e], [x + e, y + e], [nx + e, ny + e], [nx - e, ny - e]]); if (i === 5) b += .7; x = nx; y = ny; } } },
  sismo: (t, o, a) => { const s = px(), n = Math.floor(W / s / 2), pico = a === 'fala' ? .5 : 1; cx('rgba(255,255,255,.08)', 0, Y - R, W, R * 2); let y0 = 0; for (let i = 0; i < n; i++) { const f = i / n, v = t * .9 - (1 - f) * 1.4, q = v < 0 ? .04 : Math.max(.05, Math.exp(-Math.pow((v % 1.3) - .5, 2) * 9)) * pico, y = S(i * 1.9 + Math.floor(t * 20) * .7) * S(i * .77) * q * R * .95; cx(C[2], i * s * 2, Y + Math.min(y, y0), s * 2, Math.abs(y - y0) + s * 1.5); y0 = y; } }, ondas: (t, o, a) => { for (let i = 0; i < 4; i++) { const u = (t * .8 + i / 4) % 1; g.globalAlpha = (1 - u) * .9; g.strokeStyle = a === 'claro' ? C[3] : C[2]; g.lineWidth = px() * 2.5; g.beginPath(); g.arc(X + o.x * R, Y + o.y * R, u * R * 1.4 * o.e, 0, 6.29); g.stroke(); } g.globalAlpha = 1; },
  feixe: (t, o, a) => { const b = -.5 + S(t * 2) * .5 * (+a || 1), x = X + o.x * R, y = Y + o.y * R, l = Math.hypot(W, H); g.globalAlpha = .3 * o.a; for (const f of [.24, .15]) poli('#fff2c0', [[x, y], [x + Math.cos(b - f) * l, y + S(b - f) * l], [x + Math.cos(b + f) * l, y + S(b + f) * l]]); g.globalAlpha = 1; }, holofotes: t => { g.globalAlpha = .26; for (let k = 0; k < 3; k++) { const x = X + (k - 1) * R * .95, b = 1.57 + S(t * 1.8 + k * 2) * .5, l = R * 3.2; poli(['#fff6d0', C[2], C[3]][k], [[x, Y - R * 1.6], [x + Math.cos(b - .16) * l, Y - R * 1.6 + S(b - .16) * l], [x + Math.cos(b + .16) * l, Y - R * 1.6 + S(b + .16) * l]]); } g.globalAlpha = 1; },
  tracos: () => { g.globalAlpha = .55; for (let i = 0; i < 30; i++) { const b = i / 30 * 6.283 + ac(i + Math.floor(T * 14)) * .2, r = R * (1.05 + ac(i + Math.floor(T * 14) * 3) * .3), l = R * 3, f = .012 + ac(i) * .02; poli('#ffffff', [[X + Math.cos(b) * r, Y + S(b) * r], [X + Math.cos(b - f) * l, Y + S(b - f) * l], [X + Math.cos(b + f) * l, Y + S(b + f) * l]]); } g.globalAlpha = 1; }, vidro: t => { const u = lim((t - D * .22) / .8, 0, 1); if (u <= 0) return; for (let i = 0; i < 34; i++) { const b = i / 34 * 6.283, d = sai(u) * (.35 + ac(i)) * R * 1.3, x = X + Math.cos(b) * d, y = Y + S(b) * d + u * u * R * .7, e = R * (.08 + ac(i + 5) * .16), r = b + u * 5 * (ac(i + 3) - .5); g.globalAlpha = .85 * (1 - u * .6); poli(i % 3 ? '#cfe8f7' : '#ffffff', [0, 2.1, 4].map(q => [x + Math.cos(r + q) * e, y + S(r + q) * e])); } g.globalAlpha = 1; },
  olhos: t => { cx('#07040c', 0, Y - R * 3, W, R * 6); const s = px() * 2; for (let i = 0; i < 8; i++) { if (t < i * D * .06) continue; const x = X + ((i % 4 - 1.5) / 2 + (ac(i) - .5) * .28) * Math.min(W * .42, R * 1.5), y = Y + ((i >> 2) - .5 + (ac(i + 20) - .5) * .5) * R * .95, pis = (T * .7 + ac(i + 40)) % 1 > .92, dx = S(T * 1.7 + i) * s; for (const k of [-1, 1]) { cx('#fff6e0', x + k * s * 4 - s * 2, y - (pis ? s * .3 : s * 2), s * 4, pis ? s * .6 : s * 4); if (!pis) cx('#140c18', x + k * s * 4 - s + dx, y - s, s * 2, s * 2); } } }, janelas: t => { const s = R * .34, n = 5; for (let j = 0; j < n; j++) for (let i = 0; i < 6; i++) { const on = t > ac(i * 7 + j * 13) * D * .5, x = X + (i - 3) * s * 1.25 + s * .12, y = Y + (j - n / 2) * s * 1.1; cx('#120c18', x - 2, y - 2, s + 4, s * .82 + 4); cx(on ? '#ffd98a' : '#2a2238', x, y, s, s * .82); if (on && ac(i + j * 9) > .6) cx('#8a5a3a', x + s * .35, y + s * .3, s * .28, s * .52); } },
  radar: t => { const r = R * .98; g.fillStyle = '#0c2a1c'; g.beginPath(); g.arc(X, Y, r, 0, 6.29); g.fill(); g.strokeStyle = '#3fae6a'; g.lineWidth = px() * 1.4; for (const f of [1, .66, .33]) { g.beginPath(); g.arc(X, Y, r * f, 0, 6.29); g.stroke(); } const b = t * 2.6; for (let i = 0; i < 9; i++) { g.globalAlpha = .4 * (1 - i / 9); poli('#5fe08a', [[X, Y], [X + Math.cos(b - i * .09) * r, Y + S(b - i * .09) * r], [X + Math.cos(b - i * .09 - .09) * r, Y + S(b - i * .09 - .09) * r]]); } g.globalAlpha = 1; for (let i = 0; i < 3; i++) { const q = ac(i) * 6.283, v = ((b - q) % 6.283 + 6.283) % 6.283; g.globalAlpha = Math.max(0, 1 - v / 4); cx('#d8ffd0', X + Math.cos(q) * r * (.4 + i * .2), Y + S(q) * r * (.4 + i * .2), px() * 5, px() * 5); } g.globalAlpha = 1; }, morse: t => { const p = [1, 1, 1, 3, 3, 3, 1, 1, 1], s = R * .11; let x = X - R * 1.12, tt = 0; p.forEach((l, i) => { if (t > .15 + tt * D * .05) cx(l > 1 ? C[2] : C[3], x, Y - s * .7, s * (l > 1 ? 2.3 : 1.1), s * 1.4); x += s * (l > 1 ? 2.3 : 1.1) + s * (i % 3 === 2 ? 1 : .5); tt += l > 1 ? 1.6 : 1; }); luz(X, Y - R * .8, R * (.3 + .35 * (Math.floor(t * 8) % 2)), '255,220,140', .9); },
  arco: t => { const u = liso(t / (D * .5)), L = ['#e0483a', '#ff8a3a', '#ffc24a', '#5fae4d', '#4a93d4', '#8a6ad0']; g.lineWidth = R * .13; L.forEach((c, i) => { g.strokeStyle = c; g.beginPath(); g.arc(X, Y + R * .7, R * (1.35 - i * .13), PI, PI + PI * u); g.stroke(); }); }, ponteiros: (t, o, a) => { const v = +a || 9, r = R * .5 * o.e, m = (b, l, e, c) => { const x = X + o.x * R, y = Y + o.y * R; g.save(); g.translate(x, y); g.rotate(b); cx(c, -e / 2, -l, e, l * 1.1); g.restore(); }; m(t * v / 9, r * .6, px() * 3, '#1a1020'); m(t * v, r * .95, px() * 2.2, '#e0483a'); },
  tabela: t => { const n = 6, h = R * .28, w = Math.min(R * 2.1, W * .84); for (let i = 0; i < n; i++) { const u = sai((t - i * .1) / .4), cai = i === n - 1 ? Math.max(0, t - D * .45) : 0, y = Y + (i - n / 2) * h * 1.12 + cai * cai * R * 2.4, x = X - w / 2 - (1 - u) * W; g.save(); g.globalAlpha = i === n - 1 ? lim(1 - cai * .7, 0, 1) : 1; g.translate(x, y); g.rotate(cai * .25); cx(i === n - 1 ? '#e0483a' : i ? '#3a3050' : C[2], 0, 0, w, h); cx('rgba(255,255,255,.8)', h * .3, h * .3, h * .4, h * .4); cx('rgba(255,255,255,.55)', h, h * .38, w * (.5 - i * .05), h * .24); cx('#ffffff', w - h * 1.4, h * .32, h * (1.1 - i * .13), h * .36); g.restore(); } }, corte: t => { const u = liso(t / (D * .4)); g.save(); g.translate(X, Y); g.rotate(-.12); cx('#ffffff', -W, -px(), W * 2 * u, px() * 2.5); g.restore(); }, escurece: (t, o, a) => { g.globalAlpha = liso(t / (D * (+a || .7))) * .7; cx('#05030a', 0, 0, W, H); g.globalAlpha = 1; },
  desliga: t => { const u = (t - D * .35) / .4; if (u < 0) return; const h = u < .5 ? R * 1.7 * (1 - u * 2) : px() * 2, w = u < .5 ? R * 2.4 : R * 2.4 * Math.max(0, 1 - (u - .5) * 2); cx('#05030a', X - R * 1.3, Y - R * 1.05, R * 2.6, R * 2.1); cx('#ffffff', X - w / 2, Y - h / 2, w, h); }, queima: t => { const u = lim((t - D * .25) / (D * .6), 0, 1); if (!u) return; const s = R * .07; for (let i = 0; i < 26; i++) for (let j = 0; j < 26; j++) { const x = (i - 13) * s, y = (j - 13) * s, f = (13 - j) / 26 + .5 + (ac(i * 3 + j * 17) - .5) * .25, b = u * 1.35 - (1 - f); if (b > .1) cx(C[0], X + x, Y + y, s + 1, s + 1); else if (b > 0) cx(b > .05 ? '#ffc24a' : '#e2572b', X + x, Y + y, s + 1, s + 1); } }, largada: t => { for (let i = 0; i < 3; i++) { const on = t > i * D * .16, u = t > D * .5; g.fillStyle = '#1a1020'; g.beginPath(); g.arc(X + (i - 1) * R * .72, Y, R * .32, 0, 6.29); g.fill(); g.fillStyle = u ? '#5fe08a' : on ? '#e0483a' : '#3a3050'; g.beginPath(); g.arc(X + (i - 1) * R * .72, Y, R * .25, 0, 6.29); g.fill(); } }, pegadas: t => { const s = px() * 1.7, n = 9; for (let i = 0; i < n; i++) { if (t < i * D * .07) break; const f = i / n, x = X + (f - .45) * R * 2.6, y = Y + (.5 - f) * R * 1.3 + (i % 2 ? s * 4 : -s * 4); g.save(); g.translate(x, y); g.rotate(1.1); cx('#1a1020', -s * 1.5, -s * 3, s * 3, s * 4); cx('#1a1020', -s, s * 1.6, s * 2, s * 1.4); g.restore(); } }, agua: (t, o, a) => { const s = px() * 3, y = Y + R * (1.3 - liso(t / D) * (+a || .9)); for (let x = 0; x < W; x += s) { const b = y + S(x / R * 4 + T * 3) * s; cx('#4a93d4', x, b, s, R * 3); cx('#bfe6ff', x, b, s, s * .7); } },
  cochicho: (t, o) => { const s = px() * 2; for (let i = 0; i < 3; i++) { const u = (t * 1.1 + i / 3) % 1; g.globalAlpha = 1 - u; cx(C[2], X + (o.x + u * .5) * R, Y + (o.y + (i - 1) * .13) * R, s * 4, s); } g.globalAlpha = 1; }, tampa: (t, o) => { const u = mola((t - D * .3) / .5) * (t > D * .3 ? 1 : 0), c = N.ator('cloche', C); por(c, copia(o, { y: o.y - u * .8, r: u * .25 })); }, mordida: t => { const n = Math.floor(lim(t / (D * .8), 0, 1) * 5); g.fillStyle = C[0]; for (let i = 0; i < n; i++) { g.beginPath(); g.arc(X + R * (.82 - i * .3), Y + R * (i % 2 ? .28 : -.12), R * .3, 0, 6.29); g.fill(); } }, moldura: (t, o) => { const e = R * o.e; cx('#d98a1e', X - e * .82, Y - e * .98, e * 1.64, e * 1.96); cx('#ffc24a', X - e * .76, Y - e * .92, e * 1.52, e * 1.84); cx(C[1], X - e * .64, Y - e * .8, e * 1.28, e * 1.6); }, fita: () => { poli('#120c18', [[X + R * .25, Y - R * 1], [X + R * .62, Y - R * 1], [X + R * .86, Y - R * .72], [X + R * .86, Y - R * .4]]); },
};

const quem = { rosto: 1, corpo: 1, vulto: 1 };

const L = N.LISTA = {};
`
rachadura | rachar ; poeira
sismografo | sismo ; poeira:12
lustre | lustre@0,-.75,1.2 pendura:.6 ; poeira
prateleira | estante@0,0,1.15 treme:.05 balanca:.1 ; potes@0,-.2,.75 treme:.06 tomba:1.2 >.05 ; poeira
quadrocai | moldura@0,-.1,1 pendura:.5 <.45 ; moldura@0,.35,1 tomba:1.5 >.45 ; poeira
olhos | olhos
lampadaapaga | luz@0,-.1,1.2 <.4 ; lampada@0,0,1 pendura:.2 troca:lampada0/.4 ; breu:.35 >.4
disjuntor | chaveluz@0,0,1 troca:chaveluz1/.35 ; breu:.45 >.35 nasce
velaacende | breu:.6 ; luz@0,-.5,1.3 >.4 nasce ; vela0@0,0,1.1 troca:vela/.4
fosforo | breu:.6 ; luz@0,-.6,1.2 >.35 nasce ; fosforo0@0,.1,1.2 balanca troca:fosforo1/.35
lampadaacende | luz@0,-.1,1.7 >.3 ; lampada0@0,0,1 pendura:.2 troca:lampada/.3 ; brilho >.3
disjuntorliga | luz@0,0,1.5 >.35 nasce ; chaveluz1@0,0,1 troca:chaveluz/.35 ; brilho >.4
janelas | janelas
soprovela | luz@0,-.5,1.1 <.4 ; vela@0,0,1.1 estica troca:vela0/.4 ; fumo@0,-.7,1 >.4
raios | raio ; chuva:110
nuvemraio | nuvem@0,-.5,1.2 flutua ; raio:.7 ; chuva
goteiras | gota@0,0,.28 chove:12 ; balde@0,.6,.75
guardachuva | chuva:100 ; vento ; guardachuva@0,0,1.2 balanca:.25 troca:guardavirado/.5
varal | varal@0,-.2,1.5 pendura:.35 ; vento ; chuva:50
nevada | floco@0,0,.3 chove:16 ; neve
bonecodeneve | boneco@0,.05,1.25 sobe ; neve:90 ; vento
termometrofrio | termofrio@0,0,1.2 treme:.03 ; neve ; floco@.75,-.5,.4 roda:1 ; floco@-.75,.4,.35 roda:-1
nuvemneve | nuvem@0,-.5,1.2 flutua ; neve:90
balde | balde@0,.35,1 pula ; gota@0,0,.25 chove:10 ; agua:.5
torneira | torneira@-.25,-.4,1 sobe ; gota@.45,.35,.32 cai ; gota@.45,.4,.28 cai >.35 ; gota@.45,.4,.3 cai >.6
paraquedas | paraquedas@0,.1,1.3 desce:2.8 ; vento
caminhao | caminhao@0,.1,1.5 passa corre ; poeira:12
despensa | estante@0,0,1.2 ; potes@0,-.34,.7 cai ; potes@0,.05,.7 cai >.15 ; potes@0,.44,.7 cai >.3 ; brilho >.45
bandeja | prato@0,.55,1.3 sobe ; frango@0,.2,.95 >.28 ; tampa@0,.1,1.2 ; fumo@0,-.1,.8 >.35 ; brilho >.4
cesta | cesta@0,.05,1.25 desce:2.2 pendura:.15 ; brilho
mochila | mochila@0,0,1.15 cai ; poeira:16 >.12 ; brilho >.3
portaentra | porta@0,0,1.35 troca:portaaberta/.25 ; vulto:a@.05,.12,1.05 cresce:.2 nasce >.3 ; brilho >.5
pegadas | pegadas ; bota@.75,-.45,.45 pula >.7
ratinhos | rato@0,-.5,.55 passa:.7 corre ; rato@-.3,.05,.65 passa:.85 corre ; rato@-.1,.6,.6 passa:1 corre >.1
queijo | queijo@0,0,1.2 pula ; mordida ; rato@.7,.55,.6 dir corre >.1
ratoeira | ratoeira@0,.3,1.35 sobe ; rato@-.4,-.15,.7 passa:.8 corre
despensavazia | estante@0,0,1.2 ; potes@0,.05,.7 esvazia ; rato@.5,.62,.5 foge:3 corre >.35
bau | luz@0,-.2,1.5 >.35 nasce ; bau@0,.15,1.2 cai troca:bauaberto/.35 ; brilho:16 >.35
lupa | caixa@0,.25,.9 ; lupa@0,0,.95 vai:.35/.1 flutua:.15 ; brilho >.4
caixabrilha | luz@0,0,1.6 nasce ; caixa@0,.15,1.2 pula pulsa:.06 ; brilho:18
lanterna | breu:.55 ; feixe@-.7,.2,1 ; lanterna@-.7,.2,.7 balanca:.3 ; caixa@.75,-.45,.4 nasce >.4
chamas | fogo:3 ; fumo@0,-.6,1.2
extintor | fogo@.55,0,.5 some:.3 ; extintor@-.55,0,1.1 treme:.03 ; fumaca@.1,.1,.35 explode:9 >.2
baldefogo | fogo:1.6 some:.35 ; balde@-.6,-.5,.85 inclina:.9 esq ; gota@0,0,.22 chove:14 >.2 ; fumo@0,0,1 >.5
fumaca | fogo@0,.2,.4 ; fumaca@0,.2,.75 sobem:7 ; fumo@0,0,1.4
fogueira | luz@0,.1,1.6 ; lenha@0,.15,1.35 estica:.04 ; brilho
gravetos | graveto@-.12,.1,1 vai:.2/0 treme:.06 ; graveto@.12,.1,1 espelha treme:.06 ; luz@0,.1,.9 >.5 ; chama@0,-.2,.6 pula >.5 ; brilho >.5
radio | ondas@0,0,1.3 ; radio@0,.1,1.2 treme:.02
morse | morse
radar | radar
sinalizador | breu:.4 ; pistola@-.3,.7,.6 sobe ; luz@.1,-.5,1.4 >.3 ; estrela@.1,-.5,.45 pula roda:1 >.3 ; fogos:3
antena | ondas:claro@0,-.75,1 ; antena@0,.15,1.3 sobe
helicoptero | helicoptero@0,-.15,1.4 passa:1.05 flutua:.1 ; vento
portaabre | luz@0,0,1.7 >.35 nasce ; porta@0,0,1.4 treme:.02 troca:portaaberta/.4 ; brilho:14 >.45
bandeira | bandeira@.1,0,1.2 sobe balanca:.12 ; brilho
relogiocorre | relogio@0,0,1.2 pula treme:.015 ; ponteiros:14@0,0,1.2
pezinhos | pezinho@-.45,.1,.72 pula ; pezinho@.45,-.05,.72 pula espelha >.15 ; coracao@0,-.8,.3 pulsa >.35
mamadeira | mamadeira@0,0,1.1 cai balanca:.2 ; coracao@.7,-.5,.35 pulsa >.3 ; brilho >.3
mao | mao@-.35,.1,.95 esq ; mao@.35,.1,.95 dir espelha ; coracao@0,-.65,.4 pulsa >.35
coracaoduplo | coracao@-.12,0,1.2 pulsa ; coracao@.45,.42,.5 pulsa pula >.3 ; ondas:claro@.45,.42,.4 >.45
sapatinhos | sapatinho@-.38,.05,.85 cai ; sapatinho@.4,.25,.85 cai >.12 ; brilho >.3
calendario | calendario@0,0,1.15 cai ; coracao@.3,.35,.45 bate >.4
cegonha | nuvem@.6,.7,.5 flutua ; nuvem@-.8,-.7,.4 flutua ; cegonha@0,0,1.4 passa:1.1 flutua:.14
mobile | mobile@0,-.45,1.35 pendura:.3 ; estrela@0,.6,.3 sobem:6 nasce
berco | berco@0,.2,1.25 pula balanca:.06 ; coracao@0,0,.22 sobem:7 ; brilho
balao | balao@0,0,.75 sobem:9
velaapaga | luz@0,-.5,1.1 <.45 ; vela@0,0,1.1 troca:vela0/.45 ; fumo@0,-.7,.8 >.45
petalas | petala@0,0,.2 chove:14 ; flor@0,.2,1 nasce:1
retratoluto | moldura@0,0,1 nasce:.8 ; rosto:a@0,0,.8 nasce:1.2 ; fita@0,0,1 >.4
cadeira | luz@0,-.4,1.5 nasce:1 ; cadeira@0,.2,1.1 nasce:.8 ; petala@0,0,.16 chove:5 >.3
estrelasobe | brilho:22 ; estrela@0,.6,.8 avoa:1.6 nasce:.6 ; luz@0,-.1,1.1 nasce:1.2
velas | luz@0,-.2,1.6 nasce:.8 ; vela@0,.2,.62 fila:4
flores | flor@0,.1,.85 fila:4 ; petala@0,0,.16 chove:6
aneis | anel@-.3,.1,.85 esq ; anel@.3,.1,.85 dir ; brilho:16 >.25
bolonoivos | bolonoivos@0,.05,1.3 sobe ; coracao@0,0,.22 sobem:8 ; confete:40 >.3
sinos | sino@-.42,-.1,.85 pendura:.5 ; sino@.42,-.1,.85 pendura:-.5 ; brilho
rostoscoracao | rosto:a@-.55,.15,.95 esq ; rosto:b@.55,.15,.95 dir ; coracao@0,-.55,.5 pula pulsa >.3
arroz | rosto:a@-.45,.2,.9 pula ; rosto:b@.45,.2,.9 pula ; confete:120
anelcaixa | caixaanel@0,.1,1.1 pula ; brilho <.55 ; escurece:.9 >.55
coracaoparte | coracao@0,0,1.3 pula racha:.35 ; poeira:8 >.4
rostoscostas | rosto:a/e@-.35,.1,1 vai:-.35/0 ; rosto:b/l@.35,.1,1 vai:.35/0 ; corte >.3
coracaoune | coracao@0,0,1.35 junta pulsa:.08 ; brilho:16 >.4
maosdadas | rosto:a@-.6,-.3,.6 esq ; rosto:b@.6,-.3,.6 dir ; mao@-.24,.45,.7 inclina:.5 esq ; mao@.24,.45,.7 inclina:-.5 dir espelha
flecha | coracao@.05,0,1.15 pulsa pula ; flecha@0,.05,1.35 esq inclina:-.35 >.25 ; brilho >.35
banco | luz@0,-.3,1.7 nasce ; corpo:a/c@-.33,-.2,1.05 nasce ; corpo:b/c@.33,-.2,1.05 nasce ; banco@0,.55,1.3 ; coracao@0,-1,.32 pulsa pula >.4
fotorasga | foto@0,0,1.2 rasga:.3 pula ; corte >.25 <.45
caixafotos | foto@-.2,-.45,.55 desce:1 balanca ; foto@.25,-.35,.5 desce:1.2 balanca >.1 ; caixa@0,.45,1.15 pula
rostosbatem | tracos ; rosto:a/l@-.95,0,1 chega:.45 treme:.04 ; rosto:b/e@.95,0,1 chega:-.45 treme:.04 ; martelada@0,-.1,.75 bate >.35
punhos | tracos ; punho@-1,0,.9 chega:.55 ; punho@1,0,.9 chega:-.55 espelha ; martelada@0,0,.9 bate >.35
estilhaco | prato@0,-.1,.9 pula <.22 ; vidro ; martelada@0,-.05,.7 bate >.22 <.5 ; balaofala@0,-.05,.85 bate treme >.5
portabate | portaaberta@0,0,1.4 troca:porta/.3 treme:.03 ; poeira:20 >.3 ; martelada@.45,-.2,.5 bate >.3
balaozinho | rosto:a@-.6,.4,.75 treme:.03 ; rosto:b@.6,.4,.75 treme:.03 ; balaofala@-.35,-.55,.75 bate treme ; balaofala@.4,-.35,.65 bate treme espelha >.25
rostosabraco | luz:rosa@0,0,1.6 nasce ; rosto:a@-.7,.05,1 chega:.42 ; rosto:b@.7,.05,1 chega:-.42 ; coracao@0,-.8,.35 pulsa >.45
cha | xicara@-.52,.25,.68 esq ; xicara@.52,.25,.68 dir espelha ; fumo@-.52,-.1,.6 ; fumo@.52,-.1,.6
arcoiris | arco ; nuvem@-.85,.7,.6 flutua ; nuvem@.85,.7,.6 flutua:-.08
nocorda | corda@0,0,1.5 junta estica:.04 ; brilho >.4
rostosmao | rosto:a@-.62,-.05,.9 esq ; rosto:b@.62,-.05,.9 dir ; corda@0,.6,.6 pula >.35
pecas | pecaA@-.62,0,.95 chega:.36 ; pecaB@.62,0,.95 chega:-.36 ; brilho >.45
cochicho | rosto:a/l@-.68,.1,.92 esq ; rosto:b/f@.68,.1,.92 dir ; cochicho@-.3,.15,1
olho | olhofecha@0,0,1.35 troca:olho/.25 flutua:.05
cadeadoabre | cadeado@0,0,1.15 treme:.04 troca:cadeadoaberto/.4 ; brilho >.4
megafone | ondas@.5,-.1,1.1 ; megafone@-.15,0,1.15 treme:.03 espelha
potevazio | pote@0,.05,1.15 pula ; lupa@.5,-.4,.6 flutua:.1 >.3
mascara | mascara@0,0,1.3 pula gira:2.4 ; brilho >.4
bolsovazio | bolso@0,.1,1.25 sobe ; moeda@0,0,.25 explode:7
cartas | cartas@-.1,0,1.2 pula balanca:.15 ; cedula@0,0,.25 chove:8 >.35
punho | tracos ; punho@0,0,1.3 sobe treme:.03
correntequebra | corrente@0,0,1.5 racha:.4 treme:.03 ; martelada@0,0,.6 bate >.38
coroa | luz@0,-.4,1.3 nasce ; rosto:a@0,.3,1.05 sobe ; coroa@0,-.62,.62 cai >.25 ; brilho >.4
bussola | bussola@0,0,1.2 pula balanca:.2 ; brilho >.4
rostoluz | luz@0,0,1.8 nasce ; rosto:a@0,.05,1.3 sobe ; brilho:14
maosvoto | maovoto@-.75,.35,.65 sobe ; maovoto@0,.2,.75 sobe >.12 ; maovoto@.75,.35,.65 sobe >.22 ; maovoto@.38,.6,.5 sobe >.4
urna | urna@0,.35,1.15 ; cedula@0,-.5,.45 desce:.9 ; cedula@.1,-.5,.45 desce:.9 >.45
martelo | martelo@0,0,1.2 golpe:.5 ; martelada@-.3,.55,.5 bate >.2
carimbo | nota@0,0,.01 ; cedula@0,.15,1.2 ; carimbo@0,-.1,.95 bate >.25
balanca | balanca@0,0,1.35 balanca:.16
mapa | mapa@0,0,1.35 pula ; bota@.45,-.2,.35 bate >.45
portasai | portaaberta@0,0,1.35 ; vulto:a@0,.12,1.05 encolhe:.75 ; escurece:.95 >.6
curativo | rosto:a@0,.2,1.1 sobe ; curativo@.1,-.15,.6 bate inclina:-.4 >.3
pulso | coracao@0,-.35,.8 pulsa:.25 ; sismo:fala@0,.5,1
cruz | cruz@0,0,1.15 pula pulsa:.08 ; ondas:claro@0,0,1.1
termometro | termofrio@-.45,0,1.2 troca:termometro/.35 treme:.02 ; rosto:a@.45,.15,.95 dir ; gota@.8,-.35,.2 cai >.5
cama | cama@0,.3,1.5 ; termometro@.72,-.5,.55 pula >.3 ; fumo@-.35,-.2,.4 >.4
bolovelas | luz@0,-.3,1.4 ; bolovelas@0,.1,1.3 sobe ; confete:50 >.35
presente | presente@0,.1,1.2 cai treme:.02 ; brilho:16 >.3 ; confete:40 >.45
confete | confete:130 ; rosto:b@0,.1,1.2 pula
trofeu | luz@0,-.1,1.5 nasce ; trofeu@0,0,1.2 sobe ; brilho:16 ; confete:50 >.35
livro | livro@0,0,1.4 pula ; petala@0,0,.16 sobem:5 >.3 ; brilho >.35
escada | rosto:a@-.4,.6,.5 vai:.7/-1.1 ; pecaA@-.5,.95,.5 pula ; pecaA@0,.6,.5 pula >.12 ; pecaA@.5,.25,.5 pula >.24 ; estrela@.75,-.75,.4 roda:1 >.45
caixamudanca | caixa@-.3,.4,.9 cai ; caixa@.35,.45,.75 cai >.12 ; caixa@0,-.28,.65 cai >.26 ; poeira:14 >.3
chave | chave@0,0,1.3 pendura:.4 ; brilho >.3
campainha | ondas@0,0,1.3 ; campainha@0,0,1.05 treme:.03 ; dedo@-.75,.1,.6 vai:.35/0
mala | mala@0,.1,1.25 cai ; poeira:14 >.15
capacho | porta@0,-.4,1.1 ; capacho@0,.75,1.15 pula ; bota@-.2,.45,.35 cai >.3 ; bota@.15,.45,.35 cai >.45
patas | pata@-.7,.55,.4 pula ; pata@-.3,.15,.4 pula >.14 ; pata@.15,-.05,.4 pula >.28 ; pata@.6,-.5,.4 pula >.42
pote | tigela@0,.3,1.2 cai ; pata@-.45,-.5,.4 pula >.35 ; pata@.4,-.6,.4 pula >.5
coleira | coleira@0,0,1.2 pendura:.3 ; coracao@.7,-.6,.35 pulsa >.35 ; brilho >.4
envelope | envelope@0,0,1.35 esq inclina:-.1 ; carimbo@.45,.05,.55 bate >.4
maquina | maquina@0,.1,1.35 treme:.03 ; cedula@0,-.75,.4 desce:-.3
cronometro | cronometro@0,0,1.2 pula treme:.02 ; ponteiros:8@0,.08,1 ; tracos
apito | apito@-.1,.1,1.15 treme:.05 ; ondas@.6,-.1,.9
largada | largada
alvo | alvo@0,0,1.3 pula ; flecha@.25,0,.95 esq >.35 ; martelada@.25,0,.3 bate >.45
camas | cama@-.45,-.35,.95 esq ; caixa@.5,.45,.7 dir ; brilho@-.45,-.35,.6 ; corte >.2
pratos | luz@-.55,.1,.8 nasce ; prato@-.55,.35,.62 esq ; frango@-.55,.12,.48 esq ; prato@.55,.35,.62 dir ; rato@.55,.1,.35 dir >.4
duasportas | porta@-.5,0,1.05 pula ; porta@.5,0,1.05 pula troca:portaaberta/.5 >.1
placas | placaNao@-.6,.1,.85 sobe ; placaSim@.6,.1,.85 sobe >.12 ; placaNao@0,-.25,.8 sobe >.25
dedos | dedo@-.85,-.35,.8 esq ; dedo@.85,.05,.8 dir espelha >.12 ; dedo@-.85,.5,.8 esq >.25 ; rosto:a@0,.05,.01
microfone | holofotes ; microfone@0,.1,1.3 sobe
cedula | cedula@0,0,.4 chove:12 ; urna@0,.55,.9 pula
holofotes | holofotes ; rosto:a@0,.2,1.1 sobe >.2
tocha | luz@0,-.4,1.4 <.55 ; tocha@0,.1,1.25 balanca:.05 troca:tocha0/.55 ; fumo@0,-.5,.8 >.55
tesoura | tesoura@-.2,0,1.2 passa:.9 estica:.12 ; corte
tabela | tabela
linha | rosto:a@-.4,-.35,.7 esq ; rosto:b@.4,.55,.7 dir ; corte
moeda | moeda@0,0,1.15 sobe gira:9 ; brilho
telefone | ondas@0,0,1.4 ; telefone@0,.05,1.2 treme:.06
globo | holofotes ; globo@0,-.15,1.15 desce:1.6 ; brilho:22
vinil | vinil@0,0,1.35 pula roda:4 ; nota@-.8,-.4,.35 sobem:6
chapeu | rosto:a@0,.35,1.1 sobe ; chapeu@0,-.5,.8 cai >.25
setas | setas@0,0,1.5 pula gira:3 ; rosto:a@-.75,.65,.5 vai:1.5/0 ; rosto:b@.75,-.65,.5 vai:-1.5/0
boia | boia@0,-.1,1.15 cai roda:.5 ; agua:.75
cortina | luz@0,0,1.8 nasce ; trofeu@0,.1,1 sobe >.3 ; brilho:16 >.35
fogos | fogos:7
podio | podio@0,.4,1.4 sobe ; rosto:a@0,-.45,.6 cai >.3 ; confete:60 >.4
claquete | claquete@0,0,1.3 pula treme:.01 ; martelada@-.4,-.4,.4 bate >.35
tvdesliga | tv@0,0,1.45 ; rosto:a@0,.13,.5 <.36 ; desliga
fotoqueima | foto@0,0,1.3 ; rosto:a@0,-.05,.62 ; queima
malaanda | mala@-.6,.5,.75 passa:1.1 corre ; corpo:a@-.05,.15,1.15 passa:1.1 corre
luzapaga | luz@0,0,1.7 some:.5 ; rosto:a@0,.05,1.25 nasce ; escurece:.95 >.35
medalha | luz@0,0,1.4 nasce ; medalha@0,0,1.2 pendura:.4 ; brilho:14
`.trim().split('\n').forEach(l => { const i = l.indexOf(' | '); L[l.slice(0, i)] = l.slice(i + 3).split(' ; ').map(x => { const p = x.trim().split(' '), c = p[0].split('@'), n = c[0].split(':'), v = (c[1] || '0,0,1').split(','), e = { k: n[0], arg: n[1] || '', x: +v[0], y: +v[1], e: +v[2], de: 0, ate: 1, move: [], pinta: null }; for (const y of p.slice(1)) { if (y.charAt(0) === '>') e.de = +y.slice(1); else if (y.charAt(0) === '<') e.ate = +y.slice(1); else { const q = y.split(':'); if (PINTA[q[0]]) e.pinta = q; else e.move.push(q); } } return e; }); });
L.retratoluto[0].efeito = 1; L.fotoqueima[1].arg = 'a/f';

N.pintar = (q, w, h, z, nome, v, t, tempo) => {
  g = q; W = w; H = h; R = z.r; X = z.x; Y = z.y; T = tempo; D = v.dur; C = v.cores; V = v; sem = v.sem;
  for (const e of L[nome]) { const t0 = t - e.de * D; if (t0 < 0 || t > e.ate * D && e.ate < 1) continue; const o = { x: e.x, y: e.y, e: e.e, r: 0, sx: 1, sy: 1, a: 1, g: 1, pe: 0 }; for (const m of e.move) M[m[0]](t0, o, m[1]); if (o.e < .02) continue;
    if (E[e.k] && (e.efeito || !J.ATORES[e.k])) { E[e.k](t0, o, e.arg); g.globalAlpha = 1; continue; } let c; if (quem[e.k]) { const n = e.arg.split('/'), p = v[n[0]]; if (!p) continue; c = pessoa(e.k, p, e.k === 'corpo' ? 'andar' : n[2] || 'andar', n[1] || (e.k === 'corpo' ? 'l' : 'f')); } else c = N.ator(e.k, C);
    if (e.pinta) pintar[e.pinta[0]](c, o, t0, e.pinta[1]); else por(c, o); g.globalAlpha = 1; }
};
N.precisa = nome => { const s = {}; for (const e of L[nome]) if (quem[e.k]) s[e.arg.split('/')[0]] = 1; return Object.keys(s); };
Object.assign(N, { luz: (...a) => luz(...a), acaso: ac, sai, liso, mola, quica, poli: (q, ...a) => { g = q; poli(...a); } });
})(MLS);
