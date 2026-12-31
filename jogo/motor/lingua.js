(function (J) {
'use strict';
const lim = J.lim;
J.marca = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
J.dela = (p, k) => { let h = (p.e && p.e.uid || p.id * 7919 + p.nome.length * 131) | 0; for (let i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; return (h >>> 0) / 4294967296; };

const af = (p, q) => q ? J.af(p, q) : 0, rel = (p, q) => q && p.rel[q.id] || {}, sala = (m, p) => J.sala(m, p), bloco = (m, p) => { const s = sala(m, p); return s ? J.BLOCOS[s.tipo] : {}; };
const nec = (p, n, v) => p.nec[n].nivel < v, clima = (m, k) => !!(m.ceu && m.ceu.k === k && !J.semCeu(m) && (k !== 'frio' || J.temperaturaFora(m) < 19) && (k !== 'calor' || J.temperaturaFora(m) > 25)), hora = (m, a, b) => { const h = J.hora(m); return a < b ? h >= a && h < b : h >= a || h < b; };
const familia = (p, q) => !!q && (p.resp === q.id || q.resp === p.id || J.parente(p, q));
J.TOM = {
  manha: m => hora(m, 5, 12), tarde: m => hora(m, 12, 18), noite: m => hora(m, 18, 5), madrugada: m => hora(m, 0, 5), dia1: m => J.dia(m) < 2, dia3: m => J.dia(m) > 2, dia7: m => J.dia(m) > 6,
  chuva: m => clima(m, 'chuva') || clima(m, 'temporal') || clima(m, 'garoa'), sol: m => clima(m, 'sol') || clima(m, 'calor'), calor: m => clima(m, 'calor'), frio: m => clima(m, 'frio'), vento: m => clima(m, 'vento'), neblina: m => clima(m, 'neblina'),
  fora: (m, p) => !!(bloco(m, p).ar || bloco(m, p).natural), dentro: (m, p) => !(bloco(m, p).ar || bloco(m, p).natural), natureza: m => !!m.onde.natureza, mar: m => !!m.onde.mar, casa: m => !!m.onde.casa, rua: m => !!m.onde.rua, escola: m => !!m.onde.escola, hospital: m => !!m.onde.hospital, trabalho: m => !!m.onde.trabalho, mercado: m => !!m.onde.mercado, campo: m => !!m.onde.campo, cozinha: (m, p) => J.como && sala(m, p) ? /cozinha|copa|refeit|padaria|cafeteria|bar/.test(sala(m, p).tipo) : false,
  livre: m => m.din.saida === 'livre', preso: m => m.din.saida !== 'livre', perigo: m => !!m.din.mortes, resgate: m => !!m.din.resgate, falta: m => m.din.saida !== 'livre' && J.diasDeComida(m) < 3, seca: m => J.diasDeAgua(m) < 2.5, semluz: m => !m.luz,
  crianca: (m, p) => p.idade < 13, teen: (m, p) => p.idade > 12 && p.idade < 18, adulto: (m, p) => p.idade > 17, jovem: (m, p) => p.idade > 12 && p.idade < 30, maduro: (m, p) => p.idade > 34, velho: (m, p) => p.idade > 62,
  qcrianca: (m, p, q) => !!q && q.idade < 13, qteen: (m, p, q) => !!q && q.idade > 12 && q.idade < 18, qadulto: (m, p, q) => !!q && q.idade > 17, qvelho: (m, p, q) => !!q && q.idade > 62, qbebe: (m, p, q) => !!q && q.idade < 3, qjovem: (m, p, q) => !!q && q.idade > 12 && q.idade < 30, maisvelho: (m, p, q) => !!q && p.idade > q.idade + 14,
  intimo: (m, p, q) => af(p, q) > 48 || familia(p, q) || !!q && p.par === q.id, amigo: (m, p, q) => af(p, q) > 24, estranho: (m, p, q) => af(p, q) < 16 && (rel(p, q).fam || 0) < 240, tenso: (m, p, q) => (rel(p, q).mag || 0) > 24 || af(p, q) < -12, par: (m, p, q) => !!q && p.par === q.id, familia: (m, p, q) => familia(p, q), filho: (m, p, q) => !!q && q.resp === p.id, mae: (m, p, q) => !!q && p.resp === q.id, ex: (m, p, q) => !!rel(p, q).ex,
  feliz: (m, p) => p.emo.alegria > 30, triste: (m, p) => p.emo.tristeza > 30, bravo: (m, p) => p.emo.raiva > 30, medo: (m, p) => p.emo.medo > 28, culpa: (m, p) => p.emo.culpa > 26, vergonha: (m, p) => p.emo.vergonha > 26, estressado: (m, p) => p.estresse > 55, calmo: (m, p) => p.estresse < 28,
  fome: (m, p) => nec(p, 'fome', 38), sede: (m, p) => nec(p, 'sede', 38), sono: (m, p) => nec(p, 'energia', 34), sujo: (m, p) => nec(p, 'higiene', 32), tedio: (m, p) => nec(p, 'lazer', 34), sozinho: (m, p) => nec(p, 'social', 34), apertado: (m, p) => nec(p, 'banheiro', 30), qfome: (m, p, q) => !!q && nec(q, 'fome', 30), qsono: (m, p, q) => !!q && nec(q, 'energia', 28), qtriste: (m, p, q) => !!q && q.emo.tristeza > 30, doente: (m, p) => !!p.doente || p.males.length > 1, gravida: (m, p) => !!(p.gravidez && p.gravidez.soube), luto: (m, p) => J.saudade(m, p) > 14,
  temcrianca: (m, p) => J.testemunhas(m, p).some(w => w.idade < 13),
  papo: (m, p) => J.tem(p, 'fofoca') || p.tr.ext > .66, lider: (m, p) => m.lider === p.id, aperto: m => J.aperto(m) > .45,
};
for (const t of ['ext', 'gen', 'org', 'cor', 'est']) { J.TOM[t + '+'] = (m, p) => p.tr[t] > .58; J.TOM[t + '-'] = (m, p) => p.tr[t] < .42; }
J.TOM['curio+'] = (m, p) => p.curio > .6; J.TOM['curio-'] = (m, p) => p.curio < .4;
const LUGARES = 'cozinha|horta|varanda|garagem|piscina|academia|biblioteca|jardim|porão|sótão|quintal|lavanderia|sacada|banheiro', SUPOE = [
  [new RegExp('(?:^|[^a-zà-ú])(?:n?[ao]|d[ao]|pel[ao]|à|ao|n?ess[ea]|dess[ea]|aquel[ea]|nossa|nosso) (' + LUGARES + ')(?! d[aeo]s? |[a-zà-ú])', 'g'), z => 'ha:' + z],
  [/(?:que|essa|nessa|dessa|com a) chuva(?![a-zà-ú]| de ontem)|(?:^|[^o] )t[áa] chovendo/g, () => 'chuva'], [/(?:^|[{|.!?,] ?)bom dia(?! (?:pr|para|a|de |e boa))/g, () => 'ha:dia'], [/(?:^|[{|.!?,] ?)boa tarde/g, () => 'ha:tarde'], [/(?:^|[{|.!?,] ?)boa noite/g, () => 'ha:noite'],
  [/que calor|tá quente demais|calorão|(?:n|d)?esse calor/g, () => 'ha:quente'], [/que frio|(?:n|d)?esse frio|friaca|tá gelado aqui/g, () => 'ha:gelado'], [/que sol(?![a-zà-ú])|esse sol|sol de rachar/g, () => 'ha:claro'],
  [/tem mais gente|(?:^|[^a-zà-ú])o (?:grupo|pessoal)(?![a-zà-ú]| d)|(?:ajuda|chama|avisa|cadê|e) os outros|todo mundo aqui/g, () => 'ha:gente'],
], TALVEZ = new RegExp(LUGARES + '|chuva|chovendo|bom dia|boa tarde|boa noite|calor|frio|friaca|gelado|sol|gente|grupo|pessoal|outros|mundo', 'i');
const supoe = t => { if (!TALVEZ.test(t)) return []; const b = t.toLowerCase(), r = []; for (const [re, f] of SUPOE) { let z; re.lastIndex = 0; while ((z = re.exec(b))) { const c = f(z[1]); if (r.indexOf(c) < 0) r.push(c); } } return r; };
const lugares = new WeakMap(), HA = { gente: m => { let n = 0; for (const p of m.gente) if (p.vivo && ++n > 2) return true; return false; }, dia: m => { const h = J.hora(m); return h >= 4 && h < 12.5; }, tarde: m => { const h = J.hora(m); return h >= 12 && h < 18.8; }, noite: m => { const h = J.hora(m); return h >= 17.6 || h < 5; }, quente: m => J.temperaturaFora(m) >= 23, gelado: m => J.temperaturaFora(m) <= 21, claro: m => { const h = J.hora(m); return h > 6 && h < 18.2 && !J.chovendo(m); } };
J.haLugar = (m, k) => { let L = lugares.get(m.mapa); if (!L) { L = {}; for (const s of m.mapa.salas) { const n = (s.tipo + ' ' + (s.nome || '') + ' ' + ((J.BLOCOS[s.tipo] || {}).nome || '')).toLowerCase(); for (const z of LUGARES.split('|')) if (n.indexOf(z) >= 0 || z === 'porão' && /porao/.test(n) || z === 'sótão' && /sotao/.test(n) || z === 'sacada' && /varanda/.test(n) || z === 'quintal' && /jardim|patio|pátio/.test(n)) L[z] = 1; } if (m.mapa.objs && m.mapa.objs.some(o => /horta|canteiro/.test(o.t))) L.horta = 1; lugares.set(m.mapa, L); } return !!L[k]; };
const DE = { ha: (p, k, m) => HA[k] ? HA[k](m) : J.haLugar(m, k), h: (p, k) => J.tem(p, k), v: (p, k) => p.valor === k, mania: (p, k) => p.manias.indexOf(k) >= 0, sonho: (p, k) => p.sonho === k, medo: (p, k) => p.medo === k, papel: (p, k) => p.papel === k, briga: (p, k) => p.brigar === k, coracao: (p, k) => p.coracao === k, forca: (p, k) => p.forca === k, gosta: (p, k) => p.temas.indexOf(k) >= 0, hist: (p, k) => p.historia === k };
J.vale = (c, m, p, q, x) => { const nao = c.charAt(0) === '!', k = nao ? c.slice(1) : c, i = k.indexOf(':'), f = J.TOM[k]; let v; if (f) v = !!f(m, p, q, x); else if (i > 0 && DE[k.slice(0, i)]) v = DE[k.slice(0, i)](p, k.slice(i + 1), m); else throw new Error('Condição desconhecida: ' + c); return v !== nao; };
J.valem = (l, m, p, q, x) => { for (const c of l) if (!J.vale(c, m, p, q, x)) return false; return true; };

const NUMERO = ['', '', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze'];
const fazendo = (m, p) => { const a = p && p.acao; if (!a || a.fase !== 'fazendo' || p.fora || !a.passos && !(J.ACOES[a.id] && J.ACOES[a.id].etapas && J.ACOES[a.id].etapas[a.i])) return ''; const e = J.passoDe(m, p), g = e && J.ger(m, p, e); return typeof g === 'string' && g.length < 34 && /^[a-zà-ú]+ndo( |$)/.test(g) && !/xixi|coc|banho|conversando|dormindo|chorando|namor|beij|escond|banheiro|decid|esperando|reuni|fazendo as|sentad|pegando comida|abra|consol|cuidando|:/.test(g) ? g : ''; };
const algum = (m, p, q, f) => { const l = m.gente.filter(o => o.vivo && o !== p && o !== q && o.idade > 5 && !(p.conversa && o.conversa === p.conversa) && f(o)); return l.length ? l[J.rnd(m) * l.length | 0].nome : ''; };
J.contrai = (c, d) => { const r = /^(os|as|o|a) (.+)$/.exec(c); return !r ? d + ' ' + c : (d === 'de' ? 'd' + r[1] : d === 'em' ? 'n' + r[1] : r[1].charAt(0) === 'a' ? 'à' + r[1].slice(1) : 'a' + r[1]) + ' ' + r[2]; };
J.VIVO = {
  faz: (m, p, q) => fazendo(m, q), faz2: (m, p) => fazendo(m, p), tema: (m, p, q) => rel(p, q).tm || '', dtema: (m, p, q) => rel(p, q).tm ? J.contrai(rel(p, q).tm, 'de') : '', onde: (m, p) => J.no(m, p), comida: (m, p) => (J.COMIDAS[p.comida] || '') + '',
  dias: m => { const n = J.dia(m) - 1; return n < 2 ? '' : (NUMERO[n] || n) + ' dias'; }, outro: (m, p, q) => algum(m, p, q, () => 1), querido: (m, p, q) => algum(m, p, q, o => J.af(p, o) > 22), desafeto: (m, p, q) => algum(m, p, q, o => J.af(p, o) < -8), fan: () => '',
};
const VIVAS = new RegExp('\\{(' + Object.keys(J.VIVO).join('|') + ')\\}', 'g');

const genero = t => ({ eu: /\[[^\]]*\/[^\]]*\]/.test(t), tu: /<[^>]*\/[^>]*>/.test(t), ele: /«[^»]*\/[^»]*»/.test(t) });
J.linha = l => { const i = l.lastIndexOf(' | '), t = (i < 0 ? l : l.slice(0, i)).trim().replace(/\{([^{}|]*[ ,.!?][^{}|]*)\}/g, '$1');  return Object.assign({ t, c: (i < 0 ? [] : l.slice(i + 3).trim().split(/\s+/)).concat(supoe(t)), k: J.marca(t), viv: (t.match(VIVAS) || []).map(x => x.slice(1, -1)) }, genero(t)); };
let F = null;
function* lendo() { const R = {}; let n = 0; for (const t of J.TEXTOS.falas) { let s = null; for (const l of t.split('\n')) { if (!l.trim()) continue; if (l.charAt(0) === '#') { const k = l.slice(1).trim(); s = R[k] || (R[k] = []); } else s.push(J.linha(l)); if (++n % 60 === 0) yield; } } F = R; }
let leitura = null; J.falas = () => { if (F) return F; leitura = leitura || lendo(); while (!leitura.next().done); return F; };
J.aquecer = ms => { const ini = performance.now(); if (!F) { leitura = leitura || lendo(); while (!F && performance.now() - ini < ms) leitura.next(); return true; } const f = [J.assuntos, J.perguntas, J.casos]; for (let i = J.aquecer.i || 0; i < f.length; i++) { f[i](); J.aquecer.i = i + 1; if (performance.now() - ini > ms) break; } return (J.aquecer.i || 0) < f.length; };
const serveGenero = (L, p, q, x) => !(L.eu && p.apres === 't' || L.tu && (!q || q.apres === 't') || L.ele && (!x || x.apres === 't'));

J.gastou = (m, k) => m.ditas[k] || 0;
J.gastar = (m, k) => { m.ditas[k] = Math.floor(m.ditas[k] || 0) + 1; };
J.sortearNovo = (m, l, peso) => { let s = 0; const w = l.map(x => { const v = Math.max(0, peso ? peso(x) : 1) * Math.pow(.12, J.gastou(m, x.k)); s += v; return v; }); if (!(s > 0)) return null; let r = J.rnd(m) * s; for (let i = 0; i < l.length; i++) if ((r -= w[i]) <= 0) { J.gastar(m, l[i].k); return l[i]; } return l[l.length - 1]; };
J.frase = (m, p, ato, x) => {
  const l = J.falas()[ato], c = Object.assign({}, x), q = c.q || null; if (!l) return ''; const ha = k => (c[k] == null ? c[k] = J.VIVO[k](m, p, q) : c[k]) !== '', s = l.filter(L => serveGenero(L, p, q, c.x) && J.valem(L.c, m, p, q, c.x) && L.viv.every(ha)); if (!s.length) return '';
  const L = J.sortearNovo(m, s, z => 1 + z.c.length * 1.3); return L ? J.dizer(m, p, L.t, c) : '';
};

const apelido = q => { const n = q.nome; if (n.length < 5) return n; const v = n.slice(0, /[aeiouáéíóúâêôãõ]$/i.test(n.slice(0, 2)) ? 2 : 3); return v.length < 2 ? n : v; };
J.chamar = (m, p, q) => {
  if (!q) return 'gente'; const r = J.rnd(m), n = q.nome, fem = q.apres === 'a', masc = q.apres === 'b';
  if (p.resp === q.id && p.laco !== 'irmao' && p.laco !== 'criacao') { if (p.laco === 'neto') return fem ? 'vó' : masc ? 'vô' : n; if (p.laco === 'sobrinho') return fem ? 'tia' : masc ? 'tio' : n; return fem ? 'mãe' : masc ? 'pai' : n; }
  if (p.par === q.id && r < .55 && !(J.rel(p, q.id).mag > 30)) return r < .2 ? 'amor' : r < .34 ? 'bem' : r < .45 ? 'vida' : apelido(q); if (q.resp === p.id && r < .3) return r < .15 && (fem || masc) ? fem ? 'filha' : 'filho' : 'meu bem';
  if (p.manias.indexOf('apelido') >= 0 && r < .6) return apelido(q); if (q.idade > 62 && p.idade < 45 && !(J.af(p, q) > 50) && (fem || masc)) return (fem ? 'dona ' : 'seu ') + n; if (p.idade < 10 && q.idade > 24 && (fem || masc) && r < .5) return fem ? 'tia' : 'tio';
  return J.af(p, q) > 34 && r < .3 ? apelido(q) : n;
};
J.LISTA = {};
const lista = k => { let l = J.LISTA[k]; if (!l) { const t = J.TEXTOS.listas[k]; if (!t) throw new Error('Lista desconhecida: ' + k); l = J.LISTA[k] = t.split(/\s*;\s*/).filter(Boolean); } return l; };
J.montarTexto = (m, p, t, c, sorte) => {
  const r = sorte || (() => J.rnd(m)), q = c.q, x = c.x, g = (a, w, z) => w && w.apres === 'a' ? z : w && w.apres === 'b' ? a : a;
  const troca = z => z.replace(/\{,v\}/g, () => r() < .4 ? ', ' + J.chamar(m, p, q) : '').replace(/\{v\}/g, () => J.chamar(m, p, q)).replace(/\{x\}/g, () => x ? x.nome : 'alguém').replace(/\{(\w+)\}/g, (y, k) => c[k] == null ? '' : c[k]);
  let s = troca(t); for (let i = 0; i < 3 && /\{[^{}]*\|[^{}]*\}/.test(s); i++) s = s.replace(/\{([^{}]*\|[^{}]*)\}/g, (z, l) => { const o = l.split('|'); return o[r() * o.length | 0]; });
  s = s.replace(/\{@([\wà-ú]+)\}/gi, (z, k) => { const l = lista(k); return l[r() * l.length | 0]; });
  s = troca(s);
  return s.replace(/\[([^\]\/]*)\/([^\]]*)\]/g, (z, a, b) => g(a, p, b)).replace(/<([^>\/]*)\/([^>]*)>/g, (z, a, b) => g(a, q, b)).replace(/«([^»\/]*)\/([^»]*)»/g, (z, a, b) => g(a, x, b));
};
J.maiuscula = t => { const i = /^["“'(]/.test(t) ? 1 : 0; return t.slice(0, i) + t.charAt(i).toUpperCase() + t.slice(i + 1); };
const JUNTA = { de: 'd', em: 'n', por: 'pel' }, PRA = { o: 'pro', a: 'pra', os: 'pros', as: 'pras' };
J.contrair = t => t.replace(/(^|[^\wÀ-ÿ])pra (o|a|os|as)(?![\wÀ-ÿ])/g, (z, a, o) => a + PRA[o]).replace(/(^|[^\wÀ-ÿ])(de|em|por|a) (o|a|os|as)(?![\wÀ-ÿ])/gi, (z, a, p, o) => { const k = p.toLowerCase(), j = k === 'a' ? (o.charAt(0) === 'o' ? 'a' + o : 'à' + o.slice(1)) : JUNTA[k] + o; return a + (p.charAt(0) === k.charAt(0) ? j : j.charAt(0).toUpperCase() + j.slice(1)); });
J.pontuar = t => J.maiuscula(J.contrair(t).trim().replace(/([?!…])\./g, '$1').replace(/([^.])\.\.(?!\.)/g, '$1.')).replace(/([.!?…]["”]?\s+)([a-zà-ú])/g, (z, a, b) => a + b.toUpperCase());

const COMECO = { capital: ['cara', 'olha', 'meu'], interior: ['uai', 'ó', 'olha'], litoral: ['ó', 'olha', 'rapaz'], sitio: ['ó', 'uai', 'olha'], estrangeiro: ['olha', 'bom', 'veja'] }, GERAL = ['ah', 'bom', 'olha', 'ó'], FIM = ['né', 'viu'], MOCO = ['mano', 'cara', 'olha'], IDOSO = ['ora', 'olhe', 'pois olhe'], MIRIM = ['ó', 'ei', 'olha'];
const vozes = new WeakMap();
J.vozDe = p => {
  let v = vozes.get(p); if (v && v.i === (p.idade | 0)) return v; const d = k => J.dela(p, 'voz' + k), pega = (l, k) => l[d(k) * l.length | 0], c = COMECO[p.criacao] || COMECO.capital, e = p.e || {};
  v = { i: p.idade | 0, formal: lim((p.idade - 38) * .012 + ((e.estudo == null ? .5 : e.estudo) - .5) * .7 + (p.tr.org - .5) * .4 + d('f') * .3, 0, 1), ini: p.idade < 13 ? [pega(MIRIM, 'a')] : [pega(c, 'a'), pega(p.idade < 28 ? MOCO : p.idade > 66 ? IDOSO : GERAL, 'b'), pega(GERAL, 'c')], fim: [pega(FIM, 'd'), pega(FIM, 'e')], solta: .05 + p.tr.ext * .1 }; vozes.set(p, v); return v;
};
const inteira = w => new RegExp('(^|[^\\wÀ-ÿ])' + w + '(?![\\wÀ-ÿ])', 'g');
const FORMAL = [[/, tá\?/g, ', está bem?'], [/(^|[.!?…] )tá(?=[,.!])/g, '$1está bem']].concat([['tô', 'estou'], ['tá', 'está'], ['tava', 'estava'], ['tavam', 'estavam'], ['pra', 'para'], ['pro', 'para o'], ['pros', 'para os'], ['pras', 'para as'], ['cê', 'você'], ['vambora', 'vamos embora']].map(x => [inteira(x[0]), '$1' + x[1]])), SOLTO = [[/(^|[^\wÀ-ÿ])você (?=(é|tá|vai|quer|tem|viu|sabe|acha|já|nem|podia|devia)(?![\wÀ-ÿ]))/g, '$1cê '], [/(^|[^\wÀ-ÿ])não é\?/g, '$1né?']];
let T_ = null; const foge = s => s.replace(/[.*+?^$()|[\]\\{}]/g, '\\$&');
J.jeitosDeDizer = () => { if (T_) return T_; T_ = []; for (const l of (J.TEXTOS.trocas || '').split('\n')) { const x = l.split(' => '); if (x.length < 2) continue; let f = x[0].trim(); const ini = f.charAt(0) === '^', fim = f.charAt(f.length - 1) === '$'; f = f.replace(/^\^/, '').replace(/\$$/, ''); T_.push({ f, re: new RegExp((ini ? '(^|[.!?…] )' : '(^|[^\\wÀ-ÿ])') + foge(f) + (fim ? '(?=[.!;]|,(?! não)|$)' : /\?$/.test(f) ? '' : '(?![\\wÀ-ÿ])')), a: x[1].split(';').map(z => z.trim()).filter(Boolean) }); } return T_; };
J.outroJeito = (m, p, t) => {
  if (t.length < 4) return t; let n = 0; const l = J.jeitosDeDizer(); for (let i = 0; i < l.length && n < 2; i++) { const x = l[i]; if (t.indexOf(x.f) < 0 || !x.re.test(t)) continue; if (J.rnd(m) > .62) continue; let s = 0; const w = x.a.map((a, k) => { const d = J.dela(p, 'd' + x.f + k), v = .06 + d * d * d; s += v; return v; }); let r = J.rnd(m) * s, k = 0; for (; k < w.length - 1; k++) if ((r -= w[k]) <= 0) break; t = t.replace(x.re, (z, a) => a + x.a[k]); n++; } return t;
};
J.cuidadoNaFala = (m, p, q) => { if (!q || p.idade < 13) return 0; const a = J.af(p, q), r = p.rel[q.id] || {}, s = J.sala(m, p), C = s && J.sentidoDe ? J.sentidoDe(m, s).f : ''; return (a < 12 && (r.fam || 0) < 700 && !familia(p, q) ? .14 : a > 45 || familia(p, q) ? -.12 : 0) + (q.idade > 62 && p.idade < 45 ? .1 : 0) + (/^(rezar|curar|trabalhar)$/.test(C) ? .07 : /^(festa|brincar)$/.test(C) ? -.08 : 0); };
J.dizer = (m, p, t, c) => {
  let s = J.montarTexto(m, p, J.outroJeito(m, p, t), c || {}); const v = J.vozDe(p), formal = v.formal + J.cuidadoNaFala(m, p, c && c.q); for (const x of formal > .62 ? FORMAL : formal < .3 ? SOLTO : []) s = s.replace(x[0], x[1]);
  if (!(c && c.crua)) { const r = J.rnd(m), limpo = s.length > 34 && /^[a-zà-ú]/.test(s) && !/^(ah|é |ó|olha|cara|então|bom|sabe|nossa|uai|oxe|ei|ô |oi|opa|não|sim|escuta|pois|ih|eita|tipo|puxa|calma|obrigad|desculp|quem|qual|o que|como|cadê|que |por que|onde|quando|sério)/.test(s); if (r < v.solta && limpo) s = v.ini[J.rnd(m) * v.ini.length | 0] + (/ mas$|que$/.test(v.ini[0]) ? ' ' : ', ') + s; else if (r > 1 - v.solta * .7 && /[a-zà-ú]\.$/.test(s) && s.length > 32 && s.length < 90 && s.indexOf('?') < 0) s = s.slice(0, -1) + ', ' + v.fim[J.rnd(m) * v.fim.length | 0] + '?'; if (/\[/.test(s)) s = J.montarTexto(m, p, s, c || {}); }
  s = s.replace(/mas, /g, 'mas ').replace(/sabia que, /g, 'sabia que ').replace(/é que, /g, 'é que ').replace(/, viu\?$/, ', viu.').replace(/ pois é\?$/, ' pois é.').replace(/\s+([,.!?])/g, '$1').replace(/\s{2,}/g, ' '); return J.pontuar(s);
};

J.falou = (m, p, txt) => {
  if (!txt) return ''; const c = p.conversa && m.conversas.find(x => x.id === p.conversa); (m.falas = m.falas || []).push({ n: ++m.seq, t: m.t, p: p.id, txt, c: c ? c.id : 0 }); if (m.falas.length > 60) m.falas.shift(); if (c) { (c.fala = c.fala || []).push([p.id, txt]); if (c.fala.length > 24) c.fala.shift(); } return txt;
};
J.diz = (m, p, ato, c) => p.idade < 3 ? '' : J.falou(m, p, J.frase(m, p, ato, c));
J.ato = (p, nome) => p.idade < 13 && J.falas()[nome + '.mirim'] ? nome + '.mirim' : nome;
})(MLS);
