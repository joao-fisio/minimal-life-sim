(function (J) {
'use strict';
const A = J.Atuacao, E = J.Efeitos, B = J.Boneco, piso = Math.floor, K = J.Moveis.CONTORNO, S = Math.sin;
for (const p in B.POSE) if (B.POSE[p].senta) { const s = 'sentar' + p.charAt(0).toUpperCase() + p.slice(1); if (p !== s && p.indexOf('sentar') !== 0) A.SENTA[p] = s; }
Object.assign(A.SENTA, { valsa: 'sentarMaosDadas', gritar: 'sentarGritar', punhos: 'sentar', empurrar: 'sentarGritar', cambalear: 'sentarPiscar', arremessar: 'sentarGritar', golpear: 'sentarCortar', serrar: 'sentarCortar', espreguicar: 'sentarBocejar' });
const adultos = (p, q) => p.idade > 17 && q && q.idade > 17, mexe = (a, b) => { const x = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return x - piso(x); }, um = (l, a, b) => l[piso(mexe(a, b) * l.length)], cedo = c => c.p.acao && c.p.acao.ate > c.p.acao.ini ? J.lim((c.m.t - c.p.acao.ini) / (c.p.acao.ate - c.p.acao.ini), 0, 1) : 0;

const NAMORO = [
  [14, { pose: 'maosDadas' }, { pose: 'maosDadas' }], [9, { pose: 'aninhar' }, { pose: 'aninhar' }], [9, { pose: 'beijar', fx: ['coracao'] }, { pose: 'beijar' }], [11, { pose: 'cafune' }, { pose: 'mimado', fx: ['coracao'] }],
  [11, { pose: 'mimado', fx: ['coracao'] }, { pose: 'cafune' }], [10, { pose: 'testar' }, { pose: 'testar' }], [12, { pose: 'valsa', fx: ['nota'] }, { pose: 'valsa' }], [11, { pose: 'cochichar' }, { pose: 'rir', fx: ['riso'] }],
];
A.namoro = (c, k) => { const q = J.gente(c.m, k.quem.filter(i => i !== c.p.id)[0]), n = piso(c.t / 3.4); let l = NAMORO[n % 3 === 2 ? 2 : piso(mexe(k.id, n) * NAMORO.length)]; if (!adultos(c.p, q)) l = NAMORO[1]; return { junto: l[0], a: l[1], b: l[2] }; };

A.discussao = (c, k, fala, outro, i0) => {
  const p = c.p, n = piso(c.t / 2.2), quente = p.emo.raiva + (outro ? outro.emo.raiva : 0), forte = adultos(p, outro) && quente > 120 && !c.sentado && !outro.colo, x = mexe(k.id, n);
  if (forte && x < .1) return i0 ? { pose: 'empurrar', fx: ['raiva'] } : { pose: 'cambalear', foge: 3 };
  if (forte && x > .93) return i0 ? { pose: 'arremessar', joga: um(['almofada', 'pano', 'livro'], k.id, 3), fx: ['raiva'] } : { pose: 'cambalear' };
  if (fala) return um([{ pose: 'gritar', treme: 1, fx: ['raiva', 'berro'] }, { pose: 'apontar', vel: 5, treme: 1, fx: ['raiva'] }, { pose: 'explicar', ritmo: 1.6, fx: ['raiva'] }], n, p.id);
  return p.emo.medo > 40 || p.tr.ext < .3 && p.emo.raiva < 40 ? { pose: 'cabisbaixo' } : um([{ pose: 'cruzar', treme: 1 }, { pose: 'punhos', fx: ['raiva'] }, { pose: 'darDeOmbros' }, { pose: 'cruzar', fx: ['raiva'] }], n, p.id);
};

A.prosear = (c, k, fala, outro) => {
  const p = c.p, n = piso(c.t / 3 + c.s), bem = c.v.hum > 0, x = mexe(p.id + k.id, n), ext = p.tr ? p.tr.ext : .5, ini = c.m.t - (k.ini == null ? -99 : k.ini);
  if (ini >= 0 && ini < 2 && !c.sentado && ext > .35) return { pose: 'acenar' };
  if (fala) return bem && x < .16 ? { pose: 'rir', fx: ['riso'] } : outro && k.quem.length === 2 && x > .93 && p.emo.raiva < 30 ? { pose: 'cochichar' } : x < .16 + ext * .5 ? { pose: 'explicar', ritmo: .7 + ext * .6 } : { pose: 'falar', vel: 3.2 };
  return bem && x < .1 + ext * .1 ? { pose: 'rir', fx: ['riso'] } : x > .94 ? { pose: 'darDeOmbros' } : x > .84 ? { pose: 'cruzar' } : x > .74 ? { pose: 'pensar' } : { pose: 'escutar' };
};
const G = A.GESTOS, comForca = g => c => Object.assign({}, g, c.p.id % 2 ? {} : { fx: g.fx });
G.abracar = comForca({ junto: 9, a: { pose: 'aninhar' }, b: { pose: 'aninhar' }, fx: 'coracao' }); G.beijo = c => ({ junto: 9, a: { pose: 'beijar' }, b: { pose: 'beijar' }, fx: 'coracao' });
G.paquerar = { junto: 15, a: { pose: 'aperto', vel: 1, prop: 'flor', fx: ['coracao'] }, b: { pose: 'escutar', fx: ['coracao'] } }; G.desculpa = { junto: 16, a: { pose: 'explicar', ritmo: .6 }, b: { pose: 'cabisbaixo', fx: ['suor'] } };
G.separar = { junto: 19, a: { pose: 'separar', d: 'f', vel: 4, meio: 1 }, b: { pose: 'gritar', fx: ['raiva'] } };

A.ocio = c => {
  const p = c.p, R = c.R, m = c.m, t = c.t + c.s * 3;
  if (c.sentado && p.par && p.idade > 17) for (const s of [1, -1]) { const q = J.gente(m, p.par), W = c.M.W; if (q && q.c === p.c + s && piso(q.c / W) === piso(p.c / W) && J.presente(q) && !q.conversa && c.M.objEm[q.c] && J.af(p, q) > 20 && J.rel(p, q.id).mag < 25 && R.d === 'f') { R.pose = 'sentarEncostado'; R.n = s > 0 ? 1 : 0; if (t % 9 < 1.6 && p.id < q.id) A.efeito(R, 'coracao', c); return 1; } }
  if (p.nec.energia.nivel < 30 && t % 11 < 2.6) { R.pose = c.sentado ? 'sentarBocejar' : 'bocejar'; if (R.d === 'c') R.d = 'f'; R.n = B.passo('bocejar', t % 11, 0); return 1; } return 0;
};

E.mordido = (f, resta) => (r, n, t, p) => { if (resta > .8) return f(r, n, t, p); const x1 = resta > .55 ? 3 : resta > .25 ? 2 : 1; f((c, x, y, w, h) => { const a = Math.min(w, x1 - x); if (a > 0) r(c, x, y, a, h); }, n, t, p); r(K, x1, -4 + (x1 & 1), 1, 2); r(K, x1, -1, 1, 2); };
const DENTE = /^(pao|fruta|barra|coco|lanche|doce)$/, come = (prop, mesa, mais) => c => { const resta = 1 - cedo(c) * .95, quente = mesa === 'xicara', sopra = quente && resta > .82; return Object.assign(mesa === 'xicara' || prop === 'copo' ? { pose: sopra ? 'soprar' : 'gole' } : { pose: 'morder' }, { prop, mesa, resta: DENTE.test(prop) ? resta : null, leva: quente ? 'caneca' : mesa ? 'prato' : prop, chao: 1 }, mesa === 'prato' ? { resta } : null, mais); };
const T = A.ATOS;
T.comer[1] = c => { const q = come('garfo', 'prato')(c); return c.sentado ? q : Object.assign(q, { prop: 'prato', pose: 'morder' }); }; T.lanchar[1] = come('pao'); T.beber[0] = () => ({ pose: 'gole', prop: 'copo', uso: 'agua' }); T.cafe[1] = come('caneca', 'xicara', { fx: ['vapor@mao'] }); T.comerGuardado[0] = come('barra', '', { senta: 1 });
T.comerEscondido[0] = c => piso(c.t * .8 + c.s) % 3 ? { pose: 'morder', ritmo: 1.6, prop: 'lata' } : { pose: 'andar', d: piso(c.t * .8) % 2 ? 'l' : 'e', fx: ['suor'] };

const etapa = (c, l, dura) => l[piso(c.t / (dura || 4) + c.s) % l.length], frente = c => c.lado && c.lado !== 'f' ? c.lado : 'l';
T.cozinhar[0] = c => etapa(c, [{ pose: 'cortar', prop: 'faca', fx: ['picado@mao'] }, { pose: 'mexer', prop: 'concha', uso: 'panela', fx: ['vapor@obj'] }, { pose: 'amassar', fx: ['farinha@mao'] }, { pose: 'mexer', prop: 'concha', uso: 'panela', fx: ['vapor@obj', 'faisca@obj'] }, { pose: 'gole', prop: 'concha', uso: 'panela', fx: ['vapor@obj'] }], 3.6);
T.comer[0] = { pose: 'mexer', prop: 'concha', uso: 'panela', fx: ['vapor@obj'] };
T.consertar[0] = c => etapa(c, [{ pose: 'golpear', prop: 'martelo', fx: ['lasca@mao'], leva: 'chave' }, { pose: 'agachar', vel: 2.5, prop: 'chave', fx: ['faisca@mao'], leva: 'chave' }, { pose: 'pensar', leva: 'chave' }, { pose: 'golpear', prop: 'martelo', fx: ['lasca@mao'], leva: 'chave' }]);
const criar = T.criar[0]; T.criar[0] = c => { const k = c.ob ? A.tipoDe(c.ob) : ''; if (k === 'costura' || k === 'tear') return cedo(c) > .85 ? { pose: 'mostrar', d: 'f', prop: 'roupa', fx: ['brilho'] } : { pose: 'costurar', senta: 1, prop: 'agulha', fx: ['linha@mao'] }; if (k === 'ceramica') return { pose: 'amassar', uso: 'torno' }; if (k === 'cavalete') return cedo(c) > .9 ? { pose: 'pensar' } : { pose: 'agir', vel: 2, prop: 'pincel', uso: 'tela' }; if (k === 'camera') return criar(c); return etapa(c, [{ pose: 'serrar', d: frente(c), prop: 'serrote', fx: ['lasca@mao'] }, { pose: 'golpear', prop: 'martelo', fx: ['lasca@mao'] }, { pose: 'amassar', prop: 'pano', fx: ['poeira@mao'] }]); };
T.cuidarRoupa[0] = c => c.ob && A.tipoDe(c.ob) === 'costura' ? { pose: 'costurar', senta: 1, prop: 'agulha', fx: ['linha@mao'] } : { pose: 'agir', vel: 1.6, prop: 'ferro', fx: ['vapor@obj'] };
const O = A.OPS, fazer = O.fazer, usar = O.usar, material = t => { const D = J.COISAS[t].feito || {}, l = (D.de || []).join(); return /comida|lanche|fruta|erva/.test(l) ? 'comida' : /metal|madeira/.test(l) ? 'duro' : /galho/.test(l) ? 'trama' : /pano/.test(l) ? 'pano' : ''; };
O.fazer = (c, x) => {
  const D = J.COISAS[x.t].feito, k = material(x.t), f = cedo(c), y = A.prop(x.t); if (D.em === 'enche') return fazer(c, x); if (D.em === 'esquenta' || D.em === 'aquece') return f < .3 && k === 'comida' ? { pose: 'cortar', prop: 'faca', fx: ['picado@mao'], perto: 2 } : { pose: 'mexer', prop: 'concha', uso: 'panela', fx: ['vapor@obj'], perto: 2 };
  if (f > .82) return { pose: 'mostrar', d: 'f', prop: y, fx: ['brilho'] }; if (k === 'comida') return etapa(c, [{ pose: 'cortar', prop: 'faca', fx: ['picado@mao'] }, { pose: 'amassar', prop: y }], 2.6);
  if (k === 'pano') return { pose: 'costurar', senta: 1, prop: 'agulha', fx: ['linha@mao'] }; if (k === 'trama') return { pose: 'costurar', senta: 1, prop: 'galho', fx: ['folha@mao'] }; if (k === 'duro') return etapa(c, [{ pose: 'golpear', prop: 'martelo', fx: ['faisca@mao'] }, { pose: 'serrar', d: frente(c), prop: 'serrote', fx: ['lasca@mao'] }], 3); return fazer(c, x);
};
O.usar = (c, x) => { const D = J.COISAS[x.t], y = A.prop(x.t), resta = 1 - cedo(c) * .95; if (D.liquido || D.desce) return { pose: /cha|sopa|cafe/.test(x.t) && resta > .8 ? 'soprar' : 'gole', prop: y || 'copo', senta: 1, fx: /cha|sopa/.test(x.t) ? ['vapor@mao'] : [] }; if (D.come || D.prato) return { pose: 'morder', prop: D.prato ? 'garfo' : y || 'pao', mesa: D.prato ? 'prato' : '', resta, senta: 1 }; if (/^(cobertor|manta|poncho)$/.test(x.t)) return { pose: 'aninhar', d: 'l', treme: c.p.corpo.frio > 40 ? 1 : 0 }; return usar(c, x); };
O.desmanchar = c => etapa(c, [{ pose: 'golpear', prop: 'martelo', fx: ['lasca@obj', 'suor'], perto: 3 }, { pose: 'serrar', d: frente(c), prop: 'serrote', fx: ['lasca@mao'] }], 3);
const armar = O.armar; O.armar = (c, x) => x.id === 'assento' ? etapa(c, [{ pose: 'golpear', prop: 'martelo', fx: ['lasca@mao'] }, { pose: 'serrar', d: frente(c), prop: 'serrote', fx: ['lasca@mao'] }], 3) : x.id === 'remendo' ? { pose: 'golpear', prop: 'martelo', fx: ['faisca@obj'], perto: 3 } : armar(c, x);

T.arrumarSe = [c => { const f = cedo(c); return Object.assign({ reflete: 1, uso: '' }, f > .35 && f < .65 ? { pose: 'comer', vel: 2.4, prop: 'escova', d: c.lado === 'c' ? 'c' : null, reflete: 0 } : { pose: 'ajeitarSe' }, c.lado === 'c' ? { pose: 'ajeitarSe', reflete: 1, prop: '' } : null, { fx: f > .7 ? ['brilho@obj'] : [] }); }];

const ac = J.Moveis.acaso, ciclo = (t, v, i, n, s) => { const x = t * v + i / n + ac(s + i); return x - piso(x); };
Object.assign(E.MAO, {
  almofada(r) { r(K, -4, -4, 9, 8); r('#e9785f', -3, -3, 7, 6); r('#ffd6c4', -3, -3, 7, 1); r('#b5503c', -3, 2, 7, 1); r('#ffe39a', 0, -1, 1, 2); },
  serrote(r) { r(K, -3, -2, 5, 5); r('#a96e42', -2, -1, 3, 3); r(K, 1, -1, 12, 4); r('#c3cdd0', 1, 0, 11, 2); r('#ffffff', 1, 0, 10, 1); for (let i = 0; i < 5; i++) r('#8b9aa1', 2 + i * 2, 2, 1, 1); },
});
Object.assign(E.FX, {
  lasca(r, t, s) { for (let i = 0; i < 5; i++) { const f = ciclo(t, 1.5, i, 5, s), l = i % 2 ? 1 : -1; if (f < .8) r(i % 3 ? '#e2b27a' : '#c98f52', l * f * (6 + i), 1 - S(f * 3.14) * 6 + f * 5, 2, 1); } },
  picado(r, t, s) { for (let i = 0; i < 4; i++) { const f = ciclo(t, 1.7, i, 4, s); if (f < .7) r(['#62b56a', '#e8503a', '#ffb347', '#fff6e4'][i], (i - 1.5) * 3 * f + 1, 3 - S(f * 4) * 4, 2, 1); } },
  farinha(r, t, s) { for (let i = 0; i < 4; i++) { const f = ciclo(t, .9, i, 4, s); r('rgba(255,250,238,' + (.75 - f * .7).toFixed(2) + ')', (i - 1.5) * (2 + f * 4), 2 - f * 6, 2 + f * 2, 2); } },
  linha(r, t) { const k = Math.abs(S(t * 2.4)) * 7; r('#e8503a', 1, 1, 1, 1 + k * .4); r('#e8503a', -1 - k * .3, 1, 2 + k * .3, 1); },
});
})(MLS);
