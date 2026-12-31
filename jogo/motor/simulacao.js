(function (J) {
'use strict';
const lim = J.lim;

function pessoa(m, d, id) {
  const P = J.PAPEIS[d.papel] || J.PAPEIS.comercio, H = J.efeitos(d), r = () => J.rnd(m), idade = d.idade == null ? 35 : d.idade, corpo = J.corpoDaIdade(idade, d.condicao);
  const p = { id, nome: d.nome, cor: d.cor, vis: d.vis ? Object.assign({}, d.vis) : null, sobrenome: d.sobrenome || '', idade, manias: (d.manias || []).slice(), medo: d.medo || '', historia: d.historia || '', forca: d.forca, valor: d.valor, brigar: d.brigar, condicao: d.condicao, coracao: d.coracao, criacao: d.criacao, lar: d.lar, sonho: d.sonho, pet: d.pet, comida: d.comida, filhos: d.filhos || 0, sente: {}, lidera: 0, resp: 0, laco: d.laco || '', colo: 0, coloAte: 0, carrega: 0, vel: corpo.vel, descanso: corpo.descanso, cortado: 0, folego: 0, boca: corpo.boca, papel: J.PAPEIS[d.papel] ? d.papel : 'comercio', tr: Object.assign({}, d.tr), temas: d.temas.slice(), habitos: d.habitos.slice(), gostos: Object.assign({}, P.gostos), turno: P.turno,
    nec: {}, emo: {}, estresse: 12 + r() * 14, esperanca: 72 + r() * 20, saude: 100, vivo: true, rel: {}, mem: [], brigas: {}, fez: {}, costume: {}, aprendeu: {}, feitos: {}, ajuda: 0, prestigio: 0, estoque: 0, refeicoes: 0, tarefa: '', promessa: null, queixa: null, par: 0,
    c: 0, antes: 0, passos: [], interesse: 0, alvo: -1, rota: [], canto: -1, acao: null, conversa: 0, fora: null, balao: null, porque: null, ferido: null, doente: null, trabalhou: 0, fase: 0, nos: 50, sabe: {}, acostumou: {}, jaReclamou: {}, falta: { fogo: 0, pia: 0, vaso: 0, cama: 0 }, malDormiu: {}, quente: m.t || 0, curio: d.curio == null ? .5 : d.curio };
  let desvio = (d.crono || 0) * .7 + (r() - .5) * .6; for (const h of H) if (h.sono) desvio += h.sono;
  for (const h of H) { for (const e in h.sente || {}) p.sente[e] = (p.sente[e] || 1) * h.sente[e]; if (h.lidera) p.lidera += h.lidera; for (const k in h.ini || {}) p[k] = lim(p[k] + h.ini[k], 0, 100); }
  if (d.saude != null) p.saude = Math.min(p.saude, 78 + d.saude * 24);
  if (p.turno && m.din.saida === 'livre') { if (p.turno[0] < 8) desvio -= 1.5; if (p.turno[1] > 22) desvio += 2; }
  p.fase = p.fase0 = desvio;
  const cost = (id, h, f) => { p.costume[id] = { h: (h + desvio * .6 + 24) % 24, f }; };
  cost('banho', r() < .5 ? 7.5 : 19.5, .5 + r() * .4); cost('cafe', 8, .3 + r() * .5); cost('cozinhar', r() < .5 ? 11.5 : 18.5, .3 + r() * .3); if (r() < .4) cost('verTV', 20.5, .6); if (r() < .3) cost('ler', 21.5, .6);
  for (const h of H.concat((p.temas || []).map(t => ({ gostos: J.GOSTO_TEMA[t] })))) for (const k in h.gostos || {}) p.gostos[k] = (p.gostos[k] || 1) * h.gostos[k];
  for (const n in J.NEC) {
    const D = J.NEC[n], k = { nivel: 58 + r() * 36, queda: n === 'energia' ? 1 : D.queda * (.88 + r() * .24), limite: D.limite, peso: D.peso * (.88 + r() * .24), r0: 1 };
    for (const h of H) { if (h.queda && h.queda[n]) k.queda *= h.queda[n]; if (h.peso && h.peso[n]) k.peso *= h.peso[n]; }
    if (n === 'energia') k.r0 = k.queda; if (n === 'sossego' && d.valor === 'liberdade' && m.din.saida !== 'livre') k.peso *= 1.25;
    if (n === 'social') { k.queda *= .5 + p.tr.ext; k.peso *= .6 + p.tr.ext * .8; } if (n === 'sossego') k.peso *= 1.4 - p.tr.ext * .6; if (n === 'limpeza') { k.peso *= .3 + p.tr.org * 1.3; k.limite *= .5 + p.tr.org; }
    if (idade < 13) { const x = idade < 3 ? { fome: 1.7, sede: 1.2, banheiro: 2.3, afeto: 4, social: .5, lazer: 1.3 } : { fome: 1.15, lazer: 1.45, afeto: 1.8, higiene: 1.25 }; if (x[n]) k.queda *= x[n]; if (n === 'proposito' || n === 'limpeza') { k.queda *= idade < 3 ? 0 : .4; k.peso *= idade < 3 ? .05 : .35; if (idade < 3) k.nivel = 80; } }
    k.q0 = k.queda; k.p0 = k.peso; p.nec[n] = k;
  }
  if (idade > 60) p.gostos.explorar = (p.gostos.explorar || 1) * lim(1 - (idade - 60) * .02, .45, 1); for (const k in p.gostos) p.gostos[k] = lim(p.gostos[k], .15, 3.2);
  for (const e in J.EMOCOES) p.emo[e] = 0;
  J.vidaNova(p, d); J.corpoNovo(p, d); J.afetoNovo(p, d); J.porIdade(p); return p;
}

J.VERSAO = 5;
J.criar = cfg => {
  const m = { v: J.VERSAO, nome: cfg.nome, planta: Object.assign({}, cfg.planta, { tom: cfg.semente | 1 }), din: Object.assign({}, cfg.din), semente: cfg.semente | 0, s: cfg.semente | 0, ini: 9 * 60, t: 9 * 60, seq: 0, familia: cfg.conhecem === 2,
    gente: [], uso: {}, dono: {}, sujeira: {}, sujou: {}, comida: 0, agua: 0, prontas: { n: 0, quem: 0, t: 0 }, louca: [], luz: true, luzVolta: 0, regou: 0,
    regras: { cota: 0, semBanho: 0, rodizio: 0, silencio: 0, guarda: 0 }, leis: [], saber: {}, tratou: {}, lider: 0, grupos: [], reuniao: null, ultReuniao: 0, conversas: [], marcos: {}, fatos: [], bateria: 0, luto: null, brigas: [], furtos: [], sustos: [], diario: [], resgate: 0, fim: null };
  J.completar(m, cfg.vistos); m.mapa = J.montarMapa(m.planta); J.prepararCeu(m); J.prepararJanelas(m); if (!m.mapa.salas.some(s => s.cels.length)) throw new Error('Este cenário não tem chão livre.');
  m.corpos = []; J.prepararImproviso(m); J.prepararNatureza(m); J.prepararCorpo(m); J.prepararMateria(m); m.cultura = {}; cfg.elenco.forEach((d, i) => m.gente.push(pessoa(m, d, i + 1)));
  if (!m.gente.some(p => p.idade >= 18)) throw new Error('Este elenco precisa de pelo menos uma pessoa adulta.');
  m.gente.forEach((p, i) => { if (p.idade >= 18) return; const k = cfg.elenco.findIndex(d => d.uid && d.uid === cfg.elenco[i].resp && d.idade >= 18); p.resp = k >= 0 ? k + 1 : m.gente.filter(q => q.idade >= 18).sort((a, b) => b.tr.gen - a.tr.gen)[0].id; });
  m.gente.forEach((p, i) => { J.montarArmario(m, p, cfg.elenco[i]); J.vestir(p); }); J.montarFraldas(m); J.prepararPets(m, cfg.pets);
  m.caixa = J.bocas(m) * (12 + J.rnd(m) * 26); m.cobrou = -99999;
  m.bateria = m.din.mortes ? m.t + 1440 * 2 : Infinity;
  const n = m.gente.length; m.comida = Math.round(m.din.dias * J.bocas(m) * 1.7); m.comidaIni = Math.max(m.comida, n * 3); m.agua = m.din.agua ? Math.round((m.din.dias + 1) * n * 6) : 0; m.aguaIni = m.agua;
  let lugares = m.mapa.salas.filter(s => J.como(s.tipo) !== 'banheiro' && s.cels.length); if (!lugares.length) lugares = m.mapa.salas.filter(s => s.cels.length); const usados = {};
  for (const p of m.gente) {
    if (p.idade < 12 && p.resp && J.gente(m, p.resp).c) { const perto = m.mapa.viz(J.gente(m, p.resp).c).find(v => m.mapa.livre[v] && !usados[v]); if (perto) { usados[perto] = 1; p.c = p.antes = p.alvo = perto; } }
    if (!p.c) for (let k = 0; k < 60; k++) { const c = J.um(m, J.um(m, lugares).cels); if (!usados[c]) { usados[c] = 1; p.c = p.antes = p.alvo = c; break; } } if (!p.c) p.c = p.antes = p.alvo = m.mapa.meio;
    for (const q of m.gente) if (q !== p) { const comum = p.temas.filter(t => q.temas.indexOf(t) >= 0).length, r = J.rel(p, q.id); r.af = cfg.conhecem === 2 ? J.entre(m, 26, 62) : cfg.conhecem === 1 ? J.entre(m, -8, 34) + comum * 4 : J.entre(m, -7, 9) + comum * 2; r.conf = (cfg.conhecem === 2 ? 40 : cfg.conhecem ? 12 : 0) - J.efeitos(p).reduce((s, h) => s + (h.desconfia || 0), 0) * 9; }
    for (const q of m.gente) if (q !== p) { const mae = p.resp === q.id || q.resp === p.id, irm = p.resp && p.resp === q.resp; if (mae || irm) { const r = J.rel(p, q.id); r.af = mae ? J.entre(m, 66, 84) : J.entre(m, 40, 62); r.conf = mae ? 80 : 50; } }
    p.nos = (cfg.conhecem === 2 ? 74 : cfg.conhecem ? 54 : 40) + J.entre(m, -8, 8) + (m.din.mortes ? 12 : 0);
    if (m.din.mortes) J.sentir(p, 'medo', 40 * (1.2 - p.tr.cor));
  }
  J.lacosDeAntes(m);
  if (m.din.resgate) { const min = m.din.mortes ? 6 : 4; m.resgate = min + Math.min(m.din.mortes ? 45 : 9, Math.floor(Math.log(1 - J.rnd(m)) / Math.log(m.din.mortes ? .91 : .66))); }
  if (cfg.jogo) J.prepararJogo(m, cfg.jogo); if (cfg.abertura) J.contar(m, 3, cfg.abertura, []);
  return m;
};

J.morrer = (m, p, de) => {
  if (p.idade < 18) { p.saude = Math.max(p.saude, 12); return; } if (p.carrega) J.descer(m, p);
  const longe = p.fora && p.fora.mora; J.largar(m, p); const onde = longe ? -1 : p.c, junto = p.par && J.gente(m, p.par); p.vivo = false; p.morte = { t: m.t, de }; p.fora = null; p.alvo = -1; p.gravidez = null; if (junto) { J.separar(m, p, junto, 'a morte', null); junto.viuvo = p.id; }
  for (const id in m.dono) if (m.dono[id] === p.id) delete m.dono[id]; m.comida += p.estoque; if (m.lider === p.id) m.lider = 0; (m.luto = m.luto || []).push(p.id);
  J.contar(m, 3, longe ? 'Chegou a notícia de que ' + p.nome + ' não resistiu ' + de + '.' : p.nome + ' não resistiu ' + de + '.', [p]);
  for (const q of m.gente) if (q.vivo) { const a = Math.max(0, J.af(q, p)); J.sentir(q, 'tristeza', 26 + a * .7); J.sentir(q, 'medo', 22); q.esperanca = lim(q.esperanca - 14, 0, 100); J.temer(q, 'perder', 26); if (p.brigas[q.id]) J.sentir(q, 'culpa', 40 * q.tr.gen); J.lembrar(m, q, p, 'perdeu ' + p.nome, -12); J.marcoDaVida(m, q, 'perdeu ' + p.nome); }
  J.novoResp(m, p); J.enlutar(m, p); J.herdarDe(m, p); J.partiu(m, p, onde);
};
function lacos(m, p, q, conhecem) { const r = J.rel(p, q.id); const mae = p.resp === q.id || q.resp === p.id; if (mae || p.resp && p.resp === q.resp) { r.af = mae ? J.entre(m, 66, 84) : J.entre(m, 40, 62); r.conf = mae ? 80 : 50; } }
J.lacosDeAntes = m => {
  for (const p of m.gente) if (p.resp && p.laco !== 'irmao' && p.laco !== 'criacao') p.pais = [p.resp];
  if (!m.familia) return; const l = m.gente.filter(p => p.idade > 20 && !p.par); let b = null, bn = -1; for (const p of l) for (const q of l) if (p.id < q.id && J.combina(p, q)) { const n = 40 - Math.abs(p.idade - q.idade) + (m.gente.some(k => k.resp === p.id || k.resp === q.id) ? 25 : 0) + (p.gesta !== q.gesta ? 6 : 0); if (n > bn) { bn = n; b = [p, q]; } } if (!b) return;
  J.unirPar(m, b[0], b[1]); for (const x of [b, [b[1], b[0]]]) { x[0].casado = 1; const r = J.rel(x[0], x[1].id); r.af = J.entre(m, 48, 78); r.conf = 55; } for (const k of m.gente) if (k.pais && k.laco === 'filho' && (k.pais[0] === b[0].id || k.pais[0] === b[1].id)) k.pais = [b[0].id, b[1].id];
};
J.novoMembro = (m, d, pais) => {
  if (m.gente.filter(q => q.vivo && !q.mora).length > 15 || m.gente.length > 60) return null; const p = pessoa(m, d, m.gente.length + 1); p.vis = p.vis || {}; const perto = pais && pais[0] && J.presente(pais[0]) ? pais[0].c : (m.mapa.classes.saida || [])[0] ? m.mapa.classes.saida[0].c : m.mapa.meio, usado = {}; for (const q of m.gente) if (J.presente(q)) usado[q.c] = usado[q.alvo] = 1;
  let c = -1; for (const s of m.mapa.salas) for (const k of s.cels) if (!usado[k] && (c < 0 || J.dist(m.mapa, k, perto) < J.dist(m.mapa, c, perto))) c = k; if (c < 0) c = m.mapa.meio; p.c = p.antes = p.alvo = c; m.gente.push(p);
  if (p.idade < 18 && pais && pais[0]) { p.resp = pais[0].id; p.pais = pais.map(q => q.id); } J.montarArmario(m, p, d); J.vestir(p); if (p.idade < 3) { if (livre0(m)) m.fraldas += 14; else m.panos.l += 6; }
  for (const q of m.gente) if (q !== p && q.vivo) for (const x of [[p, q], [q, p]]) { const r = J.rel(x[0], x[1].id); r.af = J.entre(m, 6, 18); lacos(m, x[0], x[1]); if (pais && pais.indexOf(q) >= 0) { r.af = J.entre(m, 68, 86); r.conf = 80; } } p.nos = 60; for (const n in p.nec) p.nec[n].nivel = Math.max(p.nec[n].nivel, 66); return p;
};
const livre0 = m => m.din.saida === 'livre';

J.voltarDaRua = (m, p) => {
  const tem = J.apoio(m, p), x = J.rnd(m) + .05 - (tem.defende || 0) * .13 - (tem.corpo || 0) * .07 - (tem.clareia || 0) * .02 - (p.tr.cor - .5) * .1 - (J.jeito(p) === 'vigia' ? .06 : 0) - (m.gente.some(q => q !== p && q.vivo && q.fora && q.acao && q.acao.id === 'explorar') ? .06 : 0),
    seca = m.din.agua && J.diasDeAgua(m) < J.diasDeComida(m), cabe = .82 + (tem.carrega || 0) * .42, acha = Math.round(J.entre(m, 5, 15) * (seca ? .7 : 1.15) * cabe), agua = Math.round(J.entre(m, 24, 66) * (seca ? 1.5 : .8) * cabe);
  J.muda(p, 'energia', -22); J.muda(p, 'higiene', -30); J.muda(p, 'proposito', 26);
  if (x > .955 && m.din.mortes) { for (const id in m.dono) if (m.dono[id] === p.id) delete m.dono[id]; m.comida += p.estoque; p.estoque = 0; m.coisas = m.coisas.filter(k => k.com !== p.id); p.vivo = false; p.morte = { t: m.t, de: 'lá fora' }; p.alvo = -1; p.acao = null; (m.luto = m.luto || []).push(p.id); J.contar(m, 3, p.nome + ' não voltou.', [p]); for (const q of m.gente) if (q.vivo) { J.sentir(q, 'tristeza', 24 + Math.max(0, J.af(q, p)) * .7); J.sentir(q, 'medo', 40); q.esperanca = lim(q.esperanca - 16, 0, 100); } if (m.lider === p.id) m.lider = 0; if (p.par) { const q = J.gente(m, p.par); J.separar(m, p, q, 'a morte', null); q.viuvo = p.id; } J.novoResp(m, p); p.gravidez = null; J.enlutar(m, p); J.herdarDe(m, p); J.partiu(m, p, -1); return; }
  if (x > .72) { p.ferido = { ate: m.t + 2880 - (tem.corpo || 0) * 900, tratado: tem.cura > .5 ? 1 : 0 }; p.saude = Math.max(18, p.saude - J.entre(m, 18, 36) * (1 - (tem.corpo || 0) * .45)); if (tem.cura > .5) for (const k of m.coisas.slice()) if (k.com === p.id && k.t === 'curativo') { J.sumirCoisa(m, k); break; } J.sentir(p, 'medo', 40); J.contar(m, 3, p.nome + ' voltou com ferimentos.', [p]); for (const q of m.gente) if (q !== p) J.temer(q, 'sangue', 34); J.aprender(p, 'explorar', -1.5); }
  if (x < .8) { m.comida += acha; if (J.bebes(m) && J.rnd(m) < .25) m.fraldas += 2 + J.rnd(m) * 4 | 0; if (m.din.agua) m.agua += agua; J.ajudou(p, 7); p.prestigio += 5; J.feito(p, 'buscou'); J.contar(m, 3, p.nome + ' voltou com ' + (seca ? 'água' : 'comida') + ' para ' + (dias => dias > 1 ? dias + ' dias.' : 'mais um dia.')(Math.round(seca ? agua / (J.vivos(m).length * 5.5) : acha / (J.vivos(m).length * 1.7))), [p]); for (const q of m.gente) if (J.presente(q) && q !== p) { J.gostar(q, p, 6); J.confiar(q, p, 8); J.unir(q, 5); q.esperanca = lim(q.esperanca + 8, 0, 100); } if (x <= .72) J.aprender(p, 'explorar', 1); }
  else if (x <= .955) { J.contar(m, 2, p.nome + ' voltou sem nada.', [p]); J.temer(p, 'fracasso', 22); }
};

J.noticia = (m, p) => {
  if (!m.din.resgate) return; const falta = m.resgate - J.dia(m), perto = falta <= 1, boato = J.rnd(m) < .12, ws = [p].concat(J.testemunhas(m, p));
  if ((perto && J.rnd(m) < .6) || boato) { for (const q of ws) q.esperanca = lim(q.esperanca + 22, 0, 100); if (m.t - (m.avisou || -9999) > 700) { m.avisou = m.t; J.contar(m, 2, 'O rádio falou em equipes de resgate na região.', ws); } } else for (const q of ws) q.esperanca = lim(q.esperanca - .8, 0, 100);
};

const IMPREVISTOS = J.IMPREVISTOS = {
  apagao: { se: m => m.luz, faz: m => { m.luz = false; m.luzVolta = m.t + 900 + J.rnd(m) * 2600; J.contar(m, 3, 'Acabou a luz.', []); for (const p of m.gente) if (J.acordado(p)) { J.sentir(p, 'medo', J.hora(m) > 18 || J.hora(m) < 6 ? 24 : 6); J.temer(p, 'escuro', 28); } if (!isFinite(m.bateria)) m.bateria = m.t + 700; } },
  doenca: { se: m => m.gente.some(p => J.presente(p) && !p.doente), faz: m => { const v = m.gente.filter(p => J.presente(p) && !p.doente).sort((a, b) => (a.nec.higiene.nivel + a.saude) - (b.nec.higiene.nivel + b.saude)), p = v[J.rnd(m) * Math.min(3, v.length) | 0]; p.doente = { ate: m.t + 2600, tratado: 0 }; for (const q of m.gente) if (q !== p) J.temer(q, 'doenca', 24); J.contar(m, 2, p.nome + ' está com febre.', [p]); } },
  tremor: { se: m => m.din.mortes && m.din.saida !== 'livre', faz: m => { m.tremeu = m.t; if (J.assustarPets) J.assustarPets(m, 90); J.contar(m, 3, 'O chão tremeu de novo.', []); for (const p of m.gente) if (J.presente(p)) { if (J.dormindo(p)) J.largar(m, p); J.sentir(p, 'medo', 44 * (1.3 - p.tr.cor)); J.temer(p, 'trovao', 24); J.temer(p, 'barulho', 30); J.unir(p, 9); J.muda(p, 'sossego', -28); J.balao(m, p, '😱', 4); } } },
  chuva: { se: m => m.din.agua && !J.meio(m) && !m.din.tempo && J.temperaturaFora(m) > 1, faz: m => { m.agua += J.vivos(m).length * 6; m.choveu = m.t; if (!J.chovendo(m)) { m.ceu.k = 'chuva'; m.ceu.ate = m.t + 150; } J.contar(m, 2, 'Choveu forte e deu para juntar água.', []); for (const p of m.gente) if (J.presente(p)) { p.esperanca = lim(p.esperanca + 5, 0, 100); J.temer(p, 'trovao', 26); } } },
  ratos: { se: m => !(m.t - m.ratosT < 5760) && m.comida > 8 && J.PROBLEMAS.sujeira.medir(m) > .3, faz: m => { m.ratosT = m.t; m.comida = Math.round(m.comida * .84); for (const p of m.gente) J.temer(p, 'bichos', 36); J.contar(m, 2, 'A sujeira atraiu ratos e parte da comida se perdeu.', []); } },
  achado: { se: m => m.din.saida !== 'livre' && !m.din.chega, faz: m => { const v = m.gente.filter(p => J.acordado(p) && p.idade > 5); if (!v.length) return; const p = J.um(m, v), n = 4 + J.rnd(m) * 7 | 0; if (p.tr.gen < .3 && p.idade > 12 && J.rnd(m) < .7) { p.estoque += Math.min(5, n); J.contar(m, 2, p.nome + ' achou uma caixa de comida e não contou para ninguém.', [p]); return; } m.comida += n; J.ajudou(p, 3); J.contar(m, 2, p.nome + ' achou uma caixa de comida e avisou o grupo.', [p]); } },
};

J.sortearImprevisto = m => { const U = m.jaFoi || (m.jaFoi = {}), l = []; let s = 0; for (const k in IMPREVISTOS) { const X = IMPREVISTOS[k], d = U[k] ? (m.t - U[k]) / 1440 : 99; if (X.peso === 0 || d < 1.2 || !X.se(m)) continue; const w = (X.peso || 1) * Math.min(1, d / 9); s += w; l.push([k, w]); } let r = J.rnd(m) * s; for (const x of l) if ((r -= x[1]) <= 0) { U[x[0]] = m.t; IMPREVISTOS[x[0]].faz(m); return x[0]; } return ''; };
J.imprevisto = (m, k) => { if (!IMPREVISTOS[k].se(m)) return false; IMPREVISTOS[k].faz(m); return true; };
J.acabar = (m, motivo, txt) => { if (m.fim) return; m.fim = { motivo, t: m.t, txt }; J.contar(m, 3, txt, []); };

function passarTempo(m) {
  const min = m.t % 1440, n = J.vivos(m).length, h = min / 60 | 0;
  if (min === 0) { for (const p of m.gente) { p.refeicoes = 0; p.ajuda *= .6; p.prestigio *= .8; for (const id in p.sabe) { p.sabe[id].f *= .72; if (p.sabe[id].f < .12) delete p.sabe[id]; } } for (const l of ['brigas', 'furtos', 'sustos']) m[l] = m[l].filter(t => m.t - t < 1440); }
  if (min === 300 && m.prontas.n) m.prontas.n = m.prontas.n >> 1;
  if (min === 540 && m.din.chega) { m.comida = Math.min(m.comida, n * 2) + Math.round(J.bocas(m) * 2.7); m.fraldas = Math.max(m.fraldas, 8 * J.bebes(m)); J.contar(m, 2, 'Chegou a comida do dia.', []); }
  if (m.din.saida !== 'livre' && !m.din.mortes && m.t % 60 === 0) {
    if (Math.min(J.diasDeComida(m), J.diasDeAgua(m)) >= .4) m.seco = 0; else m.seco = (m.seco || 0) + 1;
    if (m.seco > 14 && h > 7 && h < 18 && J.rnd(m) < .25) { m.seco = 0; m.comida += Math.round(n * 1.7 * 1.6); if (m.din.agua) m.agua += Math.round(n * 9); J.contar(m, 3, 'De fora, conseguiram entregar água e comida para mais um dia.', []); for (const p of m.gente) if (J.presente(p)) { J.sentir(p, 'alegria', 34); p.esperanca = lim(p.esperanca + 14, 0, 100); } }
  }
  if (m.din.saida === 'livre' && !m.mapa.classes.saida && m.t % 60 === 0 && h > 8 && h < 20 && m.comida < J.bocas(m) * 1.2) { m.comida += Math.round(J.bocas(m) * 1.7 * 3); m.fraldas = Math.max(m.fraldas, 8 * J.bebes(m)); J.contar(m, 2, 'Deixaram uma cesta de mantimentos pela janela.', []); }
  if (m.t % 30 === 0) for (const s of m.mapa.salas) m.sujeira[s.id] = lim((m.sujeira[s.id] || 0) + .22 * (J.como(s.tipo) === 'banheiro' ? 2 : J.BLOCOS[s.tipo].ar ? .5 : 1), 0, 100);
  if (!m.luz && m.luzVolta && m.t > m.luzVolta && !m.din.mortes) { m.luz = true; if (!m.din.mortes) m.bateria = Infinity; J.contar(m, 2, 'A luz voltou.', []); }
  if (m.t % 60 === 0) {
    if (m.din.imprevistos && m.t - m.ini > 300 && J.rnd(m) < (m.din.saida === 'livre' ? .075 : .06) * m.din.imprevistos) { J.sortearImprevisto(m); }
    if (m.resgate && J.dia(m) >= m.resgate && h > 8 && h < 18 && J.rnd(m) < .3 && n) J.chegarResgate(m, 'resgate', n < m.gente.length ? 'O resgate chegou. ' + n + ' de ' + m.gente.length + ' pessoas saíram dali.' : 'O resgate chegou. Todo mundo saiu dali.');
  }
  if (!n) J.acabar(m, 'ninguem', 'Não sobrou ninguém.');
  else if (!m.gente.some(p => p.vivo && p.idade >= 16)) J.chegarResgate(m, 'resgate', 'Uma equipe encontrou ' + J.nomes(J.vivos(m)) + ' e levou para um lugar seguro.');
}

J.tique = m => { J.passar(m); J.pensar(m); };
J.passar = m => {
  J.pensar(m); if (m.fim) return; m.t++; if (m.salvando) { J.passarCeu(m); J.socorrer(m); levarNoColo(m); return; }
  for (const p of m.gente) if (p.vivo) { J.viver(m, p); if (p.balao && p.balao.ate < m.t) p.balao = null; }
  J.passarCeu(m); J.passarJanelas(m); J.conviver(m); J.pensarAlto(m); J.vestuario(m); J.crescer(m); J.agrupar(m); J.presenca(m); J.servico(m); J.vinculos(m); J.passarVida(m); J.passarJogo(m); J.passarMateria(m); J.passarPreparo(m); J.passarCostumes(m); J.passarAcaso(m); J.passarPets(m); passarTempo(m);
  if (m.t % 1440 === 240) esquecerFrases(m);
  levarNoColo(m);
};

const levarNoColo = m => { for (const b of m.gente) if (b.colo) { const p = J.gente(m, b.colo); b.c = p.c; b.antes = p.antes; } };
function esquecerFrases(m) { const l = Object.keys(m.ditas || {}); for (let i = 0; i < l.length - 2800; i++) delete m.ditas[l[i]]; }
J.completar = (m, vistos) => {
  if (!m.ditas) { m.ditas = {}; for (const k of vistos || []) m.ditas[k] = .5; } if (!m.vezes) m.vezes = {}; if (!m.falas) m.falas = []; if (!m.prosas) m.prosas = []; if (!m.segredos) m.segredos = {}; if (!m.onde) m.onde = J.ondeE(m); for (const p of m.gente) if (p.vis && !p.vis.g && p.apres) p.vis.g = p.apres === 't' ? '' : p.apres;  return m;
};
J.ondeE = m => { const b = (m.planta.blocos || []).filter(Boolean), tem = re => b.some(x => re.test(x)), o = {}; if (tem(/^(praia|mata|areia|coqueiral|clareira|neve|deserto|rio|campo|encosta|caverna|nascente)$/)) o.natureza = 1; if (tem(/praia|areia|conves|coqueiral/)) o.mar = 1; if (tem(/quarto|apartamento/) && tem(/cozinha|sala/)) o.casa = 1; if (tem(/^rua|praca/)) o.rua = 1; if (tem(/salaAula/)) o.escola = 1; if (tem(/hospital|enfermaria|cirurg/)) o.hospital = 1; if (tem(/escritorio|reuniao/)) o.trabalho = 1; if (tem(/^mercado|caixas/)) o.mercado = 1; if (tem(/fazenda|celeiro|pasto|pomar/)) o.campo = 1; return o; };
J.salvar = m => { J.pensar(m); return JSON.stringify(m, (k, v) => k === 'mapa' ? undefined : v === Infinity ? 'inf' : v); };
J.carregar = txt => { const m = JSON.parse(txt); if (!m || m.v !== J.VERSAO || !Array.isArray(m.gente)) throw new Error('Filme salvo em outra versão.'); if (m.bateria === 'inf') m.bateria = Infinity; J.completar(m); m.mapa = J.montarMapa(m.planta); J.refazerExtras(m); J.refazerMovidos(m); J.refazerMateria(m); if (!m.ceu) J.prepararCeu(m); if (!m.jan) J.prepararJanelas(m); return m; };
})(MLS);
