(function (J) {
'use strict';
J.FALTAS = {
  corta: { vale: 22, tarefa: 1, diz: 'precisava de algo que cortasse' }, cava: { vale: 22, tarefa: 1, diz: 'com a mão não dava para mexer na terra' }, prende: { vale: 24, tarefa: 1, diz: 'sem ferramenta não ia sair nada' }, fisga: { vale: 27, tarefa: 1, diz: 'sem vara não tem peixe' },
  carrega: { vale: 20, tarefa: 1, diz: 'ia precisar carregar coisas' }, limpa: { vale: 14, tarefa: 1, diz: 'ia precisar de pano e balde' }, rega: { vale: 14, tarefa: 1, diz: 'a terra ia pedir água' },
  maos: { vale: 9, protege: 1, diz: 'quis proteger as mãos' }, corpo: { vale: 24, protege: 1, diz: 'lá fora é perigoso ir de peito aberto' }, defende: { vale: 27, protege: 1, diz: 'não queria ir de mãos vazias' }, cura: { vale: 11, protege: 1, diz: 'alguém podia se machucar' }, boia: { vale: 20, protege: 1, diz: 'ali não dá pé' },
  sol: { vale: 11, diz: 'o sol estava forte' }, chuva: { vale: 17, diz: 'estava chovendo' }, aquece: { vale: 17, diz: 'ia passar frio' }, clareia: { vale: 18, diz: 'estava escuro' },
  comida: { vale: 14, diz: 'ia passar horas sem comer' }, bebida: { vale: 16, diz: 'ia ter sede no caminho' },
  molha: { vale: 40, diz: 'não ia entrar na água de roupa' }, enxuga: { vale: 22, diz: 'ia sair pingando' }, muda: { vale: 12, diz: 'queria se vestir lá mesmo' }, enxague: { vale: 14, diz: 'a água é de todo mundo' }, asseio: { vale: 11, diz: 'as mãos estavam sujas' },
  conforto: { vale: 13, diz: 'dormir de roupa apertada é ruim' }, visto: { vale: 34, diz: 'não dava para sair daquele jeito' }, avental: { vale: 9, diz: 'não queria manchar a roupa' },
};
J.PEDE = {
  horta: { cava: .7, corta: .8, maos: .6, avental: .2 }, colher: { corta: .7, carrega: .8, maos: .5 }, regar: { rega: .8 }, pescar: { fisga: 1, carrega: .4 }, buscarAgua: { carrega: .9 }, adubar: { cava: .7, maos: .8 }, plantio: { cava: 1, maos: .5 },
  limpar: { limpa: .8, maos: .4 }, lavarLouca: { avental: .4 }, lavarRoupa: { avental: .2 }, levarLixo: { maos: .5 }, esvaziarBalde: { maos: .9 }, petLimpar: { maos: .7, limpa: .4 }, cuidarBicho: { maos: .3 },
  consertar: { prende: 1, maos: .5, clareia: .5 }, desmontar: { prende: .9, maos: .6 }, montarFogo: { corta: .4, maos: .3 }, montarBacia: { prende: .5 }, montarLatrina: { cava: .8, maos: .6 }, montarCama: { prende: .3 }, remendo: { prende: 1, maos: .3 }, assento: { prende: .8, corta: .5 }, fogo: { corta: .4 },
  cozinhar: { avental: .7, corta: .5, asseio: .9 }, comer: { asseio: .7 }, lanchar: { asseio: .7 }, tratar: { asseio: .8, cura: .7 }, alimentar: { asseio: .7 }, petAlimentar: {},
  criar: { avental: .6 }, exercitar: { bebida: .5, enxuga: .35 }, jogarJunto: { bebida: .15 }, petPassear: { visto: 1 },
  banho: { enxuga: 1, muda: .5 }, lavarSe: { enxuga: .3 }, dormir: { conforto: 1 },
  explorar: { defende: 1, corpo: .9, carrega: 1, cura: .6, corta: .3, visto: 1 }, vigiar: { defende: .7, clareia: .3 },
  sairTrabalho: { visto: 1, carrega: .35, comida: .3 }, sairEscola: { visto: 1, carrega: .6, comida: .4 }, sairCompras: { visto: 1, carrega: .8 }, sairPasseio: { visto: 1 }, sairComer: { visto: 1 }, esquentar: {},
};
const nova = {
  enxada: { nome: 'enxada', um: 'uma enxada', mao: 'enxada', unico: 1, ajuda: { cava: 1, corta: .25, defende: .3 } },
  pazinha: { nome: 'pá de jardim', um: 'uma pá de jardim', mao: 'pazinha', unico: 1, ajuda: { cava: .7 } },
  tesoura: { nome: 'tesoura de poda', um: 'uma tesoura de poda', mao: 'tesoura', unico: 1, ajuda: { corta: .9 } },
  facao: { nome: 'facão', um: 'um facão', mao: 'facao', unico: 1, ajuda: { corta: 1, defende: .75 } },
  faca: { nome: 'faca', um: 'uma faca', mao: 'faca', unico: 1, ajuda: { corta: .75, defende: .55 }, feito: { de: ['metal', 'pano'], em: '', min: 22 }, saber: { base: .16, jeito: { conserto: .62, cozinha: .16, vigia: .3 }, criacao: { sitio: .3, interior: .18 }, temas: { pesca: .3, natureza: .2 } } },
  lanca: { nome: 'lança de madeira', um: 'uma lança de madeira', mao: 'lanca', ajuda: { defende: .85, fisga: .45 }, feito: { de: ['madeira', 'metal'], em: '', min: 20 }, saber: { base: .14, jeito: { conserto: .5, vigia: .45 }, criacao: { sitio: .25 }, temas: { natureza: .3, historia: .2 } } },
  caixaDeFerramentas: { nome: 'caixa de ferramentas', um: 'a caixa de ferramentas', mao: 'maleta', unico: 1, ajuda: { prende: 1, corta: .3 } },
  martelo: { nome: 'martelo', um: 'um martelo', mao: 'martelo', unico: 1, ajuda: { prende: .6, defende: .35 } },
  vara: { nome: 'vara de pesca', um: 'uma vara de pesca', mao: 'varinha', unico: 1, ajuda: { fisga: 1 }, feito: { de: ['galho', 'pano'], em: '', min: 12 }, saber: { base: .2, criacao: { litoral: .5, sitio: .4 }, temas: { pesca: .7, natureza: .3 } } },
  luvas: { nome: 'luvas', um: 'um par de luvas', mao: 'pano', veste: 1, unico: 1, ajuda: { maos: .95 } },
  chapeu: { nome: 'chapéu de palha', um: 'um chapéu de palha', mao: 'pano', veste: 1, unico: 1, ajuda: { sol: .95, chuva: .2 } },
  guardaChuva: { nome: 'guarda-chuva', um: 'um guarda-chuva', mao: 'guardaChuva', unico: 1, ajuda: { chuva: 1, sol: .5 } },
  avental: { nome: 'avental', um: 'um avental', mao: 'pano', veste: 1, unico: 1, ajuda: { avental: 1 } },
  toalha: { nome: 'toalha', um: 'uma toalha', mao: 'toalha', unico: 4, meu: 1, ajuda: { enxuga: 1 }, cobre: 1 },
  mudaDeRoupa: { nome: 'muda de roupa', um: 'uma muda de roupa', mao: 'roupa', meu: 1, unico: 9, ajuda: { muda: 1 } },
  mochilaDeMao: { nome: 'mochila', um: 'uma mochila', mao: 'mochila', veste: 1, unico: 1, bolsos: 4, ajuda: { carrega: 1 } },
  trouxa: { nome: 'trouxa de pano', um: 'uma trouxa de pano', mao: 'trouxa', veste: 1, bolsos: 2, ajuda: { carrega: .65 }, feito: { de: ['pano', 'pano'], em: '', min: 8 }, saber: { base: .6, idade: .006 } },
  sacola: { nome: 'sacola', um: 'uma sacola', mao: 'sacolaVazia', unico: 2, bolsos: 2, ajuda: { carrega: .6 } },
  cesto: { nome: 'cesto', um: 'um cesto', mao: 'cesto', unico: 1, bolsos: 2, ajuda: { carrega: .75 }, feito: { de: ['galho', 'galho'], em: '', min: 24 }, saber: { base: .08, criacao: { sitio: .4, interior: .2, litoral: .2 }, temas: { arte: .3, natureza: .3 } } },
  coleteReforcado: { nome: 'roupa reforçada', um: 'uma roupa reforçada', mao: 'colete', veste: 1, ajuda: { corpo: 1, aquece: .4 }, feito: { de: ['pano', 'pano', 'metal'], em: '', min: 34 }, saber: { base: .1, jeito: { conserto: .35, vigia: .3 }, papel: { costura: .6 }, temas: { moda: .4, arte: .15 }, idade: .004 } },
  tocha: { nome: 'tocha', um: 'uma tocha', mao: 'tocha', ajuda: { clareia: .7, aquece: .3, defende: .3 }, feito: { de: ['galho', 'pano'], em: 'esquenta', min: 4 }, saber: { base: .5, criacao: { sitio: .3 }, temas: { natureza: .3 } }, resta: 1, muda: { escuro: -62, medo: -8 }, verbo: 'acender', ger: 'segurando' },
  marmita: { nome: 'marmita', um: 'uma marmita', mao: 'marmita', ajuda: { comida: 1 }, feito: { de: ['lanche'], em: '', min: 4 }, come: 1, muda: { fome: 48 } },
  curativo: { nome: 'curativo', um: 'uns curativos', mao: 'kit', unico: 3, ajuda: { cura: 1 }, feito: { de: ['pano', 'erva'], em: '', min: 6 }, saber: { base: .15, jeito: { cura: .8 }, idade: .006 } },
  boiaDeBraco: { nome: 'boia', um: 'uma boia', mao: 'boia', unico: 2, veste: 1, ate: 11, ajuda: { boia: 1 } },
  regadorDeMao: { nome: 'regador', um: 'um regador', mao: 'regador', unico: 1, ajuda: { rega: 1 } },
  vassoura: { nome: 'vassoura', um: 'uma vassoura', mao: 'vassoura', unico: 1, ajuda: { limpa: 1 } },
};
for (const t in nova) J.COISAS[t] = Object.assign({ equipa: 1 }, nova[t]);
const ajuda = (t, a) => { if (J.COISAS[t]) J.COISAS[t].ajuda = a; };
ajuda('balde', { carrega: .55, limpa: .5, rega: .7 }); ajuda('garrafa', { rega: .3 }); ajuda('pano', { enxuga: .3, limpa: .5, maos: .3, cura: .3 }); ajuda('casaco', { aquece: 1, corpo: .3, chuva: .3 }); ajuda('cobertor', { aquece: .6 }); ajuda('lanterna', { clareia: 1 }); ajuda('lanche', { comida: .75 }); ajuda('fruta', { comida: .4, bebida: .15 }); ajuda('agua', { bebida: 1 }); ajuda('suco', { bebida: .8 }); ajuda('metal', {}); ajuda('madeira', { defende: .25 });
for (const t of ['casaco']) J.COISAS[t].veste = 1;
Object.assign(J.MATERIA_COISA, {
  enxada: { duro: .8, comprido: 1 }, pazinha: { duro: .7 }, tesoura: { duro: 1, farpa: .3 }, facao: { duro: 1, farpa: .6 }, faca: { duro: 1, farpa: .6 }, lanca: { duro: .8, farpa: .4 }, caixaDeFerramentas: { duro: .9, som: .6 }, martelo: { duro: 1, som: .7 }, vara: { duro: .4 }, luvas: { macio: .4 }, chapeu: { macio: .2 }, guardaChuva: { sombra: .5 }, avental: { macio: .3 }, toalha: { macio: .5 }, mudaDeRoupa: { macio: .4 }, mochilaDeMao: { macio: .4 }, trouxa: { macio: .4 }, sacola: {}, cesto: { duro: .3 }, coleteReforcado: { macio: .3 }, tocha: { calor: .5, luz: .6 }, marmita: {}, curativo: { macio: .3 }, boiaDeBraco: { macio: .4 }, regadorDeMao: { duro: .6, som: .3 }, vassoura: { duro: .4 },
});
Object.assign(J.MATERIA_COISA.tocha, { calor: .4 });
const poe = (classe, l) => { const S = J.SERVE[classe] || (J.SERVE[classe] = {}); S.tira = (S.tira || []).concat(l); S.guarda = S.guarda || 1; for (const t of l) (J.FONTES[t] = J.FONTES[t] || []).push(classe); };
poe('ferramentas', ['caixaDeFerramentas', 'martelo', 'enxada', 'tesoura', 'facao', 'luvas', 'vara', 'lanterna', 'metal', 'balde']);
poe('jardinagem', ['tesoura', 'pazinha', 'luvas', 'chapeu', 'cesto', 'regadorDeMao']);
poe('toalhas', ['toalha', 'boiaDeBraco']);
poe('faxina', ['vassoura', 'balde', 'pano', 'luvas']);
poe('guarda', ['toalha', 'mudaDeRoupa', 'chapeu', 'guardaChuva', 'mochilaDeMao']);
poe('louca', ['faca', 'avental', 'sacola']);
poe('kit', ['curativo']); poe('chuveiro', ['toalha']);
poe('roupa', ['toalha']);
const classe = (l, c) => { for (const t of l.split(' ')) { const o = J.OBJ[t]; if (o && o.classes.indexOf(c) < 0) o.classes = o.classes.concat(c); } };
classe('bancada caixaFerramentas estanteEstoque serra bigorna carrinhoMina', 'ferramentas');
classe('mudas vasosEmpilhados regador trator carroca bancada', 'jardinagem');
classe('toalheiro armarioVestiario bancoVestiario trocador', 'toalhas');
classe('baldeEsfregao carrinhoLimpeza tanque aspirador', 'faxina');
J.TRAJES = {
  '': { nome: 'roupa do dia', cobre: { visto: 1 }, rua: 1 },
  banho: { nome: 'roupa de banho', cobre: { molha: 1 }, pudor: .45, passa: .3, um: 'a roupa de banho' },
  toalha: { nome: 'toalha', cobre: {}, pudor: 1, passa: 1.6, um: 'a toalha' },
  pijama: { nome: 'pijama', cobre: { conforto: 1 }, pudor: .25, passa: 0, um: 'o pijama' },
};
J.SUJA_MAOS = { horta: 70, colher: 40, adubar: 95, limpar: 60, consertar: 65, desmontar: 60, montarFogo: 60, montarLatrina: 90, esvaziarBalde: 95, levarLixo: 70, petLimpar: 90, cuidarBicho: 50, petCarinho: 20, petBrincar: 25, banheiro: 60, improvisar: 80, explorar: 80, exercitar: 25, brincar: 45, brincarNo: 45, pescar: 60, criar: 40, jogarJunto: 15, cozinhar: 20, sairTrabalho: 25, sairEscola: 35, sairCompras: 25 };
})(MLS);
