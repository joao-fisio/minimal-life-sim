(function (J) {
'use strict';
const P = {
estacaoEspacial: ['Espaço e mar fundo', `
capsula|cápsula de dormir|leito:capsula|#dfe5e7|cama|em sono=.95||[0 0 -6 16 21;[a 2 -4 12 14;w 3 -3 10 4;g 3 2 10 7;=f1 1 -5 1 19 2 13 0;*y 6 -6 4 1;1 1 12 14 2
painelNave|painel da nave|mesa:nave|#59666e|estudo|~som=.3|conferir os sistemas/conferindo os sistemas/em/proposito 10 lazer 4/6-16/12+ luz|[0 0 -4 16 18;K 1 -13 14 9;*a 2 -12 5 4;*n 9 -12 5 4;*y 2 -7 3 2;*r 6 -7 3 2;*w 10 -7 4 2;=f1 2 -2 2 2 3 4 0;=r 2 1 1 1 4 4 0;=y 4 1 1 1 3 4 0;2 1 5 14 8
hidroponia|bancada de hidroponia|verde:hidroponia|#dfe5e7|canteiro planta|~alt=.9||[0 0 -2 16 16;K 0 -14 16 3;*l 1 -13 14 1;0 0 -11 1 9;0 15 -11 1 9;=v 1 -6 4 4 3 5 0;=v1 2 -8 2 3 3 5 0;a1 1 0 14 2;2 1 5 14 8
escotilha|escotilha|poste:escotilha|#8b9aa1|olhar|~alt=1.6|olhar pela escotilha/olhando pela escotilha//sossego 10 lazer 8/4-14/3+|(0 0 -14 16;(K 2 -12 12;(#0d1230 3 -11 10;w 5 -8 1 1;w 9 -6 1 1;w 7 -4 1 1;y 10 -9 1 1;(a 5 -5 5;=f1 1 -7 1 1 2 13 0;f 6 2 4 12
trajeEspacial|traje espacial|poste:traje|#f1ece0|guarda|~alt=1.7|vestir o traje/vestindo o traje/em/lazer 9 proposito 5/4-9/12+|K 2 -15 12 30;(0 3 -14 10;(a 5 -12 6;w 6 -11 2 1;0 3 -4 10 10;1 3 -4 10 2;r 5 -1 2 1;a 8 -1 3 2;2 1 -3 2 8;2 13 -3 2 8;0 3 6 4 7;0 9 6 4 7;f 3 12 4 2;f 9 12 4 2
tanqueOxigenio|tanque de oxigênio|bau:oxigenio|#5fa8d8|energia|||[0 1 -9 6 22;[0 9 -9 6 22;1 2 -8 1 19;1 10 -8 1 19;w 2 -2 4 4;w 10 -2 4 4;f 3 -12 2 3;f 11 -12 2 3;f 3 -13 10 1;r 7 -14 2 2
recicladorAgua|reciclador de água|agua:reciclador|#8b9aa1|nascente pia|em||[0 0 -8 16 22;K 2 -6 5 12;a 3 -2 3 7;a1 3 -2 3 1;~ 4 -5 1 4;(f1 9 -6 5;*n 11 -4 1 1;f1 9 1 5 1;K 9 4 5 4;a1 10 5 3 2;=f0 1 10 14 1 1 0 2
periscopio|periscópio|poste:periscopio|#59666e|olhar|~alt=2|olhar pelo periscópio/olhando pelo periscópio//lazer 12 sossego 3/3-8/5+|K 6 -15 4 26;f 7 -15 2 24;K 2 -3 12 5;0 3 -2 10 3;K 0 -2 3 2;K 13 -2 3 2;a1 5 -1 2 1;a1 9 -1 2 1;K 3 11 10 3
sonar|sonar|mesa:sonar|#59666e|estudo|~som=.4|escutar o sonar/escutando o sonar/em/proposito 9 lazer 3/5-14/14+ luz|[0 0 -4 16 18;(K 2 -14 12;(n3 3 -13 10;*n 7 -12 1 5;*n 7 -8 5 1;*w 10 -11 1 1;2 1 3 14 10;=r 2 0 2 1 3 5 0`],
trem: ['Trem e aeroporto', `
bancoTrem|banco de trem|assento:trem|#3f6fb0|assento palete|em sono=.5||K 0 -8 16 22;0 1 -7 6 10;0 9 -7 6 10;1 1 -7 6 2;1 9 -7 6 2;w 2 -7 4 1;w 10 -7 4 1;2 1 4 6 5;2 9 4 6 5;f 0 9 16 2;_ 2 11
leitoTrem|cama de trem|leito:trem|#8a5632|cama|em sono=.9||[0 0 -14 16 28;w 2 -11 12 7;r 2 -8 12 4;w1 3 -11 4 2;K 1 -3 14 2;w 2 1 12 9;b 3 1 4 3;r 2 5 12 5;f1 14 -12 1 24
mesaJanela|mesa de janela|mesa:janela|#a96e42||mesa|ver a paisagem passar/vendo a paisagem passar/em/sossego 11 lazer 7/6-18/4+|@mesa:lisa;K 1 -14 14 11;a1 2 -13 12 6;v 2 -7 12 3;w 4 -12 3 1;w 9 -11 4 1;f1 7 -13 1 9
esteiraMalas|esteira de malas|piso:esteira|#39454f|olhar|piso|esperar a mala/esperando a mala//lazer 3 sossego 2/4-12/6+|0 0 0 16 15;=1 1 0 1 15 4 4 0;[r 1 2 6 8;r2 2 5 4 1;[t 9 4 6 7;y 11 4 2 1;f1 0 0 16 1;f1 0 14 16 1
balcaoCheckin|balcão de embarque|mesa:checkin|#3f6fb0|||pedir informação/pedindo informação/em/social 7 proposito 4/3-7/10+|[0 0 -4 16 18;w 1 -5 14 2;K 2 -12 7 7;*a1 3 -11 5 5;y 2 2 12 5;K 4 4 2 1;K 7 4 5 1;f 11 -7 3 2
raioX|raio X de bagagem|bau:raiox|#59666e|||passar a mala/passando a mala//proposito 4 lazer 3/2-4/8+ luz|[0 2 -9 12 18;K 4 -3 8 9;=2 5 -3 1 7 3 2 0;f 0 6 16 4;K 0 9 16 1;y 4 -7 8 2;K 5 -6 6 1;[t 0 1 5 5;_ 2 10`],
picadeiro: ['Circo e espetáculo', `
trapezio|trapézio|poste:trapezio|#d9483b|exercicio|~alt=2|balançar no trapézio/balançando no trapézio//lazer 18 suor 12 alegria 5/5-12/8+|K 0 -15 2 29;K 14 -15 2 29;=0 0 -15 2 3 5 0 6;=0 14 -15 2 3 5 0 6;w 4 -15 1 17;w 11 -15 1 17;K 3 1 10 3;y 4 2 8 1;f 0 -15 16 1
malabares|malabares|bau:malabares|#ffd23f|brinquedo arte||treinar malabarismo/treinando malabarismo//lazer 14 alegria 5 proposito 5/6-16/5+|[t 1 4 14 10;(r 2 -2 6;(0 8 -4 6;(a 6 1 6;w 4 -1 1 1;w 10 -3 1 1;w 8 2 1 1;t1 2 8 12 1
monociclo|monociclo|veiculo:monociclo|#e8503a|exercicio||andar de monociclo/andando de monociclo//lazer 14 suor 9 alegria 5/5-14/9+|K 5 -9 7 3;0 6 -8 5 1;f 8 -6 1 8;(K 3 1 13;(e1 5 3 9;(b 6 4 7;K 9 3 1 9;K 5 7 9 1;f1 8 6 3 3
canhaoCirco|canhão de circo|bau:canhao|#3f6fb0|olhar||posar no canhão/posando no canhão/em/lazer 11 alegria 7/2-6/4+|K 0 -9 15 13;0 1 -8 13 11;1 1 -8 13 2;y 2 -8 2 11;y 9 -8 2 11;K 13 -10 3 15;(#1f1526 11 -8 6;(r 2 2 11;(y 5 5 5;K 7 7 1 1
arquinho|arcos de equilíbrio|brinca:arcos|#f49ac1|brinquedo exercicio||treinar com os arcos/treinando com os arcos//lazer 12 suor 6 alegria 4/5-14/4+|(K 0 -9 15;(0 1 -8 13;(#c9b8d8 3 -6 9;(K 4 0 13;(a 5 1 11;(#c9b8d8 7 3 7`],
palcoReality: ['Reality e provas', `
botaoVermelho|botão vermelho|poste:botao|#e8503a|olhar|~alt=1|encarar o botão/encarando o botão//lazer 6 proposito 3/2-6/6+|[f 3 0 10 14;y 3 9 10 2;=K 4 9 2 2 3 4 0;K 2 -3 12 4;(K 3 -9 10;(0 4 -8 8;1 6 -7 3 1
urnaVoto|urna de votos|bau:voto|#e0ad3a|||conferir a urna/conferindo a urna//proposito 5 lazer 3/1-3/12+|[0 2 -4 12 18;1 3 -3 10 2;K 5 -2 6 1;w 6 -9 5 7;K 7 -7 3 1;K 7 -5 3 1;2 3 6 10 7;w 5 3 6 5;r 7 4 2 2
poltronaConfissao|poltrona do confessionário|assento:confissao|#8d6ad0|assento|em|desabafar com a câmera/desabafando com a câmera/em/sossego 14 social 5 tristeza -8 raiva -8/4-12/10+|K 0 -13 16 27;0 1 -12 14 16;1 2 -11 12 3;=y 4 -7 1 1 3 4 0;=y 6 -4 1 1 2 4 0;K 0 1 4 11;0 1 2 2 9;K 12 1 4 11;0 13 2 2 9;1 4 4 8 5;2 4 9 8 3;_ 2 11
cameraVigia|câmera de vigia|poste:vigia|#39454f|olhar|~alt=2|falar com a câmera/falando com a câmera//social 5 lazer 5/1-4/6+|K 6 -4 3 18;f 7 -4 1 17;[0 1 -13 11 7;K 11 -12 4 5;a1 12 -11 2 3;*r 2 -12 1 1;K 3 12 9 2
pulpito|bancada de prova|mesa:pulpito|#8d6ad0|||treinar no púlpito/treinando no púlpito/em/proposito 7 lazer 5/3-8/8+|K 1 -5 14 19;0 2 -4 12 17;1 2 -4 12 2;w 4 1 8 6;K 6 2 1 4;K 9 2 1 4;*r 7 -8 3 3;K 6 -5 5 1;2 2 11 12 2
cronometroProva|cronômetro gigante|poste:cronometro|#39454f|olhar|~alt=1.8|cronometrar alguém/cronometrando//lazer 7 proposito 5/3-8/7+ luz|[0 0 -14 16 11;*r 2 -12 2 7;*r 5 -12 2 3;*r 5 -8 2 3;*r 9 -12 1 1;*r 9 -7 1 1;*r 11 -12 3 3;*r 12 -8 2 3;f 4 -3 1 16;f 11 -3 1 16;_ 3 11
muroProva|muro de escalada|cerca:muro|#d98a3c|exercicio|~alt=1.8|escalar o muro/escalando o muro//lazer 15 suor 16 proposito 6 alegria 4/5-14/7+|[0 0 -14 16 28;=2 1 -7 14 1 3 0 7;(r 3 -11 4;(a 10 -9 4;(n 6 -4 4;(y 11 1 4;(r 3 4 4;(a 8 8 4
tronoLider|trono do líder|assento:trono|#ffd23f|assento|em|posar no trono/posando no trono/em/lazer 9 alegria 7 proposito 3/3-8/5+|K 1 -15 14 29;0 2 -13 12 16;r 4 -11 8 12;r1 4 -11 8 2;(0 0 -15 5;(0 11 -15 5;0 7 -15 2 2;0 1 1 3 10;0 12 1 3 10;r 4 3 8 6;r2 4 7 8 2;_ 2 11
telaoPalco|telão|aparelho:telao|#39454f|olhar som|~alt=2||K 0 -15 16 21;*a 1 -14 14 15;*l 1 -6 14 7;*w 5 -11 6 6;*y 6 -10 4 4;f 2 6 2 8;f 12 6 2 8;_ 1 11
bandeirola|bandeira de equipe|poste:bandeira|#e8503a|olhar|~alt=2|defender a bandeira/defendendo a bandeira//lazer 7 proposito 4/2-6/5+|K 3 -15 2 29;m 3 -14 1 27;K 5 -15 11 9;0 5 -14 10 7;1 5 -14 10 2;w 8 -12 4 3;K 1 12 6 2`],
mina: ['Mina e porto', `
veioMinerio|veio de minério|monte:veio|#59525e||~duro=1|picaretar a rocha/picaretando a rocha//proposito 13 suor 18 higiene -8 lazer 3/10-25/16+|K 0 -12 16 26;0 1 -11 14 24;1 2 -10 5 4;2 8 -4 6 8;y 4 -5 2 2;y 9 -8 3 2;y 6 2 2 3;y1 4 -5 1 1;y1 9 -8 1 1;y 11 5 2 2;3 2 8 5 4
carrinhoMina|carrinho de mina|veiculo:mina|#8b9aa1|||empurrar o carrinho/empurrando o carrinho//proposito 9 suor 9 lazer 3/6-14/14+|K 0 -5 16 14;0 1 -4 14 11;1 1 -4 14 2;K 2 -8 5 4;#59525e 3 -7 3 3;K 7 -10 6 6;y 8 -9 4 4;(e 2 8 6;(e 9 8 6;f1 4 10 2 2;f1 11 10 2 2
vigaEscora|escora de madeira|poste:escora|#a96e42||~alt=2.2 ~sombra=.3|firmar a escora/firmando a escora//proposito 8 suor 5/4-9/15+|K 0 -15 16 4;0 1 -14 14 2;K 1 -11 4 25;0 2 -11 2 24;K 11 -11 4 25;0 12 -11 2 24;1 2 -11 1 24;1 12 -11 1 24
redePesca|rede de pesca|poste:tarrafa|#c9b48a|arte|~alt=1.4 ~fecha=.2|remendar a rede/remendando a rede//proposito 10 lazer 6 sossego 6/12-28/8+|K 0 -14 2 28;m 0 -13 1 26;K 14 -14 2 28;m 14 -13 1 26;K 0 -14 16 2;=0 2 -11 12 1 6 0 4;=0 3 -12 1 22 4 3 0;(o 4 8 4;(o 10 6 4
varalPeixe|varal de peixe|poste:peixe|#8ba0b0|despensa|~alt=1.4||K 0 -14 16 2;m 0 -14 16 1;K 0 -14 2 28;m 0 -13 1 26;K 14 -14 2 28;m 14 -13 1 26;=K 3 -11 3 11 3 4 0;=0 3 -10 2 8 3 4 0;=1 3 -10 1 6 3 4 0;=0 3 -1 3 1 3 4 0
boia|boia de cais|brinca:boia|#e8503a|brinquedo||brincar com a boia/brincando com a boia//lazer 9 alegria 4/3-8/2+|(K 0 -3 16;(0 1 -2 14;w 6 -2 4 14;w 1 3 14 4;(K 4 1 8;(#c9b48a 5 2 6
guindaste|guindaste de cais|poste:guindaste|#e0ad3a||~alt=3|mexer no guindaste/mexendo no guindaste//proposito 11 lazer 6/8-18/18+|K 2 -15 5 29;=0 3 -14 3 2 5 0 6;=0 3 -11 1 4 4 0 6;=0 5 -11 1 4 4 0 6;K 2 -15 14 4;0 3 -14 12 2;f 13 -11 1 8;K 11 -3 5 6;m 12 -2 3 4;K 0 9 9 5;0 1 10 7 3`],
castelo: ['Castelo e casarão', `
armadura|armadura|poste:armadura|#8b9aa1|olhar|~alt=1.8|conversar com a armadura/conversando com a armadura//lazer 6 medo -4/2-5/4+|K 2 -15 12 29;(0 4 -14 8;K 5 -11 6 2;r 7 -15 2 3;0 3 -5 10 9;1 3 -5 10 2;2 7 -4 2 8;0 3 5 4 7;0 9 5 4 7;K 14 -13 2 27;f1 14 -14 1 20;f 13 -15 3 4
candelabro|candelabro|poste:candelabro|#e0ad3a|olhar calor|~alt=1.5|acender as velas/acendendo as velas//escuro -80 medo -10 sossego 5/1-3/9+|K 7 -7 2 18;0 7 -7 1 18;K 1 -5 14 2;0 1 -5 14 1;w 1 -10 2 5;w 7 -12 2 5;w 13 -10 2 5;y 1 -13 2 3;y 7 -15 2 3;y 13 -13 2 3;o 1 -11 2 1;o 7 -13 2 1;o 13 -11 2 1;K 3 11 10 3;0 4 11 8 2
tapecaria|tapeçaria|poste:tapecaria|#a9403a|olhar arte|~alt=2 ~belo=.8||K 0 -15 16 2;y 0 -15 16 1;K 1 -13 14 24;0 2 -13 12 23;1 3 -12 10 1;y 4 -9 8 1;y 7 -11 2 14;(y 5 -6 6;(0 6 -5 4;y 4 4 8 1;=y 2 10 1 3 4 3 0
mesaBanquete|mesa de banquete|mesa:banquete|#7d4e2a|despensa louca|mesa||@mesa:lisa;r 1 -1 14 5;r1 1 -1 14 1;(w 2 -3 5;t 3 -3 3 3;(w 9 -3 5;n 10 -3 2 2;l 12 -2 2 2;K 7 -9 2 7;y 7 -9 2 2;w 7 -7 2 4
passagemSecreta|estante falsa|armario:falsa|#7d4e2a|estante|~alt=2|procurar a passagem/procurando a passagem//lazer 13 proposito 4 medo 3/4-10/7+|[0 0 -15 16 29;K 2 -13 9 25;=r 3 -13 1 5 3 3 0;=a 4 -12 1 4 3 3 0;=y 3 -5 2 5 2 4 0;=n 3 3 1 5 3 3 0;=l 4 4 1 4 3 3 0;=1 2 -7 9 1 3 0 8;#120c18 11 -14 4 27;f1 14 -2 1 3
quadroAntigo|retrato antigo|poste:retrato|#e0ad3a|olhar arte|~alt=1.8|encarar o retrato/encarando o retrato//lazer 6 medo 2/2-6/5+|K 1 -15 14 21;0 2 -14 12 19;#3a2a35 4 -12 8 15;(#e8b48f 5 -11 6;t 5 -12 6 3;r 4 -4 8 7;w 7 -5 2 3;K 3 6 10 1;f 7 6 2 7;_ 4 11`],
feira: ['Feira e aldeia', `
barracaFeira|barraca de feira|mesa:barraca|#62b56a|despensa|~alt=1.6 ~sombra=.8||K 0 -15 16 7;=0 0 -14 2 5 4 4 0;=w 2 -14 2 5 4 4 0;m 1 -8 1 21;m 14 -8 1 21;[m 0 1 16 12;(r 1 -4 5;(o 6 -4 5;(n 10 -4 5;(y 4 -1 4;(l 9 -1 4
barracaPastel|barraca de pastel|fogo:pastel|#ffd23f|fogao despensa|~sombra=.8||K 0 -15 16 7;=0 0 -14 2 5 4 4 0;=r 2 -14 2 5 4 4 0;m 1 -8 1 21;m 14 -8 1 21;[f 0 0 16 13;K 2 -3 7 4;#d9964a 3 -2 5 2;=y 10 -3 4 2 2 0 3;~ 4 -7 1 4;r 5 5 6 3
barracaRoupa|barraca de roupa|armario:barraca|#d96b9a|guarda|~sombra=.8|remexer as roupas/remexendo as roupas//lazer 9 social 2/4-10/7+|K 0 -15 16 6;=0 0 -14 2 4 4 4 0;=y 2 -14 2 4 4 4 0;f 1 -8 14 1;=a 2 -7 3 9 2 7 0;=r 5 -7 3 9 2 7 0;m 0 -9 1 22;m 15 -9 1 22;[m 0 5 16 8;n 2 4 5 2;l 9 4 5 2
fogaoBarro|fogão de barro|fogo:barro|#b5653a|fogao calor|||K 0 -4 16 18;0 1 -3 14 16;1 1 -3 14 2;K 2 -9 5 6;e 3 -8 3 4;K 9 -8 5 5;f 10 -7 3 3;K 4 5 8 8;*o 5 7 6 5;*y 7 9 2 3;~ 4 -13 1 4;m 6 12 5 1
pilao|pilão|bau:pilao|#8a5632|despensa||socar no pilão/socando no pilão//proposito 9 suor 7 social 2/6-14/10+|K 3 0 10 14;0 4 1 8 5;1 4 1 8 1;0 6 6 4 3;0 4 9 8 4;K 5 -1 6 3;y1 6 0 4 1;K 7 -15 3 15;1 8 -14 1 13
oca|oca de palha|leito:oca|#c9a85a|palete abrigo|em sono=.8 ~sombra=1 ~fecha=.8||K 0 -8 16 22;K 2 -12 12 5;K 5 -15 6 4;0 1 -7 14 20;0 3 -11 10 5;0 6 -14 4 4;=1 2 -8 1 20 5 3 0;2 1 -2 14 1;2 1 4 14 1;#2a1a22 5 2 6 12
totem|totem|poste:totem|#a96e42|olhar arte|~alt=2|pintar o totem/pintando o totem//proposito 6 lazer 9 sossego 3/6-16/6+|K 3 -15 10 29;0 4 -14 8 9;r 5 -12 2 2;r 9 -12 2 2;w 6 -8 4 2;K 1 -4 14 9;y 2 -3 12 7;K 5 -1 2 2;K 9 -1 2 2;n 6 2 4 1;0 4 5 8 8;a 5 7 6 2;w 6 10 4 2`],
gelo: ['Neve e gelo', `
iglu|iglu|leito:iglu|#e3f1f6|palete abrigo|em sono=.75 ~sombra=1 ~fecha=1 ~frio=0||K 0 -5 16 19;K 2 -10 12 6;0 1 -4 14 17;0 3 -9 10 6;=2 1 -4 14 1 3 0 5;2 5 -9 1 5;2 10 -9 1 5;2 3 -3 1 4;2 8 -3 1 4;2 12 -3 1 4;K 4 4 8 10;#5a6f8a 5 5 6 9
bonecoNeve|boneco de neve|monte:boneco|#f4fafc|brinquedo olhar|~alt=1.4|caprichar no boneco de neve/caprichando no boneco de neve//lazer 13 alegria 7 frio 6/6-14/3+|(K 1 0 14;(0 2 1 12;(K 3 -10 11;(0 4 -9 9;K 4 -13 9 3;K 6 -15 5 3;K 6 -6 1 1;K 10 -6 1 1;o 8 -4 3 1;r 4 -1 9 2;r 10 1 2 4;K 7 5 1 1;K 7 8 1 1
trenoCarga|trenó|veiculo:treno|#a96e42|assento|em|descer de trenó/descendo de trenó/em/lazer 16 alegria 8 frio 4/4-10/3+|K 0 1 16 4;0 1 2 14 2;1 1 2 14 1;K 0 9 16 3;f1 0 10 15 1;K 3 5 2 5;K 11 5 2 5;K 14 6 2 4;r 3 -2 7 4;r1 3 -2 7 1
antena|antena de rádio|poste:antena|#8b9aa1|telefone|~alt=3|procurar sinal/procurando sinal//proposito 9 lazer 2/4-12/12+|K 7 -15 2 26;=0 4 -10 8 1 4 0 5;f1 7 -15 1 25;=0 5 -8 1 5 3 0 5;=0 10 -8 1 5 3 0 5;*r 7 -15 2 2;K 3 11 10 3;f 4 11 8 2
buracoGelo|buraco de pesca|agua:gelo|#5fa8d8|mar|~frio=1||f1 0 0 16 15;w 1 1 14 13;(K 2 1 12;(0 3 2 10;(1 4 3 5;w 7 7 3 1;m 13 -6 1 12;K 9 -7 5 1;w 9 -6 1 8`],
};
for (const a in P) J.somarPecas(a, P[a][0], P[a][1]);

const b = (nome, no, dormir, piso, parede, leg, linhas, mais) => { const l = {}; for (const x of leg.split(' ')) if (x) { const q = x.split('='); l[q[0]] = q[1]; } return Object.assign({ nome, no, dormir, piso, parede, leg: l, linhas: linhas.split('/') }, mais); }, como = c => ({ como: c }), ar = c => ({ como: c || 'patio', ar: 1 }), mato = c => ({ como: c || 'mata', ar: 1, natural: 1 }), G = {};
const lugar = (grupo, id, B) => { J.BLOCOS[id] = B; (G[grupo] = G[grupo] || []).push(id); };
let g = 'Espaço e mar fundo';
lugar(g, 'ponteComando', b('Ponte de comando', 'na ponte de comando', 1, 'escritorio', 'enfermaria', 'n=painelNave e=escotilha t=telaoPalco s=servidor', 'nne.enn/ccc.ccc/......./......./s.....s/......./t.K.K.L', como('escritorio')));
lugar(g, 'dormitorioNave', b('Cabine da tripulação', 'na cabine', 6, 'escritorio', 'enfermaria', 'k=capsula a=armarioVestiario e=escotilha j=trajeEspacial', 'k.k.k.k/......./k.....k/......./......./......./aae.jja', como('quarto')));
lugar(g, 'estufaNave', b('Estufa hidropônica', 'na estufa da nave', 1, 'enfermaria', 'enfermaria', 'h=hidroponia r=recicladorAgua e=escotilha b=bancoPraca', 'hhh.hhh/......./hhh.hhh/......./hh...hh/......./r.b.e.L', como('patio')));
lugar(g, 'suporteVida', b('Suporte de vida', 'no suporte de vida', 0, 'almoxarifado', 'pedra', 'o=tanqueOxigenio r=recicladorAgua t=tubulacao v=valvula g=gerador c=caixas', 'ttr.ott/......./o.....g/......./v.....v/......./ccX.Xcc', como('almoxarifado')));
lugar(g, 'refeitorioNave', b('Refeitório da nave', 'no refeitório', 0, 'escritorio', 'enfermaria', 'e=escotilha f=freezer m=mesaRedonda o=microondas', 'fGH.oWe/......./cmc.cmc/......./cmc.cmc/......./e.N.H.L', como('cozinha')));
lugar(g, 'salaTorpedos', b('Sala do periscópio', 'na sala do periscópio', 1, 'almoxarifado', 'pedra', 'p=periscopio s=sonar t=tubulacao v=valvula m=mapaLinhas', 'sst.tss/cc...cc/......./......./p.....v/......./t.m.K.t', como('escritorio')));
g = 'Rua e transporte';
lugar(g, 'vagaoPassageiros', b('Vagão de passageiros', 'no vagão', 2, 'corredor', 'madeira', 'b=bancoTrem j=mesaJanela m=mala', 'b.b.b.b/......./j.....j/......./b.....b/......./b.m.b.b', como('sala')));
lugar(g, 'vagaoLeito', b('Vagão-leito', 'no vagão-leito', 6, 'nobre', 'madeira', 'k=leitoTrem j=mesaJanela m=mala', 'k.k.k.k/......./k.....k/......./......./......./m.j.j.m', como('quarto')));
lugar(g, 'vagaoRestaurante', b('Vagão-restaurante', 'no vagão-restaurante', 0, 'nobre', 'madeira', 'j=mesaJanela f=frigobar b=balcaoBar q=banqueta', 'fGF.WHf/bbb.bbb/qqq.qqq/......./......./......./jc...cj', como('praca')));
lugar(g, 'embarque', b('Sala de embarque', 'na sala de embarque', 2, 'mercado', 'praca', 'p=painelHorarios b=bancoTrem e=esteiraMalas k=balcaoCheckin r=raioX m=maquinaDoces', 'kkp.pkk/......./b.b.b.b/......./b.b.b.b/......./r.e.e.m', como('praca')));
g = 'Esporte e festa';
lugar(g, 'picadeiro', b('Picadeiro', 'no picadeiro', 0, 'palha', 'rosa', 't=trapezio m=malabares u=monociclo k=canhaoCirco a=arquinho s=arquibancada', 't.k.k.t/......./m.....u/......./a.....a/......./sss.sss', como('sala')));
g = 'Reality e provas';
lugar(g, 'arena', b('Arena de provas', 'na arena', -4, 'quadra', 'praca', 'p=pulpito c=cronometroProva m=muroProva b=bandeirola t=telaoPalco', 'c.t.t.c/......./ppp.ppp/......./b.....b/......./mmm.mmm', ar()));
lugar(g, 'confessionarioSala', b('Confessionário', 'no confessionário', 1, 'nobre', 'rosa', 'p=poltronaConfissao v=cameraVigia l=luzEstudio q=cortina', 'q.q.q.q/......./l.....l/......./p.....p/......./L.v.v.L', como('sala')));
lugar(g, 'salaVotacao', b('Sala de votação', 'na sala de votação', 1, 'nobre', 'nobre', 't=telaoPalco u=urnaVoto s=sofa b=botaoVermelho p=poltrona', 't.u.u.t/......./s.....s/......./s.....s/......./p.b.p.L', como('sala')));
lugar(g, 'quartoLider', b('Quarto do líder', 'no quarto do líder', 7, 'nobre', 'rosa', 'a=guardaRoupa f=frigobar k=tronoLider u=espelho', 'B.B.a.f/b.b..../......./......./k.....S/......./L.u.T.S', como('quarto')));
g = 'Trabalho e serviço';
lugar(g, 'mina', b('Mina', 'na mina', -2, 'terra', 'pedra', 'v=veioMinerio c=carrinhoMina e=vigaEscora l=lampiao t=trilho', 'vvv.vvv/......./e.....e/......./v.c.t.v/......./l.v.v.l', como('almoxarifado')));
lugar(g, 'cais', b('Cais', 'no cais', -2, 'deque', 'patio', 'r=redePesca p=varalPeixe b=boia g=guindaste c=caixas a=barril', 'mmm.mmm/......./r.....p/......./g.....b/......./c.a.a.X', ar()));
g = 'Escola, arte e cultura';
lugar(g, 'salaoNobre', b('Salão do castelo', 'no salão do castelo', 1, 'nobre', 'pedra', 'a=armadura k=candelabro q=tapecaria m=mesaBanquete t=tronoLider l=lareira', 'a.q.q.a/......./kmm.mmk/.cc.cc./......./......./t.l.a.k', como('sala')));
lugar(g, 'galeriaSegredos', b('Galeria dos retratos', 'na galeria', 1, 'corredor', 'madeira', 'r=quadroAntigo e=passagemSecreta k=candelabro a=armadura p=poltrona', 'r.e.r.r/......./a.....a/......./p.....k/......./r.r.e.L', como('sala')));
g = 'Comida e compras';
lugar(g, 'feira', b('Feira livre', 'na feira', -4, 'calcada', 'patio', 'b=barracaFeira p=barracaPastel r=barracaRoupa c=caixas s=sacos', 'bbb.pbr/......./......./......./......./......./rbb.bps', ar('mercado')));
g = 'Campo';
lugar(g, 'aldeia', b('Aldeia', 'na aldeia', 4, 'terra', 'patio', 'o=oca f=fogaoBarro p=pilao t=totem r=redePesca g=fogueira', 'o.o.o.o/......./p.....f/......./t.....r/......./o.g.t.o', mato()));
g = 'Natureza';
lugar(g, 'geleira', b('Geleira', 'na geleira', 0, 'neve', 'patio', 'i=iglu b=bonecoNeve t=trenoCarga p=buracoGelo r=rochedo', 'r.i.i.r/......./p.....b/......./......./......./r.t.p.r', mato()));
lugar('Natureza', 'baseGelo', b('Pátio da base polar', 'no pátio da base', -2, 'neve', 'patio', 'a=antena t=trenoCarga g=gerador c=caixas s=placaSolar b=bonecoNeve', 'a.s.s.g/......./c.....t/......./......./......./c.b.X.r', mato('patio')));
for (const k in G) J.PRATELEIRAS[k] = (J.PRATELEIRAS[k] || []).concat(G[k]);
})(MLS);
