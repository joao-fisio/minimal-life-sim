(function (J) {
'use strict';
const A = J.Atuacao = {}, Mo = J.Moveis, B = J.Boneco, E = J.Efeitos, U = 16, piso = Math.floor;

const SENTA = { andar: 'sentar', agir: 'sentarAgir', comer: 'sentarComer', falar: 'sentarFalar', piscar: 'sentarPiscar', pensar: 'sentar', cabisbaixo: 'sentarPiscar', cruzar: 'sentar', chorar: 'sentarPiscar', festa: 'sentarFalar', dancar: 'sentarFalar', susto: 'sentarFalar', apontar: 'sentarFalar', consolar: 'sentarAgir', aperto: 'sentarAgir', separar: 'sentarFalar', agachar: 'sentarAgir', joelho: 'sentarPiscar', abracar: 'sentarAgir', beijo: 'sentarPiscar' };
const APOIO = {
  cama: { y: 25, d: 'f', x: 8 }, palete: { y: 13, d: 'f' }, rede: { y: 12, d: 'f', capa: [6, 14] }, colchao: { y: 14, d: 'f' }, beliche: { y: 14, d: 'f' }, berco: { y: 11, d: 'f', capa: [4, 15] }, incubadora: { y: 10, d: 'f', capa: [3, 15] }, maca: { y: 13, d: 'f' }, barraca: { y: 15, d: 'f' }, saco: { y: 14, d: 'f' }, abrigo: { y: 14, d: 'f', capa: [-20, -4] }, ninho: { y: 14, d: 'f' }, feno: { y: 11, d: 'f' },
  trator: { y: 4, d: 'l', capa: [0, 16] }, carro: { y: 9, d: 'f', janela: [3, -7, 10, 7], capa: [0, 16] }, canoa: { y: 11, d: 'f', capa: [7, 16] }, praia: { y: 13, d: 'f' }, bau: { y: 11, d: 'f' }, tronco: { y: 13, d: 'f' }, toco: { y: 13, d: 'f' }, igreja: { y: 12, d: 'c', capa: [5, 15] }, almofada: { y: 13, d: 'f' },
};
const LEITO = { cama: { y: 28, coberta: [13, 31] }, maca: { y: 15, coberta: [0, 13] }, beliche: { y: 6, coberta: [-9, 15] }, colchao: { y: 19, coberta: [4, 15] }, saco: { y: 19, coberta: [4, 15] }, rede: { y: 17, coberta: [2, 14] }, ninho: { y: 22, coberta: [7, 15] }, barraca: { y: 24, janela: [5, 1, 6, 13] }, abrigo: { y: 14, pose: 'dormir', capa: [-20, -4] }, palete: { y: 14, pose: 'dormir' }, feno: { y: 13, pose: 'dormir' }, berco: { y: 18, coberta: [2, 15] }, incubadora: { y: 17, coberta: [2, 15] } };
const tipoDe = o => J.OBJ[o.t].tipo || o.t;
A.tipoDe = tipoDe;

const noSofa = c => c.sentado, tipo = c => c.ob ? tipoDe(c.ob) : '', eDe = (c, l) => l.indexOf(tipo(c)) >= 0;
const r_ = (r, id) => !r ? 1 : id == null ? Math.max(2, r.quem.length) : r.quem.indexOf(id);
const come = (prop, mesa, mais) => c => Object.assign({ pose: 'comer', vel: 2, prop, mesa, leva: mesa === 'xicara' ? 'caneca' : mesa ? 'prato' : prop, chao: 1 }, mais);
const ATOS = A.ATOS = {
  comer: [{ pose: 'agir', prop: 'concha', uso: 'panela', fx: ['vapor@obj'] }, come('garfo', 'prato')],
  lanchar: [{ pose: 'agir', uso: 'abre' }, come('pao')],
  cozinhar: [c => ({ pose: 'agir', vel: 2.5, prop: 'concha', uso: 'panela', fx: ['vapor@obj', 'faisca@obj'] })],
  beber: [c => ({ pose: 'comer', vel: 1.5, prop: 'copo', uso: 'agua' })],
  cafe: [{ pose: 'agir', uso: 'cafe', fx: ['vapor@obj'] }, come('caneca', 'xicara', { fx: ['vapor@mao'] })],
  dormir: [{ deita: 1 }], cochilar: [{ deita: 1 }],
  banheiro: [c => ({ pose: 'andar', senta: 1, d: 'f', tapa: c.M.viz(c.ob ? c.ob.c : c.p.c).some(w => c.M.objEm[w] && J.materia(c.M.objEm[w]).fecha > .5) || c.p.idade < 18 ? 'porta' : '' })],
  esperar: [c => ({ pose: piso(c.t * 3) % 2 ? 'cruzar' : 'andar', n: 0, treme: 1, fx: c.p.nec.banheiro.nivel < 22 ? ['suor'] : [] })],
  improvisar: [c => ({ pose: 'agachar', d: 'f', vel: 1, tapa: J.arLivre(c.m, c.p.c) ? 'moita' : c.p.idade < 18 ? 'tapume' : '', fx: ['suor'] })],
  banho: [c => eDe(c, ['banheira']) ? { agua: 'tina' } : eDe(c, ['cachoeira']) ? { agua: 'queda', y: 14 } : { agua: 'ducha', vidro: c.p.idade < 18 || c.ob && (c.m.junto[c.ob.id] || J.materia(c.ob).fecha > .3) ? 1 : 0 }],
  lavarSe: [c => ({ pose: 'agir', vel: 4, uso: 'agua', fx: ['gota@mao', 'bolha@obj'] })],
  descansar: [c => ({ pose: piso(c.t / 3 + c.s) % 3 ? 'piscar' : 'andar', senta: 1 })],
  ficarSo: [c => ({ pose: piso(c.t / 4 + c.s) % 2 ? 'piscar' : 'andar', senta: 1, d: 'f', fx: ['pensa'] })],
  chorar: [{ pose: 'chorar', d: 'f', vel: 3, fx: ['lagrima'] }],
  andarNervoso: [c => ({ pose: 'cruzar', d: ['l', 'f', 'e', 'f'][piso(c.t * .7 + c.s) & 3], treme: 1, fx: ['suor'] })],
  rezar: [c => ({ pose: 'joelho', d: c.sentado ? null : c.lado || 'f', fx: ['brilho'] })],
  verTV: [c => ({ pose: piso(c.t / 2 + c.s) % 3 ? 'andar' : 'comer', senta: 1, vel: 2, prop: 'pipoca', tv: 1, fx: c.v.hum > 0 && piso(c.t / 3 + c.s) % 5 === 0 ? ['riso'] : [] })],
  ler: [{ pose: 'agir', vel: 1.5, uso: 'estante' }, { pose: 'agir', senta: 1, vel: .4, prop: 'livro', leva: 'livro' }],
  jogar: [{ pose: 'agir', senta: 1, vel: 6, pc: 'jogo' }], trabalhar: [{ pose: 'agir', senta: 1, vel: 5, pc: 'texto' }],
  tocar: [c => { const k = tipo(c); return k === 'violao' ? { pose: 'agir', vel: 4, d: 'f', prop: 'violao', fx: ['nota'] } : k === 'microfone' ? { pose: 'falar', vel: 3, d: 'f', prop: 'microfone', fx: ['nota'] } : { pose: 'agir', vel: 6, uso: k === 'piano' ? 'piano' : 'bateria', prop: k === 'piano' ? '' : 'baqueta', fx: ['nota@obj'] }; }],
  cartas: [{ pose: 'agir', senta: 1, vel: 1, prop: 'cartas', mesa: 'cartas' }],
  radio: [c => ({ pose: c.p.tr.ext > .55 && c.v.hum >= 0 ? 'dancar' : 'andar', vel: 2.5, uso: 'radio', fx: ['nota@obj'] })],
  celular: [{ pose: 'agir', senta: 1, vel: 1.5, prop: 'celular' }],
  pensar: [{ pose: 'pensar', fx: ['pensa'] }],
  caminhar: [c => ({ pose: 'andar', d: ['f', 'l', 'f', 'e'][piso(c.t * .5 + c.s) & 3] })],
  regar: [{ pose: 'agir', vel: 1.5, prop: 'regador', fx: ['gota@obj'], leva: 'regador' }],
  horta: [c => piso(c.t / 5 + c.s) % 2 ? { pose: 'agachar', vel: 3, uso: 'folhas', fx: ['folha@obj'] } : { pose: 'agir', vel: 2.4, prop: 'enxada', fx: ['poeira@obj'], leva: 'enxada' }],
  limpar: [c => ({ pose: 'agir', vel: 3, d: ['f', 'l', 'f', 'e'][piso(c.t * .4 + c.s) & 3], prop: 'vassoura', fx: ['poeira'], leva: 'vassoura' })],
  lavarLouca: [{ pose: 'agir', vel: 4, prop: 'esponja', uso: 'espuma', fx: ['bolha@obj'] }],
  consertar: [c => piso(c.t / 4 + c.s) % 2 ? { pose: 'agir', vel: 4, prop: 'martelo', fx: ['faisca@mao'], leva: 'chave' } : { pose: 'agachar', vel: 2.5, prop: 'chave', fx: ['faisca@mao'], leva: 'chave' }],
  vigiar: [c => { const h = J.hora(c.m), noite = h < 6 || h > 18 || !c.m.luz; return { pose: noite ? 'agir' : 'cruzar', vel: .6, prop: noite ? 'lanterna' : '', d: ['f', 'l', 'f', 'e'][piso(c.t * .4 + c.s) & 3] }; }],
  comerEscondido: [c => piso(c.t * .8 + c.s) % 3 ? { pose: 'comer', vel: 3, prop: 'lata' } : { pose: 'andar', d: piso(c.t * .8) % 2 ? 'l' : 'e', fx: ['suor'] }],
  esconder: [{ pose: 'agir', vel: 3, prop: 'lata', uso: 'abre', fx: ['suor'] }],
  comerGuardado: [{ pose: 'comer', senta: 1, vel: 2, prop: 'barra', leva: 'barra' }],
  vigiarComida: [c => ({ pose: 'cruzar', d: ['f', 'l', 'f', 'e'][piso(c.t * .35 + c.s) & 3] })],
  explorar: [{ pose: 'andar', leva: 'lanterna' }], sairTrabalho: [{ pose: 'andar' }], sairPasseio: [{ pose: 'andar' }], sairComer: [{ pose: 'andar' }], sairEscola: [{ pose: 'andar' }],
  sairConsulta: [{ pose: 'andar' }], sairSocorro: [{ pose: 'andar' }], sairCompras: [{ pose: 'andar' }, { pose: 'agir', vel: 2, prop: 'sacola', uso: 'abre', leva: 'sacola' }],
  emTurma: [c => { const r = J.rodaDe(c.m, c.p), k = r ? r.k : 'papo', n = piso(c.t / 3 + c.s * 1.7), um = r && r.quem[0] === c.p.id; if (r && c.M.salaDe[c.p.c] !== r.sala) return { pose: 'andar', d: c.lado || 'f' };
    if (k === 'dancar') return { pose: n % 5 === 4 ? 'andar' : 'dancar', vel: 3 + c.s % 3, d: ['f', 'f', 'l', 'e'][piso(c.t * .5 + c.s) & 3], fx: um ? ['nota'] : [] }; if (k === 'cantoria') return um ? { pose: 'agir', senta: 1, vel: 4, d: 'f', prop: 'violao', fx: ['nota'] } : { pose: n % 3 ? 'falar' : 'festa', vel: 2, d: c.lado || 'f', fx: n % 4 ? [] : ['nota'] };
    if (k === 'cartada') return { pose: 'agir', senta: 1, vel: 1, prop: 'cartas', d: 'f' }; if (k === 'filme') return { pose: n % 6 ? 'andar' : 'festa', senta: 1, vel: 1, d: 'c' }; if (k === 'treino') return { pose: ['agachar', 'festa', 'andar'][n % 3], vel: 3, d: 'f', fx: n % 2 ? ['suor'] : [] };
    if (k === 'bola') return { pose: n % 3 ? 'andar' : 'agir', corre: 1, vel: 4, d: ['f', 'l', 'c', 'e'][piso(c.t * .7 + c.s) & 3], prop: um ? 'bola' : '' }; if (k === 'ceu') return { pose: n % 5 ? 'andar' : 'apontar', senta: c.s % 2, d: 'c' }; if (k === 'oracao') return { pose: 'joelho', d: 'f' };
    if (k === 'cozinhada') return { pose: n % 5 === 4 ? 'falar' : 'agir', vel: 2.6 + c.s % 2, d: 'c', prop: um || c.s % 3 === 0 ? 'concha' : c.s % 3 === 1 ? 'faca' : 'tigela', fx: um ? ['vapor@mao'] : [] }; if (k === 'piquenique') return n % 3 === 0 ? { pose: 'falar', senta: 1, vel: 2, d: c.lado || 'f' } : { pose: 'comer', senta: 1, vel: 1.8, prop: ['fruta', 'pao', 'copo'][c.s * 7 % 3 | 0], d: c.lado || 'f' };
    if (k === 'cafezinho') return n % 2 ? { pose: 'comer', senta: 1, vel: .9, prop: 'xicara', d: c.lado || 'f', fx: ['vapor@mao'] } : { pose: 'falar', senta: 1, vel: 2, prop: 'xicara', d: c.lado || 'f' }; if (k === 'leitura') return um ? { pose: 'agir', senta: 1, vel: .7, prop: 'livro', d: 'f' } : { pose: n % 3 ? 'andar' : 'pensar', senta: 1, d: c.lado || 'f' };
    if (k === 'mimica') return n % r_(r) === r_(r, c.p.id) ? { pose: ['festa', 'agachar', 'separar', 'susto', 'dancar'][piso(c.t / 1.2) % 5], vel: 3, d: 'f' } : { pose: n % 3 ? 'pensar' : 'apontar', senta: c.s % 2, vel: 2, d: c.lado || 'f', fx: n % 5 ? [] : ['riso'] }; if (k === 'atelie') return { pose: 'agir', senta: c.s % 2, vel: 1.6, prop: 'pincel', d: 'c' };
    if (k === 'lembrancas') return um ? { pose: 'agir', senta: 1, vel: .5, prop: 'caderno', d: 'f' } : { pose: n % 4 ? 'andar' : 'apontar', senta: 1, vel: 1.4, d: c.lado || 'f', fx: n % 6 ? [] : ['riso'] }; if (k === 'alongar') return { pose: ['festa', 'agachar', 'separar', 'cruzar'][piso(c.t / 3) % 4], n: 1, vel: .6, d: 'f' }; if (k === 'mexida') return { pose: n % 4 === 3 ? 'andar' : 'agachar', vel: 2.4, prop: um ? 'enxada' : 'regador', d: 'l', fx: n % 3 ? [] : ['poeira'] };
    const fala = n % r_(r) === r_(r, c.p.id); return { pose: fala ? /historias|cochicho/.test(k) && n % 2 ? 'apontar' : 'falar' : n % 4 ? 'andar' : 'pensar', senta: 1, vel: 2.4, d: c.lado || 'f', fx: !fala && n % 7 === 0 ? ['riso'] : [] }; }],
  reuniao: [c => { const r = c.m.reuniao, fala = r && r.quem === c.p.id ? piso(c.t / 3) % 2 === 0 : piso(c.t / 3 + c.s) % 5 === 0; return { pose: fala ? 'falar' : piso(c.t / 4 + c.s) % 3 ? 'andar' : c.p.idade > 12 ? 'cruzar' : 'pensar', d: c.lado || 'f' }; }],
  choramingar: [{ pose: 'chorar', d: 'f', vel: 5, fx: ['lagrima', 'berro'] }],
  brincar: [c => c.p.idade < 3 ? { pose: 'agir', vel: 3, d: 'f', prop: 'brinquedo' } : piso(c.t / 3 + c.s) % 2 ? { pose: 'festa', d: 'f', vel: 5, pula: 5 } : { pose: 'agachar', vel: 4, prop: 'brinquedo', d: 'l' }, c => c.p.idade < 3 ? { pose: 'festa', vel: 4, d: 'f' } : piso(c.t / 3 + c.s) % 2 ? { pose: 'dancar', d: 'f', vel: 5 } : { pose: 'agir', vel: 4, prop: 'bola', pula: 2, d: 'l' }],
  estudar: [c => tipo(c) === 'lousa' ? { pose: 'agir', vel: 2, prop: 'giz' } : { pose: 'agir', senta: 1, vel: 2, prop: 'caderno', mesa: 'caderno', pc: 'texto', leva: 'livro' }],
  trocarRoupa: [{ pose: 'festa', d: 'f', vel: 1.5, voa: 'roupa' }],
  lavarRoupa: [{ pose: 'agir', vel: 3, prop: 'roupa', uso: 'lavadora', fx: ['bolha@obj'], leva: 'roupa' }],
  montarFogo: [{ pose: 'agachar', vel: 4, prop: 'martelo', fx: ['faisca@mao', 'fumaca@pe'], leva: 'chave' }], montarBacia: [{ pose: 'agachar', vel: 3, prop: 'martelo', fx: ['gota@mao'], leva: 'balde' }], montarLatrina: [{ pose: 'agachar', vel: 3.5, prop: 'enxada', fx: ['poeira'], leva: 'enxada' }], montarCama: [{ pose: 'agachar', vel: 2, prop: 'roupa', leva: 'roupa' }],
  esvaziarBalde: [{ pose: 'agir', vel: 1.5, prop: 'balde', fx: ['gota@mao', 'mosca'], leva: 'balde' }],
  adubar: [{ pose: 'agir', vel: 2, prop: 'enxada', fx: ['poeira@obj', 'mosca@obj'], leva: 'balde' }],
  desmontar: [{ pose: 'agir', vel: 4.5, prop: 'martelo', fx: ['poeira@mao', 'faisca@mao'], leva: 'martelo' }],
  buscarAgua: [{ pose: 'agachar', vel: 1.4, prop: 'garrafa', fx: ['gota@mao'], leva: 'garrafa' }],
  colher: [{ pose: 'agir', vel: 2.4, prop: 'fruta', uso: 'folhas', fx: ['folha@obj'] }],
  pescar: [{ pose: 'agir', vel: .5, prop: 'vara', d: 'agua', leva: 'vara' }],
  sinalizar: [{ pose: 'festa', d: 'f', vel: 4, prop: 'bandeira', fx: ['fumaca@pe'], leva: 'bandeira' }],
  falarSozinho: [c => ({ pose: 'falar', vel: 3, prop: J.vivos(c.m).length < 3 ? 'coco' : '', d: 'f' })],
  brincarNo: [c => { const k = tipo(c), f = Math.sin(c.t * 2.6 + c.s); return k === 'balanco' ? { pose: 'festa', senta: 1, d: 'f', y: 12 + f * 3, vel: 2 } : k === 'cavalinho' ? { pose: 'agir', senta: 1, d: 'l', y: 7 + Math.abs(f), x: 7 + f * 1.5, vel: 3 } : k === 'areia' ? { pose: 'agachar', d: 'f', vel: 3, prop: 'balde', fx: ['poeira'], y: 13 } : k === 'amarelinha' ? { pose: 'festa', d: 'f', vel: 3, pula: 6, y: 14 } : k === 'escorregador' || k === 'gangorra' || k === 'casinha' ? { pose: 'festa', vel: 5, pula: 4, uso: 'brinca' } : { pose: piso(c.t / 3) % 3 ? 'agachar' : 'festa', vel: 4, uso: 'brinca' }; }],
  jogarJunto: [c => { const k = tipo(c); return { sinuca: { pose: 'agir', vel: 1.2, prop: 'taco', uso: 'sinuca' }, pebolim: { pose: 'agir', vel: 7, uso: 'pebolim' }, pingue: { pose: 'agir', vel: 3, prop: 'raquete', uso: 'pingue' }, fliper: { pose: 'agir', vel: 8, uso: 'fliper' }, xadrez: { pose: piso(c.t / 3 + c.s) % 2 ? 'pensar' : 'agir', vel: 1, uso: 'xadrez' }, alvo: { pose: 'apontar', vel: 1.5, prop: 'dardo', d: c.lado === 'e' ? 'e' : 'l' }, rede: { pose: 'festa', vel: 3, pula: 5, uso: 'volei' } }[k] || { pose: 'festa', vel: 4 }; }],
  exercitar: [c => { const k = tipo(c), s = ['suor']; return { esteira: { pose: 'andar', d: 'c', corre: 1, y: 12, fx: s }, ergo: { pose: 'sentarAgir', d: 'l', vel: 5, monta: [6, 6], fx: s }, bicicleta: { pose: 'sentarAgir', d: 'l', vel: 5, monta: [7, 7], fx: s }, halteres: { pose: 'festa', d: 'f', vel: 1.6, prop: 'haltere', alto: 1, fx: s }, saco: { pose: 'aperto', d: c.lado === 'e' ? 'e' : 'l', vel: 7, uso: 'saco', fx: s }, barra: { pose: 'festa', d: 'f', vel: 0, pula: 7, lento: 1, fx: s }, cesta: { pose: 'festa', vel: 2, uso: 'cesta', pula: 4 }, trave: { pose: 'agir', vel: 3, uso: 'trave', pula: 2 }, prancha: { pose: 'separar', d: 'f', vel: 2 } }[k] || { pose: 'festa', d: 'f', vel: 3, fx: s }; }],
  criar: [c => { const k = tipo(c); return { cavalete: { pose: 'agir', vel: 2, prop: 'pincel', uso: 'tela' }, ceramica: { pose: 'agir', vel: 3, uso: 'torno' }, costura: { pose: 'agir', vel: 5, prop: 'agulha' }, tear: { pose: 'agir', vel: 2, prop: 'agulha' }, camera: { pose: 'agir', vel: 1, fx: ['flash@obj'] } }[k] || { pose: 'agir', vel: 3.5, prop: 'martelo', fx: ['faisca@obj'] }; }],
  esquentar: [c => ({ pose: piso(c.t / 3 + c.s) % 3 ? 'agir' : 'andar', vel: 1, fx: ['vapor@obj'] })],
  nadar: [c => eDe(c, ['termal', 'ofuro']) ? { agua: 'molho', nivel: 13 } : { agua: 'nado' }],
  colherOvos: [{ pose: 'agachar', vel: 2 }], tirarLeite: [{ pose: 'agachar', vel: 5, prop: 'balde' }], petAquario: [{ pose: 'agir', vel: 1.4, d: 'c' }], petEnsinar: [c => ({ pose: piso(c.t * .7 + c.s) % 3 ? 'apontar' : 'agachar', vel: 2 })],
  petCarinho: [{ pose: 'agachar', vel: 2, fx: ['coracao'] }], petBrincar: [c => ({ pose: piso(c.t + c.s) % 3 ? 'agachar' : 'festa', vel: 3, prop: piso(c.t + c.s) % 3 ? 'bola' : '' })], petAlimentar: [{ pose: 'agachar', vel: 2, prop: 'racao' }], petPassear: [{ pose: 'andar' }], petLimpar: [{ pose: 'agachar', vel: 4, prop: 'pano', fx: ['bolha'] }],
  cuidarBicho: [c => ({ pose: 'agachar', vel: 2, prop: 'racao', uso: 'bichinho', fx: ['coracao@obj'], leva: 'racao' })],
  apreciar: [c => ({ pose: piso(c.t / 3 + c.s) % 3 ? 'andar' : 'pensar', fx: ['brilho@obj'] })],
  arrumarSe: [{ pose: 'comer', vel: 2.4, prop: 'escova', fx: ['brilho@obj'] }],
  telefonar: [c => ({ pose: piso(c.t / 2 + c.s) % 3 ? 'falar' : 'comer', vel: 2, prop: 'fone', d: 'f' })],
  ouvirMusica: [c => ({ pose: c.p.idade < 75 && c.v.hum >= 0 ? 'dancar' : 'andar', d: 'f', vel: 2.6, uso: 'vitrola', fx: ['nota@obj'] })],
  assistir: [c => ({ pose: piso(c.t / 2 + c.s) % 3 ? 'andar' : 'comer', senta: 1, prop: 'pipoca', vel: 2, telona: 1 })],
  refrescar: [c => ({ pose: piso(c.t / 3) % 2 ? 'piscar' : 'festa', n: 0, fx: ['vento'] })],
  cuidarRoupa: [c => tipo(c) === 'costura' ? { pose: 'agir', vel: 5, prop: 'agulha' } : { pose: 'agir', vel: 1.6, prop: 'ferro', fx: ['vapor@obj'] }],
  levarLixo: [{ pose: 'agachar', vel: 2.5, prop: 'sacoLixo' }, { pose: 'agir', vel: 2, prop: 'sacoLixo', leva: 'sacoLixo', uso: 'mexe' }],
};
const GESTOS = A.GESTOS = {
  abracar: { junto: 9, a: { pose: 'abracar', vel: 1.5 }, b: { pose: 'abracar', vel: 1.5 }, fx: 'coracao' },
  pazes: { junto: 15, a: { pose: 'aperto', vel: 3 }, b: { pose: 'aperto', vel: 3 }, fx: 'brilho' },
  fora: { junto: 17, a: { pose: 'cabisbaixo', fx: ['partido'] }, b: { pose: 'cruzar' } },
  paquerar: { junto: 15, a: { pose: 'agir', vel: 1, prop: 'flor', fx: ['coracao'] }, b: { pose: 'falar', vel: 1.5, fx: ['coracao'] } },
  beijo: { junto: 9, a: { pose: 'beijo' }, b: { pose: 'beijo' }, fx: 'coracao' },
  desculpa: { junto: 16, a: { pose: 'falar', vel: 2 }, b: { pose: 'cabisbaixo', fx: ['suor'] } },
  tratar: { junto: 14, a: { pose: 'agir', vel: 2.5, prop: 'kit' }, b: { pose: 'andar', senta: 1, fx: ['curativo'] } },
  dividir: { junto: 16, a: { pose: 'aperto', vel: 2, prop: 'pao' }, b: { pose: 'aperto', vel: 2, fx: ['brilho'] } },
  separar: { junto: 19, a: { pose: 'separar', d: 'f', vel: 4, meio: 1 }, b: { pose: 'apontar', vel: 4, fx: ['raiva'] } },
  alimentar: { junto: 13, a: { pose: 'agachar', vel: 1.6, prop: 'mamadeira' }, b: { pose: 'comer', senta: 1, vel: 1.6 } },
  trocar: { junto: 13, a: { pose: 'agachar', vel: 2.5, prop: 'fralda' }, b: { pose: 'agir', senta: 1, vel: 2, d: 'f', tapa: 'toalha' } },
  darBanho: { junto: 15, a: { pose: 'agachar', vel: 3, prop: 'esponja' }, b: { pose: 'agir', senta: 1, d: 'f', vel: 3, tapa: 'bacia', fx: ['bolha'] } },
  ninar: { junto: 0, a: { pose: 'carregar', n: 0, balanca: 1, fx: ['nota'] }, b: { colo: 1 } },
  brincar: { junto: 20, a: { pose: 'agir', vel: 3, bola: 1 }, b: { pose: 'festa', vel: 4, pula: 3 } },
  vestir: { junto: 16, a: { pose: 'agir', vel: 2.5, prop: 'roupa' }, b: { pose: 'festa', d: 'f', vel: 2 } },
};
const MANIA = { nota: { fx: ['nota'] }, riso: { pose: 'falar', vel: 5, fx: ['riso'] }, agir: { pose: 'agir', vel: 5 }, pensar: { pose: 'pensar' }, falar: { pose: 'falar', vel: 3 }, dancar: { pose: 'dancar', vel: 3 }, festa: { pose: 'festa', vel: 1 } };
A.MANIA = MANIA;

const LADO = { l: 1, e: -1, f: 0, c: 0 };
const para = (M, de, ate) => { if (ate == null || de === ate) return ''; const dx = ate % M.W - de % M.W, dy = piso(ate / M.W) - piso(de / M.W); return Math.abs(dx) >= Math.abs(dy) ? dx > 0 ? 'l' : 'e' : dy < 0 ? 'c' : 'f'; };
A.para = para;
const olhar = (a, b) => { const dx = b.x - a.x, dy = b.y - a.y; return Math.abs(dx) >= Math.abs(dy) * .8 ? dx >= 0 ? 'l' : 'e' : dy < 0 ? 'c' : 'f'; };

A.compor = (m, o, t, V, onde) => {
  const p = o.p, M = m.mapa, v = V[p.id] || (V[p.id] = { d: 'f', hum: 0, jx: 0, jy: 0, t }), s = p.id * 37 % 101 / 7, dt = Math.max(0, Math.min(.2, t - v.t)); v.t = t;
  const R = { p, x: o.x * U, y: (o.y - .5) * U + 13, d: v.d, pose: 'andar', n: 0, hum: 0, atras: [], frente: [], mesa: [], capa: null, coberta: null, corta: null, janela: null, some: 0, corpo: 0, usos: [], deita: 0, cab: 0 };
  for (const k of m.coisas) if (k.com === p.id && B.temPorCima(k.t)) (R.porta = R.porta || []).push(k.t);
  const h = p.humor == null ? 60 : p.humor; if (h > 63) v.hum = 1; else if (h < 36) v.hum = -1; else if (h < 57 && v.hum > 0 || h > 43 && v.hum < 0) v.hum = 0; R.hum = p.emo.raiva > 52 ? -2 : v.hum;
  const em = M.objEm[p.c], D = em && J.OBJ[em.t], c = { m, p, t, s, v, M, R, em, ob: null, lado: '', sentado: 0 }, anda = !!(o.dx || o.dy), ac = p.acao;
  c.sentado = !!(em && D.em && !D.piso && !anda && (APOIO[tipoDe(em)] || D.classes.indexOf('assento') >= 0 || D.classes.indexOf('palete') >= 0 || D.classes.indexOf('cama') >= 0));
  if (ac && ac.obj) { c.ob = M.objs[ac.obj - 1] || null; if (c.ob) c.lado = para(M, p.c, c.ob.c); }
  if (anda) {
    R.d = o.dx > 0 ? 'l' : o.dx < 0 ? 'e' : o.dy < 0 ? 'c' : 'f'; v.d = R.d; R.pose = p.carrega ? 'carregar' : 'andar'; R.n = [1, 0, 2, 0][piso((o.x + o.y) * 2) & 3];
    const l = ac && ATOS[ac.id], e = l && l[Math.min(ac.i, l.length - 1)], q = typeof e === 'function' ? e(c) : e; if (q && q.leva && !p.carrega && p.idade > 3) mao(R, q.leva, c); else if (m.corpos.length && m.corpos.some(x => x.com === p.id)) { R.pose = 'carregar'; R.ergue = 1; } else if (!p.carrega && levando(m, p)) mao(R, A.prop(levando(m, p).t), c); else if (idoso(p)) mao(R, 'bengala', c);
    if (p.nec.banheiro.nivel < 14) efeito(R, 'suor', c);
  } else {
    const cv = p.conversa ? m.conversas.find(x => x.id === p.conversa) : null, l = ac && ac.fase === 'fazendo' ? ATOS[ac.id] : null;
    if (m.salvando && p.salva) { encenar(c, A.SALVO[p.salva.e](c)); if (p.salva.e === 'maca') R.some = 1; } else if (J.dormindo(p)) { deitar(c); v.sono = t; } else if (v.sono && t - v.sono < 3.4 && t >= v.sono && !cv && !p.carrega && !(ac && ac.fase === 'fazendo') && p.idade > 1) encenar(c, { pose: 'espreguicar', d: 'f' }); else if (cv && cv.quem.length > 1) conversar(c, cv, onde, dt); else if (l) { const e = l[Math.min(ac.i, l.length - 1)]; encenar(c, typeof e === 'function' ? e(c) : e); } else if (ac && ac.pausa > m.t) encenar(c, { pose: 'pensar', fx: ['pensa'] }); else parado(c);
  }
  v.jx = J.lim(v.jx, -34, 34); v.jy = J.lim(v.jy, -34, 34); if (!p.conversa) { v.jx *= Math.exp(-dt * 7); v.jy *= Math.exp(-dt * 7); if (Math.abs(v.jx) + Math.abs(v.jy) < .3) v.jx = v.jy = 0; } R.x += v.jx; R.y += v.jy;
  if (p.acao && p.acao.divide || c.em && m.junto && m.junto[c.em.id]) { const o = c.em || c.ob, par = o && m.junto && m.junto[o.id], k = par && (par === p.id || par.indexOf && par.indexOf(p.id) > 0) ? 4 : -4; R.x += k; if (R.gira) R.y += k / 2; }
  if (m.salvando && p.salva) { if (p.salva.e === 'maca') R.some = 1; if (p.salva.coberta && /segue|mao/.test(p.salva.e)) efeito(R, 'manta', c); }
  estado(c); acertar(R); return R;
};
const levando = (m, p) => { for (let i = m.coisas.length - 1; i >= 0; i--) if (m.coisas[i].com === p.id && !J.COISAS[m.coisas[i].t].veste) return m.coisas[i]; return null; };
const idoso = p => p.idade > 79 || (p.idade > 64 && (p.condicao === 'joelho' || p.condicao === 'costas'));
function acertar(R) { if (R.deita) return; const l = R.d === 'e' ? 'l' : R.d; if (!B.quadros(R.pose, l)) R.d = B.quadros(R.pose, 'f') ? 'f' : 'l'; const n = B.quadros(R.pose, R.d === 'e' ? 'l' : R.d); if (R.n >= n) R.n = 0; }
function mao(R, nome, c, alto) { R.mao = { nome, alto: alto || 0, t: c.t }; }
function efeito(R, txt, c) { const k = txt.split('@'), w = k[1] || 'cab'; if (w === 'obj' && !c.ob) return; R.frente.push({ fx: k[0], em: w, ob: c.ob, t: c.t, s: c.p.id * 13 }); }
function usar(R, ob, uso) { if (ob) R.usos.push({ ob, uso }); }

function apoiar(c, q) {
  const R = c.R, em = c.em; if (!em) return; const k = tipoDe(em), a = APOIO[k], olha = Mo.orientar(c.M)[em.c]; R.d = em.d && !Mo.giroNativo(em.t) && J.OBJ[em.t].forma === 'assento' ? em.d : a ? a.d : olha || 'f'; const topo = piso(em.c / c.M.W) * U; R.x = (em.c % c.M.W) * U + (a && a.x || 8); R.y = topo + (a ? a.y : { f: 14, l: 13, e: 13, c: 12 }[R.d]); R.sobre = 1;
  if (!a && em.t === 'sofa') R.x += R.d === 'l' ? 2 : R.d === 'e' ? -2 : 0;
  if (a && a.capa) R.capa = { ob: em, de: a.capa[0], ate: a.capa[1] }; else if (R.d === 'c') R.capa = em.t === 'cadeira' ? { ob: em, encosto: 1, pc: em.cl.indexOf('pc') >= 0 } : { ob: em, de: 4, ate: 16 }; if (a && a.janela) R.janela = { ob: em, r: a.janela };
}
function deitar(c) {
  const R = c.R, p = c.p, em = c.em, k = em && J.OBJ[em.t].em ? tipoDe(em) : '', L = LEITO[k]; R.n = piso(c.t * .5 + c.s) % 2; R.hum = 0; R.d = 'f';
  const gd = em && L && em.d && em.d !== 'f' && L.coberta && k !== 'rede' ? em.d : ''; if (gd) {
    const x0 = (em.c % c.M.W) * U, y0 = piso(em.c / c.M.W) * U, dupla = k === 'cama', h = B.altura(p, p.idade < 3 ? 'dormir' : 'dormirCama'), ini = dupla ? 5 : 0, ate = dupla ? 14 + R.n : 11 + (R.n ? 1 : 0), cy = dupla ? y0 + 3 : k === 'beliche' ? y0 - 8 : y0 + 6; R.deita = 1; R.sobre = 1; R.pose = p.idade < 3 ? 'dormir' : 'dormirCama';
    if (gd === 'c') { const b = dupla ? 9 : 13; R.gira = { a: Math.PI, x: x0 + 8, y: y0 + b - h, r: [x0 - 4, dupla ? y0 - 1 - R.n : y0 + 3, 24, dupla ? 10 + R.n : 11] }; } else { const s = gd === 'l' ? 1 : -1, bx = gd === 'l' ? x0 : x0 + 16; R.gira = { a: -s * Math.PI / 2, x: bx + s * (ini + h), y: cy, r: [gd === 'l' ? bx + ini - 2 : bx - ate, cy - 12, ate - ini + 2, 24] }; } R.x = x0 + 8 + (gd === 'l' ? 2 : gd === 'e' ? -2 : 0); R.y = y0 + 14; }
  else if (L && !(p.idade < 3 && !/berco|incubadora/.test(k) && k)) { const x0 = (em.c % c.M.W) * U, y0 = piso(em.c / c.M.W) * U; R.deita = 1; R.pose = L.pose || 'dormirCama'; R.x = x0 + 8; R.y = y0 + L.y; R.sobre = 1;
    if (p.idade < 3) { R.pose = 'dormir'; R.y = y0 + 12; } if (L.coberta) { R.coberta = { ob: em, de: L.coberta[0], ate: L.coberta[1], sobe: R.n }; R.corta = y0 + L.coberta[0]; } if (L.capa) R.capa = { ob: em, de: L.capa[0], ate: L.capa[1] }; if (L.janela) R.janela = { ob: em, r: L.janela }; }
  else if (em && !L && em.cl.indexOf('cama') >= 0) { R.deita = 1; R.pose = 'dormir'; R.x = (em.c % c.M.W) * U + 8; R.y = piso(em.c / c.M.W) * U + 16 - Math.round(J.lim(J.materia(em).alt, 0, 1) * 5); R.sobre = 1; }
  else if (em && J.OBJ[em.t].em && !L) { apoiar(c); R.pose = 'sentarPiscar'; R.n = 0; R.deita = 0; } else { R.deita = 1; R.pose = 'dormir'; if (em && L) { R.x = (em.c % c.M.W) * U + 8; R.y = piso(em.c / c.M.W) * U + Math.min(L.y, 16); R.sobre = 1; } }
  if (R.pose === 'dormir' && !(em && em.cl.indexOf('cama') >= 0) && k !== 'berco' && k !== 'incubadora' && !J.cobertorDe(c.m, p)) semCoberta(c);
  efeito(R, 'z', c);
}
function semCoberta(c) {
  const R = c.R, p = c.p, f = piso(c.t / 40 + c.s * 3); R.pose = 'dormirSem'; if (p.idade < 3) return;
  const s = f % 2 ? 1 : -1, h = B.altura(p, 'dormirLado'); R.pose = 'dormirLado'; R.gira = { a: s * Math.PI / 2, d: s > 0 ? 'e' : 'l', x: R.x - s * (h / 2 + 1), y: R.y - 5, r: [R.x - 22, R.y - 24, 44, 40], chao: 1 }; R.d = R.gira.d;
}
A.encenar = encenar; A.mao = mao; A.efeito = efeito; A.SENTA = SENTA; A.MANIA = MANIA;
function encenar(c, q) {
  const R = c.R, p = c.p; if (q.deita) { deitar(c); return; }
  if (!q) q = { pose: 'andar' }; if (q.agua) { A.naAgua(c, q); for (const f of q.fx || []) efeito(R, f, c); return; } let pose = q.pose; const n = q.corre ? [1, 0, 2, 0][piso(c.t * 9) & 3] : q.n != null ? q.n : B.POSE[pose] ? B.passo(pose, c.t, c.s, q.ritmo) : piso(c.t * (q.vel == null ? 3 : q.vel) + c.s) % 2;
  R.d = q.d === 'agua' ? agua(c) : q.d || c.lado || 'f';
  if (c.sentado) { apoiar(c, q); pose = SENTA[pose] || pose; } else if (q.senta && (p.idade < 3 || q.d || q.tapa || c.em && J.OBJ[c.em.t].em)) { pose = SENTA[pose] || pose; if (c.em && !c.sentado) { R.x = (c.em.c % c.M.W) * U + 8; R.y = piso(c.em.c / c.M.W) * U + 13; } } else if (q.senta) { pose = SENTA[pose] || pose; if (R.d === 'c') R.d = 'f'; }
  if (q.y != null && c.em) { R.y = piso(c.em.c / c.M.W) * U + q.y; R.x = (c.em.c % c.M.W) * U + (q.x == null ? 8 : q.x); R.sobre = 1; }
  if (q.perto && c.ob && !c.sentado && c.lado) { R.x += LADO[c.lado] * q.perto; if (c.lado === 'c') R.y -= q.perto; }
  if (q.vai) { R.x += q.vai[0]; R.y += q.vai[1]; R.sobre = 1; } if (q.solto) { R.deita = 1; R.hum = 0; if (c.sentado) { deitar(c); return; } }
  if (q.monta && c.ob) { R.x = (c.ob.c % c.M.W) * U + q.monta[0]; R.y = piso(c.ob.c / c.M.W) * U + q.monta[1] + n * .5; R.sobre = 1; R.capa = { ob: c.ob, de: 1, ate: 16 }; }
  R.pose = pose; R.n = n; if (pose === 'andar' && !q.corre) R.n = 0; if (/^(andar|sentar)$/.test(pose)) piscar(c);
  if (q.pula) { const f = q.lento ? (1 + Math.sin(c.t * 2.2)) / 2 : Math.abs(Math.sin(c.t * 5 + c.s)); R.corpo = -q.pula * f; } if (q.treme) R.x += Math.sin(c.t * 14) * .5;
  if (q.balanca) R.x += Math.sin(c.t * 1.8) * q.balanca; if (p.carrega) { if (q.cria) R.cria = apoiado(c, q.cria); R.bico = q.bico || ''; }
  if (q.prop) { mao(R, q.prop, c, q.alto); R.mao.resta = q.resta; const X = B.POSE[pose]; if (X) R.mao.n = X.prop ? X.prop[n] : n & 1; } if (q.reflete && c.lado === 'c') R.reflexo = c.ob; if (q.corpo) R.corpo = q.corpo;
  if (q.tapa) R.tapa = q.tapa; if (q.voa) R.voa = q.voa;
  for (const f of q.fx || []) efeito(R, f, c);
  if (q.uso && c.ob) usar(R, c.ob, q.uso); if (q.tv || q.telona) { const alvo = q.tv ? 'tv' : 'telona', sala = c.M.salaDe[p.c]; for (const x of c.M.objs) if (!x.sumiu && x.sala === sala && (alvo === 'tv' ? x.t === 'tv' : J.OBJ[x.t].tipo === 'telona')) usar(R, x, alvo); }
  if (q.pc) for (const w of c.M.viz(p.c)) { const x = c.M.objEm[w]; if (x && x.t === 'computador') { usar(R, x, q.pc); break; } }
  if (q.mesa && c.sentado) { const dl = { f: c.M.W, c: -c.M.W, l: 1, e: -1 }[R.d], x = c.M.objEm[p.c + dl], X = x && J.OBJ[x.t]; if (x && (x.t === 'mesa' || X.mesa || X.forma === 'mesa')) R.mesa.push({ nome: q.mesa, c: x.c, d: R.d, resta: q.resta }); }
}
function apoiado(c, q) { const R = c.R, W = c.M.W, o = c.ob, r = Object.assign({ n: piso(c.t * (q.vel || 2)) % 2 }, q); if (o && o.c !== c.p.c && !o.sumiu) { r.x = (o.c % W) * U + 8; r.y = piso(o.c / W) * U + 15 - Math.round(J.lim(J.materia(o).alt, 0, 1) * 6); r.cima = r.y > R.y + 2; } else { const s = c.M.livre[c.p.c + 1] ? 1 : c.M.livre[c.p.c - 1] ? -1 : 0; r.x = R.x + 13 * s; r.y = R.y + (s ? 1 : 4); if (!s) { R.y -= 4; r.cima = 1; } R.d = s > 0 ? 'l' : s ? 'e' : 'f'; } return r; }
function agua(c) { for (const w of c.M.viz(c.p.c)) if (c.M.objEm[w] && /^(mar|lago|nascente|piscina)$/.test(c.M.objEm[w].t)) { const d = para(c.M, c.p.c, w); if (d === 'l' || d === 'e') return d; } return 'l'; }
function piscar(c) { if ((c.t + c.s * 1.7) % 4.3 < .16) c.R.pose = c.R.pose === 'sentar' ? 'sentarPiscar' : 'piscar'; }

function parado(c) {
  const R = c.R, p = c.p, t = c.t + c.s * 3; R.pose = p.carrega ? 'carregar' : 'andar'; R.d = c.v.d;
  if (p.idade < 1) { R.pose = 'sentar'; R.d = 'f'; } if (c.sentado) { apoiar(c); R.pose = 'sentar'; }
  const g = !p.carrega && (p.manias || []).map(x => (J.MANIAS[x] || {}).gesto).filter(Boolean)[0];
  if (p.emo.medo > 58) { R.pose = c.sentado ? 'sentar' : 'cruzar'; R.x += Math.sin(c.t * 16) * .4; efeito(R, 'suor', c); }
  else if (p.emo.tristeza > 55 && !c.sentado && !p.carrega) R.pose = 'cabisbaixo';
  else if (g && t % 14 < 1.8) { const q = MANIA[g]; if (q.pose) { R.pose = c.sentado ? SENTA[q.pose] || 'sentar' : q.pose; R.n = piso(c.t * (q.vel || 1)) % 2; if (!B.quadros(R.pose, R.d === 'e' ? 'l' : R.d)) R.d = 'f'; } for (const f of q.fx || []) efeito(R, f, c); return; }
  else if (!c.sentado) { const q = piso(t / 4.5) % 5; if (q === 1) R.d = 'l'; else if (q === 3) R.d = 'e'; else if (R.d === 'c' || q === 4) R.d = 'f'; }
  if (A.ocio && !p.carrega && p.idade > 2 && A.ocio(c)) return;
  if (/^(andar|sentar)$/.test(R.pose)) piscar(c); if (idoso(p) && !p.carrega && !c.sentado) mao(R, 'bengala', c);
}

function conversar(c, k, onde, dt) {
  const R = c.R, p = c.p, m = c.m, v = c.v, outros = k.quem.filter(i => i !== p.id && onde[i]); if (!outros.length) { parado(c); return; }
  const lista = k.quem.filter(i => onde[i]), i0 = k.quem[0] === p.id, eu = { x: c.R.x, y: c.R.y }, alvo = i0 ? k.quem[1] : k.quem[0], q = onde[alvo] || onde[outros[0]]; if (c.sentado) { apoiar(c); eu.x = R.x; eu.y = R.y; }
  const G0 = k.gesto && GESTOS[k.gesto], G = typeof G0 === 'function' ? G0(c, k) : G0, dois = lista.length === 2, Q = J.Dialogo && J.Dialogo.foco === k.id && J.Dialogo.atual, fala = (Q ? Q.p : k.ult) === p.id; let E1 = null, junto = 0;
  const alvoXY = { x: q.x * U, y: (q.y - .5) * U + 13 };
  if (G) { E1 = i0 ? G.a : G.b; junto = G.junto; if (k.gesto === 'separar' && !i0) { junto = 19; } }
  else if (k.tipo === 'carinho') { const q = A.namoro(c, k); junto = q.junto; E1 = i0 ? q.a : q.b; }
  else if (k.tipo === 'briga') { junto = 17; E1 = A.discussao(c, k, fala, J.gente(m, alvo), i0); }
  else if (k.tipo === 'desabafo') { const dor = p.emo.tristeza > 34; if (fala || (!k.ult && i0)) E1 = dor ? { pose: 'chorar', vel: 2, fx: ['lagrima'], d: 'f' } : { pose: 'falar', vel: 2 }; else if (dois) { junto = 12; E1 = { pose: 'consolar', vel: 1.5 }; } else E1 = { pose: 'andar', n: 0 }; }
  else E1 = A.prosear(c, k, fala, J.gente(m, alvo));
  const aproxima = junto && dois && (k.tipo === 'desabafo' ? !fala && !i0 || i0 && !fala : i0) && !c.sentado; let lado = eu.x <= alvoXY.x ? -1 : 1;
  if (aproxima) { const M = c.M, livre = l => { const a = piso((alvoXY.x + l * junto) / U), b = piso((alvoXY.y - 13) / U + .5), z = b * M.W + a; return M.livre[z] || z === p.c || z === piso(q.y) * M.W + piso(q.x); }; if (!livre(lado) && livre(-lado)) lado = -lado; if (livre(lado)) { const kf = 1 - Math.exp(-dt * 7); v.jx += (alvoXY.x + lado * junto - eu.x - v.jx) * kf; v.jy += (alvoXY.y - eu.y - v.jy) * kf; } }
  const meu = { x: eu.x + v.jx, y: eu.y + v.jy }, la = { x: alvoXY.x + (q.jx || 0), y: alvoXY.y + (q.jy || 0) }; let d = lista.length > 2 && !G ? olhar(meu, lista.filter(i => i !== p.id).reduce((a, i, n, l) => ({ x: a.x + onde[i].x * U / l.length, y: a.y + ((onde[i].y - .5) * U + 13) / l.length }), { x: 0, y: 0 })) : olhar(meu, la);
  if (E1.colo) { R.some = 1; return; }
  const deitado = J.dormindo(p); R.d = E1.d || d; if (c.sentado && !deitado) { const sd = R.d; apoiar(c); const D = J.OBJ[c.em.t]; if (!R.capa && !(D.forma === 'leito') && (sd === 'l' || sd === 'e' || sd === 'f') && R.d === 'f') R.d = sd; }
  let pose = E1.pose; if ((B.POSE[pose] ? B.POSE[pose].d.indexOf('f') < 0 : /^(abracar|beijo|aperto|consolar|apontar|cruzar|cabisbaixo)$/.test(pose)) && !c.sentado) { if (R.d === 'c' || R.d === 'f') { if (pose !== 'cruzar' && pose !== 'cabisbaixo') R.d = la.x >= meu.x ? 'l' : 'e'; else if (R.d === 'c') R.d = 'f'; } }
  if (c.sentado || (E1.senta && p.idade < 13) || (p.idade < 1 && pose !== 'comer')) pose = SENTA[pose] || pose; if (p.carrega) pose = 'carregar'; R.pose = pose; R.n = E1.n != null ? E1.n : B.POSE[pose] ? B.passo(pose, c.t, G || k.tipo === 'carinho' ? 0 : c.s, E1.ritmo) : piso(c.t * (E1.vel || 2) + c.s * (G ? 0 : 1)) % 2; if (p.carrega) R.n = 0;
  if (/^(andar|sentar)$/.test(pose)) { R.n = 0; piscar(c); } if (E1.treme) R.x += Math.sin(c.t * 18 + c.s) * .6; if (E1.pula) R.corpo = -E1.pula * Math.abs(Math.sin(c.t * 5)); if (E1.foge) R.x += (la.x >= meu.x ? -1 : 1) * E1.foge; if (E1.balanca) R.x += Math.sin(c.t * 1.8) * 1.5;
  if (E1.prop && !p.carrega) mao(R, E1.prop, c); for (const f of E1.fx || []) efeito(R, f, c); if (E1.tapa) R.tapa = E1.tapa;
  if (G && G.fx && i0) R.frente.push({ fx: G.fx, em: 'par', x: (la.x - meu.x) / 2, t: c.t, s: 3 });
  if (E1.bola) { const f = (c.t * .8) % 2, z = f < 1 ? f : 2 - f; R.frente.push({ bola: 1, x: (la.x - meu.x) * z, y: -9 - Math.sin(z * 3.14) * 12 }); }
  if (E1.joga) { const f = (c.t * .9) % 1; if (f < .85) R.frente.push({ bola: 1, nome: E1.joga, x: (la.x - meu.x) * f * 1.15, y: -16 - Math.sin(f * 3.14) * 9 }); }
  v.d = R.d;
}

function estado(c) {
  const R = c.R, p = c.p, m = c.m; if (R.some) return; const k = p.corpo; if (p.ferido || p.males.some(x => /^(corte|queimadura|torcao|ralado)$/.test(x.t))) R.faixa = 1; if (k.suor > 68 && !p.fora && (c.t + c.s) % 5 < 2) efeito(R, 'suor', c); if (k.frio > 55 && !R.deita) R.x += Math.sin(c.t * 15) * .5; if (p.doente || k.febre > 42) { R.febre = 1; efeito(R, 'febre', c); if (piso(c.t / 3 + c.s) % 4 === 0 && !R.deita) R.hum = -1; }
  if (p.nec.higiene.nivel < 14 && p.idade > 2) efeito(R, 'mosca', c); if (p.doente && !R.deita && (c.t + c.s) % 9 < .5) R.frente.push({ fx: 'poeira', em: 'mao', t: c.t, s: 1 });
  if (m.tremeu && m.t - m.tremeu < 3 && !R.deita && !R.tapa && !p.fora) { R.pose = c.sentado ? 'sentarFalar' : 'susto'; R.n = piso(c.t * 6) % 2; R.d = 'f'; R.mao = null; efeito(R, 'susto', c); }
}
})(MLS);
