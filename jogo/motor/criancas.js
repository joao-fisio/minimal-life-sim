(function (J) {
'use strict';
const MIN = { comer: 3, lanchar: 4, cozinhar: 14, beber: 3, cafe: 16, banheiro: 3, esperar: 3, improvisar: 3, banho: 6, lavarSe: 4, descansar: 8, ficarSo: 8, chorar: 3, andarNervoso: 10, rezar: 7, verTV: 3, ler: 7, jogar: 6, trabalhar: 18, tocar: 8, cartas: 7, radio: 12, celular: 10, pensar: 8, caminhar: 0, regar: 5, horta: 8, limpar: 10, lavarLouca: 10, consertar: 15, vigiar: 16, comerEscondido: 6, esconder: 10, comerGuardado: 4, vigiarComida: 14, explorar: 18, sairTrabalho: 18, sairCompras: 16, sairPasseio: 14, sairComer: 16, reuniao: 13, estudar: 6, sairEscola: 3, trocarRoupa: 6, lavarRoupa: 14, brincarNo: 2, jogarJunto: 6, exercitar: 10, criar: 6, esquentar: 4, nadar: 5, cuidarBicho: 3, colherOvos: 5, tirarLeite: 12, petAquario: 6, petEnsinar: 6, apreciar: 4, refrescar: 3, cuidarRoupa: 10, arrumarSe: 4, telefonar: 9, ouvirMusica: 7, assistir: 4, levarLixo: 7, montarFogo: 15, montarBacia: 12, montarLatrina: 14, montarCama: 6, desmontar: 10, esvaziarBalde: 14, adubar: 9, buscarAgua: 8, colher: 6, pescar: 9, sinalizar: 8, falarSozinho: 5,
  pedirCasamento: 21, terminar: 18, aSos: 18, velar: 6, conversar: 4, desabafar: 8, gesto: 2, paquerar: 18, carinho: 18, consolar: 6, pazes: 4, reclamar: 7, tratar: 14, dividir: 7, alimentar: 12, trocar: 14, darBanho: 14, ninar: 12, pegarColo: 13, brincarCom: 6, vestir: 13 };
const MAX = { brincar: 12, choramingar: 2, sairEscola: 17, estudar: 24 };
const ALVO = { pedirCasamento: [21, 99], terminar: [18, 99], aSos: [18, 99], conversar: [4, 99], desabafar: [13, 99], gesto: [1, 99], paquerar: [18, 99], carinho: [18, 99], consolar: [3, 99], pazes: [4, 99], reclamar: [7, 99], tratar: [0, 99], dividir: [3, 99], alimentar: [0, 5], trocar: [0, 2], darBanho: [0, 5], ninar: [0, 6], pegarColo: [0, 3], brincarCom: [0, 9], vestir: [0, 5] };
J.podeIdade = (p, id) => p.idade >= (MIN[id] || 0) && p.idade <= (MAX[id] == null ? 130 : MAX[id]);
J.alvoIdade = (q, id) => !ALVO[id] || (q.idade >= ALVO[id][0] && q.idade <= (ALVO[id][1] > 98 ? 130 : ALVO[id][1]));
J.fala = p => p.idade >= 4;
J.podeNamorar = (p, q) => { const a = Math.min(p.idade, q.idade), b = Math.max(p.idade, q.idade); return a >= 18 && a >= b / 2 + 7 && p.resp !== q.id && q.resp !== p.id && !J.parente(p, q); };
J.corpoDaIdade = (i, condicao) => ({
  ritmo: i < 1 ? 3.1 : i < 3 ? 2.5 : i < 6 ? 1.6 : i < 13 ? 1.38 : i < 18 ? 1.16 : i < 60 ? 1 : 1 + (i - 60) * .005,
  descanso: i < 1 ? .52 : i < 3 ? .6 : i < 6 ? .74 : i < 13 ? .82 : i < 18 ? .9 : 1,
  vel: Math.max(1, (i < 1 ? 1 : i < 3 ? 1.3 : i < 6 ? 2 : i < 10 ? 2.6 : i < 60 ? 3 : 3 - (i - 60) * .05) - (condicao === 'joelho' ? .3 : 0)),
  boca: i < 3 ? .4 : i < 13 ? .65 : i < 18 ? 1.1 : i < 65 ? 1 : .85,
});
J.bocas = m => { let s = 0; for (const p of m.gente) if (p.vivo && !p.saiu) s += p.boca || 1; return s || 1; };

const SEM_COLO = J.SEM_COLO = { dormir: 1, cochilar: 1, banheiro: 1, improvisar: 1, banho: 1, trocarRoupa: 1, lavarRoupa: 1, montarFogo: 1, exercitar: 1, nadar: 1, criar: 1, jogarJunto: 1, levarLixo: 1, cuidarRoupa: 1, pescar: 1, montarBacia: 1, montarLatrina: 1, montarCama: 1, desmontar: 1, esvaziarBalde: 1, cozinhar: 1, limpar: 1, consertar: 1, horta: 1, tocar: 1, jogar: 1, trabalhar: 1, explorar: 1, sairTrabalho: 1, sairCompras: 1, sairPasseio: 1, sairComer: 1, sairEscola: 1, lavarLouca: 1, esconder: 1, comerEscondido: 1, vigiar: 1, plano: 1, usar: 1, velar: 1 };
J.colo = (m, p, b) => { J.largar(m, b); if (p.carrega) J.descer(m, p); b.colo = p.id; p.carrega = b.id; b.alvo = -1; b.coloAte = m.t + 22 + J.rnd(m) * 34; };
J.descer = (m, p) => {
  const b = J.gente(m, p.carrega); p.carrega = 0; if (!b || b.colo !== p.id) return; b.colo = 0; let c = p.c; const livre = v => m.mapa.livre[v] && !m.gente.some(q => q !== b && J.presente(q) && (q.alvo === v || q.c === v));
  for (const v of m.mapa.viz(p.c)) if (livre(v)) { c = v; break; } b.c = b.antes = b.alvo = c; b.passos = []; b.rota = [];
};
J.antesDeAgir = (m, p, id, o) => { if (!p.carrega || !SEM_COLO[id]) return; const b = J.gente(m, p.carrega); if (o && o.cuida === p.carrega || o && b && b.olho === p.id && o.local && o.local.d > 3) return; J.descer(m, p); };
J.noColo = (m, b) => {
  if (!b.colo) return false; const p = J.gente(m, b.colo); if (!p.vivo || p.fora || J.dormindo(p) || p.carrega !== b.id) { if (p.carrega === b.id) J.descer(m, p); b.colo = 0; if (b.alvo < 0) b.alvo = b.c; return false; }
  b.c = b.antes = p.c; b.passos = []; b.estimulo++; J.muda(b, 'afeto', .9); J.muda(b, 'sossego', 1.2); J.muda(b, 'social', .7); J.muda(b, 'lazer', .5); b.emo.medo *= .95; b.emo.tristeza *= .96; J.muda(p, 'afeto', .35); J.gostar(b, p, .06); J.gostar(p, b, .05);
  if (m.t >= b.coloAte || (b.nec.banheiro.nivel < 20 && m.t % 5 === 0)) { J.descer(m, p); return false; } return true;
};

const N = (q, n) => q.nec[n].nivel, falta = (q, n, lim) => Math.max(0, lim - N(q, n)) / lim;
const zelo = (m, p, q) => { if (q.resp === p.id) return 1.7; const r = q.resp && J.gente(m, q.resp), por = r && J.acordado(r) ? .35 : 1; return por * (.35 + J.gen(p) * .9 + Math.max(0, J.af(p, q)) * .006); };
const chora = q => !!(q.acao && q.acao.id === 'choramingar' && q.acao.fase === 'fazendo');
const mama = (p, q) => q.idade < 1 && q.laco === 'filho' && !!p.gesta && !!q.pais && q.pais[0] === p.id && p.nec.sede.nivel > 6;
const cuidado = (nome, emoji, x) => Object.assign({ nome, emoji, promete: { proposito: 6 }, sempre: 1, cuida: 1 }, x);
const pronto = (m, p, q, v) => { J.gostar(q, p, v); J.confiar(q, p, v); J.gostar(p, q, v * .5); J.ajudou(p, .8); if (q.resp !== p.id) J.feito(p, 'cuidouCrianca'); J.sentir(q, 'tristeza', -14); };
Object.assign(J.SOCIAIS, {
  alimentar: cuidado('dar de comer', '🍼', { pode: (m, p, q) => N(q, 'fome') > (q.idade < 3 ? 58 : 34) && N(q, 'sede') > (q.idade < 3 ? 45 : 20) || (m.comida < .3 && m.prontas.n < 1 && !mama(p, q)), motivo: (m, p, q) => ({ v: (Math.max(falta(q, 'fome', 70), falta(q, 'sede', 60)) * 58 + (chora(q) ? 12 : 0)) * zelo(m, p, q), txt: q.nome + ' está com fome' }), faz: (m, p, q) => {
    const peito = mama(p, q); if (peito) { J.muda(p, 'fome', -5); J.muda(p, 'sede', -7); J.muda(p, 'energia', -1); J.sentir(p, 'alegria', 4); } else { m.comida = Math.max(0, m.comida - .4 * q.boca - .2); J.gastaAgua(m, .5); } J.muda(q, 'fome', 74); J.muda(q, 'sede', 70); J.muda(q, 'afeto', 12); J.muda(q, 'banheiro', -8); J.sujarRoupa(q, 7, 2); pronto(m, p, q, 3); J.contar(m, J.rnd(m) < .25 ? 1 : 0, p.nome + (peito ? ' amamentou ' : ' deu de comer a ') + q.nome + '.', [p, q]); J.gesto(m, [p, q], 'alimentar', 9); } }),
  trocar: cuidado('trocar a fralda', '🚼', { pode: (m, p, q) => N(q, 'banheiro') > 50, motivo: (m, p, q) => ({ v: (falta(q, 'banheiro', 70) * 48 + (chora(q) ? 10 : 0)) * zelo(m, p, q), txt: 'a fralda de ' + q.nome + ' não podia esperar' }), faz: (m, p, q) => {
    const f = J.usarFralda(m, p, q); J.muda(q, 'banheiro', f < .5 ? 60 : 100); J.muda(q, 'higiene', 22 * f); J.muda(q, 'sossego', 12 * f); pronto(m, p, q, 1.5); J.muda(p, 'higiene', -3); J.contar(m, 0, p.nome + ' trocou a fralda de ' + q.nome + '.', [p, q]); J.gesto(m, [p, q], 'trocar', 5); } }),
  darBanho: cuidado('dar banho', '🛁', { pode: (m, p, q) => N(q, 'higiene') > 46 || !J.temAgua(m, 3) || (m.din.agua && J.diasDeAgua(m) < 1.5) || J.hora(m) < 6 || J.hora(m) > 21, motivo: (m, p, q) => ({ v: falta(q, 'higiene', 60) * 40 * zelo(m, p, q), txt: q.nome + ' precisava de um banho' }), faz: (m, p, q) => {
    J.gastaAgua(m, 3); J.trocarPecas(m, q, 8); J.muda(q, 'higiene', 100); J.muda(q, 'lazer', 14); J.muda(q, 'sossego', 10); pronto(m, p, q, 2); J.contar(m, 1, p.nome + ' deu banho em ' + q.nome + '.', [p, q]); J.gesto(m, [p, q], 'darBanho', 11); } }),
  ninar: cuidado('fazer dormir', '🌙', { pode: (m, p, q) => J.sonolencia(m, q) < -.06 || (q.idade < 3 && (N(q, 'fome') < 30 || N(q, 'banheiro') < 25)), motivo: (m, p, q) => ({ v: (16 + Math.max(0, J.sonolencia(m, q)) * 200 + (chora(q) ? 10 : 0)) * zelo(m, p, q), txt: q.nome + ' estava caindo de sono' }), faz: (m, p, q) => {
    J.muda(q, 'sossego', 26); J.muda(q, 'afeto', 14); q.emo.medo *= .3; q.emo.tristeza *= .4; pronto(m, p, q, 2.5); J.contar(m, J.rnd(m) < .4 ? 1 : 0, p.nome + ' fez ' + q.nome + ' dormir.', [p, q]); J.gesto(m, [p, q], 'ninar', 7).depois = 'dormir'; } }),
  pegarColo: cuidado('pegar no colo', '💛', { promete: { afeto: 12, proposito: 4 }, pode: (m, p, q) => !!p.carrega || !!q.colo || (!chora(q) && N(q, 'afeto') > 55 && N(q, 'sossego') > 45 && q.emo.medo < 30 && q.emo.tristeza < 30), motivo: (m, p, q) => ({ v: (8 + falta(q, 'afeto', 70) * 22 + falta(q, 'sossego', 60) * 14 + q.emo.medo * .2 + q.emo.tristeza * .15 + (chora(q) ? 12 : 0)) * zelo(m, p, q), txt: q.nome + ' queria colo' }), faz: (m, p, q) => {
    pronto(m, p, q, 2.5); J.contar(m, 0, p.nome + ' pegou ' + q.nome + ' no colo.', [p, q]); J.colo(m, p, q); J.concluir(m, p); } }),
  brincarCom: cuidado('brincar com', '🎈', { promete: { lazer: 24, afeto: 10, social: 10 }, sempre: 0, pode: (m, p, q) => p.idade - q.idade < 5 || J.hora(m) < 6.5 || J.hora(m) > 21 || p.estresse > 75 || chora(q) || N(q, 'energia') < 40, motivo: (m, p, q) => ({ v: (5 + falta(q, 'lazer', 70) * 18) * zelo(m, p, q), txt: q.nome + ' queria brincar' }), faz: (m, p, q) => {
    for (const x of [[p, q], [q, p]]) { J.muda(x[0], 'lazer', x[0] === q ? 44 : 20); J.muda(x[0], 'afeto', 14); J.muda(x[0], 'social', 14); J.sentir(x[0], 'alegria', 16); J.tensionar(x[0], -6); J.gostar(x[0], x[1], 3); } q.estimulo += 12; J.contar(m, J.rnd(m) < .4 ? 1 : 0, p.nome + ' brincou com ' + q.nome + '.', [p, q]); J.gesto(m, [p, q], 'brincar', 16); } }),
});
J.depoisDoGesto = (m, c) => { if (c.depois !== 'dormir') return; const q = J.gente(m, c.quem[1]); if (q && J.acordado(q)) { J.largar(m, q); J.iniciar(m, q, { id: 'dormir' }); q.porque = { partes: [{ txt: 'alguém embalou o sono', v: 1 }], outras: [], naoDa: [], nota: 0, dist: 0, gosto: 1, rep: 0 }; } };

const LEVE = [['fome', 42], ['sede', 34], ['banheiro', 26], ['afeto', 24], ['sossego', 22]], FUNDO = [['fome', 41], ['sede', 32], ['banheiro', 8]];
const carencia = p => { let b = null, bn = 0; const dorme = J.dormindo(p); for (const x of dorme ? FUNDO : LEVE) { const v = falta(p, x[0], x[1]); if (v > bn) { bn = v; b = x[0]; } } const e = Math.max(p.emo.medo, p.emo.tristeza); if (e > 45 && e / 100 > bn) { b = 'susto'; bn = e / 100; } return b ? { n: b, v: bn } : null; };
J.carencia = carencia;
const PEDE = { fome: 'está com fome', sede: 'está com sede', banheiro: 'está com a fralda cheia', afeto: 'quer colo', sossego: 'quer sossego', susto: 'se assustou' };
Object.assign(J.ACOES, {
  choramingar: { nome: 'chorar para pedir ajuda', emoji: '😭', promete: {}, repete: 1, barulho: 2.7, sozinho: 1, gosto: 1, so: (m, p) => !!carencia(p), motivo: (m, p) => { const c = carencia(p); return { v: 26 + c.v * 60, txt: PEDE[c.n] }; }, etapas: [{ em: ['aqui'], dur: [5, 10], ger: 'chorando para pedir ajuda', cada: (m, p) => { if (m.t % 3) return; for (const q of J.testemunhas(m, p)) if (q.resp !== p.id) { J.muda(q, 'sossego', -1.1); J.tensionar(q, .4); } }, ate: (m, p) => !carencia(p) || m.t >= p.acao.ate }] },
  brincar: { nome: 'brincar', emoji: '🎈', promete: { lazer: 46, social: 6 }, dura: 30, barulho: 1.7, gosto: 1.2, papo: 1, pode: m => J.hora(m) < 6 || J.hora(m) > 21.5 ? '-' : '', motivo: (m, p) => J.juntos(m, p, 'brincar'), etapas: [0, 1].map(() => ({ em: ['passeio'], dur: [8, 17], da: { lazer: 23, energia: -1, higiene: -2 }, ger: 'brincando', junto: 1, papo: 1, fim: (m, p) => J.sentir(p, 'alegria', 8) })) },
  estudar: { nome: 'estudar', emoji: '📖', promete: { proposito: 34, lazer: -6 }, dura: 50, traco: 'org', sozinho: 1, so: (m, p) => p.papel === 'fundamental' || p.papel === 'medio' || p.papel === 'estudante', pode: m => J.hora(m) < 8 || J.hora(m) > 21.5 ? '-' : '', etapas: [{ em: ['mesa', 'pc', 'assento', 'aqui'], dur: [30, 60], da: { proposito: 34, lazer: -6, energia: -2 }, ger: 'estudando' }] },
  sairEscola: { nome: 'ir para a escola', emoji: '🎒', promete: { proposito: 40 }, repete: 1, so: (m, p) => J.faltaTurno(m, p) <= 0, motivo: () => ({ v: 130, txt: 'está na hora da escola' }), semLugar: 'não tem saída', etapas: [{ em: ['saida'], fora: 1, dur: (m, p) => (p.turno[1] - p.turno[0]) * 60 + 30, ger: 'na escola', ini: (m, p) => { p.trabalhou = J.dia(m); J.contar(m, 0, p.nome + ' foi para a escola.', [p]); }, fim: (m, p) => {
    for (const x of [['proposito', 34], ['social', 34], ['lazer', 18], ['energia', -8], ['higiene', -10]]) J.muda(p, x[0], x[1]); for (const x of [['fome', 42], ['sede', 60], ['banheiro', 66], ['sossego', 50]]) p.nec[x[0]].nivel = Math.max(N(p, x[0]), x[1]);
    const r = J.rnd(m); if (r < .12) { J.sentir(p, 'tristeza', 26); J.lembrar(m, p, null, 'teve um dia ruim na escola', -4); J.contar(m, 1, p.nome + ' voltou triste da escola.', [p]); } else if (r > .86) { J.sentir(p, 'alegria', 30); J.lembrar(m, p, null, 'foi bem numa prova', 5); J.contar(m, 1, p.nome + ' voltou da escola com uma nota boa.', [p]); } else J.contar(m, 0, p.nome + ' voltou da escola.', [p]); } }] },
});

const grande = q => q.vivo && !q.fora && q.idade >= 16;
J.soComigo = (m, p) => m.gente.some(k => k.vivo && !k.fora && k.idade < 12) && !m.gente.some(q => q !== p && grande(q));
J.levarJunto = (m, p, id) => {
  if (p.idade < 16 || id === 'explorar') return; const so = J.soComigo(m, p), l = m.gente.filter(k => k !== p && k.vivo && !k.fora && k.idade < 12 && (so || (id === 'sairPasseio' && k.resp === p.id && !J.dormindo(k)))); if (!l.length) return;
  for (const k of l) { if (k.colo) J.descer(m, J.gente(m, k.colo)); J.largar(m, k); k.fora = { ate: p.fora.ate, ger: (id === 'sairTrabalho' ? 'na creche' : 'na rua com ' + p.nome), emoji: '👪', com: p.id }; k.alvo = -1; } J.contar(m, 0, p.nome + ' levou ' + J.nomes(l) + ' junto.', [p].concat(l));
};
J.voltouJunto = (m, k) => { for (const n in k.nec) k.nec[n].nivel = Math.max(k.nec[n].nivel, n === 'energia' ? 0 : 58); J.muda(k, 'lazer', 14); };
J.podeVoltar = (m, p) => p.idade >= 12 || (p.fora && p.fora.mora) || m.gente.some(q => q !== p && grande(q)) || !m.gente.some(q => q.vivo && q.idade >= 16);
J.novoResp = (m, p) => { for (const k of m.gente) { if (!k.vivo || k.idade >= 18 || k.resp !== p.id) continue; const l = m.gente.filter(q => q.vivo && q.idade >= 18).sort((a, b) => J.af(b, k) + J.af(k, b) + b.tr.gen * 50 - J.af(a, k) - J.af(k, a) - a.tr.gen * 50); if (!l.length) { k.resp = 0; continue; } k.resp = l[0].id; k.laco = 'criacao'; J.contar(m, 3, l[0].nome + ' passou a cuidar de ' + k.nome + '.', [l[0], k]); J.gostar(k, l[0], 10); } };
for (const n in J.NEC) J.NEC[n].satisfatores = Object.keys(J.ACOES).filter(id => (J.ACOES[id].promete || {})[n] > 0);
})(MLS);
