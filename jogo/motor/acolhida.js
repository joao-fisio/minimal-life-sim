(function (J) {
'use strict';
const lim = J.lim, sala = (m, p) => J.sala(m, p), pos = x => x > 0 ? x : 0;

const TEMAS = [[/viol|piano|música|musica|cant|toc(ando|ar) |bater|tambor|flauta|disco|som\b/, 'musica'], [/dan[çc]/, 'danca'], [/cozinh|assando|receita|panela|massa|bolo|tempero|prato/, 'comida'], [/\bler\b|lendo|livro|revista|poesia|escrev/, 'livros'], [/bola|futebol|gol|quadra/, 'futebol'], [/jog|carta|xadrez|dominó|baralho|dado|videogame/, 'jogos'], [/film|cinema|sess[ãa]o/, 'cinema'], [/novela|televis|\btv\b/, 'novela'], [/planta|horta|regando|regar|colhe|jardim|flor|adub|semente/, 'natureza'], [/pesc|anzol|rede de/, 'pesca'], [/corr(endo|er|ida)|exerc|trein|along|esteira|pedal|peso/, 'corrida'], [/pint|desenh|escult|barro|bordan|costur|artesan|criando/, 'arte'], [/roupa|vesti|arruman?do o (cabelo|visual)|maquia|espelho/, 'moda'], [/consert|motor|carro|ferrament|parafus|mec[âa]nic/, 'carros'], [/estrela|telesc|laborat|experi|microsc|c[ée]u/, 'ciencia'], [/estud|li[çc][ãa]o|aula|caderno/, 'escola'], [/bicho|cachorro|gato|galinha|ninho|aqu[áa]rio|leite|escovando/, 'bichos'], [/mapa|viaj|mala|explor/, 'viagem'], [/brinqu|brincan|boneca|carrinho|pipa/, 'brinquedos'], [/museu|foto|antig|[áa]lbum/, 'historia'], [/trabalh|relat[óo]rio|planilha/, 'trabalho']];
J.temaDoQue = t => { t = (t || '').toLowerCase(); for (const x of TEMAS) if (x[0].test(t)) return x[1]; return ''; };
const lidos = new WeakMap();
const oQueFaz = (m, q) => { const a = q.acao; if (!a || a.fase !== 'fazendo' || q.fora || a.id === 'conversar') return null; let z = lidos.get(a); if (!z || z.i !== a.i) { const e = J.ACOES[a.id] || a.passos ? J.passoDe(m, q) : null, g = e && J.ger(m, q, e), t = typeof g === 'string' ? g : ''; z = { i: a.i, id: a.id, t, tema: J.temaDoQue(t) || J.temaDoQue(J.acao(a.id) && J.acao(a.id).nome) }; lidos.set(a, z); } return z; };
J.oQueFaz = oQueFaz;
const paixao = (p, id, tema) => lim((tema && p.temas.indexOf(tema) >= 0 ? .55 : 0) + pos((p.gostos[id] || 1) - 1.08) * .8 + pos((p.aprendeu && p.aprendeu[id]) || 0) * .15, 0, 1);
J.paixaoPor = paixao;
J.interesse = (m, p, q) => { const z = oQueFaz(m, q); if (!z || !z.tema && !(p.gostos[z.id] > 1.1)) return { v: 0, tema: '', id: '' }; const v = paixao(p, z.id, z.tema); return { v: v ? lim(v + (p.curio - .45) * .3, 0, 1) : 0, tema: z.tema, id: z.id, t: z.t }; };

const ANGULO = { liberdade: 0, saber: 18, justica: 38, paz: 62, amizade: 74, lealdade: 88, familia: 98, fe: 112, colo: 118, trabalho: 205, reconhecimento: 196, conforto: 250, brincar: 290 };
J.valoresJuntos = (p, q) => ANGULO[p.valor] == null || ANGULO[q.valor] == null ? 0 : Math.cos((ANGULO[p.valor] - ANGULO[q.valor]) * Math.PI / 180);
J.concordou = (p, q, v) => { for (const x of [[p, q], [q, p]]) { const r = J.rel(x[0], x[1].id); r.ig = lim((r.ig || 0) * .85 + v * .25, -1, 1); } };

const laco = (p, q) => p.par === q.id || p.resp === q.id || q.resp === p.id || !!(J.parente && J.parente(p, q));
J.intimidade = (p, q) => { const r = J.rel(p, q.id); return lim((r.af * .6 + r.conf * .5) / 66 + (laco(p, q) ? .34 : 0) + Math.min(.12, (r.fam || 0) / 9000) - r.mag * .006, 0, 1); };
const some = (x, t, meia) => x ? x.v * Math.pow(.5, (t - x.t) / meia) : 0;
const devendo = (m, r) => r.devo && m.t - r.devo > 45 && m.t - r.devo < 1500;

const RESERVA = { lavar: .9, dormir: .55, rezar: .5, curar: .35, ler: .3, guardar: .2, trabalhar: .15 };
J.reserva = (m, q) => {
  const s = sala(m, q), C = J.sentidoDe(m, s), a = q.acao, A = a && J.ACOES[a.id], e = a && a.fase === 'fazendo' && (A || a.passos) ? J.passoDe(m, q) : null; let so = 1, n = 0; for (const x of m.gente) if (x !== q && x.vivo && !x.fora && x.c >= 0 && m.mapa.salaDe[x.c] === (s ? s.id : -1)) n++; if (n > 1) so = .5;
  const quis = A && !(e && e.papo) && A.promete && A.promete.sossego > 9 || q.porque && q.porque.partes && q.porque.partes[0] && q.porque.partes[0].n === 'sossego' ? 1 : 0;
  return { v: lim((RESERVA[C.f] || 0) * so + (q.traje === 'toalha' ? .3 * (.5 + (q.pudor || .5)) : 0) + (e && e.escondido ? .5 : 0) + (A && A.sozinho ? .2 : 0), 0, 1), quis, s, C, a, A, e, n };
};

const TXT = { sono: 'estava com sono', banheiro: 'precisava ir ao banheiro', fome: 'só pensava em comer', dor: 'estava com dor', cheiro: 'não aguentou o cheiro', paz: 'queria ficar em paz', raiva: 'estava com raiva', triste: 'não queria que vissem que estava mal', vergonha: 'estava sem jeito', tensao: 'estava com a cabeça cheia', evita: 'não gosta que cheguem tão perto', privado: 'não achou boa a hora nem o lugar', sos: 'tinha ido ali para ficar só', ocupado: 'estava no meio de outra coisa', saindo: 'já estava de saída', magoa: 'ainda tem mágoa', estranho: 'não se abre com quem mal conhece', troco: 'também tinha ouvido um não', valor: 'não se entende com o jeito de pensar do outro', ideia: 'não se entende com o jeito de pensar do outro', atos: 'não esquece o que soube', turma: 'anda ouvindo coisas a respeito', silencio: 'não quis falar alto ali', cheio: 'se incomodou com tanta gente em volta', falta: 'anda desconfiando de todos', tarde: 'achou que já era tarde', calor: 'não aguentava o calor', afeto: 'não vai muito com a cara' };
const EMO = { sono: '😪', banheiro: '🚽', dor: '🤕', cheiro: '😷', raiva: '😠', magoa: '😒', vergonha: '😳', saindo: '💼', triste: '😞', silencio: '🤫', calor: '🥵', fome: '😩' }, SEVE = { sono: 1, banheiro: 1, dor: 1, ocupado: 1, saindo: 1, silencio: 1, privado: 1, cheio: 1, calor: 1, tarde: 1, sos: .6, triste: .5 };
const CULTURA = { interior: 4, sitio: 5, litoral: 3, capital: -2, estrangeiro: -1 };
J.CAMADAS = { corpo: 'o corpo', mente: 'o que sentia', momento: 'o momento', vinculo: 'o que há entre os dois', interesse: 'um interesse', conviccao: 'o que pensa', grupo: 'os outros', lugar: 'o lugar', mundo: 'o mundo em volta' };
J.disposicao = (m, q, p, id) => {
  const l = [], N = q.nec, r = J.rel(q, p.id), v = q.tr, ext = v.ext, I = J.intimidade(q, p), longe = 1 - I, R = J.reserva(m, q), E = q.emo; let soma = 32 + v.gen * 16;
  const pesa = (camada, k, x) => { if (Math.abs(x) > .3) { soma += x; l.push({ camada, k, x }); } };
  pesa('corpo', 'sono', -pos(32 - N.energia.nivel) * 1.4); if (N.banheiro.nivel < 20) pesa('corpo', 'banheiro', -60); pesa('corpo', 'fome', -pos(22 - N.fome.nivel) * .8); pesa('corpo', 'dor', -((q.corpo.dor || 0) + (q.corpo.febre || 0)) * .25 * (1 - I * .7)); if (p.nec.higiene.nivel < 15) pesa('corpo', 'cheiro', -24 * (1 - I * .5));
  pesa('mente', 'companhia', (100 - N.social.nivel) * .3 * (.5 + ext)); pesa('mente', 'paz', -pos(26 - N.sossego.nivel) * 1.2 - pos(N.social.nivel - 74) * pos(.8 - ext) * .6); pesa('mente', 'raiva', -E.raiva * .4 * (1 - I * .35)); if (E.tristeza > 24) pesa('mente', 'triste', (I - .4) * E.tristeza * .5 * (1 - (q.evita || .4) * .8)); pesa('mente', 'vergonha', -E.vergonha * .22 * longe); pesa('mente', 'tensao', -pos(q.estresse - 55) * .4); pesa('mente', 'humor', (J.humor(q) - 50) * .22); pesa('mente', 'evita', ((q.ansia || .4) * 6 - (q.evita || .4) * (id === 'conversar' ? 4 : 11)) * I);
  const Ip = J.interesse(m, p, q), gosta = R.a ? paixao(q, R.a.id, Ip.tema) : 0, abre = Ip.v > .25 && gosta > .2 ? Ip.v : 0; pesa('momento', R.quis ? 'sos' : 'privado', -(R.v * 34 + R.quis * 15) * (1.35 - ext) * (1 - I * .88) * (1 - abre * .6)); if (R.v > .4 && I > .55) pesa('momento', 'sovoce', 7 * I);
  if (R.a && R.a.fase === 'fazendo' && R.A && !(R.e && R.e.papo) && !R.quis) pesa('momento', 'ocupado', -(((R.A.promete || {}).proposito || 0) > 7 || (R.A.promete || {}).lazer > 14 ? 17 : 9) * (1 - I * .35) * (1 - abre)); if (J.faltaTurno(m, q) < 25) pesa('momento', 'saindo', -60);
  pesa('vinculo', 'afeto', r.af * .45 + r.conf * .08); pesa('vinculo', 'magoa', -r.mag * .7); if ((r.fam || 0) < 90 && !m.familia && !laco(q, p)) pesa('vinculo', 'estranho', -13 * (1.05 - ext) + (q.curio - .3) * 9); pesa('vinculo', 'troco', -some(r.nao, m.t, 1700) * 8); if (devendo(m, r)) pesa('vinculo', 'devo', 15); if (I > .45 && m.t - (r.papo || m.ini) > 1000) pesa('vinculo', 'saudade', 8 * I);
  pesa('interesse', 'paixao', abre * gosta * 40); const an = p.antesFez && m.t - p.antesFezT < 60 && p.antesFez !== 'conversar' ? J.ACOES[p.antesFez] : null; if (an) pesa('interesse', 'curioso', paixao(q, p.antesFez, J.temaDoQue(an.nome)) * 9); let c = 0; for (const k in r.comum || {}) c += r.comum[k]; pesa('interesse', 'comum', Math.min(9, c * 2.2));
  const w = Math.min(1, (r.fam || 0) / 700); pesa('conviccao', 'valor', J.valoresJuntos(q, p) * 7 * w); pesa('conviccao', 'ideia', (r.ig || 0) * 9); if (/^(justica|lealdade|fe|familia)$/.test(q.valor)) { let x = 0; for (const f of m.fatos) if (f.de === p.id && q.sabe[f.id] && q.sabe[f.id].v < -.4) x += q.sabe[f.id].v * q.sabe[f.id].f; pesa('conviccao', 'atos', Math.max(-13, x * 5)); }
  let h = 0, k = 0, olham = 0; for (const x of m.gente) { if (x === p || x === q || !x.vivo || x.saiu || x.idade < 6) continue; const a = J.af(q, x); if (Math.abs(a) > 22) { h += a / 100 * J.af(x, p) / 100; k++; } if (R.s && x.c >= 0 && m.mapa.salaDe[x.c] === R.s.id && J.presente(x)) olham++; } if (k) pesa('grupo', 'turma', lim(h / Math.sqrt(k) * 22, -12, 12)); if (olham) pesa('grupo', 'plateia', 5 * J.cerimonia(m, q)); pesa('grupo', 'nome', Math.min(4, (p.prestigio || 0) * .3) + (m.lider === p.id ? 3 : 0)); if (m.jogo && !m.jogo.acabou && J.temPacto(m, q, p)) pesa('grupo', 'pacto', 11);
  const fala = R.C.fala || 0; if (fala < 0 && olham) pesa('lugar', 'silencio', fala * 17 * J.cerimonia(m, q)); else if (fala > 0) pesa('lugar', 'solto', fala * 6); if (R.s) pesa('lugar', 'cheio', -pos((olham + 2) / (R.s.cels.length || 1) - .22) * 40 * (1 - ext));
  const hr = J.hora(m); if (m.t - (m.tremeu || -9999) < 300) pesa('mundo', 'perigo', 13); else pesa('mundo', 'perigo', E.medo * .14 + (m.ceu && m.ceu.k === 'temporal' ? 3 : 0) + (!m.luz && (hr > 18.5 || hr < 6) ? 5 : 0)); if (m.din.saida !== 'livre' && J.diasDeComida(m) < 1.6) pesa('mundo', 'falta', (q.nos - 48) * .22); if ((hr >= 23 || hr < 5) && !J.tem(q, 'coruja')) pesa('mundo', 'tarde', -8 * (1 - I * .5)); if (q.corpo.calor > 30) pesa('mundo', 'calor', -7); pesa('mundo', 'cultura', (CULTURA[q.criacao] || 0) * (.5 + longe * .5)); if (m.luto) pesa('mundo', 'luto', 7);
  if (id === 'carinho') soma += 22; if (id === 'desabafar') soma += v.gen * 14; if (q.idade < 10) soma += 12;
  l.sort((a, b) => a.x - b.x); return { v: soma, l, I, R, Ip, gosta, abre };
};

J.acolher = (m, q, p, id) => {
  const D = J.disposicao(m, q, p, id), z = D.v + J.entre(m, -9, 9), l = D.l, sim = z > 26, neg = l[0] && l[0].x < 0 ? l[0] : null, posi = l.length && l[l.length - 1].x > 0 ? l[l.length - 1] : null; let doi = neg; if (!sim && !neg) doi = { k: 'outro', x: 0, camada: 'mente' };
  const paix = D.abre * D.gosta > .16 && z > 30, frio = z < 2 + (.5 - q.tr.gen) * 16 - (id === 'conversar' ? 0 : 6) || !!neg && /^(magoa|atos|raiva)$/.test(neg.k) && neg.x < -20;
  const modo = sim ? paix || z > 86 && D.I > .4 ? 'abre' : z < 43 ? 'curto' : 'acolhe' : frio ? 'fecha' : 'desvia';
  let bom = posi; if (sim) for (let i = l.length - 1; i >= 0 && l[i].x > 3; i--) if (/^(paixao|devo|triste|sovoce|saudade|perigo|luto|pacto|comum|curioso|companhia)$/.test(l[i].k)) { bom = l[i]; break; }
  return { sim, modo, z, k: sim && modo !== 'curto' ? bom ? bom.k : 'afeto' : doi ? doi.k : 'outro', camada: sim ? bom ? bom.camada : 'vinculo' : doi.camada, txt: TXT[doi ? doi.k : ''] || 'não estava a fim', e: EMO[doi ? doi.k : ''] || (frio ? '😒' : '🙅'), I: D.I, tema: D.Ip.tema, oque: D.Ip.t, acao: D.Ip.id, paix: paix ? 1 : 0, l };
};

J.sentirNao = (m, p, q, R) => {
  const r = J.rel(p, q.id), ve = SEVE[R.k] || 0, pele = .5 + (1 - p.tr.est) * .6 + (p.ansia || .4) * .5 - R.I * .25, d = (R.modo === 'fecha' ? 3.2 : 1.1) * (1 - ve * .72) * pele;
  J.gostar(p, q, -d); if (d > .7) J.sentir(p, 'tristeza', d * 2.6); if (d > 2) { J.magoar(p, q, d * 1.6); J.sentir(p, 'vergonha', d * 2); } r.nao = { v: some(r.nao, m.t, 1700) + (R.modo === 'fecha' ? 1 : .45) * (1 - ve * .6), t: m.t };
  const s = J.rel(q, p.id); if (R.modo === 'desvia' && !s.devo && J.rnd(m) < .25 + q.tr.gen * .5 + R.I * .3) s.devo = m.t; J.muda(q, 'sossego', 3); if (d > 1.4 && R.I > .35) J.sentir(q, 'culpa', 9 * q.tr.gen); r.disp = s.disp = { v: -.12, t: m.t }; return { d, ve };
};
J.sentirSim = (m, p, q, R) => {
  const r = J.rel(p, q.id), s = J.rel(q, p.id), v = lim((R.z - 46) / 110, -.22, .28); s.disp = { v, t: m.t }; if (r.nao) r.nao.v *= .4; if (s.devo) { s.devo = 0; J.gostar(p, q, 2); }
  if (R.modo === 'abre') { J.confiar(p, q, 2); J.confiar(q, p, 2); J.gostar(p, q, 1.5); if (R.k === 'triste') J.tensionar(q, -5); if (R.paix) { const n = [r, s].map(x => { const c = x.comum || (x.comum = {}); return c[R.tema || R.acao] = (c[R.tema || R.acao] || 0) + 1; })[0]; J.gostar(p, q, 4); J.gostar(q, p, 4.5); J.sentir(q, 'alegria', 8); if (n === 2) { J.lembrar(m, p, q, 'descobriu um gosto em comum com ' + q.nome, 6); J.lembrar(m, q, p, 'descobriu um gosto em comum com ' + p.nome, 6); } } }
  else if (R.modo === 'curto' && !SEVE[R.k]) J.gostar(p, q, -.5 * (.6 + (p.ansia || .4)));
};
J.disposto = (p, q) => { const r = p.rel[q.id]; if (!r) return 0; return (r.disp ? r.disp.v : 0) + (r.ig || 0) * .05; };
J.acalmarDisposicoes = m => { if (m.t % 60) return; for (const p of m.gente) for (const i in p.rel) { const d = p.rel[i].disp; if (d && m.t - d.t > 90) delete p.rel[i].disp; const n = p.rel[i].nao; if (n && some(n, m.t, 1700) < .06) delete p.rel[i].nao; if (p.rel[i].devo && m.t - p.rel[i].devo > 1500) p.rel[i].devo = 0; } };

J.vaiFalar = (m, p, q) => {
  const r = J.rel(p, q.id); let v = 0, txt = ''; const I = J.interesse(m, p, q); if (I.v > .2) { v = I.v * (9 + p.curio * 7) * (.55 + p.tr.ext * .6); txt = 'se interessou pelo que ' + q.nome + ' estava fazendo'; } if (devendo(m, r)) { v += 5 + p.tr.gen * 7; txt = 'tinha ficado devendo uma conversa a ' + q.nome; }
  const a = q.acao, A = a && J.ACOES[a.id]; if (A && a.fase === 'fazendo') { const s = sala(m, q), f = RESERVA[J.sentidoDe(m, s).f] || 0; if (f > .3 || A.promete && A.promete.sossego > 9) v -= (f * 9 + 3) * (.5 + p.tr.gen) * (1 - J.intimidade(p, q) * .8); } v -= some(r.nao, m.t, 1700) * 4 * (.6 + (p.ansia || .4)); return { v, txt: v > 0 ? txt : '' };
};

const F = (m, p, ato, c) => J.frase(m, p, J.ato(p, ato), c), tem = ato => !!J.falas()[ato], banco = (p, a, k) => p.idade > 12 && tem(a + '.' + k) ? a + '.' + k : a + '.outro';
J.chegada = (m, p, q, R) => R.oque && R.paix || R.tema && R.modo === 'abre' ? 'interesse' : 'oi';
J.falasDoNao = (m, p, q, R, S) => {
  const l = [], c = { q, crua: 1 }, d = { q: p, crua: 1 }; if (p.idade > 5) l.push([p, F(m, p, R.I > .5 ? 'chega.perto' : 'chega.oi', c), '👋']); l.push([q, F(m, q, banco(q, R.modo, R.k), d), R.e]);
  if (l[l.length - 1][1] && J.rnd(m) < .72 && p.idade > 5) l.push([p, F(m, p, S.ve > .5 ? 'naoReage.entende' : S.d > 1.9 ? 'naoReage.sente' : S.d > 1 ? 'naoReage.seco' : 'naoReage.leve', c), S.d > 1.9 ? '😞' : S.d > 1 ? '😕' : '🙂']); return l.filter(x => x[1]);
};
J.FIOS.recebe = (m, c, f, A, B) => {
  if (f.i === 0) return { p: A, txt: F(m, A, f.md === 'abre' && f.pa ? 'paixao.pergunta' : f.dv ? 'chega.devendo' : f.I > .5 ? 'chega.perto' : 'chega.oi', { q: B, crua: 1, ger: f.g, tema: f.tn }), e: f.pa ? '👀' : '👋' };
  if (f.i === 1) { const t = f.pa ? F(m, B, 'paixao.conta', { q: A, crua: 1, ger: f.g, tema: f.tn }) : F(m, B, f.md === 'curto' ? banco(B, 'curto', f.k) : banco(B, 'acolhe', f.k), { q: A, crua: 1 }); return { p: B, txt: t, e: f.pa ? '🤩' : f.md === 'curto' ? '😐' : '🙂', d: f.pa ? 2 : f.md === 'curto' ? -.2 : 1, nome: f.pa && f.tn ? f.tn : '', fim: !f.pa && (f.md !== 'curto' || J.rnd(m) < .5) }; }
  if (!f.pa) return { p: A, txt: F(m, A, 'curto.reage', { q: B, crua: 1 }), e: '🙂', d: .1, fim: 1 };
  if (f.i === 2) return { p: A, txt: F(m, A, 'paixao.tambem', { q: B, crua: 1, tema: f.tn }), e: '😄', d: 2 };
  if (f.i === 3) { const v = J.af(B, A) > 4 || B.tr.ext > .45; return { p: B, txt: F(m, B, v ? 'paixao.convida' : 'paixao.fim', { q: A, crua: 1, tema: f.tn }), e: '😊', d: 1.4, fim: !v }; }
  if (f.ac && !A.marcado && !B.marcado ) J.combinar(m, A, B, f.ac); J.contar(m, 1, J.um(m, ['O interesse por ' + (f.tn || 'aquilo') + ' aproximou ' + A.nome + ' e ' + B.nome + '.', A.nome + ' chegou por curiosidade, e ' + B.nome + ' gostou de ter com quem falar de ' + (f.tn || 'aquilo') + '.', A.nome + ' e ' + B.nome + ' descobriram que gostam da mesma coisa.']), [A, B]);
  return { p: A, txt: F(m, A, 'paixao.topa', { q: B, crua: 1, tema: f.tn }), e: '🤝', d: 1.6, fim: 1 };
};
J.fioDaChegada = (m, p, q, R, dv) => {
  const forte = R.paix || dv || R.modo === 'curto' || /^(triste|sovoce|perigo|luto|pacto|saudade)$/.test(R.k) && J.rnd(m) < .6; if (!forte || p.idade < 13 || q.idade < 13) return null; const T = R.tema && J.TEMAS[R.tema];
  return { t: 'recebe', a: p.id, b: q.id, i: 0, md: R.modo, k: R.k, I: R.I, pa: R.paix && R.oque ? 1 : 0, dv: dv ? 1 : 0, g: R.oque || '', tn: T ? T[1].replace(/^a /, '') : '', ac: R.acao };
};
})(MLS);
