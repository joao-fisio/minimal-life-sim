(function (J) {
'use strict';
const af = (p, q) => J.rel(p, q.id).af, lim = J.lim || ((v, a, b) => Math.max(a, Math.min(b, v))), sorte = (m, v) => J.rnd(m) < v;
const LUGAR = [['velorio', /velorio/], ['cozinha', /cozinha|refeit|restaurante|padaria|cafeteria|salaJantar|^bar$|churrasco|vagaoRestaurante/], ['quarto', /quarto(?!el)|dormit|alojamento|vagaoLeito/], ['banheiro', /banheiro|vestiario|sauna/], ['praia', /praia|areia|coqueiral/], ['mata', /mata|clareira|encosta|acampamento|campo$|nascente|^rio$|casaArvore/], ['neve', /neve|geleira|baseGelo/], ['deserto', /deserto/], ['agua', /piscina|termas/], ['hospital', /hospital|enfermaria|clinica|cirurg|ambulat/], ['escola', /salaAula/], ['trabalho', /escritorio|salaReuniao|redacao/], ['loja', /mercado|caixas|^loja|conveniencia/], ['igreja', /templo|capela/], ['rua', /^rua$|calcada|pontoOnibus/], ['parque', /praca|parque$|jardim/], ['fazenda', /fazenda|celeiro|pomar|pasto/], ['navio', /conves|porao/], ['cela', /cela/], ['festa', /boate|salaoFestas/], ['museu', /museu|exposicao|galeria/], ['livros', /biblioteca/], ['oficina', /oficina|mecanica|garagem/], ['esporte', /academia|musculacao|ringue/], ['sala', /^sala$|apartamento/]];
const FAZ = { cozinhar: 'cozinhar', comer: 'comer', trabalhar: 'trabalhar', limpar: 'limpar', jogar: 'jogar', jogarJunto: 'jogar', cartas: 'jogar', ler: 'ler', pescar: 'pescar', regar: 'regar', horta: 'regar', tocar: 'musica', exercitar: 'exercitar', nadar: 'nadar', verTV: 'verTV', assistir: 'verTV', descansar: 'descansar', esquentar: 'fogo' };
const PEDE = /^(levanta|fica |canta|fala |não |espera|chega|põe|come |mastiga|deita|pisa|entra|fecha|prova|cuidado|conversa|mais dez)/, MOSTRA = /^(olha|escuta|sente|achei|senti|puxou)/, SO = /\{(?!v\}|x\}|y\}|comida\}|@)\w+\}/;
const MOVEL = { geladeira: /geladeira/, 'armário': /arm[áa]rio/, pia: /^pia|lavat[óo]rio/, travesseiro: /cama|beliche|colch/, 'colchão': /cama|beliche|colch/, espelho: /espelho/, 'relógio': /rel[óo]gio/, mesa: /mesa/, cadeira: /cadeira/, planta: /planta|vaso|samambaia/, impressora: /impressora/, flores: /flor|coroa/, prateleira: /prateleira|estante|g[ôo]ndola/, prateleiras: /prateleira|estante|g[ôo]ndola/, pesos: /halter|peso|anilha|supino/, aparelho: /esteira|aparelho|bicicleta|supino|remada/, 'sofá': /sof[áa]/, pintura: /quadro|pintura|tela/, quadro: /lousa|quadro/, 'árvore': /[áa]rvore/, vela: /vela/ };
const coisasDe = t => { const r = []; t.toLowerCase().replace(/(?:[nd]?ess[ea]s?|aquel[ea]|(?:^|[^a-zà-ú])(?:o|a|os|as|d[ao]s?|n[ao]s?)) ([a-zà-ú]+)/g, (z, w) => { if (MOVEL[w]) r.push(w); return z; }); return r; };
const temNome = (o, re) => { const n = J.OBJ[o.t]; return !!n && re.test((n.nome || '').toLowerCase()); };
const banco = (B, no, falas, e, d) => { const l = [], soDaqui = /^(lugar|fazendo)\./.test(no);  for (const L of falas) if (!/\?/.test(L.t) && !SO.test(L.t)) l.push(Object.assign({}, L, { marca: PEDE.test(L.t) ? 'pede' : MOSTRA.test(L.t) ? 'mostra' : /^(eu |se eu |meu|minha|quando eu|quando a gente|se for)/.test(L.t) ? 'sinto' : '', sinais: [], para: null, coisas: soDaqui ? coisasDe(L.t) : [] })); if (l.length) B[no] = { l, e, d }; };
J.MAIS_PAUTAS.push(B => { const F = J.falas(), E = { lugar: '👀', fazendo: '💬', crise: '😟', valor: '💭', hab: '🙂', mania: '🙂', sobre: '👂' }; for (const k in F) { const g = k.split('.')[0]; if (E[g] && k.indexOf('.') > 0 && !/^sobre\.(curioso)$/.test(k)) banco(B, k, F[k], E[g], g === 'crise' ? .1 : .5); } });
const temAli = (m, p, L) => { if (!L.coisas.length) return true; const s = J.sala(m, p); return !!s && L.coisas.every(l => m.mapa.objs.some(o => o.sala === s.id && !o.sumiu && temNome(o, MOVEL[l]))); };
const serve = (m, A, B, x, no) => { const N = J.pautas()[no]; return !!N && J.cabemNaPauta(m, A, B, x, no, '', []).some(L => temAli(m, A, L) && J.gastou(m, L.k) < 3); };

const responde = no => (m, f, A, B) => { const g = no === 'crise' ? .5 + (J.humor(B) - 50) * .006 : 0; f.nao = no === 'lugar' && f.tag !== 'sinto' && af(B, A) + J.rnd(m) * 40 < 8 ? 1 : 0; return ['B', /^(pede|mostra)$/.test(f.tag) ? 'comenta.' + f.tag : no === 'lugar' && f.tag === 'sinto' ? 'comenta.sinto' : no === 'espera' ? 'comenta.espera' : no === 'crise' && g + (J.rnd(m) - .5) * .5 < .4 ? 'comenta.aflito' : f.nao ? 'comenta.discorda' : 'comenta.' + no]; };
const T = { nome: 'o que está em volta', mirimB: 1, escolhe: temAli,
  acha: (m, A, B, g, poe) => {
    const s = J.sala(m, A), S = { comida: J.slots(m, A).comida }, menor = B.idade < 13, põe = (w, no, ch) => { if (serve(m, A, B, null, no)) poe(w, S, [], ch || no, no); };
    if (s && (!s.escuro || m.luz)) { const L = LUGAR.find(x => x[1].test(s.tipo)); if (L && !(menor && /cela|velorio|banheiro/.test(L[0]))) põe(.75, 'lugar.' + L[0]); }
    const id = A.acao && A.acao.fase === 'fazendo' && FAZ[A.acao.id]; if (id && (id !== 'fogo' || J.fogoAceso(m).length)) põe(.95, 'fazendo.' + id);
    if (menor) return; const preso = m.din.saida === 'nunca';
    if (m.din.saida !== 'livre') { const c = J.diasDeComida(m), a = J.diasDeAgua(m); if (c < 3) põe(1 + (3 - c) * .3, 'crise.comida'); if (a < 3) põe(.9 + (3 - a) * .3, 'crise.agua'); if (m.din.resgate) põe(.6, 'crise.resgate'); if (preso && !m.jogo && J.dia(m) > 2) põe(.55, 'crise.presos'); }
    if (!m.luz && !m.onde.natureza) põe(.8, 'crise.luz'); if (m.lider === A.id) põe(.4, 'crise.lidersou'); if (A.idade > 17 && J.aperto(m) > .4) põe(J.aperto(m), 'crise.dinheiro');
    const soube = k => B.sabeDe && B.sabeDe[A.id] && B.sabeDe[A.id].indexOf(k) >= 0; for (const [k, l] of [['valor', [A.valor]], ['hab', A.habitos], ['mania', A.manias]]) if (l && l.length) { const no = k + '.' + J.um(m, l); if (!soube(no)) põe(.34 + lim(af(A, B), 0, 60) * .004, no); }
  } };
const FIM = { 'comenta.lugar': 1, 'comenta.sinto': 1, 'comenta.espera': 1, 'comenta.discorda': 1, 'comenta.crise': 1, 'comenta.aflito': 1, 'comenta.eu': 1, 'comenta.fazendo': 1 };
for (const k in FIM) T[k] = () => ['A', k + 'fim'];
const passo = no => { const g = no.split('.')[0]; return g === 'lugar' || g === 'fazendo' ? responde(g) : g === 'crise' ? responde(no === 'crise.lidersou' ? 'lider' : no === 'crise.resgate' ? 'espera' : 'crise') : /^(valor|hab|mania)$/.test(g) ? responde('eu') : null; };
T.passo = passo; T.faz = { 'comenta.espera': (m, f, A, B) => { A.esperanca = lim(A.esperanca + 1, 0, 100); B.esperanca = lim(B.esperanca + 1, 0, 100); J.confiar(A, B, 1); }, 'comenta.crise': (m, f, A, B) => { J.tensionar(A, -4); J.confiar(A, B, 2); }, 'comenta.aflito': (m, f, A, B) => { J.tensionar(B, 2); J.confiar(A, B, 2); }, 'comenta.lider': (m, f, A, B) => { J.tensionar(A, -6); J.confiar(A, B, 3); }, 'comenta.eu': (m, f, A, B) => { J.descobrir(m, B, A, f.ch); J.confiar(B, A, 1); } };
J.novaPauta('comenta', T);

const estado = x => x.doente || x.ferido ? 'doente' : x.emo.tristeza > 40 ? 'triste' : x.emo.raiva > 42 ? 'raiva' : x.emo.alegria > 58 ? 'feliz' : '';
const O = { x: 1, escolhe: temAli,
  acha: (m, A, B, g, poe) => {
    const perto = J.testemunhas(m, A), cand = m.gente.filter(x => J.presente(x) && g.indexOf(x) < 0 && x.idade > 12 && x.apres !== 't' && perto.indexOf(x) < 0); if (!cand.length || B.idade < 13) return;
    const x = J.um(m, cand), a = af(A, x), r = J.rel(A, x.id), novo = (r.fam || 0) < 120, põe = (w, k, s) => { if (serve(m, A, B, x, 'sobre.' + k)) poe(w, s || {}, [], k + x.id, 'sobre.' + k, x); };
    if ((r.mag || 0) > 24) põe(1, 'magoa'); else if (a < -14) põe(.9, 'naogosta'); else if (a > 34 && !novo) põe(.7, 'gosta');
    const e = estado(x), visto = m.t - (r.papo || -9999); if (e && a > -10 && visto < 300) põe(1.1, e);
    if (novo) return; const ys = cand.filter(y => y !== x && x.idade > 17 && y.idade > 17), y = ys.length ? J.um(m, ys) : null; if (!y) return; const p = J.rel(x, y.id), q = J.rel(y, x.id), s = { y: y.nome };
    if (x.par === y.id) põe(.8, 'casal', s); else if (Math.max(p.mag || 0, q.mag || 0) > 34) põe(.9, 'brigados', s); else if ((p.atr || 0) > 36 && (q.atr || 0) > 30 && !x.par && !y.par) põe(.8, 'clima', s); else if (Math.min(p.af, q.af) > 58) põe(.6, 'amigos', s);
  } };
const juizo = (m, f, A, B, x) => { const b = af(B, x), bom = f.px[1] === 'sobre.gosta' ? 1 : -1; f.sinal = bom; return ['B', Math.abs(b) < 12 ? 'sobre.neutro' : b * bom > 0 ? 'sobre.sim' : bom < 0 ? 'sobre.nao' : 'sobre.naoSim']; };
for (const k of ['gosta', 'naogosta', 'magoa']) O['sobre.' + k] = juizo; for (const k of ['triste', 'doente', 'raiva', 'feliz', 'casal', 'clima', 'brigados', 'amigos']) O['sobre.' + k] = () => ['B', 'opina.' + (k === 'doente' ? 'triste' : k)];
O['sobre.nao'] = () => ['A', 'opina.recua']; O['sobre.naoSim'] = () => ['A', 'opina.defende']; O['sobre.sim'] = (m, f) => ['A', f.sinal > 0 ? 'opina.bem' : 'opina.mal'];
const contagia = (m, f, A, B, x) => { const p = J.rel(B, x.id); p.af = lim(p.af + (af(A, x) - p.af) * .06, -100, 100); };
O.faz = { 'sobre.sim': contagia, 'sobre.neutro': contagia, 'opina.recua': (m, f, A, B, x) => { const p = J.rel(A, x.id); p.af = lim(p.af + (af(B, x) - p.af) * .05, -100, 100); } };
J.novaPauta('opina', O);
})(MLS);
