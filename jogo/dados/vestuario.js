(function (J) {
'use strict';
const ler = t => { const o = {}; for (const l of t.trim().split('\n')) { const x = l.split('|').map(s => s.trim()), p = o[x[0]] = { nome: x[1], q: +x[2] }; for (const k of (x[3] || '').split(' ')) { const i = k.indexOf('='); if (i > 0) p[k.slice(0, i)] = isNaN(+k.slice(i + 1)) ? k.slice(i + 1) : +k.slice(i + 1); } } return o; };
J.PECAS = {
  c: ler(`
camiseta|a camiseta|2|esp=.5 casa=.6 lida=.4
polo|a polo|2.3|fino=.4 esp=.2
camisa|a camisa|2.9|fino=.8
regata|a regata|1|esp=.8 praia=.8 casa=.5 mostra=.3
blusinha|a blusa de alcinha|1.1|praia=.7 casa=.5 fino=.15 mostra=.3 g=a de=10
top|o top|.5|esp=1 praia=.9 mostra=.65 g=a de=18
havaiana|a camisa florida|1.6|praia=.9 fino=.1 casa=.2
baby|a camiseta curta|1.5|casa=.4 praia=.4 mostra=.2 g=a de=18
bata|a bata|2|casa=.5 praia=.4 fino=.2
tunica|a túnica|2.4|casa=.4 fino=.4
longa|a camiseta de manga longa|3.3|casa=.5 lida=.4 esp=.2
flanela|a camisa de flanela|4|lida=.7 casa=.4
moletom|o moletom|5.4|casa=.9 esp=.4 lida=.2
sueter|o suéter|5|fino=.4 casa=.5
trico|o tricô grosso|6.4|casa=.7 fino=.1
gola|a gola alta|4.6|fino=.6
termica|a blusa térmica|5.2|esp=.6 lida=.4
coleteLa|o colete de lã|4|fino=.5 casa=.3
vestido|o vestido|2.6|fino=.7 g=a
vestidoAlca|o vestido de alça|1.4|praia=.7 fino=.35 casa=.3 mostra=.25 g=a
vestidoLa|o vestido de lã|5.6|fino=.6 casa=.3 g=a
macacao|o macacão|4.4|lida=1
jardineira|a jardineira|3|lida=.6 casa=.4 praia=.1`),
  b: ler(`
calca|a calça|2.6|fino=.5 lida=.4
cargo|a calça cargo|2.8|lida=.9
short|o short|.8|esp=.6 praia=.8 casa=.7 mostra=.2
bermuda|a bermuda|1.1|praia=.7 casa=.6 esp=.3 lida=.1
esportivo|o short de treino|.6|esp=1 praia=.5 mostra=.2
capri|a calça curta|1.9|casa=.4 fino=.2 praia=.2
pantalona|a pantalona|1.9|fino=.5 casa=.4 praia=.2 g=a de=10
legging|a legging|2.4|esp=.9 casa=.5 g=a de=5
moletom|a calça de moletom|3.7|casa=1 esp=.5
veludo|a calça de veludo|4|fino=.6
termica|a calça térmica|4.8|lida=.3 esp=.4
social|a calça social|2.7|fino=1
saia|a saia|1.1|fino=.4 praia=.3 casa=.3 mostra=.15 g=a
saiaLonga|a saia longa|2.1|fino=.5 casa=.3 praia=.2 g=a
canga|a canga|.7|praia=1 mostra=.2 g=a de=18
vestido||0|`),
  p: ler(`
tenis|o tênis|1|esp=1 lida=.4 casa=.1
sapato|o sapato|1|fino=1
sapatilha|a sapatilha|.6|fino=.6 casa=.2 g=a
bota|a bota|1.7|lida=1
canoLongo|a bota de cano longo|1.9|fino=.4 lida=.3
chinelo|o chinelo|.2|praia=1 casa=.9
sandalia|a sandália|.3|praia=.6 fino=.4 casa=.3
papete|a papete|.4|praia=.6 esp=.3 lida=.1
tamanco|o tamanco|.5|fino=.2 casa=.3 g=a de=12
galocha|a galocha|1.4|lida=.9 seco=1
pantufa|a pantufa|1.5|casa=1 dentro=1
meia|a meia|.9|casa=.7 dentro=1`),
  k: ler(`
jaqueta|a jaqueta|3|fino=.1 lida=.2
puffer|a jaqueta acolchoada|4.6|
casacao|o casacão|4.8|fino=.6
cardiga|o cardigã|2.4|fino=.4 casa=.4
colete|o colete|1.4|lida=.4
quimono|o quimono|1|praia=.5 casa=.4
jaleco|o jaleco|.8|lida=.2
avental|o avental|.3|
suspensorio|o suspensório|0|
cachecol|o cachecol|1.3|`),
};
const nova = {
  cachecol: { nome: 'cachecol', um: 'um cachecol', mao: 'pano', veste: 1, unico: 3, estacao: 'frio', quente: 1.4, ajuda: { aquece: .45 }, resta: 1, meu: 1, verbo: 'enrolar no pescoço', ger: 'enrolando no pescoço', muda: { frio: -22 }, feito: { de: ['pano', 'pano'], em: '', min: 30 }, saber: { base: .1, papel: { costura: .7 }, temas: { moda: .3, arte: .2 }, idade: .008 } },
  gorro: { nome: 'gorro de lã', um: 'um gorro de lã', mao: 'pano', veste: 1, unico: 2, estacao: 'frio', quente: 1.2, ajuda: { aquece: .35 }, resta: 1, meu: 1, verbo: 'vestir', ger: 'vestindo', muda: { frio: -18 } },
  luvasDeLa: { nome: 'luvas de lã', um: 'umas luvas de lã', mao: 'pano', veste: 1, unico: 2, estacao: 'frio', quente: .8, ajuda: { aquece: .25, maos: .3 }, resta: 1, meu: 1, verbo: 'vestir', ger: 'vestindo', muda: { frio: -14 } },
  poncho: { nome: 'poncho', um: 'um poncho', mao: 'pano', veste: 1, unico: 1, estacao: 'frio', quente: 3, ajuda: { aquece: .8, chuva: .3 }, resta: 1, meu: 1, verbo: 'vestir', ger: 'vestindo', muda: { frio: -44 } },
  manta: { nome: 'manta', um: 'uma manta', mao: 'roupa', veste: 1, unico: 3, estacao: 'frio', quente: 3.6, cobre: 1, ajuda: { aquece: .7 }, resta: 1, meu: 1, verbo: 'se enrolar em', ger: 'se enrolando em', muda: { frio: -60, sossego: 3 } },
  capaDeChuva: { nome: 'capa de chuva', um: 'uma capa de chuva', mao: 'pano', veste: 1, unico: 1, quente: 1, ajuda: { chuva: .95 } },
  galochas: { nome: 'galochas', um: 'umas galochas', mao: 'pano', veste: 1, unico: 1, quente: .3, ajuda: { chuva: .35, cava: .15 } },
  oculosDeSol: { nome: 'óculos escuros', um: 'uns óculos escuros', mao: 'pano', veste: 1, unico: 1, ajuda: { sol: .4 } },
};
for (const t in nova) J.COISAS[t] = Object.assign({ equipa: 1 }, nova[t]);
Object.assign(J.COISAS.casaco, { quente: 3.8, unico: 3, estacao: 'frio' }); Object.assign(J.COISAS.cobertor, { quente: 2.6 }); J.COISAS.coleteReforcado.quente = 1.8;
Object.assign(J.MATERIA_COISA, { cachecol: { macio: .7, comprido: 1 }, gorro: { macio: .6 }, luvasDeLa: { macio: .5 }, poncho: { macio: .7, plano: .7 }, manta: { macio: .9, plano: 1, comprido: 1 }, capaDeChuva: { plano: .6 }, galochas: { duro: .2 }, oculosDeSol: { duro: .3 } });
const poe = (classe, l) => { const S = J.SERVE[classe]; S.tira = (S.tira || []).concat(l); for (const t of l) (J.FONTES[t] = J.FONTES[t] || []).push(classe); };
poe('guarda', ['cachecol', 'gorro', 'luvasDeLa', 'poncho', 'manta', 'capaDeChuva', 'galochas', 'oculosDeSol']); poe('jardinagem', ['galochas']); poe('ferramentas', ['capaDeChuva']);
J.FUNDO = { porao: 9, deposito: 7, almoxarifado: 6, arquivo: 4, lavanderia: 3, garagem: 2 };
J.PEDE_ROUPA = {
  sala: { salaReuniao: { fino: .6 }, capela: { fino: .6 }, templo: { fino: .6 }, velorioSala: { fino: .8 }, salaoNobre: { fino: .8 }, auditorio: { fino: .4 }, teatro: { fino: .4 }, recepcao: { fino: .3 }, saguao: { fino: .3 }, restaurante: { fino: .4 }, vagaoRestaurante: { fino: .3 }, salaoFestas: { fino: .7 }, boate: { fino: .4 }, academia: { esp: .7 }, salaMusculacao: { esp: .8 }, estudioDanca: { esp: .8 }, ringue: { esp: .9 }, quadra: { esp: .8 }, campoFutebol: { esp: .9 }, piscina: { praia: 1 }, praia: { praia: 1 }, areia: { praia: .9 }, coqueiral: { praia: .7 }, solario: { praia: .9 }, termas: { praia: .9 }, rio: { praia: .7 }, conves: { praia: .5 }, sauna: { praia: .7 }, patio: { praia: .3, casa: .3 }, jardim: { praia: .3, casa: .3 }, churrasco: { praia: .4, casa: .5 }, varanda: { casa: .6 }, quarto: { casa: .8 }, quartoCrianca: { casa: .8 }, quartoHotel: { casa: .8 }, dormitorio: { casa: .7 }, sala: { casa: .5 }, fazenda: { lida: .5 }, celeiro: { lida: .6 }, mecanica: { lida: .7 }, mina: { lida: .8 }, oficina: { lida: .6 } },
  acao: { exercitar: { esp: 1 }, jogarJunto: { esp: .9 }, petPassear: { esp: .4 }, horta: { lida: 1 }, consertar: { lida: .8 }, desmontar: { lida: .8 }, adubar: { lida: 1 }, limpar: { lida: .4, casa: .4 }, buscarAgua: { lida: .4 }, colher: { lida: .5 }, pescar: { praia: .5, lida: .3 }, explorar: { lida: .8 }, sairTrabalho: { fino: .7 }, sairEscola: { fino: .25 }, sairCompras: { fino: .15 }, sairComer: { fino: .6 }, sairPasseio: { fino: .2, esp: .2 }, velar: { fino: .8 }, verTV: { casa: .5 }, cochilar: { casa: .6 }, brincarNo: { esp: .5 }, nadar: { praia: 1 } },
};
J.POR_QUE_TROCA = { calor: 'estava derretendo de calor', frio: 'estava com frio', chuva: 'não queria se molhar', esp: 'ia se mexer bastante', lida: 'não queria estragar roupa boa', fino: 'a ocasião pedia', casa: 'queria ficar à vontade', praia: 'o dia pedia água e sol', sol: 'o sol estava forte', serio: 'ali não dava para ficar daquele jeito', gosto: 'enjoou do que estava vestindo' };
})(MLS);
