(function (J) {
'use strict';
const par = (a, b) => Math.min(a.id, b.id) + '-' + Math.max(a.id, b.id);
const balao = (m, p, e, dur) => { p.balao = { e, ate: m.t + (dur || 3) }; };
const dura = t => J.lim(2 + Math.round(t.length / 27), 3, 6);
const diz = (m, p, ato, c, e, dur) => { const t = J.diz(m, p, J.ato(p, ato), c); if (t) p.balao = { e: e || '💬', ate: m.t + (dur || dura(t)), f: t }; else if (e) balao(m, p, e, dur); return t; };
J.dizer1 = diz;
J.balao = balao;

J.SOCIAIS = {
  conversar: { nome: 'conversar', emoji: '💬', promete: { social: 36, lazer: 6, afeto: 3 }, traco: 'ext', gosto: 1.1, motivo: (m, p, q) => J.vaiFalar(m, p, q) },
  desabafar: { nome: 'desabafar', emoji: '💭', promete: { social: 20, sossego: 14, afeto: 12 }, pode: (m, p, q) => J.humor(p) > 48 || J.af(p, q) < 16, motivo: (m, p) => ({ v: p.estresse * .08 + p.emo.tristeza * .12, txt: 'precisava se abrir com alguém' }) },
  gesto: { nome: 'fazer um gesto', emoji: '💛', promete: {}, sempre: 1, vontade: 1, pode: (m, p, q) => m.t < (J.rel(p, q.id).cdg || 0) },
  paquerar: { nome: 'paquerar', emoji: '😏', promete: { afeto: 34, lazer: 8 }, gosto: .7, pode: (m, p, q) => !J.combina(p, q) || p.par === q.id || J.af(p, q) < 16 || J.atracao(m, p, q) < .56 || J.rel(p, q.id).fora || (p.interesse && p.interesse !== q.id) || p.estresse > 65, motivo: (m, p, q) => ({ v: (J.atracao(m, p, q) - .45) * 16 - p.evita * 5 + p.tr.ext * 3 - J.lealdade(m, p, q) - (q.par ? 7 : 0), txt: 'sente atração por ' + q.nome }) },
  carinho: { nome: 'namorar', emoji: '💕', promete: { afeto: 46, sossego: 10, lazer: 10 }, pode: (m, p, q) => p.par !== q.id, motivo: (m, p, q) => ({ v: 5, txt: 'queria ficar com ' + q.nome }) },
  pazes: { nome: 'fazer as pazes', emoji: '🙏', promete: { sossego: 10 }, traco: 'gen', pode: (m, p, q) => !(p.brigas[q.id] > 0) || p.emo.raiva > 34, motivo: (m, p, q) => ({ v: 5 + p.emo.culpa * .25 + Math.max(0, J.af(p, q)) * .15, txt: 'não quer continuar de mal com ' + q.nome }) },
  reclamar: { nome: 'reclamar', emoji: '😤', promete: {}, sempre: 1, pode: (m, p, q) => !p.queixa || p.queixa.com !== q.id, motivo: (m, p) => ({ v: p.queixa.forca * (.22 + p.tr.cor * .3) + p.emo.raiva * .1, txt: 'não engoliu ' + p.queixa.causa }) },
  tratar: { nome: 'cuidar da saúde', emoji: '💊', promete: { proposito: 16 }, sempre: 1, pode: (m, p, q) => { const x = q.ferido || q.doente; return !x || x.tratado || (!m.mapa.classes.kit && J.jeito(p) !== 'cura'); }, motivo: (m, p, q) => ({ v: 26 * (.4 + p.tr.gen) + (J.jeito(p) === 'cura' ? 18 : 0) + J.af(p, q) * .15, txt: q.nome + ' precisa de cuidados' }) },
  dividir: { nome: 'dividir a própria comida', emoji: '🍞', promete: { proposito: 14 }, sempre: 1, traco: 'gen', pode: (m, p, q) => p.estoque < 1 || q.nec.fome.nivel > 20 || J.af(p, q) < 5, motivo: (m, p, q) => ({ v: 14 + J.af(p, q) * .3, txt: q.nome + ' está passando fome' }) },
};
J.SOCIAIS.desabafar.traco = 'ext';

J.chegouPerto = (m, p) => {
  const a = p.acao, q = J.gente(m, a.com), id = a.id, S = J.SOCIAIS[id], r = q && J.rel(p, q.id);
  if (a.fase === 'fazendo') { if (!p.conversa) J.concluir(m, p); return; }
  const some = min => { if (r) r.cd = m.t + min; J.largar(m, p); };
  if (!q || !J.acordado(q) || p.conversa || J.noQuadro(q) || (q.colo && q.colo !== p.id)) return some(25);
  const e = q.acao && q.acao.fase === 'fazendo' && J.ACOES[q.acao.id] && J.passoDe(m, q); if (e && e.escondido && !(J.intimidade(p, q) > .5 && id === 'conversar' && J.rnd(m) < .5)) return some(6);
  if (J.dist(m.mapa, p.c, q.c) > 2 || (q.rota.length && !(q.acao && q.acao.id === 'caminhar'))) { if (++a.tent > 6 || !J.irAte(m, p, q)) some(15); return; }
  if (q.conversa) { const c = m.conversas.find(x => x.id === q.conversa); if (id === 'conversar' && c && c.tipo === 'papo' && c.quem.length < 5) { a.fase = 'fazendo'; entra(m, c, p); return; } return some(8); }
  if (S.pode && S.pode(m, p, q)) return some(10);
  a.fase = 'fazendo'; balao(m, p, S.emoji, 3);
  if (J.PEDIDO[id]) { const g = J.PEDIDO[id](m, p, q); return fechar(m, p, q, 200, g); }
  if (S.cuida) { if (!q.colo) J.largar(m, q); S.faz(m, p, q); return; }

  if (id === 'reclamar') { reclamar(m, p, q); return; }
  if (id === 'tratar') { const x = q.ferido || q.doente; x.tratado = 1; q.saude = Math.min(100, q.saude + 5); J.gostar(q, p, 9); J.confiar(q, p, 14); J.ajudou(p, 4); J.feito(p, 'cuidou'); J.contar(m, 2, p.nome + ' cuidou de ' + q.nome + '.', [p, q]); J.lembrar(m, q, p, p.nome + ' ajudou na hora da doença', 9); J.fato(m, p, q, .7, p.nome + ' cuidou de ' + q.nome); return fechar(m, p, q, 5, 'tratar'); }
  if (id === 'dividir') { p.estoque--; J.muda(q, 'fome', 46); J.gostar(q, p, 14); J.confiar(q, p, 20); J.ajudou(p, 4); J.feito(p, 'dividiu'); J.sentir(q, 'alegria', 16); J.aprender(p, id, 1.5); J.lembrar(m, q, p, p.nome + ' dividiu a comida', 10); J.fato(m, p, q, 1, p.nome + ' dividiu a própria comida com ' + q.nome); J.contar(m, 3, p.nome + ' dividiu a própria comida com ' + q.nome + '.', [p, q]); return fechar(m, p, q, 30, 'dividir'); }

  if (id === 'gesto') { const z = J.fazerGesto(m, p, q); J.rel(p, q.id).cdg = J.rel(q, p.id).cdg = m.t + z.cd; if (z.briga) { brigar(m, p, q, 'um gesto atravessado'); return; } return fechar(m, p, q, 12, z.tipo); }
  if (id === 'aSos') { if (!J.convidarASos(m, p, q)) J.concluir(m, p); return; }
  const mudo = J.calado(m, q, p), s = mudo ? { sim: false, txt: 'não disse nada', e: '🤐', modo: 'fecha', k: 'outro', I: 0 } : J.acolher(m, q, p, id), dv = r.devo && s.sim;
  if (!s.sim) {
    r.sim *= .72; if (r.devo) r.devo = 0; const Z = mudo ? null : J.sentirNao(m, p, q, s); const ped = id === 'pazes' ? 'paz' : id === 'paquerar' ? 'paquera' : '', l = ped && !mudo ? [[p, texto(m, p, ped, { q }), ped === 'paz' ? '🙏' : '😏'], [q, texto(m, q, ped + 'Nao', { q: p }), s.e]] : null; if (!l && mudo) { balao(m, q, s.e, 4); diz(m, p, 'missao.semResposta', { q }, '😕', 4); } const nl = !l && !mudo && q.idade > 2 ? J.falasDoNao(m, p, q, s, Z) : null; const esp = 60 + J.rnd(m) * 120; r.cd = m.t + esp; J.aprender(p, id, -.5); if (p.tr.est < .45) J.sentir(p, 'tristeza', 5);
    if (id === 'pazes') J.contar(m, 2, p.nome + ' tentou fazer as pazes, mas ' + q.nome + ' ' + s.txt + '.', [p, q]);
    else if (id === 'paquerar') { r.fora = 1; J.sentir(p, 'vergonha', 30); J.sentir(p, 'tristeza', 12); J.contar(m, 2, p.nome + ' levou um fora de ' + q.nome + '.', [p, q]); J.lembrar(m, p, q, 'levou um fora de ' + q.nome, -6); }
    else J.contar(m, J.rnd(m) < .3 ? 1 : 0, q.nome + ' não quis conversa com ' + p.nome + ': ' + s.txt + '.', [q, p]);
    if (l || nl && nl.length) { if (nl && q.conversa) return J.largar(m, p); troca(m, p, q, l || nl, '', esp); return; } J.largar(m, p); return;
  }
  r.sim += (1 - r.sim) * .2; J.sentirSim(m, p, q, s); r.devo = 0;
  if (id === 'paquerar') return paquera(m, p, q);
  if (id === 'carinho') { for (const x of [[p, q], [q, p]]) { J.muda(x[0], 'afeto', 46); J.muda(x[0], 'sossego', 8); J.gostar(x[0], x[1], 2); J.sentir(x[0], 'alegria', 12); J.tensionar(x[0], -9); } conversa(m, [p, q], 'carinho', 4); return; }
  if (id === 'pazes') { fazPazes(m, p, q); troca(m, p, q, [[p, texto(m, p, 'paz', { q }), '🙏'], [q, texto(m, q, 'pazSim', { q: p }), '🤝']], 'pazes', 60); return; }
  const cv = conversa(m, [p, q], id === 'desabafar' ? 'desabafo' : 'papo', (6 + J.rnd(m) * 8) * (s.modo === 'curto' ? .5 : s.modo === 'abre' ? 1.4 : 1) | 0); cv.md = s.modo; if (cv.tipo === 'papo') { const f = J.fioDaChegada(m, p, q, s, dv); if (f) cv.chega = f; }
};
const texto = (m, p, ato, c) => J.frase(m, p, J.ato(p, ato), Object.assign({ crua: 1 }, c));
function troca(m, p, q, falas, tipo, min) {
  J.rel(p, q.id).cd = J.rel(q, p.id).cd = m.t + (min || 60); const l = falas.filter(x => x[1]).map(x => [x[0].id, x[1], x[2]]); if (!l.length || p.conversa || q.conversa || !J.acordado(q)) { if (tipo) return fechar(m, p, q, min || 60, tipo); return J.concluir(m, p); }
  const c = conversa(m, [p, q], 'troca', l.length); c.lin = l; c.gesto2 = tipo || ''; return c;
}
J.troca = troca; J.texto = texto;
function fechar(m, p, q, min, tipo) {
  J.rel(p, q.id).cd = J.rel(q, p.id).cd = m.t + min; if (tipo && J.acordado(q) && !p.conversa && !q.conversa) { gesto(m, [p, q], tipo, 4); return; } J.concluir(m, p);
}
function gesto(m, quem, tipo, dur) { const c = conversa(m, quem, 'gesto', 1); c.gesto = tipo; c.prox = m.t + dur; c.ini = m.t; return c; }
J.gesto = gesto;

function paquera(m, p, q) {
  J.enciumar(m, p, q, .7); if (J.lealdade(m, q, p) > J.rnd(m) * 30 || J.atracao(m, q, p) < .5 || J.af(q, p) < 14) { J.rel(p, q.id).fora = 1; J.sentir(p, 'vergonha', 28); J.sentir(p, 'tristeza', 10); J.contar(m, 2, p.nome + ' paquerou ' + q.nome + ', mas não rolou.', [p, q]); J.aprender(p, 'paquerar', -1); return troca(m, p, q, [[p, texto(m, p, 'paquera', { q }), '😏'], [q, texto(m, q, 'paqueraNao', { q: p }), '😅']], 'fora', 300); }
  const r = J.rel(p, q.id), s = J.rel(q, p.id); r.clima = s.clima = (r.clima || 0) + 1; p.interesse = q.id; q.interesse = p.id;
  for (const x of [[p, q], [q, p]]) { J.gostar(x[0], x[1], 6); J.sentir(x[0], 'alegria', 14); J.muda(x[0], 'afeto', 24); } const falas = [[p, texto(m, p, 'paquera', { q }), '😏'], [q, texto(m, q, 'paqueraSim', { q: p }), '😍']];
  if (r.clima >= 4 && J.af(p, q) > 34 && J.af(q, p) > 34) { for (const x of [p, q]) if (x.par) { const w = J.gente(m, x.par); J.separar(m, x, w, 'outra pessoa', x); J.sentir(w, 'tristeza', 50); J.sentir(w, 'raiva', 26); J.contar(m, 3, x.nome + ' deixou ' + w.nome + '.', [x, w]); } J.unirPar(m, p, q); J.feito(p, 'amou'); J.feito(q, 'amou'); J.contar(m, 3, p.nome + ' e ' + q.nome + ' começaram a namorar.', [p, q]); J.lembrar(m, p, q, 'começou a namorar ' + q.nome, 10); J.lembrar(m, q, p, 'começou a namorar ' + p.nome, 10); }
  else J.contar(m, 2, 'Pintou um clima entre ' + p.nome + ' e ' + q.nome + '.', [p, q]);
  troca(m, p, q, falas, p.par === q.id ? 'beijo' : 'paquerar', 520);
}
function fazPazes(m, p, q) {
  for (const x of [[p, q], [q, p]]) { const r = J.rel(x[0], x[1].id); r.volta = m.t; r.mag *= .3; x[0].brigas[x[1].id] = 0; J.gostar(x[0], x[1], 11); J.confiar(x[0], x[1], 6); x[0].emo.culpa *= .3; J.sentir(x[0], 'alegria', 14); J.tensionar(x[0], -12); if (x[0].queixa && x[0].queixa.com === x[1].id) x[0].queixa = null; }
  J.aprender(p, 'pazes', 1.5); J.feito(p, 'pazes'); J.lembrar(m, p, q, 'fez as pazes com ' + q.nome, 7); J.lembrar(m, q, p, p.nome + ' veio fazer as pazes', 7); J.contar(m, 3, p.nome + ' e ' + q.nome + ' fizeram as pazes.', [p, q]);
}

const RESOLVE = [[/louça/, 'lavarLouca'], [/bagunça|sujeira/, 'limpar'], [/cheiro/, 'banho']];
function reclamar(m, p, q) {
  const k = p.queixa, r = J.rel(q, p.id); p.queixa = null; J.feito(p, 'reclamou'); if (/cheiro/.test(k.causa)) J.sentir(q, 'vergonha', 36);
  const boa = J.gen(q) * .6 + q.tr.est * .25 + r.af * .004 - q.emo.raiva * .006 - q.estresse * .003 - (k.forca > 60 ? .12 : 0) + (J.jeito(p) === 'mediacao' ? .12 : 0) + J.rnd(m) * .42;
  const crianca = (p.idade < 13) !== (q.idade < 13);
  const bronca = crianca && q.idade < 13, acerto = () => troca(m, p, q, bronca ? [[p, texto(m, p, 'bronca', { q }), '😠'], [q, texto(m, q, 'broncaQ', { q: p }), '😔']] : [[p, J.falaDoConflito(m, p, q, k.causa, 'cobra'), '😤'], [q, crianca ? '' : J.falaDoConflito(m, q, p, k.causa, 'aceita'), '😔']], 'desculpa', 90);
  if (boa > .5 || (crianca && q.idade < 13)) {
    for (const x of RESOLVE) if (x[0].test(k.causa)) q.promessa = { id: x[1], com: p.id, ate: m.t + 600 };
    if (/barulho/.test(k.causa) && q.acao && J.ACOES[q.acao.id] && J.ACOES[q.acao.id].barulho) { J.aprender(q, q.acao.id, -.5); J.largar(m, q); }
    if (/comida/.test(k.causa) && q.estoque > 0) { m.comida += q.estoque; q.estoque = 0; J.contar(m, 2, q.nome + ' devolveu a comida que tinha guardado.', [q, p]); }
    J.sentir(q, 'culpa', 16); J.magoar(p, q, -22); J.gostar(p, q, 3); J.sentir(p, 'raiva', -20); J.aprender(p, 'reclamar', 1);
    J.contar(m, 1, p.nome + ' reclamou sobre ' + k.causa.replace(/^(o|a) /, x => x) + ' e ' + q.nome + ' reconheceu.', [p, q]); return acerto();
  }
  J.aprender(p, 'reclamar', -.7); if (crianca) { J.sentir(p, 'tristeza', 10); return acerto(); } brigar(m, p, q, k.causa);
}

function conversa(m, quem, tipo, n) {
  const c = { id: ++m.seq, quem: [], tipo, n, prox: m.t + 1, ult: 0, temas: [], bom: 0, causa: '' }; m.conversas.push(c); for (const p of quem) { p.conversa = c.id; c.quem.push(p.id); }
  return c;
}
function entra(m, c, p) { p.conversa = c.id; c.quem.push(p.id); c.max = Math.min(3, (c.max || 1) + 1); c.tchau = 0; if (J.rnd(m) < .5) diz(m, p, 'entra', {}, '👋', 3); if (c.quem.length === 3) J.contar(m, 1, J.nomes(c.quem.map(i => J.gente(m, i))) + ' estão na mesma conversa.', c.quem); }
J.sairDaConversa = (m, p) => { const c = m.conversas.find(x => x.id === p.conversa); if (c && c.tipo === 'papo' && c.fio && c.fio.t !== 'fecha' && c.fala && c.fala.length > 1 && J.acordado(p) && p.idade > 12) { const q = J.gente(m, c.quem.filter(i => i !== p.id)[0]), t = q && J.falou(m, p, texto(m, p, 'corre', { q })); if (t) p.balao = { e: '👋', ate: m.t + 3, f: t }; } p.conversa = 0; if (c) { c.quem = c.quem.filter(i => i !== p.id); if (c.quem.length < 2) terminar(m, c); } };
function terminar(m, c) {
  if (c.fala && c.fala.length > 3) { (m.prosas = m.prosas || []).push({ id: c.id, t: m.t, quem: c.quem0 || c.quem.slice(), tipo: c.tipo, tema: c.temas.slice(0, 3), fala: c.fala }); while (m.prosas.length > 14) { let i = 0; for (let k = 0; k < m.prosas.length - 6; k++) if (m.prosas[k].tipo === 'papo') { i = k; break; } m.prosas.splice(i, 1); } }
  m.conversas = m.conversas.filter(x => x !== c); const g = c.quem.map(i => J.gente(m, i));
  for (const p of g) { p.conversa = 0; for (const q of g) if (p !== q) { const r = J.rel(p, q.id); if (c.tipo === 'papo') r.papo = m.t; r.cd = Math.max(r.cd, m.t + 45 + J.rnd(m) * 90); } if (p.acao && J.SOCIAIS[p.acao.id]) J.concluir(m, p); }
  if (g.length === 2 && c.tipo === 'papo' && c.bom > 11 && c.temas.length) { const t = c.temas[0]; J.lembrar(m, g[0], g[1], 'boa conversa com ' + g[1].nome + ' sobre ' + t, 3); J.lembrar(m, g[1], g[0], 'boa conversa com ' + g[0].nome + ' sobre ' + t, 3); }
}

function brigar(m, p, q, causa) {
  if (m.regras.tregua && J.rnd(m) < .35 + p.tr.est * .4) { J.tensionar(p, 7); J.contar(m, 1, p.nome + ' lembrou da trégua e engoliu a raiva de ' + q.nome + '.', [p, q]); if (p.acao && J.SOCIAIS[p.acao.id]) J.largar(m, p); return; }
  if (p.conversa) J.sairDaConversa(m, p); if (q.conversa) J.sairDaConversa(m, q); if (q.acao && J.ACOES[q.acao.id] && q.acao.id !== 'reuniao' && q.acao.id !== 'quadro') J.largar(m, q);
  if (!p.acao) p.acao = { id: 'reclamar', i: 0, fase: 'fazendo', obj: 0, com: q.id, ini: m.t, ate: 0, dur: 1, tent: 0, antes: J.humor(p) };
  const c = conversa(m, [p, q], 'briga', 3 + J.rnd(m) * 4 | 0); c.causa = causa; m.brigas.push(m.t); J.feito(p, 'brigou'); J.feito(q, 'brigou'); if (J.assustarPets) J.assustarPets(m, 26); J.contar(m, 3, p.nome + ' e ' + q.nome + ' começaram a brigar por causa d' + causa.replace(/^uma /, 'e uma ') + '.', [p, q]);
}
function danoDaBriga(m, a, b, causa, f) {
  for (const x of [[a, b], [b, a]]) { const p = x[0], q = x[1]; J.gostar(p, q, -(9 + J.rnd(m) * 8) * f); J.confiar(p, q, -8 * f); J.magoar(p, q, 30 * f); J.sentir(p, 'raiva', 26 * f); J.tensionar(p, 12 * f); J.muda(p, 'sossego', -16 * f); J.sentir(p, 'culpa', 26 * p.tr.gen * f); p.brigas[q.id] = (p.brigas[q.id] || 0) + 1; J.lembrar(m, p, q, 'brigou com ' + q.nome + ' por causa d' + causa.replace(/^uma /, 'e uma '), -9 * f); J.rel(p, q.id).cd = m.t + 200; if (p.queixa && p.queixa.com === q.id) p.queixa = null; }
  if (a.par === b.id && (J.af(a, b) < 8 || J.af(b, a) < 8)) { J.separar(m, a, b, causa, null); J.sentir(a, 'tristeza', 45); J.sentir(b, 'tristeza', 45); J.contar(m, 3, a.nome + ' e ' + b.nome + ' terminaram o namoro.', [a, b]); }
}

function brigaTurno(m, c, g, p) {
  const q = g.filter(x => x !== p)[0], i = c.i = (c.i || 0) + 1, r = J.rel(p, q.id); J.sentir(q, 'raiva', 5);
  const fala = (papel, e) => { const s = J.falou(m, p, J.falaDoConflito(m, p, q, c.causa, papel)); p.balao = { e, ate: m.t + dura(s), f: s }; }, dono = p.id === (c.quem0 || c.quem)[0];
  const ajeita = c.rep && c.rep !== p.id; if (ajeita) { const ok = J.rnd(m) < .3 + J.gen(p) * .3 + r.af * .005 + r.conf * .002 - p.emo.raiva * .005 + (p.brigar === 'conversa' ? .15 : p.brigar === 'guarda' ? -.12 : 0); c.rep = 0; fala(ok ? 'topa' : 'recusa', ok ? '😮‍💨' : '🙄'); if (ok) { danoDaBriga(m, p, q, c.causa, .3); J.contar(m, 2, 'No meio da briga, ' + q.nome + ' baixou o tom, e ' + p.nome + ' também.', [q, p]); for (const w of [p, q]) J.feito(w, 'reparou'); terminar(m, c); return; } return; }
  const quer = i > 2 && !c.tentou && J.rnd(m) < .1 + J.gen(p) * .22 + p.tr.est * .12 + Math.max(0, r.af) * .003 + (p.brigar === 'conversa' || p.brigar === 'piada' ? .16 : 0) - p.emo.raiva * .003;
  const ato = i === 1 ? 'cobra' : quer ? 'repara' : c.n <= 1 ? 'sai' : i === 2 ? 'nega' : r.mag > 40 && J.rnd(m) < .3 ? 'desprezo' : r.af > 10 && J.rnd(m) < .34 ? 'dor' : dono ? 'insiste' : J.rnd(m) < .6 ? 'revida' : 'nega'; if (quer) { c.rep = p.id; c.tentou = 1; } if (ato === 'desprezo') J.magoar(q, p, 5);
  fala(ato, ato === 'dor' ? '😢' : ato === 'repara' ? '✋' : J.um(m, ['💢', '😠', '😡', '👎']));
}
function turno(m, c) {
  const g = c.quem.map(i => J.gente(m, i)); if (!c.quem0) c.quem0 = c.quem.slice();
  if (c.tipo === 'troca') { const l = c.lin[c.i = c.i || 0], p = l && J.gente(m, l[0]); c.i++; if (!p) { const tp = c.gesto2; terminar(m, c); if (tp && g.length === 2 && g.every(x => J.acordado(x) && !x.conversa)) gesto(m, g, tp, 4); return; } c.ult = p.id; J.falou(m, p, l[1]); p.balao = { e: l[2] || '💬', ate: m.t + dura(l[1]), f: l[1] }; c.prox = m.t + dura(l[1]) - 1; return; }
  if (c.tipo === 'briga') {
    const p = g[0].id === c.ult ? g[1] : g[0], q = p === g[0] ? g[1] : g[0]; c.ult = p.id; brigaTurno(m, c, g, p); if (m.conversas.indexOf(c) < 0) return; c.prox = p.balao ? p.balao.ate - 1 : m.t + 3;
    for (const w of J.testemunhas(m, p)) {
      if (w === q) continue; J.muda(w, 'sossego', -2.5); J.unir(w, -.4); J.sentir(w, 'medo', 2.5 * (1.2 - w.tr.cor)); J.temer(w, 'conflito', 6); J.temer(w, 'barulho', 9);
      if (!w.conversa && w.idade > 13 && c.i > 2 && J.rnd(m) < .07 * (w.tr.gen + w.tr.cor) * (J.jeito(w) === 'mediacao' ? 2.2 : 1)) { J.fato(m, w, null, .5, w.nome + ' separou uma briga', [p, q]); danoDaBriga(m, p, q, c.causa, .45); J.ajudou(w, 2.5); J.feito(w, 'separou'); J.gostar(p, w, 2); J.gostar(q, w, 2); diz(m, w, 'separa', { q: p, x: q }, '✋', 4); J.contar(m, 3, J.varia(m, 'separou', { a: w, b: p, c: q }), [w, p, q]); terminar(m, c); gesto(m, [w, p, q], 'separar', 5); return; }
    }
    if (--c.n <= 0) { danoDaBriga(m, p, q, c.causa, 1); marco(m, p, q); terminar(m, c); }
    return;
  }
  const f = J.prosa(m, c, g); if (!f) return terminar(m, c); const p = f.p, outros = g.filter(x => x !== p); c.ult = p.id; const t = J.falou(m, p, f.txt), tempo = dura(t), k = tempo / 4.6; p.balao = { e: f.e || '💬', ate: m.t + tempo, f: t }; c.prox = m.t + tempo - 1;
  for (const o of outros) J.ensinar(m, p, o);
  if (f.nome && c.temas.indexOf(f.nome) < 0) { c.temas.push(f.nome); if (c.temas.length === 1 && c.tipo === 'papo') J.contar(m, f.nome === 'a vida' ? 0 : 1, J.nomes(g) + J.contrair((f.sobre ? ' falam de ' : ' conversam sobre ') + f.nome) + '.', g); }
  J.muda(p, 'social', 4.5 * k); if (f.novo) f.d = (f.d || 0) + J.ouvirNovidade(m, p, outros[0], f.novo);
  for (const o of outros) {
    const irrita = (100 - J.humor(o)) / 100, mag = J.rel(o, p.id).mag; let d = (.45 + (p.tr.gen - .4) * .7 - mag * .018 - irrita * .45) * k + (f.d || 0) * .8;
    if (c.tipo === 'desabafo') { J.sentir(p, 'tristeza', -3); J.tensionar(p, -3); d += .6; J.muda(p, 'sossego', 2); J.confiar(o, p, 1); }
    for (const e of ['alegria', 'tristeza']) if (p.emo[e] > o.emo[e] + 15) o.emo[e] += (p.emo[e] - o.emo[e]) * .05;
    J.gostar(o, p, d); J.gostar(p, o, d * .7); J.confiar(o, p, .4 * k); J.muda(o, 'social', 4 * k); J.muda(o, 'lazer', k); if (J.af(o, p) > 12) { const x = (.3 + J.af(o, p) * .012) * k; J.muda(o, 'afeto', x); J.muda(p, 'afeto', x); } c.bom += d; marco(m, p, o);
    const pb = (.002 + .03 * irrita * (1 - o.tr.est) + mag * .0009 + Math.max(0, -J.af(o, p)) * .0008 + o.emo.raiva * .0004) * m.din.tensao * .62 * (f.risco || 1);
    if (c.tipo === 'papo' && (o.idade < 13) === (p.idade < 13) && J.rnd(m) < pb) { brigar(m, o, p, o.queixa && o.queixa.com === p.id ? o.queixa.causa : f.sobre ? 'a fofoca' : J.um(m, ['uma bobagem', 'uma opinião diferente', 'a falta de paciência', 'uma piada sem graça', 'um comentário infeliz', 'o tom de voz', 'uma coisa dita sem pensar'])); return; }
  }
  if (--c.n < -24) terminar(m, c);
}

function marco(m, a, b) {
  const v = (J.af(a, b) + J.af(b, a)) / 2, k = par(a, b), n = v > 58 ? 2 : v > 36 ? 1 : v < -38 ? -1 : 0, velho = m.marcos[k] || 0; if (n === velho || (n === 0) || (n === 1 && velho === 2)) return;
  if (n > 0 && (J.rel(a, b.id).fam || 0) < (n === 1 ? 120 : 600)) return; m.marcos[k] = n; if (n > 0 && a.par === b.id) return; J.contar(m, n === 1 ? 2 : 3, n === 2 ? a.nome + ' e ' + b.nome + ' não se desgrudam mais.' : n === 1 ? 'Nasceu uma amizade entre ' + a.nome + ' e ' + b.nome + '.' : a.nome + ' e ' + b.nome + ' não se suportam mais.', [a, b]);
}

J.conviver = m => {
  for (const c of m.conversas.slice()) { if (m.conversas.indexOf(c) < 0) continue; const ok = c.quem.filter(i => J.acordado(J.gente(m, i)) && J.gente(m, i).conversa === c.id); if (ok.length < 2 || (c.tipo === 'gesto' && m.t >= c.prox)) { for (const i of c.quem) { const p = J.gente(m, i); if (ok.indexOf(i) < 0 && p.conversa === c.id) p.conversa = 0; } c.quem = ok; terminar(m, c); if (ok.length > 1 && c.depois) J.depoisDoGesto(m, c); } else if (m.t >= c.prox) turno(m, c); }
  if (m.t % 2) return;
  const dia = J.dia(m);
  for (const p of m.gente) {
    if (!J.acordado(p) || p.conversa || !J.fala(p)) continue; const s = J.sala(m, p); if (!s) continue;
    const papo = x => { const a = x.acao; if (!a) return true; if (a.fase !== 'fazendo' || x.rota.length) return false; const A = J.ACOES[a.id]; return !!(A && J.passoDe(m, x).papo); };
    for (const q of m.gente) {
      if (q === p || !J.acordado(q) || !J.fala(q) || J.dist(m.mapa, p.c, q.c) > 3) continue; const sq = J.sala(m, q); if (!sq || sq.amb !== s.amb) continue; const r = J.rel(p, q.id);
      if (r.ola !== dia && m.t % 1440 > 300 && m.quadro) r.ola = dia; else if (r.ola !== dia && m.t % 1440 > 300) { r.ola = dia; if (r.mag > 45) { if (J.rel(q, p.id).ola !== dia) J.contar(m, 1, p.nome + ' fingiu que não viu ' + q.nome + '.', [p, q]); J.gostar(q, p, -1.5); } else { if (J.dist(m.mapa, p.c, q.c) < 3 && !p.conversa && J.rnd(m) < .4) diz(m, p, 'saudacao', { q }, '👋', 3); else balao(m, p, '👋', 2); J.gostar(q, p, .6); } }
      if (q.conversa || !papo(p) || !papo(q) || r.cd > m.t || r.af < -20 || r.mag > 40 || p.nec.social.nivel > 88) continue;
      if (J.rnd(m) < .03 + p.tr.ext * .07 && !J.emSilencio(m, p) && !J.emSilencio(m, q)) { conversa(m, [p, q], 'papo', 5 + J.rnd(m) * 7 | 0); break; }
    }
  }
};
})(MLS);
