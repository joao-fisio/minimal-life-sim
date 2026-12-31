(function (J) {
'use strict';
J.SENSA = {
  dor: { nome: 'dor', diz: 'estava com dor', peso: .95, freia: .22, ve: 38 }, febre: { nome: 'febre', diz: 'ardia em febre', peso: .9, freia: .3, ve: 25 }, enjoo: { nome: 'enjoo', diz: 'estava com o estômago embrulhado', peso: .85, freia: .2, ve: 34 },
  coceira: { nome: 'alergia', diz: 'não parava de espirrar', peso: .6, freia: .08, ve: 20 }, suor: { nome: 'suor', diz: 'estava com o corpo suado', peso: .5, freia: 0, ve: 200 },
  frio: { nome: 'frio', diz: 'estava com frio', peso: .8, freia: 0, ve: 30 }, calor: { nome: 'calor', diz: 'não aguentava o calor', peso: .7, freia: .1, ve: 45 }, escuro: { nome: 'escuro', diz: 'não enxergava nada', peso: .6, freia: 0, ve: 200 },
};
J.MALES = {
  cabeca: { nome: 'dor de cabeça', da: { dor: 1 }, dura: [150, 620], forca: [34, 72], risco: (m, p) => .0012 + (p.nec.sede.nivel < 26 ? .03 : 0) + (p.nec.energia.nivel < 22 ? .02 : 0) + (p.estresse > 65 ? .02 : 0) + (p.condicao === 'enxaqueca' ? .012 : 0) + (p.condicao === 'pressao' ? .004 : 0) },
  costas: { nome: 'dor nas costas', da: { dor: .9 }, dura: [400, 2400], forca: [28, 64], risco: (m, p) => (p.condicao === 'costas' ? .007 : .0004) + (p.condicao === 'joelho' ? .004 : 0) + (p.idade > 55 ? .002 : 0) + p.falta.cama * .00012 + Math.max(0, p.corpo.suor - 50) * .0002 },
  resfriado: { nome: 'resfriado', da: { febre: .5, dor: .45, coceira: .5 }, dura: [2400, 5600], forca: [40, 78], cura: 5, pega: .05, risco: (m, p) => .0003 + (p.corpo.frio > 45 ? .006 : 0) + (p.nec.energia.nivel < 15 ? .002 : 0) },
  garganta: { nome: 'infecção na garganta', da: { dor: .8, febre: .6 }, dura: [4300, 8600], forca: [48, 84], cura: 9, pega: .012, risco: (m, p) => .00022 + (p.saude < 60 ? .0006 : 0) },
  estomago: { nome: 'dor de barriga', da: { enjoo: 1, dor: .4 }, dura: [240, 1300], forca: [36, 80], risco: (m, p) => .0003 + (p.comeu && m.t - p.comeu < 240 ? .0004 * Math.max(0, p.comeuSujo || 0) : 0) },
  alergia: { nome: 'crise de alergia', da: { coceira: 1 }, dura: [120, 700], forca: [30, 70], risco: (m, p) => { const s = J.sala(m, p), x = s ? m.sujeira[s.id] || 0 : 0; return (p.condicao === 'alergia' || p.condicao === 'asma' ? .006 : .0003) * (1 + x * .05); } },
};

J.COISAS = {
  resto: { nome: 'resto de comida', um: 'um resto de comida', lixo: 1, mao: 'lata' }, copo: { nome: 'copo', um: 'um copo', recipiente: 1, suja: 1, mao: 'copo' }, prato: { nome: 'prato', um: 'um prato', prato: 1, suja: 1, mao: 'prato' }, garrafa: { nome: 'garrafa', um: 'uma garrafa', recipiente: 3, mao: 'garrafa' }, casca: { nome: 'casca de coco', um: 'uma casca de coco', recipiente: 1, mao: 'coco' }, balde: { nome: 'balde', um: 'um balde', recipiente: 5, mao: 'balde', custo: 5 },
  agua: { nome: 'água', um: 'água', liquido: 1, vai: 'recipiente', muda: { sede: 60, calor: -14 }, feito: { de: ['@recipiente'], em: 'enche', min: 1 }, mao: 'copo' },
  cha: { nome: 'chá', um: 'um chá', liquido: 1, vai: 'recipiente', muda: { dor: -18, enjoo: -42, frio: -26, sossego: 12, sede: 34 }, dura: 200, feito: { de: ['erva', 'agua'], em: 'esquenta', min: 6 }, saber: { base: .35, criacao: { sitio: .5, interior: .35 }, jeito: { cura: .3, cozinha: .3 }, idade: .008 }, mao: 'caneca' },
  sopa: { nome: 'sopa quente', um: 'uma sopa quente', liquido: 1, vai: 'recipiente', muda: { fome: 46, frio: -34, sede: 14, febre: -6, enjoo: -10 }, dura: 160, feito: { de: ['lanche', 'agua'], em: 'esquenta', min: 14 }, saber: { base: .4, jeito: { cozinha: .5 }, idade: .006 }, mao: 'caneca' },
  suco: { nome: 'suco', um: 'um suco', liquido: 1, vai: 'recipiente', muda: { sede: 56, fome: 12, calor: -18, alegria: 5 }, feito: { de: ['fruta', 'agua'], em: '', min: 4 }, saber: { base: .7 }, mao: 'copo' },
  remedio: { nome: 'remédio', um: 'um remédio', muda: { dor: -64, febre: -60, enjoo: -30, coceira: -62 }, dura: 480, desce: 1, doses: 10, trata: 1, rua: 1, meu: 1, saber: { base: 1 }, mao: 'remedio' },
  erva: { nome: 'erva', um: 'umas ervas', muda: {}, mao: 'flor' },
  pano: { nome: 'pano', um: 'um pano', verbo: 'se enxugar com', ger: 'se enxugando com', cobre: 1, muda: { suor: -46 }, mao: 'pano', doses: 9 },
  compressa: { nome: 'compressa fria', um: 'uma compressa fria', verbo: 'pôr', ger: 'com', muda: { febre: -34, dor: -16, calor: -36 }, dura: 90, feito: { de: ['pano', 'agua'], em: '', min: 2 }, saber: { base: .3, jeito: { cura: .6 }, idade: .008 }, mao: 'pano' },
  cobertor: { nome: 'cobertor', um: 'um cobertor', verbo: 'se enrolar em', ger: 'se enrolando em', cobre: 1, muda: { frio: -72, sossego: 3 }, resta: 1, meu: 1, mao: 'roupa' }, casaco: { nome: 'casaco', um: 'um casaco', verbo: 'vestir', ger: 'vestindo', cobre: 1, muda: { frio: -52 }, resta: 1, meu: 1, mao: 'roupa' }, leque: { nome: 'leque', um: 'um leque', verbo: 'se abanar com', ger: 'se abanando com', muda: { calor: -34 }, resta: 1, mao: 'pano' },
  lanterna: { nome: 'lanterna', um: 'uma lanterna', verbo: 'acender', ger: 'acendendo', muda: { escuro: -80, medo: -14 }, resta: 1, mao: 'lanterna' },
  lanche: { nome: 'lanche', um: 'um lanche', muda: { fome: 44 }, come: 1, rua: 1, mao: 'pao' }, fruta: { nome: 'fruta', um: 'uma fruta', muda: { fome: 22, sede: 12 }, come: .4, mao: 'fruta' }, comida: { nome: 'comida da geladeira', um: 'comida', mao: 'lata' }, refeicao: { nome: 'prato de comida quente', um: 'um prato de comida', vai: 'prato', come: 1, muda: { fome: 74, alegria: 5, frio: -8 }, feito: { de: ['@prato', 'comida'], em: 'aquece', min: 5 }, mao: 'prato' }, refeicaoFria: { nome: 'prato de comida fria', um: 'um prato de comida fria', vai: 'prato', come: 1, muda: { fome: 58 }, feito: { de: ['@prato', 'comida'], em: '', min: 2 }, mao: 'prato' }, doce: { nome: 'doce', um: 'um doce', muda: { fome: 16, alegria: 9, tristeza: -9 }, come: .3, rua: 1, mao: 'barra' },
  flor: { nome: 'flor', um: 'uma flor', verbo: 'sentir o perfume de', ger: 'sentindo o perfume de', muda: { alegria: 10, tristeza: -12, afeto: 14 }, presente: 1, mao: 'flor' }, livro: { nome: 'livro', um: 'um livro', verbo: 'ler', ger: 'lendo', muda: { lazer: 24, sossego: 8 }, dura: 0, doses: 99, uso: [25, 50], mao: 'livro' }, brinquedo: { nome: 'brinquedo', um: 'um brinquedo', verbo: 'brincar com', ger: 'brincando com', muda: { lazer: 30, alegria: 6 }, doses: 99, uso: [12, 25], ate: 10, mao: 'brinquedo' },
};
J.SERVE = {
  despensa: { tira: ['lanche', 'garrafa', 'doce', 'comida'], guarda: 1 }, pia: { tira: ['copo', 'pano'], enche: 1, lava: 1 }, lavaLouca: { lava: 1 }, bebida: { enche: 1, tira: ['copo'] }, nascente: { enche: 1, lava: 1 }, chuveiro: { enche: 1 }, fogao: { esquenta: 1, aquece: 1 }, aquece: { aquece: 1, esquenta: 1 }, cafeteira: { esquenta: 1, tira: ['copo'] }, calor: { esquenta: 1, aquece: 1 },
  louca: { tira: ['prato', 'copo', 'garrafa'], guarda: 1 }, kit: { tira: ['remedio', 'pano', 'lanterna'], guarda: 1 }, guarda: { tira: ['cobertor', 'casaco', 'pano', 'lanterna', 'leque', 'remedio'], guarda: 1 }, cama: { tira: ['cobertor'] }, estante: { tira: ['livro'], guarda: 1 }, roupa: { tira: ['pano', 'casaco'] },
  canteiro: { tira: ['erva', 'flor'] }, planta: { tira: ['erva', 'flor'] }, colheita: { tira: ['fruta', 'casca', 'erva'] }, brinquedo: { tira: ['brinquedo'] }, energia: { tira: ['lanterna'] }, loja: { tira: ['lanche', 'garrafa', 'doce', 'lanterna', 'pano', 'copo'], guarda: 1 }, lixo: { guarda: .5 },
};
J.SENTE_AO = {
  banho: { suor: -100, calor: -60, dor: -10 }, lavarSe: { suor: -46, calor: -26 }, nadar: { suor: -74, calor: -86 }, refrescar: { calor: -76, suor: -20 }, esquentar: { frio: -90, dor: -6 }, descansar: { dor: -14, enjoo: -8, febre: -4 }, cochilar: { dor: -22, enjoo: -20, febre: -8 }, dormir: { dor: -20, enjoo: -24, febre: -8 }, cafe: { frio: -22 }, comer: { frio: -10 }, beber: { calor: -12 }, ficarSo: { dor: -8 }, montarFogo: { frio: -20 },
};
J.FONTES = {}; for (const c in J.SERVE) for (const t of J.SERVE[c].tira || []) (J.FONTES[t] = J.FONTES[t] || []).push(c);
})(MLS);
