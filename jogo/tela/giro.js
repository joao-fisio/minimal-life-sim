(function (J) {
'use strict';
const Mo = J.Moveis, K = Mo.CONTORNO, X0 = -21, Y0 = -36, W = 58, H = 72, LADOS = ['f', 'l', 'c', 'e'];
const cel = (x, y) => (y - Y0) * W + x - X0, hex = n => (n < 16 ? '0' : '') + n.toString(16), rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const sombra = {}, tom = (c, k) => { if (!c || c[0] !== '#' || c === K) return c; const q = c + k; if (sombra[q]) return sombra[q]; return sombra[q] = '#' + rgb(c).map(v => hex(Math.max(0, Math.min(255, Math.round(k > 1 ? v + (255 - v) * (k - 1) : v * k))))).join(''); };
const mistura = (a, b) => { const q = b.match(/[\d.]+/g).map(Number), k = q[3] == null ? 1 : q[3]; if (k < .03) return a; if (!a || a[0] !== '#') return a || (k > .5 ? '#' + q.slice(0, 3).map(v => hex(v | 0)).join('') : a); return '#' + rgb(a).map((v, i) => hex(Math.round(v * (1 - k) + q[i] * k))).join(''); };
const captar = faz => { const G = new Array(W * H); faz((c, x, y, w, h) => { x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); for (let j = Math.max(Y0, y); j < Math.min(Y0 + H, y + h); j++) for (let i = Math.max(X0, x); i < Math.min(X0 + W, x + w); i++) { const k = cel(i, j); G[k] = c[0] === '#' ? c : mistura(G[k], c); } }); return G; };
const soltar = (G, r) => { for (let y = 0; y < H; y++) for (let x = 0; x < W;) { const c = G[y * W + x]; if (!c) { x++; continue; } let n = 1; while (x + n < W && G[y * W + x + n] === c) n++; r(c, x + X0, y + Y0, n, 1); x += n; } };
const limites = G => { let a = 99, b = -99, c = 99, d = -99; const lin = []; for (let y = Y0; y < Y0 + H; y++) { let i = 99, f = -99; for (let x = X0; x < X0 + W; x++) if (G[cel(x, y)]) { if (x < i) i = x; f = x; } lin[y - Y0] = f < i ? null : [i, f]; if (f >= i) { if (i < a) a = i; if (f > b) b = f; if (y < c) c = y; d = y; } } return { x0: a, x1: b, y0: c, y1: d, lin, w: b - a + 1 }; };
const comum = (G, x0, x1, y0, y1) => { const n = {}; let m = null, k = 0; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const c = G[cel(x, y)]; if (!c || c === K) continue; n[c] = (n[c] || 0) + 1; if (n[c] > k) { k = n[c]; m = c; } } return m; };
const pintor = N => (c, x, y, w, h) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (j >= Y0 && j < Y0 + H && i >= X0 && i < X0 + W) N[cel(i, j)] = c; };
const espelhar = N => { const R = new Array(W * H); for (let y = Y0; y < Y0 + H; y++) for (let x = X0; x < X0 + W; x++) { const k = 15 - x; if (k >= X0 && k < X0 + W && N[cel(x, y)]) R[cel(k, y)] = N[cel(x, y)]; } return R; };
const contornar = N => { const l = []; for (let y = Y0 + 1; y < Y0 + H - 1; y++) for (let x = X0 + 1; x < X0 + W - 1; x++) if (!N[cel(x, y)] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(d => { const c = N[cel(x + d[0], y + d[1])]; return c && c !== K; })) l.push(cel(x, y)); for (const k of l) N[k] = K; return N; };

const VISTA = {
  caixa(G, d, q) {
    const B = limites(G), N = new Array(W * H), r = pintor(N), prof = Math.min(B.w, q.prof || 11), corpo = y => { const l = B.lin[y - Y0]; return l && l[1] - l[0] + 1 >= B.w * .9; }; let ya = B.y0; while (ya < B.y1 && !corpo(ya)) ya++; const topo = Math.min(q.topo == null ? 3 : q.topo, B.y1 - ya - 4), cara = comum(G, B.x0, B.x1, ya + topo + 1, B.y1) || '#8b9aa1', tampo = comum(G, B.x0, B.x1, ya + 1, ya + Math.max(1, topo)) || cara;
    if (d === 'c') {
      for (let y = B.y0; y <= B.y1; y++) { const l = B.lin[y - Y0]; if (!l) continue; const alto = y < ya, base = alto && q.cego ? comum(G, l[0], l[1], B.y0, ya - 1) || cara : null; for (let x = l[0]; x <= l[1]; x++) { const c = G[cel(x, y)]; if (!c) continue; const tras = y > ya + topo ? tom(cara, .8) : base ? tom(base, .86) : c; N[cel(15 - x, y)] = c === K && (x === l[0] || x === l[1] || y === B.y0 || y === B.y1 || alto) ? K : c === K && y <= ya + topo ? c : tras; } }
      const a = ya + topo + 2, w = B.w - 6, x = 15 - B.x1 + 3; if (B.y1 - a > 7 && w > 3) { r(tom(cara, .66), x, a, w, 1); r(tom(cara, .66), x, B.y1 - 3, w, 1); r(tom(cara, .66), x, a, 1, B.y1 - a - 2); r(tom(cara, .92), x + w - 1, a, 1, B.y1 - a - 2); if (B.y1 - a > 14) r(tom(cara, .66), x, a + (B.y1 - a >> 1), w, 1); } return N;
    }
    const x0 = Math.round(8 - prof / 2) - 1, x1 = x0 + prof - 1, tH = Math.min(topo + 4, (B.y1 - ya) * .5 | 0), ini = ya - (B.y1 - ya > 22 ? 1 : 2), fimTopo = ini + 1 + tH, fr = Math.max(2, Math.min(4, prof * .3 | 0));
    r(K, x0 - 1, ini, prof + 2, B.y1 - ini + 1); r(tampo, x0, ini + 1, prof, tH); r(tom(tampo, 1.25), x0, ini + 1, prof, 1);
    for (let y = fimTopo; y < B.y1; y++) { const de = Math.round(ya + topo + 1 + (y - fimTopo) / Math.max(1, B.y1 - 1 - fimTopo) * (B.y1 - 1 - ya - topo - 1)); r(tom(cara, y === fimTopo ? .92 : .78), x0, y, prof - fr, 1); for (let i = 0; i < fr; i++) { const c = G[cel(Math.round(B.x0 + 1 + (i + .5) / fr * (B.w - 2)), de)]; r(!c || c === K ? tom(cara, .6) : c, x1 - fr + 1 + i, y, 1, 1); } }
    if (B.y1 - fimTopo > 6) { r(tom(cara, .62), x1 - fr, fimTopo, 1, B.y1 - fimTopo); r(tom(cara, .68), x0 + 2, fimTopo + 2, Math.max(1, prof - fr - 5), 1); r(tom(cara, .68), x0 + 2, B.y1 - 3, Math.max(1, prof - fr - 5), 1); }
    if (ya > B.y0) emCima(G, N, B, ya, prof / B.w, ini, x0, q.cego); return N;
  },
  chapa(G, d) {
    const B = limites(G), N = new Array(W * H), r = pintor(N), cara = comum(G, B.x0, B.x1, B.y0, B.y1) || '#a96e42';
    if (d === 'c') { for (let y = B.y0; y <= B.y1; y++) for (let x = B.x0; x <= B.x1; x++) { const c = G[cel(x, y)]; if (c) N[cel(15 - x, y)] = c === K ? K : tom(cara, .78); } const m = 15 - (B.x0 + B.x1 >> 1), a = B.y0 + 3, b = Math.min(B.y1 - 3, B.y0 + 14); for (let x = 15 - B.x1 + 2; x <= 15 - B.x0 - 2; x++) if (N[cel(x, a)] && N[cel(x, a)] !== K) N[cel(x, a)] = tom(cara, .6); for (let y = a; y <= b; y++) if (N[cel(m, y)] && N[cel(m, y)] !== K) N[cel(m, y)] = tom(cara, .6); return N; }
    for (let y = B.y0; y <= B.y1; y++) { const l = B.lin[y - Y0]; if (!l) continue; const c = comum(G, l[0], l[1], y, y), larga = l[1] - l[0] > 5; if (!c) { r(K, larga ? 6 : 7, y, larga ? 5 : 3, 1); continue; } r(K, larga ? 6 : 7, y, larga ? 5 : 3, 1); r(tom(c, .8), larga ? 7 : 8, y, larga ? 2 : 1, 1); if (larga) r(c, 9, y, 1, 1); } r(K, 4, B.y1 - 1, 9, 2); r(tom(cara, .7), 5, B.y1 - 1, 7, 1); return N;
  },
  mesa(G, d) {
    const B = limites(G), N = G.slice(), t = comum(G, B.x0, B.x1, B.y0, B.y1), meio = comum(G, B.x0 + 1, B.x1 - 1, -2, 6) || t, casa = {}; for (const c of [meio, G[cel(1, 0)], G[cel(1, -2)], G[cel(14, 0)], G[cel(14, 7)], G[cel(1, 7)]]) if (c && c !== K) casa[c] = 1;
    const solto = []; for (let y = B.y0; y <= 6; y++) for (let x = B.x0; x <= B.x1; x++) { const c = G[cel(x, y)]; if (!c) continue; const dentro = y > -3 && x > 0 && x < 15; if (y < -3 || dentro && !casa[c]) { solto.push([x, y, c]); if (y < -3) N[cel(x, y)] = undefined; else N[cel(x, y)] = meio; } }
    if (!solto.length) return d === 'c' ? espelhar(G) : N; let a = 99, b = -99; for (const s of solto) { a = Math.min(a, s[0]); b = Math.max(b, s[0]); } for (let x = Math.max(0, a - 1); x <= Math.min(15, b + 1); x++) if (!N[cel(x, -3)] || N[cel(x, -3)] === meio) N[cel(x, -3)] = K; const m = (a + b) / 2;
    for (const s of solto) { const x = d === 'c' ? 15 - s[0] : Math.round(7.5 + (s[0] - m) * .66) + 1; N[cel(x, s[1])] = d === 'c' && s[2] !== K ? tom(s[2], .88) : s[2]; } return N;
  },
  aperta(G, d) { const B = limites(G), N = new Array(W * H), m = (B.x0 + B.x1) / 2; if (d === 'c') { for (let y = B.y0; y <= B.y1; y++) for (let x = B.x0; x <= B.x1; x++) { const c = G[cel(x, y)]; if (c) N[cel(15 - x, y)] = tom(c, .84); } return N; } const k = .72, n = Math.round(B.w * k); for (let y = B.y0; y <= B.y1; y++) for (let i = 0; i < n; i++) { const c = G[cel(Math.min(B.x1, Math.round(B.x0 + i / (n - 1) * (B.w - 1))), y)]; if (c) N[cel(Math.round(m - n / 2) + i, y)] = c === K ? K : i < n * .4 ? tom(c, .82) : c; } return contornar(N); },
  redondo(G, d) { if (d === 'e') return G; const N = espelhar(G); if (d === 'c') for (let i = 0; i < N.length; i++) if (N[i]) N[i] = tom(N[i], .94); return N; },
  piso(G, d) { const N = new Array(W * H); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const c = G[cel(x, y)]; if (c) N[d === 'l' ? cel(15 - y, x) : d === 'c' ? cel(15 - x, 15 - y) : cel(y, 15 - x)] = c; } return N; },
  leito(G, d) {
    const B = limites(G), N = new Array(W * H), r = pintor(N), meia = B.y0 + (B.y1 - B.y0) * .5 | 0, cob = comum(G, B.x0 + 2, B.x1 - 2, meia, B.y1 - 2) || '#5b9a6f', trav = comum(G, B.x0 + 3, B.x1 - 3, B.y0 + 1, meia - 2) || '#fffaf0', alto = B.y1 - B.y0 > 25;
    if (d === 'c') { for (let y = B.y0; y <= B.y1; y++) for (let x = B.x0; x <= B.x1; x++) { const c = G[cel(x, y)]; if (c) N[cel(15 - x, B.y0 + B.y1 - y)] = c; } return N; }
    const andar = (y, h) => { r(K, 0, y, 16, h); r(trav, 1, y + 1, 5, h - 5); r(tom(trav, .85), 1, y + h - 5, 5, 1); r(cob, 6, y + 1, 9, h - 4); r(tom(cob, 1.25), 6, y + 1, 2, h - 4); r(tom(cob, .75), 6, y + h - 4, 9, 2); r(tom(cob, .6), 1, y + h - 3, 14, 2); r('#fffaf0', 2, y + 3, 3, h - 9); };
    if (alto) { r(K, 0, -15, 2, 30); r(K, 14, -15, 2, 30); andar(-13, 12); andar(3, 12); } else andar(1, 14); return N;
  },
  animal(G, d) { const N = VISTA.aperta(G, 'l'); return d === 'c' ? espelhar(N.map(c => c && c !== K ? tom(c, .9) : c)) : N; },
  fechada(G, d) { const B = limites(G), N = new Array(W * H); for (let y = B.y0; y <= B.y1; y++) { const l = B.lin[y - Y0]; if (!l) continue; const c = G[cel(l[0] + 2, y)], base = !c || c === K ? comum(G, l[0], l[1], y, y) || K : c; for (let x = l[0]; x <= l[1]; x++) { const borda = x === l[0] || x === l[1]; N[cel(15 - x, y)] = borda ? G[cel(x, y)] : tom(base, d === 'c' ? .86 : x < 8 ? 1.12 : .9); } } return N; },
  cama(G, d) {
    const N = new Array(W * H), r = pintor(N), w = G[cel(3, 1)] || '#8a5632', w2 = G[cel(3, -4)] || '#a96e42', b = G[cel(5, 21)] || '#4d7dbb', b2 = G[cel(5, 14)] || '#7fa6d8', b3 = G[cel(13, 21)] || tom(b, .75), len = '#f7f1e4';
    if (d === 'c') { r(K, 0, -21, 16, 37); r(w2, 1, -20, 14, 2); r(w, 1, -18, 14, 2); r(b, 1, -16, 14, 15); r(b3, 13, -16, 2, 15); r(b2, 1, -4, 14, 3); r(len, 1, -1, 14, 10); r('#d9e2ea', 3, 0, 10, 1); r('#ffffff', 3, 1, 10, 6); r('#d9e2ea', 3, 7, 10, 1); r(K, 0, 9, 16, 1); r(w2, 1, 10, 14, 2); r(w, 1, 12, 14, 3); r(tom(w, .8), 1, 14, 14, 1); return N; }
    r(K, 0, -8, 32, 23); r(w2, 1, -7, 3, 3); r(w, 1, -4, 3, 18); r(K, 4, -7, 1, 21); N[cel(0, -8)] = undefined; r(len, 5, -4, 9, 13); r('#d9e2ea', 5, 8, 9, 1); r('#ffffff', 6, -2, 6, 9); r('#d9e2ea', 12, -2, 1, 9); r(b, 14, -4, 15, 13); r(b2, 14, -4, 3, 13); r(b2, 14, -4, 15, 1); r(b3, 14, 9, 15, 3); r(tom(len, .86), 5, 9, 9, 2); r(tom(w, .8), 5, 11, 9, 3); r(tom(w, .8), 14, 12, 15, 2); r(K, 29, -6, 1, 20); r(w2, 30, -5, 1, 3); r(w, 30, -2, 1, 16); for (let x = 5; x < 29; x++) for (let y = -8; y < -5; y++) N[cel(x, y)] = undefined; r(K, 5, -5, 24, 1); return N;
  },
};
function emCima(G, N, B, ya, k, ini, x0, cego) { const m = (B.x0 + B.x1) / 2, sobe = ini - ya; for (let y = B.y0; y < ya; y++) { const l = B.lin[y - Y0]; if (!l) continue; const n = Math.max(1, Math.round((l[1] - l[0] + 1) * (k > .8 ? .8 : k))), c0 = Math.round(8 + ((l[0] + l[1]) / 2 - m) * k - n / 2), base = cego ? comum(G, l[0], l[1], B.y0, ya - 1) : null; for (let i = 0; i < n; i++) { let c = G[cel(Math.min(l[1], Math.round(l[0] + (n < 2 ? 0 : i / (n - 1)) * (l[1] - l[0]))), y)]; if (!c) continue; if (base && c !== K && i < n - 2) c = tom(base, .8); N[cel(c0 + i, y + sobe + 1)] = c; } } }

const FORMA = { armario: ['caixa', 11, 1], bau: ['caixa', 13, 4], mesa: ['mesa'], poste: ['redondo'], assento: ['aperta'], leito: ['leito'], fogo: ['caixa', 13, 4], aparelho: ['caixa', 12, 3], monte: ['redondo'], veiculo: ['aperta'], agua: ['redondo'], cerca: ['chapa'], piso: ['piso'], esporte: ['aperta'], musica: ['caixa', 11, 3], bicho: ['caixa', 13, 3], verde: ['redondo'], brinca: ['aperta'] };
const POR = {}; const vale = (v, l) => { for (const k of l.split(' ')) POR[k] = v; };
vale(['chapa'], 'correio ventilador espantalho soro semaforo lousa telona espelho mural placa alvo cavalete arara varal cesta prancha escada barra leme trave volei biombo tapume quadroBranco'); vale(['redondo'], 'barril tambor cone lixeira hidrante balde penico cesto promo lampiao silo orelhao colmeia gaiola pufe banco toco fonte poco fogueira coluna viva cordao bacia fogareiro monte planta arvore coqueiro arbusto pedra gaiola');
vale(['aperta'], 'cavalinho balanca microfone sino camera pneus caixas tijolos sacos cogumelos'); vale(['caixa', 15, 9], 'banheira'); vale(['caixa', 13, 6], 'tanque'); vale(['caixa', 10, 5], 'cocho lenha');
vale(['caixa', 11, 1], 'estante gondola'); vale(['caixa', 13, 2], 'geladeira'); vale(['caixa', 13, 6], 'balcao registradora'); vale(['caixa', 14, 8], 'fogao pia'); vale(['caixa', 12, 9], 'computador'); vale(['caixa', 11, 3], 'kit radio latrina vaso'); vale(['caixa', 15, 3], 'caixote'); vale(['piso'], 'canteiro tronco'); vale(['fechada'], 'barraca abrigo galinheiro cao casinha'); vale(['leito'], 'palete ninho'); vale(['aperta'], 'rede chuveiro pinheiroFino incubadora'); vale(['chapa'], 'fotos quadro chaves negatoscopio mapa toalhas varalFotos trofeus placar horarios'); vale(['animal'], 'cavalo vaca ovelha porco'); vale(['cama'], 'cama'); vale(['mesa'], 'mesa');
const CEGO = /^(computador|fliper|telona|tv|micro|registradora|espelho|luzes)$/, NATIVO = { sofa: 1, cadeira: 1, poltrona: 1, cinema: 1, praca: 1, igreja: 1 };
const tipo = t => J.OBJ[t].tipo || t; Mo.giroNativo = t => !!NATIVO[tipo(t)] && (J.OBJ[t].forma === 'assento' || !J.OBJ[t].forma);
Mo.vistaDe = t => { const D = J.OBJ[t], v = (D.forma === 'poste' && tipo(t) === 'cesto' ? null : POR[t] || POR[tipo(t)]) || FORMA[D.forma] || ['redondo']; return D.forma === 'mesa' ? ['mesa'] : v; };
Mo.lados = () => LADOS.slice();
const VIZ = { l: v => ({ c: v.r, r: v.b, b: v.l, l: v.c }), c: v => ({ c: v.b, b: v.c, l: v.r, r: v.l }), e: v => ({ c: v.l, l: v.b, b: v.r, r: v.c }) };
const pronto = {}; let nProntos = 0;
const difere = (A, B) => { let n = 0, k = 0; for (let i = 0; i < A.length; i++) if (A[i] || B[i]) { k++; if (A[i] !== B[i]) n++; } return k ? n / k : 1; };
const emenda = (N, d) => { const B = limites(N), h = B.y1 - B.y0, y0 = Math.round(B.y0 + h * (d === 'c' ? .3 : .42)), n = Math.max(4, Math.round(h * .42)), onde = { f: .5, l: .78, c: .5, e: .22 }[d]; for (let y = y0; y < y0 + n; y++) { const l = B.lin[y - Y0]; if (!l) continue; const w = l[1] - l[0], x = Math.round(l[0] + w * onde); for (const i of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6]) { const c = N[cel(x + i, y)]; if (c && c !== K) { N[cel(x + i, y)] = tom(c, .62); if (w > 8 && N[cel(x + i + 1, y)] && N[cel(x + i + 1, y)] !== K) N[cel(x + i + 1, y)] = tom(N[cel(x + i + 1, y)], 1.22); break; } } } return N; };
const LISA = /piscina|lago|cachoeira/;
const vista = (t, d, I, desenha) => {
  const D = J.OBJ[t], cerca = D.forma === 'cerca' && !POR[tipo(t)] || t === 'divisoria', V = cerca ? ['cerca'] : Mo.vistaDe(t), z = I.viz;
  const k = [t, d, I.n, I.v ? [I.v.m, I.v.c, I.v.e, I.v.f].join() : '', I.luz ? 1 : 0, I.cheio, I.sala, I.ceu, [z.c, z.b, z.l, z.r].map(x => x ? 1 : 0).join('')].join('|'); if (pronto[k]) return pronto[k];
  const q = Object.assign({}, I, { giro: t === 'tv' ? 'f' : '', d: 'f' }), lateral = d === 'l' || d === 'e'; let N;
  if (cerca) { q.viz = lateral ? { c: 1, b: 1, l: 0, r: 0 } : { c: 0, b: 0, l: z.l, r: z.r }; N = captar(f => desenha(f, q)); if (d === 'c' || d === 'e') N = espelhar(N); }
  else if (d === 'f') N = captar(f => desenha(f, Object.assign(q, { viz: z })));
  else { if (V[0] === 'piso') q.viz = VIZ[d](z); else if (V[0] === 'redondo') q.n = I.n + { l: 3, c: 7, e: 11 }[d]; else if (V[0] !== 'mesa') q.viz = { c: 0, b: 0, l: 0, r: 0 }; const quer = d === 'e' && V[0] !== 'piso' && V[0] !== 'redondo' ? 'l' : d; N = VISTA[V[0]](captar(f => desenha(f, q)), quer, { prof: V[1], topo: V[2], cego: CEGO.test(tipo(t)) }); if (quer !== d) N = espelhar(N); }
  if (d !== 'f') for (let i = 0; i < LADOS.indexOf(d); i++) if (difere(N, vista(t, LADOS[i], I, desenha)) < .045) { N = emenda(N, d); break; }
  if (++nProntos > 700) { for (const x in pronto) delete pronto[x]; nProntos = 1; } return pronto[k] = N;
};
Mo.girar = (r, t, I, desenha) => { const D = J.OBJ[t]; if (t === 'mar' || t === 'nascente' || D.agua && LISA.test(D.tipo || t)) { const v = I.giro === 'c' || I.giro === 'e'; desenha(v && !I.viz.l && !I.viz.r ? (c, x, y, w, h) => r(c, 16 - x - w, y, w, h) : r, Object.assign({}, I, { giro: '', n: I.n + { l: 3, c: 8, e: 12 }[I.giro] })); const o = { l: [11, 8, 2, 1], c: [7, 11, 2, 1], e: [3, 8, 2, 1] }[I.giro]; r('#dff3fa', o[0], o[1], o[2], o[3]); return; } soltar(vista(t, I.giro, I, desenha), r); };

const PASSO = { f: [0, 1], l: [1, 0], c: [0, -1], e: [-1, 0] };
Mo.pes = d => PASSO[d || 'f'];
Mo.donoDoPe = (M, c) => { for (const d of LADOS) { const s = PASSO[d], o = M.objEm[c - s[0] - s[1] * M.W]; if (o && o.t === 'cama' && (o.d || 'f') === d) return o; } return null; };
const FRENTE = /^(abre|lavadora|fliper|telona|tela|radio|jogo|texto|estante|piano|relogio|lareira|forno|aquario|refri|bebidas|doces|luzes|micro|aquecedor|galinheiro|cao|televisor|painel)$/;
Mo.pincelDoLado = (r, o, uso) => { const d = o.d || ''; if (!d || d === 'f' || Mo.giroNativo(o.t) || o.t === 'tv') return r; if (!FRENTE.test(uso) && !FRENTE.test(tipo(o.t))) return d === 'e' || d === 'c' ? (c, x, y, w, h) => r(c, 16 - x - w, y, w, h) : r; if (d === 'c') return null; return (c, x, y, w, h) => { const n = Math.max(1, Math.round(w * .3)), a = 9 + Math.round(x * .22); r(c, d === 'l' ? a : 16 - a - n, y, n, h); }; };
})(MLS);
