(function (J) {
'use strict';
J.MATERIAIS = [{ nome: 'Original' }, { nome: 'Madeira clara', h: .095, s: .5, l: 1.28 }, { nome: 'Madeira escura', h: .06, s: .42, l: .62 }, { nome: 'Madeira branca', h: .1, s: .22, l: 1.95 }, { nome: 'Bambu', h: .14, s: .5, l: 1.35 }, { nome: 'Metal', h: .56, s: .08, l: 1.3 }, { nome: 'Ferro', h: .6, s: .1, l: .6 }, { nome: 'Pedra', h: .09, s: .06, l: 1.2 }, { nome: 'Latão', h: .12, s: .68, l: 1.2 }, { nome: 'Plástico', h: .57, s: .6, l: 1.25 }];
J.CORES = [{ nome: 'Original' }, { nome: 'Vermelho', h: 0, s: .62 }, { nome: 'Laranja', h: .07, s: .75 }, { nome: 'Amarelo', h: .125, s: .8 }, { nome: 'Verde', h: .36, s: .42 }, { nome: 'Verde-água', h: .47, s: .42 }, { nome: 'Azul', h: .58, s: .5 }, { nome: 'Anil', h: .66, s: .42 }, { nome: 'Roxo', h: .77, s: .4 }, { nome: 'Rosa', h: .93, s: .58 }, { nome: 'Vinho', h: .96, s: .45, l: .72 }, { nome: 'Branco', h: .1, s: .08, l: 1.6 }, { nome: 'Cinza', h: .58, s: .06 }, { nome: 'Preto', h: .7, s: .08, l: .45 }];
J.ESTADOS = [{ nome: 'Novo' }, { nome: 'Usado', s: .82, l: .95 }, { nome: 'Velho', s: .55, l: .82, gasto: 1 }];
const M = (a, n) => ((a % n) + n) % n;
J.ESTAMPAS = [{ nome: 'Lisa' }, { nome: 'Listras', em: x => M(x, 4) < 2 ? 1 : 0 }, { nome: 'Faixas', em: (x, y) => M(y, 5) < 2 ? 2 : 0 }, { nome: 'Xadrez', em: (x, y) => (M(x, 4) < 2) === (M(y, 4) < 2) ? 2 : 0 }, { nome: 'Bolinhas', em: (x, y) => M(x + (M(y, 6) < 3 ? 0 : 2), 4) === 1 && M(y, 3) === 1 ? 1 : 0 }, { nome: 'Flores', em: (x, y) => { const a = M(x, 6), b = M(y, 6); return a === 2 && b === 2 ? 2 : (a === 2 && (b === 1 || b === 3)) || (b === 2 && (a === 1 || a === 3)) ? 1 : 0; } }, { nome: 'Zigue-zague', em: (x, y) => M(y + Math.abs(M(x, 6) - 3), 5) === 0 ? 1 : 0 }, { nome: 'Losangos', em: (x, y) => M(x + y, 6) === 0 || M(x - y, 6) === 0 ? 2 : 0 }, { nome: 'Remendos', em: (x, y) => { const k = M((Math.floor(x / 5) * 7 + Math.floor(y / 5) * 13), 5); return k === 1 ? 1 : k === 3 ? 2 : 0; } }, { nome: 'Pintas', em: (x, y) => M(x * 7 + y * 13 + (x * y | 0), 11) === 0 ? 2 : 0 }];

const L = {
casa: ['Casa', `
guardaRoupa|guarda-roupa|armario:portas|#a96e42|guarda|alt=28
comoda|cômoda|bau:gavetas|#a96e42|guarda|
criadoMudo|criado-mudo|bau:gaveta|#a96e42|guarda|
penteadeira|penteadeira|mesa:espelho|#b0743f|espelho|
espelho|espelho de pé|poste:espelho|#a96e42|espelho|
cabideiro|cabideiro|poste:cabide|#8a5632|guarda|
bau|baú|bau:bau|#a96e42|guarda assento|em
poltrona|poltrona|assento:poltrona|#4f86a8|assento|em sono=.7
pufe|pufe|assento:pufe|#d98a3c|assento|em cad
banquinho|banquinho|assento:banco|#b67a45|assento|em cad
cadeiraBalanco|cadeira de balanço|assento:balanco|#8a5632|assento|em sono=.67
rede|rede|leito:rede|#d96b5a|palete assento|em sono=.87
colchao|colchão no chão|leito:colchao|#7fa6d8|palete|em sono=.85
beliche|beliche|leito:beliche|#a96e42|cama|em sono=.95
berco|berço|leito:berco|#f1e7d4|bercinho|em ate=4 sono=1
lareira|lareira|fogo:lareira|#a9604a|calor olhar|
aquecedor|aquecedor|fogo:aquecedor|#e6ebee|calor|pinta
ventilador|ventilador|poste:ventilador|#dfe6ea|brisa|pinta
abajur|abajur|poste:abajur|#f2d06b||
luminaria|luminária de pé|poste:luminaria|#f0d9b8||
vitrola|vitrola|aparelho:vitrola|#a96e42|som|
telefone|telefone|aparelho:telefone|#d9483b|telefone|
relogioPendulo|relógio de pêndulo|armario:relogio|#7d4e2a|olhar|alt=28
escrivaninha|escrivaninha|mesa:papeis|#b0743f|estudo|mesa
tabuaPassar|tábua de passar|mesa:ferro|#8fb3c4|roupa|
porquinho|cofrinho|aparelho:cofrinho|#e88fa6||
`],
cozinha: ['Comida', `
fogaoLenha|fogão a lenha|fogo:lenha|#a9604a|fogao calor|
fornoPizza|forno de barro|fogo:forno|#c98d6a|fogao calor|
churrasqueira|churrasqueira|fogo:churrasqueira|#4a5058|fogao|
microondas|micro-ondas|mesa:micro|#c78a52|aquece|tomada
armarioCozinha|armário de cozinha|armario:loucas|#c78a52|louca|alt=26
lavaLoucas|lava-louças|bau:lavadora|#dfe5e7|lavaLouca|tomada pinta
escorredor|escorredor de louça|mesa:loucas|#b3b6bd|louca|
cafeteira|cafeteira|mesa:cafe|#c78a52|cafeteira|
freezer|freezer|bau:freezer|#eef3f4|despensa|pinta
geladeiraVidro|geladeira de bebidas|armario:bebidas|#4d7dbb|despensa bebida|alt=28
maquinaRefri|máquina de bebidas|armario:refri|#d9483b|bebida|alt=28
maquinaDoces|máquina de doces|armario:doces|#3f6fb0|despensa|alt=28
adega|adega|armario:garrafas|#7d4e2a|olhar|alt=26
cristaleira|cristaleira|armario:loucas|#a96e42|louca|alt=26
mesaPosta|mesa posta|mesa:posta|#c78a52||mesa
fruteira|fruteira|mesa:frutas|#c78a52|despensa|
cestoPao|cesto de pães|monte:paes|#c99657|despensa|
barracaFrutas|barraca de frutas|monte:feira|#5b9a6f|despensa|
pipoqueira|carrinho de pipoca|veiculo:pipoca|#d9483b|despensa|
filtro|filtro de barro|agua:filtro|#b8683c|bebida|
bebedouro|bebedouro|agua:bebedouro|#c3cdd0|bebida|pinta
lixeira|lixeira|bau:lixeira|#5b9a6f|lixo|
`],
banho: ['Banho e limpeza', `
banheira|banheira|agua:banheira|#eef4f6|chuveiro|em pinta
tanque|tanque|agua:tanque|#c3cdd0|pia|
lavadora|máquina de lavar|bau:lavadora|#eef3f4|lavadora|pinta
cestoRoupa|cesto de roupa|bau:cesto|#c99657||
varalChao|varal de chão|poste:varal|#c3cdd0||
banheiroQuimico|banheiro químico|armario:quimico|#3f8fc4|vaso|em alt=30
penico|penico|bau:penico|#f6fafb|vaso|em pinta
trocador|trocador|mesa:trocador|#f1e7d4||
baldeEsfregao|balde e esfregão|bau:balde|#e0ad3a||
`],
escola: ['Escola e escritório', `
carteira|carteira escolar|mesa:carteira|#d19a62|estudo|mesa
quadroNegro|quadro-negro|armario:lousa|#2f5c4a|estudo|alt=22
globo|globo terrestre|aparelho:globo|#3f8fd6|olhar|
microscopio|microscópio|aparelho:microscopio|#39454f|estudo olhar|
bancadaLab|bancada de laboratório|mesa:frascos|#dfe5e7|estudo|mesa
mural|mural|poste:mural|#c98d56|olhar|
armarioAco|armário de aço|armario:aco|#8b9aa1|guarda|alt=27 pinta
arquivo|arquivo|bau:arquivo|#8b9aa1|guarda|pinta
impressora|impressora|aparelho:impressora|#dfe5e7||pinta
servidor|torre de computadores|armario:luzes|#2f3b45||alt=28
cofre|cofre|bau:cofre|#59666e|guarda|
estanteBaixa|estante baixa|bau:livros|#95612f|estante|
mesaReuniao|mesa de reunião|mesa:papeis|#95612f||mesa
`],
hospital: ['Hospital', `
maca|maca|leito:maca|#8fc9b2|cama|em sono=.88
soro|suporte de soro|poste:soro|#c3cdd0||
cadeiraRodas|cadeira de rodas|assento:rodas|#4a5a68|assento|em
armarioRemedio|armário de remédios|armario:frascos|#dfe5e7|kit|alt=26
incubadora|incubadora|leito:incubadora|#cfe6ef|bercinho|em ate=1 sono=1
balanca|balança|poste:balanca|#dfe5e7||
biombo|biombo|cerca:biombo|#8fc9b2||
`],
rua: ['Rua e praça', `
bancoPraca|banco de praça|assento:praca|#9a6a3f|assento|em sono=.67
posteLuz|poste de luz|poste:rua|#39454f||
semaforo|semáforo|poste:semaforo|#39454f||
placa|placa|poste:placa|#3f6fb0||
hidrante|hidrante|bau:hidrante|#d9483b||
caixaCorreio|caixa de correio|bau:correio|#e0ad3a||
orelhao|telefone público|armario:orelhao|#3f8fd6|telefone|alt=28
bancaJornal|banca de jornal|armario:jornal|#4fa57a|estante|alt=26
fonte|chafariz|agua:fonte|#b3b6bd|olhar bebida|
estatua|estátua|poste:estatua|#a9acb5|olhar|
cone|cone|bau:cone|#f08a3c||
carro|carro|veiculo:carro|#4d7dbb|assento|em sono=.65
moto|moto|veiculo:moto|#d9483b||
bicicleta|bicicleta|veiculo:bicicleta|#3f9a6b|exercicio|
faixa|faixa de pedestre|piso:faixa|#f1f1ec||piso
bueiro|bueiro|piso:bueiro|#59666e||piso
trilho|trilho de trem|piso:trilho|#8b9aa1||piso
`],
lazer: ['Lazer e esporte', `
sinuca|mesa de sinuca|esporte:sinuca|#2f8a5a|jogo|
pebolim|pebolim|esporte:pebolim|#3f8f4c|jogo|
pinguePongue|mesa de pingue-pongue|esporte:pingue|#2f6fa8|jogo|
fliperama|fliperama|armario:fliper|#6b4fa0|jogo|alt=27
xadrez|mesa de xadrez|mesa:xadrez|#b0743f|jogo|mesa
alvo|alvo de dardos|poste:alvo|#d9483b|jogo|
esteira|esteira de corrida|esporte:esteira|#39454f|exercicio|em
bicicletaErg|bicicleta ergométrica|esporte:ergo|#d9483b|exercicio|
halteres|suporte de halteres|esporte:halteres|#59666e|exercicio|
sacoPancada|saco de pancada|esporte:saco|#a9403a|exercicio|
barra|barra fixa|esporte:barra|#8b9aa1|exercicio|
cestaBasquete|cesta de basquete|poste:cesta|#f08a3c|exercicio|
trave|trave de gol|esporte:trave|#f1f1ec|exercicio|
telaCinema|tela de cinema|armario:telona|#dfe9ee||alt=28
poltronaCinema|poltrona de cinema|assento:cinema|#a9403a|assento plateia|em sono=.68
piscina|piscina|agua:piscina|#4fb4dc|nadar|em agua
`],
arte: ['Música e arte', `
piano|piano|musica:piano|#3a2a26|instrumento|
bateria|bateria|musica:bateria|#d9483b|instrumento|
tambor|tambor|musica:tambor|#c98d3f|instrumento|
microfone|microfone|poste:microfone|#39454f|instrumento|
cavalete|cavalete de pintura|poste:cavalete|#b0743f|arte|
torno|torno de cerâmica|aparelho:ceramica|#b8683c|arte|
maquinaCostura|máquina de costura|aparelho:costura|#2b2f38|arte roupa|
tear|tear|esporte:tear|#a96e42|arte|
manequim|manequim|poste:manequim|#e3c9a8||
camera|câmera antiga|poste:camera|#59453a|arte|
`],
fe: ['Fé e silêncio', `
altar|altar|mesa:altar|#c9b38c|oracao|
velas|velas|poste:velas|#f3ead6|oracao olhar|
bancoIgreja|banco comprido|assento:igreja|#8a5632|assento oracao|em
sino|sino|poste:sino|#e0ad3a|olhar|
almofadaMeditar|almofada de meditação|piso:almofada|#8d6ad0|oracao|piso em
`],
fazenda: ['Fazenda', `
feno|fardo de feno|monte:feno|#dcb74f|palete assento|em sono=.74
sacos|sacos de mantimento|monte:sacos|#cbb489|despensa|
barril|barril|bau:barril|#a96e42||
cocho|cocho|agua:cocho|#8a5632|bicho|
poco|poço|agua:poco|#8d8f98|nascente pia|
galinheiro|galinheiro|bicho:galinheiro|#b5583f|bicho galinha|
casinhaCao|casinha de cachorro|bicho:cao|#b5583f|bicho|
colmeia|colmeia|bicho:colmeia|#e0ad3a|bicho|
espantalho|espantalho|poste:espantalho|#c98d3f|olhar|
carroca|carroça|veiculo:carroca|#a96e42||
trator|trator|veiculo:trator|#4f9a48|assento|em
silo|silo|armario:silo|#a9b6bc|despensa|alt=30
milho|pé de milho|verde:milho|#6ea650|colheita|
abobora|aboboreira|verde:abobora|#f08a3c|colheita|
macieira|macieira|verde:macieira|#4f9a48|colheita|
bananeira|bananeira|verde:bananeira|#6ab04c|colheita|
`],
natureza: ['Natureza', `
pinheiro|pinheiro|verde:pinheiro|#3b7a4a||
ipe|ipê florido|verde:ipe|#f2b632|olhar|
cacto|cacto|verde:cacto|#5b9a58||
flores|canteiro de flores|verde:flores|#e88fa6|planta olhar|
samambaia|samambaia|verde:samambaia|#4fa556|planta|
bambuzal|bambuzal|verde:bambu|#8fb84a||
cogumelos|cogumelos|verde:cogumelos|#d9483b||
toco|toco de árvore|assento:toco|#9a6a3f|assento|em cad
lago|lago|agua:lago|#3f8fc4|nascente olhar|agua
cachoeira|cachoeira|agua:cachoeira|#5fb4dc|nascente chuveiro|em
folhasSecas|folhas secas|piso:folhas|#c98d3f||piso
poca|poça d'água|piso:poca|#6fbbe2||piso
petalas|pétalas|piso:petalas|#f49ac1||piso
`],
acampamento: ['Praia e acampamento', `
barraca|barraca|leito:barraca|#e0863c|palete|em sono=.86
sacoDormir|saco de dormir|leito:saco|#4d7dbb|palete|em sono=.8
fogueira|fogueira|fogo:fogueira|#8a5632|fogao calor olhar|
lampiao|lampião|bau:lampiao|#d9483b||
mochila|mochila|bau:mochila|#5b9a6f|guarda|
cadeiraPraia|cadeira de praia|assento:praia|#3f9ac9|assento|em sono=.67
guardaSol|guarda-sol|poste:guardasol|#e8503a||
prancha|prancha|poste:prancha|#f2d06b|exercicio|
canoa|canoa|veiculo:canoa|#a96e42|assento|em sono=.64
castelo|castelo de areia|brinca:castelo|#e2c988|brinquedo|
redeVolei|rede de vôlei|cerca:rede|#f1f1ec|jogo|
leme|leme de barco|poste:leme|#a96e42|olhar brinquedo|
`],
oficina: ['Oficina e indústria', `
bancada|bancada de ferramentas|mesa:ferramentas|#a96e42|arte|
bigorna|bigorna|aparelho:bigorna|#59666e|arte|
forja|forja|fogo:forja|#6b5a58|calor|
serra|serra de bancada|mesa:serra|#8b9aa1|arte|
gerador|gerador|bau:gerador|#e0ad3a|energia|
painel|painel elétrico|armario:painel|#8b9aa1|energia|alt=24
escada|escada|poste:escada|#c99657||
pneus|pneus|monte:pneus|#33363d||
tijolos|tijolos|monte:tijolos|#b5583f||
lenha|pilha de lenha|monte:lenha|#a97348||
tamborOleo|tambor de óleo|bau:tambor|#3f6fb0||
caixas|caixas de papelão|monte:caixas|#c99657|guarda|
entulho|entulho|monte:entulho|#a9a59c||
`],
loja: ['Loja e mercado', `
prateleiraRoupas|prateleira de roupas|armario:roupas|#c9b38c|guarda|alt=26
arara|arara de roupas|poste:arara|#8b9aa1|guarda|
vitrine|vitrine|armario:vitrine|#7f8d95|olhar|alt=22
carrinhoMercado|carrinho de mercado|veiculo:carrinho|#c3cdd0||
cestoPromo|cesto de ofertas|bau:promo|#e8503a|despensa|
sorveteria|freezer de sorvete|bau:sorvete|#f49ac1|despensa|
mala|mala de viagem|bau:mala|#8a5632|guarda|
`],
criancas: ['Crianças', `
escorregador|escorregador|brinca:escorregador|#e8503a|brinquedo|
balanco|balanço|brinca:balanco|#3f8fd6|brinquedo|em
gangorra|gangorra|brinca:gangorra|#f2b632|brinquedo|
caixaAreia|caixa de areia|brinca:areia|#e2c988|brinquedo|em
cavalinho|cavalinho de balanço|brinca:cavalinho|#c98d56|brinquedo|em
casinha|casinha de brinquedo|brinca:casinha|#e88fa6|brinquedo|
blocosMontar|blocos de montar|brinca:blocos|#e8503a|brinquedo|
trenzinho|trenzinho|brinca:trem|#d9483b|brinquedo|
urso|urso de pelúcia|brinca:urso|#a96e42|brinquedo|
amarelinha|amarelinha|piso:amarelinha|#fff2d8|brinquedo|piso em
`],
bichos: ['Bichos', `
aquario|aquário|bicho:aquario|#4fb4dc|bicho olhar|
gaiola|gaiola de passarinho|bicho:gaiola|#e0ad3a|bicho olhar|
caminhaGato|cama do gato|bicho:gato|#8d6ad0|bicho|
`],
divisao: ['Paredes, cercas e tapetes', `
cercaMadeira|cerca de madeira|cerca:madeira|#c99657||
cercaArame|cerca de arame|cerca:arame|#8b9aa1||
cercaViva|cerca viva|cerca:viva|#4f8c43||
grade|grade|cerca:grade|#4a5058||
mureta|mureta|cerca:mureta|#c98d6a||
coluna|coluna|cerca:coluna|#e6dfcf||
cordao|cordão de isolamento|cerca:cordao|#a9403a||
tapeteRedondo|tapete redondo|piso:redondo|#b5566b||piso
tapeteLiso|tapete|piso:tapete|#3f6f7f||piso
capacho|capacho|piso:capacho|#a97b48||piso
`],
};
const BASE = { casa: ['cama', 'sofa', 'cadeira', 'mesa', 'tv', 'estante', 'radio', 'violao', 'planta'], cozinha: ['geladeira', 'fogao', 'pia', 'balcao', 'caixote'], banho: ['vaso', 'chuveiro'], escola: ['computador'], hospital: ['kit'], loja: ['gondola', 'registradora'], fazenda: ['canteiro'], natureza: ['arvore', 'pedra', 'arbusto', 'tronco', 'nascente'], acampamento: ['coqueiro', 'mar', 'palete'], divisao: ['divisoria'] };
J.BIBLIOTECA = {}; J.OBJ.mesa.mesa = 1; J.OBJ.cadeira.cad = 1; J.OBJ.mar.agua = J.OBJ.nascente.agua = 1; for (const t of ['geladeira', 'fogao', 'pia', 'vaso', 'chuveiro', 'kit']) J.OBJ[t].pinta = 1; const COR = { mesa: '#b0743f', cadeira: '#b0743f', estante: '#95612f', computador: '#b0743f', caixote: '#c99657', cama: '#4d7dbb', sofa: '#b5566b', tv: '#7d4e2a', radio: '#e8503a', violao: '#c97f3f', planta: '#3f8f4c', geladeira: '#eef3f4', fogao: '#dfe5e7', pia: '#7fb5a6', balcao: '#7fb5a6', vaso: '#f6fafb', chuveiro: '#e6f1f4', kit: '#f3f7f8', gondola: '#7f8d95', registradora: '#4fa57a', canteiro: '#4f9a48', arvore: '#4f9a48', pedra: '#8d8f98', arbusto: '#3f8f4c', tronco: '#a97348', nascente: '#3f8fc4', coqueiro: '#4f9a48', mar: '#2f86b8', palete: '#7f8f6c', divisoria: '#d8c39a' }; for (const t in COR) J.OBJ[t].cor = COR[t]; J.OBJ.cama.livre = J.OBJ.sofa.livre = 1;
J.somarPecas = (a, nome, texto) => {
  const B = J.BIBLIOTECA[a] = J.BIBLIOTECA[a] || { nome, itens: (BASE[a] || []).slice() };
  for (const linha of texto.trim().split('\n')) {
    const x = linha.split('|'), f = x[2].split(':'), o = J.OBJ[x[0]] = { nome: x[1], forma: f[0], tipo: f[1], cor: x[3], classes: x[4] ? x[4].split(' ') : [] }; B.itens.push(x[0]);
    for (const d of (x[5] || '').split(' ')) if (d) { const k = d.split('='), v = k[1] ? +k[1] : 1; if (d[0] === '~') (o.mat = o.mat || {})[k[0].slice(1)] = v; else o[k[0]] = v; }
    if (x[6]) o.faz = J.lerUso(x[6]); if (x[7]) o.risco = x.slice(7).join('|');
  }
};
for (const a in L) J.somarPecas(a, L[a][0], L[a][1]);
J.quantasPecas = () => { let n = 0; for (const a in J.BIBLIOTECA) n += J.BIBLIOTECA[a].itens.length; return { objetos: n, versoes: n * J.MATERIAIS.length * J.CORES.length * J.ESTADOS.length * J.ESTAMPAS.length }; };

J.PISOS = { quarto: 'Tábua', sala: 'Tábua escura', cozinha: 'Xadrez claro', praca: 'Xadrez quente', banheiro: 'Pastilha', mercado: 'Laje', almoxarifado: 'Cimento', escritorio: 'Carpete', enfermaria: 'Laje verde', patio: 'Grama', corredor: 'Laje bege', praia: 'Areia', mata: 'Mato', asfalto: 'Asfalto', calcada: 'Calçada', terra: 'Terra', palha: 'Palha', deque: 'Deque', quadra: 'Quadra', nobre: 'Carpete vinho', deserto: 'Areia do deserto', neve: 'Neve' };
J.PAREDES = { quarto: 'Listras azuis', sala: 'Listras amarelas', cozinha: 'Azulejo', praca: 'Faixa vermelha', banheiro: 'Azulejo azul', mercado: 'Faixa verde', almoxarifado: 'Tijolo cru', escritorio: 'Lisa cinza', enfermaria: 'Verde clara', patio: 'Tijolo', corredor: 'Lisa bege', madeira: 'Madeira', nobre: 'Vinho', infantil: 'Céu com nuvens', pedra: 'Pedra', rosa: 'Rosa' };

const b = (nome, no, dormir, piso, parede, leg, linhas, mais) => Object.assign({ nome, no, dormir, piso, parede, leg, linhas }, mais);
Object.assign(J.BLOCOS, {
  quartoCrianca: b('Quarto das crianças', 'no quarto das crianças', 6, 'quarto', 'infantil', { k: 'beliche', R: 'berco', i: 'blocosMontar', u: 'urso', z: 'trenzinho', g: 'guardaRoupa', C: 'cavalinho', j: 'carteira' }, ['k.k.R.g', '.......', '.......', '.......', 'C.....j', '......c', 'i.u.z.E'], { como: 'quarto' }),
  salaAula: b('Sala de aula', 'na sala de aula', 2, 'quarto', 'cozinha', { Q: 'quadroNegro', j: 'carteira', G: 'globo', r: 'armarioAco' }, ['Q.Q.G.E', 'j.j.j.j', 'c.c.c.c', '.......', 'j.j.j.j', 'c.c.c.c', 'r.....L'], { como: 'escritorio' }),
  biblioteca: b('Biblioteca', 'na biblioteca', 4, 'nobre', 'madeira', { p: 'poltrona', G: 'globo', o: 'luminaria' }, ['EEE.EEE', '.......', 'EEE.EEE', '.......', 'cMc.cMc', '.......', 'p.G.o.p'], { como: 'escritorio' }),
  rua: b('Rua', 'na rua', -7, 'asfalto', 'patio', { l: 'posteLuz', b: 'bancoPraca', C: 'carro', z: 'faixa', o: 'orelhao', x: 'lixeira', i: 'bicicleta', h: 'hidrante' }, ['l.b.b.l', '.......', 'C.....C', 'zzz.zzz', 'C.....C', '.......', 'o.x.i.h'], { como: 'patio', ar: 1 }),
  parque: b('Praça', 'na praça', -3, 'patio', 'patio', { b: 'bancoPraca', F: 'fonte', s: 'estatua', e: 'flores', l: 'posteLuz', i: 'ipe' }, ['a.b.b.i', '.......', 'e.F.s.e', '.......', 'b.l.l.b', '.......', 'i.e.e.a'], { como: 'patio', ar: 1, natural: 1 }),
  parquinho: b('Parquinho', 'no parquinho', -5, 'terra', 'patio', { E: 'escorregador', B: 'balanco', g: 'gangorra', x: 'caixaAreia', c: 'cavalinho', b: 'bancoPraca' }, ['a.E.B.B', '.......', 'g.....g', '.......', 'x.....c', '.......', 'b.b.b.a'], { como: 'patio', ar: 1, natural: 1 }),
  academia: b('Academia', 'na academia', 0, 'quadra', 'escritorio', { e: 'esteira', i: 'bicicletaErg', h: 'halteres', s: 'sacoPancada', b: 'barra', f: 'bebedouro', u: 'espelho' }, ['e.e.i.i', '.......', 'h.....h', '.......', 's.s.b.b', '.......', 'u.u.f.L'], { como: 'almoxarifado' }),
  bar: b('Bar', 'no bar', -1, 'sala', 'madeira', { A: 'adega', V: 'vitrola', s: 'sinuca' }, ['AGF.NNW', '.......', 'cMc.cMc', '.......', 'cMc.cMc', '.......', 'V.s.s.L'], { como: 'praca' }),
  templo: b('Templo', 'no templo', 3, 'corredor', 'pedra', { A: 'altar', v: 'velas', i: 'bancoIgreja' }, ['vAA.AAv', '.......', 'iii.iii', '.......', 'iii.iii', '.......', 'iii.iii'], { como: 'sala' }),
  celeiro: b('Celeiro', 'no celeiro', 5, 'palha', 'madeira', { f: 'feno', s: 'sacos', b: 'barril', c: 'cocho', g: 'galinheiro', p: 'carroca', w: 'lenha' }, ['fff.fff', '.......', 's.....b', '.......', 'c.....g', '.......', 'pb...ww'], { como: 'almoxarifado' }),
  fazenda: b('Roça', 'na roça', -5, 'terra', 'patio', { m: 'milho', o: 'abobora', p: 'poco', g: 'galinheiro', e: 'espantalho', c: 'casinhaCao' }, ['mmm.mmm', '.......', 'UUU.UUU', '.......', 'ooo.ooo', '.......', 'p.g.e.c'], { como: 'patio', ar: 1, natural: 1 }),
  pomar: b('Pomar', 'no pomar', -2, 'patio', 'patio', { m: 'macieira', b: 'bananeira' }, ['m.b.m.b', '.......', 'b.....m', '.......', 'm.....b', '.......', 'b.m.b.m'], { como: 'mata', ar: 1, natural: 1 }),
  acampamento: b('Acampamento', 'no acampamento', 5, 'mata', 'patio', { T: 'barraca', f: 'fogueira', o: 'tronco', s: 'sacoDormir', m: 'mochila', r: 'rede', l: 'lampiao', p: 'pinheiro', x: 'caixote' }, ['p.T.T.p', '.......', 's.....s', '.......', 'o.f.o.l', '.......', 'm.r.x.p'], { como: 'mata', ar: 1, natural: 1 }),
  oficina: b('Oficina', 'na oficina', 1, 'almoxarifado', 'almoxarifado', { B: 'bancada', p: 'painel', E: 'armarioAco', g: 'gerador', f: 'forja', s: 'bigorna', j: 'serra', t: 'pneus', l: 'lenha' }, ['BBB.pEE', '.......', 'g.....f', '.......', 's.....j', '.......', 'tt...ll'], { como: 'almoxarifado' }),
  loja: b('Loja de roupas', 'na loja', 2, 'mercado', 'rosa', { r: 'prateleiraRoupas', a: 'arara', v: 'vitrine', m: 'manequim', u: 'espelho' }, ['rrr.rrr', '.......', 'a.a.a.a', '.......', 'a.a.a.a', '.......', 'v.m.u.O'], { como: 'mercado' }),
  salaoJogos: b('Salão de jogos', 'no salão de jogos', 1, 'nobre', 'nobre', { f: 'fliperama', s: 'sinuca', p: 'pebolim', x: 'xadrez', t: 'pinguePongue', r: 'maquinaRefri', d: 'maquinaDoces', k: 'microfone' }, ['fff.fff', '.......', 's.....p', '.......', 'x.....t', '.......', 'r.d.k.S'], { como: 'sala' }),
  cinema: b('Cinema', 'no cinema', 4, 'nobre', 'nobre', { t: 'telaCinema', i: 'poltronaCinema', p: 'pipoqueira', r: 'maquinaRefri' }, ['ttt.ttt', '.......', 'iii.iii', '.......', 'iii.iii', '.......', 'p.r...L'], { como: 'sala' }),
  piscina: b('Piscina', 'na piscina', -5, 'banheiro', 'banheiro', { p: 'piscina', d: 'cadeiraPraia', g: 'guardaSol' }, ['.dg..d.', 'ppp.ppp', 'ppp.ppp', '.......', 'ppp.ppp', 'ppp.ppp', 'D.L.g.D'], { como: 'patio', ar: 1 }),
  lavanderia: b('Lavanderia', 'na lavanderia', -2, 'cozinha', 'cozinha', { l: 'lavadora', t: 'tanque', b: 'tabuaPassar', c: 'cestoRoupa', v: 'varalChao' }, ['lll.lll', '.......', 't.....t', '.......', 'b.....b', '.......', 'c.v.v.c'], { como: 'banheiro' }),
  garagem: b('Garagem', 'na garagem', 1, 'almoxarifado', 'almoxarifado', { a: 'armarioAco', f: 'bancada', e: 'escada', C: 'carro', m: 'moto', b: 'bicicleta', p: 'pneus' }, ['a.f.f.e', '.......', 'C.....C', '.......', 'm.....b', '.......', 'pp...XX'], { como: 'almoxarifado' }),
  estacao: b('Estação', 'na estação', 1, 'mercado', 'praca', { b: 'bancoPraca', j: 'bancaJornal', r: 'maquinaRefri', o: 'orelhao', x: 'lixeira', t: 'trilho' }, ['b.b.b.b', '.......', 'j.....r', '.......', 'o.....x', '.......', 'ttttttt'], { como: 'praca' }),
  hospital: b('Quarto de hospital', 'no quarto de hospital', 4, 'enfermaria', 'enfermaria', { m: 'maca', s: 'soro', b: 'biombo', k: 'armarioRemedio', r: 'cadeiraRodas', i: 'incubadora' }, ['msm.msm', '.......', '.......', '.......', 'b.....b', '.......', 'k.i.r.W'], { como: 'enfermaria' }),
  laboratorio: b('Laboratório', 'no laboratório', 0, 'mercado', 'escritorio', { v: 'armarioRemedio', b: 'bancadaLab', m: 'microscopio', q: 'quadroNegro', s: 'servidor' }, ['vvv.sss', '.......', 'bmb.bmb', '.......', 'cbc.cbc', '.......', 'W.q.q.L'], { como: 'escritorio' }),
  atelie: b('Estúdio de música e arte', 'no estúdio', 2, 'sala', 'rosa', { p: 'piano', d: 'bateria', v: 'vitrola', k: 'cavalete', t: 'torno', n: 'manequim', m: 'maquinaCostura' }, ['p.d.Y.v', '.......', 'k.....k', '.......', 't.....n', '.......', 'm.S.S.L'], { como: 'sala' }),
  porao: b('Porão', 'no porão', 3, 'almoxarifado', 'pedra', { b: 'barril', c: 'cofre', e: 'escada', u: 'bau', m: 'mala', f: 'gerador', k: 'colchao' }, ['bbb.cXX', '.......', 'b.....e', '.......', 'k.....k', '.......', 'u.m.b.f'], { como: 'almoxarifado' }),
  conves: b('Convés de barco', 'no convés', 2, 'deque', 'madeira', { b: 'barril', r: 'rede', C: 'canoa', s: 'bancoPraca', t: 'leme', l: 'lampiao', x: 'caixote' }, ['x.r.r.b', '.......', 'C.....C', '.......', 's.....s', '.......', 'l.t.b.l'], { como: 'patio', ar: 1 }),
  deserto: b('Deserto', 'no deserto', -1, 'deserto', 'patio', { c: 'cacto' }, ['r.c.c.r', '.......', 'c.....r', '.......', 'r.....c', '.......', 'c.t.r.c'], { como: 'mata', ar: 1, natural: 1 }),
  neve: b('Campo nevado', 'na neve', -9, 'neve', 'patio', { p: 'pinheiro', o: 'toco' }, ['p.p.r.p', '.......', 'r.....p', '.......', 'p.....r', '.......', 'p.o.o.p'], { como: 'mata', ar: 1, natural: 1 }),
  cela: b('Cela', 'na cela', 3, 'almoxarifado', 'pedra', { k: 'beliche', g: 'grade' }, ['k.k.V.W', '.......', '.......', '.......', '.......', '.......', 'ggg.ggg'], { como: 'quarto' }),
  varanda: b('Varanda', 'na varanda', 1, 'deque', 'patio', { h: 'churrasqueira', r: 'rede', x: 'cadeiraBalanco', v: 'samambaia', p: 'cadeiraPraia' }, ['hNN.cMc', '.......', 'r.....r', '.......', 'x.....v', '.......', 'L.p.p.L'], { como: 'patio', ar: 1 }),
  museu: b('Museu', 'no museu', 1, 'corredor', 'escritorio', { s: 'estatua', v: 'vitrine', q: 'cavalete', b: 'bancoPraca' }, ['s.v.v.s', '.......', 'q.....q', '.......', 'v.....v', '.......', 'b.b.b.b'], { como: 'corredor' }),
});
J.BLOCOS.vazio = b('Cômodo vazio', 'no cômodo vazio', 4, 'almoxarifado', 'corredor', {}, ['.......', '.......', '.......', '.......', '.......', '.......', '.......'], { como: 'almoxarifado' });
J.BLOCOS.terreno = b('Terreno vazio', 'no terreno', -4, 'patio', 'patio', {}, J.BLOCOS.vazio.linhas, { como: 'patio', ar: 1, natural: 1 });
for (const t of ['patio', 'praia', 'mata', 'nascente']) J.BLOCOS[t].ar = 1;
J.PRATELEIRAS = { 'Casa': ['quarto', 'sala', 'cozinha', 'banheiro', 'quartoCrianca', 'corredor', 'varanda', 'patio', 'lavanderia', 'garagem', 'porao', 'atelie'], 'Rua e comércio': ['rua', 'mercado', 'caixas', 'praca', 'almoxarifado', 'loja', 'bar', 'cinema', 'salaoJogos', 'academia', 'estacao', 'oficina'], 'Escola, saúde e serviço': ['salaAula', 'biblioteca', 'escritorio', 'enfermaria', 'hospital', 'laboratorio', 'museu', 'templo', 'cela'], 'Campo e lazer': ['parque', 'parquinho', 'piscina', 'fazenda', 'pomar', 'celeiro', 'acampamento', 'conves'], 'Natureza': ['praia', 'mata', 'nascente', 'deserto', 'neve'], 'Do zero': ['vazio', 'terreno'] };
J.UTIL = { cama: 'dormir', palete: 'dormir', bercinho: 'bebê dormir', assento: 'sentar', despensa: 'pegar comida', fogao: 'cozinhar', pia: 'lavar e beber água', vaso: 'ir ao banheiro', chuveiro: 'tomar banho', estante: 'ler', violao: 'tocar', instrumento: 'tocar', radio: 'ouvir notícias', som: 'ouvir música', kit: 'curar', planta: 'regar', canteiro: 'plantar e colher', colheita: 'colher', nascente: 'buscar água', mar: 'pescar', jogo: 'jogar', brinquedo: 'brincar', exercicio: 'se exercitar', arte: 'criar', calor: 'se esquentar', nadar: 'nadar', bicho: 'cuidar de bicho', olhar: 'apreciar', espelho: 'se arrumar', telefone: 'telefonar', plateia: 'ver filme', lixo: 'jogar lixo', brisa: 'se refrescar', roupa: 'cuidar da roupa', lavadora: 'lavar roupa', cafeteira: 'fazer café', bebida: 'beber', oracao: 'rezar', estudo: 'estudar', guarda: 'guardar roupa', energia: 'consertar a luz', louca: 'guardar pratos e copos', aquece: 'esquentar comida', lavaLouca: 'lavar louça' };
J.serve = t => { const l = []; for (const c of J.OBJ[t].classes) if (J.UTIL[c] && l.indexOf(J.UTIL[c]) < 0) l.push(J.UTIL[c]); if (t === 'mesa' || J.OBJ[t].mesa) l.push('comer, com uma cadeira do lado'); if (t === 'computador') l.push('trabalhar, com uma cadeira na frente'); if (t === 'tv') l.push('assistir, com um sofá por perto'); if (J.OBJ[t].faz && l.indexOf(J.OBJ[t].faz.diz[0]) < 0) l.push(J.OBJ[t].faz.diz[0]); if (!l.length && J.ofertasDe) for (const o of J.ofertasDe({ t }, 30).slice(0, 3)) if (J.CORPO[o.g]) l.push(J.CORPO[o.g].diz[0]); return l; };
J.como = t => J.BLOCOS[t].como || t;
})(MLS);
