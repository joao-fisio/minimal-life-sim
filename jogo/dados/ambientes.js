(function (J) {
'use strict';
J.TINTAS = { m: '#a96e42', f: '#8b9aa1', e: '#39454f', b: '#f1ece0', w: '#fffaf0', v: '#4f9a48', r: '#e8503a', y: '#ffd23f', a: '#5fa8d8', n: '#62b56a', o: '#f08a3c', p: '#f49ac1', l: '#8d6ad0', t: '#8a5632', g: '#bfe0ea' };
J.lerUso = s => {
  const x = s.split('/'), da = {}, q = x[3].trim().split(' '), d = x[4].split('-'), F = { diz: [x[0], x[1]], prep: x[2], emoji: '✨', da, dur: [+d[0], +d[1]], de: 0, ate: 120 }; for (let i = 0; i < q.length; i += 2) da[q[i]] = +q[i + 1];
  for (const k of (x[5] || '').split(' ')) { const i = /^(\d+)(\+|-(\d+))$/.exec(k); if (i) { F.de = +i[1]; if (i[3]) F.ate = +i[3]; } else if (k) F[k] = 1; } return F;
};

const NOVAS = {
cozinha: `
balcaoCarnes|balcão de carnes|bau:carnes|#dfe5e7|despensa|pinta||[0 0 -6 16 21;g 1 -5 14 9;r 2 -2 3 4;p 2 -2 3 1;r 6 -1 4 3;w 7 0 1 1;#c98d6a 11 -2 3 4;b 1 2 14 1;~ 2 -5 1 8;K 0 4 16 1;2 1 11 14 2;f1 5 7 6 1
ganchos|carnes penduradas|poste:ganchos|#8b9aa1|despensa|||K 0 -14 16 3;1 1 -13 14 1;=K 3 -11 1 3 3 5 0;[r 1 -8 5 13;p 2 -7 1 9;w 3 -8 1 2;[#c98d6a 6 -8 4 10;w 7 -7 1 7;[r 11 -8 4 12;p 12 -7 1 9
cepo|cepo de açougueiro|mesa:cepo|#b67a45||mesa|preparar os cortes/preparando os cortes/em/proposito 12 lazer 3/8-18/16+|@mesa:lisa;f1 3 -4 6 4;f0 3 -1 6 1;K 9 -3 4 2;r 10 1 3 3;p 10 1 3 1
balancaMesa|balança de balcão|mesa:pesagem|#c78a52||mesa|pesar umas coisas/pesando umas coisas/em/lazer 4 proposito 5/2-5/6+|@mesa:lisa;[f 3 -6 10 7;w 5 -4 6 3;r 8 -4 1 2;K 2 -9 12 3;f1 3 -8 10 1
pipa|pipa de vinho|bau:pipa|#8a5632|||provar o vinho/provando o vinho/de/sossego 9 lazer 9 alegria 4/5-12/18+|[0 0 -11 16 25;1 2 -10 3 22;1 8 -10 2 22;e 0 -7 16 1;e 0 0 16 1;e 0 7 16 1;y 7 8 2 2;K 7 10 2 1;K 2 13 3 2;K 11 13 3 2
vitrineDoces|vitrine de doces|bau:confeitaria|#c78a52|despensa|||[0 0 -7 16 22;#dff1f6 1 -6 14 10;p 2 -4 3 2;w 2 -5 3 1;t 6 -4 4 2;r 8 -5 1 1;y 11 -4 3 2;f0 1 -1 14 1;o 2 1 3 2;p 6 1 3 2;w 10 1 4 2;~ 2 -6 1 9;2 2 7 12 5;1 3 8 10 3
vitrinePaes|vitrine de pães|bau:paes|#a96e42|despensa|||[0 0 -7 16 22;#fff2d8 1 -6 14 10;=#d9964a 2 -4 3 2 3 4 0;=#f0bd74 2 -4 3 1 3 4 0;2 1 -1 14 1;=#d9964a 2 1 5 2 2 6 0;=#f0bd74 2 1 5 1 2 6 0;2 2 7 12 5;1 3 8 10 3
masseira|masseira|bau:masseira|#dfe5e7||pinta|sovar massa/sovando massa/em/proposito 13 lazer 7 social 2/12-25/7+|[0 1 2 14 13;[f 2 -4 12 8;w 3 -3 10 4;#f0d9b8 5 -3 6 2;K 7 -11 3 9;1 8 -11 1 8;r 11 6 2 1;n 3 6 2 1
fornoIndustrial|forno industrial|fogo:industrial|#8b9aa1|fogao|pinta||[0 0 -12 16 27;K 2 -8 12 8;*o 3 -7 10 6;*y 4 -4 8 2;f1 3 -5 10 1;K 2 3 12 8;*o 3 4 10 6;f1 3 6 10 1;r 3 -11 1 1;n 5 -11 1 1;f1 9 -11 4 1
fogaoIndustrial|fogão industrial|fogo:bocas|#59666e|fogao|||[0 0 -5 16 20;e 1 -4 14 8;(f 1 -4 5;(f 6 -4 5;(f 11 -4 5;=*o 3 -2 1 1 3 5 0;K 0 4 16 1;=r 3 6 1 1 4 3 0;2 2 9 12 4;f1 4 10 8 1
bancadaInox|bancada de inox|mesa:inox|#c3cdd0||mesa pinta|adiantar a comida/adiantando a comida/em/proposito 9 social 2/6-14/10+|@mesa:lisa;1 2 -1 5 1;f 3 1 5 1;K 8 1 2 1;n 11 0 3 2
balcaoTermico|balcão térmico|mesa:termico|#c3cdd0|despensa aquece|||[0 0 -4 16 19;=K 1 -3 4 6 3 5 0;o 2 -2 2 4;n 7 -2 2 4;y 12 -2 2 4;K 0 -12 16 3;g 1 -11 14 1;f1 1 -9 1 6;f1 14 -9 1 6;2 1 8 14 1;1 2 10 12 3
maquinaEspresso|máquina de espresso|mesa:espresso|#a96e42|cafeteira|||@mesa:lisa;[r 1 -11 14 10;f1 2 -10 12 3;K 3 -5 10 4;f1 4 -5 2 2;f1 9 -5 2 2;w 4 -2 3 2;w 9 -2 3 2;w 2 -13 3 2;w 6 -13 3 2
chopeira|chopeira|mesa:chope|#7d4e2a|||tirar um chope/tirando um chope/de/lazer 10 sossego 7 social 3/5-12/18+|@mesa:lisa;K 6 -12 4 11;y 7 -11 2 9;K 2 -12 12 3;y 3 -11 10 1;=K 3 -9 2 3 3 4 0;w 11 -2 3 3;y 11 -1 3 3
banqueta|banqueta de bar|assento:banqueta|#a9403a|assento|em cad||K 3 0 10 6;0 4 1 8 4;1 4 1 8 1;2 4 4 8 1;|f1 5 6 9;|f1 10 6 9;K 4 10 8 2;f1 5 10 6 1
balcaoBar|balcão de bar|mesa:bar|#7d4e2a||mesa||{0 -5 20;1 0 -4 16 3;2 0 -1 16 1;=2 3 3 1 10 4 4 0;e 0 11 16 1;y 3 -7 2 4;w 3 -8 2 1;g 10 -7 3 3
mesaRedonda|mesa redonda|mesa:redonda|#b0743f||mesa||K 2 -4 12 12;K 0 -2 16 8;0 3 -3 10 10;0 1 -1 14 6;1 3 -3 10 1;2 3 6 10 1;|2 7 8 6;K 4 13 8 2;(w 5 -1 6;#8fb3c4 7 1 2 2
mesaFesta|mesa de festa|mesa:festa|#f49ac1|despensa|mesa||@mesa:lisa;0 1 -2 14 14;1 1 -2 14 1;=w 1 10 2 2 4 4 0;K 4 -9 8 9;w 5 -8 6 7;2 5 -6 6 1;2 5 -3 6 1;y 7 -11 1 3;o 7 -12 1 1;r 1 1 2 2;a 12 1 2 2
bufe|bufê|mesa:bufe|#a96e42|despensa|mesa||@mesa:lisa;=K 1 -2 4 5 3 5 0;v 2 -1 2 3;r 7 -1 2 3;#f0bd74 12 -1 2 3;f1 1 -5 14 1;K 1 -5 1 4;K 14 -5 1 4
aparador|aparador|bau:aparador|#7d4e2a|louca|||[0 0 -4 16 19;1 1 -3 14 3;=2 2 3 5 8 2 7 0;=1 2 3 4 1 2 7 0;y 6 6 1 1;y 9 6 1 1;K 3 -9 4 6;w 4 -8 2 4;r 11 -8 2 2;v 11 -6 1 3
frigobar|frigobar|bau:frigobar|#39454f|despensa|||[0 2 -1 12 16;1 3 0 10 3;K 4 5 1 5;f1 4 5 1 4;*a 11 1 1 1;r 4 -5 2 4;a 7 -5 2 4;y 10 -4 3 3
`,
casa: `
mesaCentro|mesa de centro|mesa:centro|#a96e42||||K 0 2 16 9;0 1 3 14 5;1 1 3 14 1;2 1 8 14 2;K 1 11 2 4;K 13 11 2 4;r 3 4 5 2;w 3 4 5 1;v 10 2 3 3
rack|rack|bau:rack|#7d4e2a|guarda|||[0 0 1 16 14;1 1 2 14 2;K 2 6 5 4;K 9 6 5 4;f1 3 8 3 1;r 10 7 2 2;2 2 11 12 1
videogame|videogame|bau:videogame|#2f3b45|jogo|||[m 1 4 14 11;m1 2 5 12 2;[0 2 0 8 5;*n 3 2 1 1;K 10 1 5 4;r 11 2 1 1;a 13 2 1 1;K 6 5 6 1
painelFotos|painel de fotos|poste:fotos|#a96e42|||rever as fotos/revendo as fotos/em/afeto 8 tristeza -7 alegria 4/3-8/4+|K 0 -12 16 17;0 1 -11 14 15;=w 2 -10 3 4 3 4 0;=a 2 -9 3 2 2 8 0;p 6 -9 3 2;=w 2 -4 3 4 3 4 0;n 2 -3 3 2;o 6 -3 3 2;l 10 -3 3 2;|1 3 5 10;|1 12 5 10
futon|futon|leito:futon|#8d6ad0|palete assento|em sono=.84||@leito:colchao;=w 3 7 2 2 2 7 0;w 7 10 2 1
arCondicionado|ar-condicionado|poste:arcond|#eef3f4|brisa|pinta||[0 1 -12 14 26;f 3 -9 10 5;=1 3 -8 10 1 2 0 2;*n 11 -2 1 1;=2 3 2 10 1 4 0 2
aspirador|aspirador de pó|bau:aspirador|#d9483b|||aspirar em volta/aspirando em volta//limpeza 14 proposito 3/5-12/9+ luz som|K 3 3 11 10;0 4 4 9 7;1 4 4 9 2;e 6 2 5 2;K 2 12 4 3;K 11 12 4 3;K 1 -10 2 14;f1 1 -9 1 12;K 0 3 4 2
quadro|quadro|poste:quadro|#e0ad3a|olhar|||K 1 -12 14 13;0 2 -11 12 11;#8fd3f2 3 -10 10 5;v 3 -5 10 4;y 9 -9 2 2;|m 3 1 14;|m 12 1 14
quadroChaves|quadro de chaves|poste:chaves|#a96e42||~som=.3|procurar uma chave/procurando uma chave//lazer 3 proposito 2/1-3/5+|K 1 -11 14 13;0 2 -10 12 11;=y 3 -8 1 3 4 3 0;=K 3 -5 1 1 4 3 0;=y 3 -3 1 3 4 3 0;|1 3 2 13;|1 12 2 13
`,
banho: `
mictorio|mictório|agua:mictorio|#f6fafb|vaso|em pinta||K 3 -8 10 19;0 4 -7 8 17;1 4 -7 2 16;2 5 -2 6 9;a1 6 4 4 2;f 7 -12 2 4;f1 7 -12 1 4
ducha|ducha|poste:ducha|#c3cdd0|chuveiro|em||K 2 -15 2 28;0 2 -14 1 26;K 2 -15 9 2;0 3 -15 7 1;K 7 -13 6 3;1 8 -12 4 1;=a1 8 -9 1 4 3 2 0;=a1 9 -3 1 5 2 2 0;K 1 12 14 3;2 2 13 12 1
piaDupla|pia dupla|agua:piaDupla|#eef4f6|pia|pinta||{0 -3 17;=K 1 -1 6 5 2 8 0;=a1 2 0 4 3 2 8 0;=f 3 -5 2 4 2 8 0;2 1 8 14 1;K 1 -15 14 10;g 2 -14 12 8;~ 3 -13 1 6
secadorMaos|secador de mãos|poste:secador|#dfe6ea||~vento=.5|secar as mãos/secando as mãos/em/higiene 3 frio -14 sossego 3/1-2/4+ luz|[0 3 -11 10 10;1 4 -10 8 2;*n 11 -7 1 1;K 5 -2 6 2;=a1 6 1 1 3 3 2 0;K 6 5 4 10;f1 7 6 1 8
toalheiro|toalheiro|poste:toalhas|#8fd3f2|roupa|||K 1 -10 14 2;f1 2 -10 12 1;K 2 -9 6 14;0 3 -8 4 12;1 3 -8 1 12;w 3 -1 4 1;K 8 -9 6 11;p 9 -8 4 9;w 9 -3 4 1;|f1 2 4 11;|f1 13 4 11
bancoVestiario|banco de vestiário|assento:ripas|#b67a45|assento|em||K 0 2 16 8;=0 0 3 16 2 2 0 3;=1 0 3 16 1 2 0 3;K 2 10 2 5;K 12 10 2 5
armarioVestiario|armário com chave|armario:vestiario|#3f8fc4|guarda|||[0 0 -12 16 27;K 5 -11 1 24;K 10 -11 1 24;K 1 1 14 1;=1 2 -9 2 1 3 5 0;=1 2 -7 2 1 3 5 0;=1 2 4 2 1 3 5 0;=y 3 -3 1 2 3 5 0;=y 3 8 1 2 3 5 0
provador|provador|armario:provador|#a9403a|espelho|em ~fecha=.95||[m 0 -14 16 29;#3a2a35 1 -11 14 25;g 5 -9 6 16;~ 6 -8 1 12;0 1 -11 4 25;1 1 -11 1 25;2 4 -11 1 25;0 12 -11 3 25;y 0 -12 16 1
ofuro|ofurô|agua:ofuro|#a96e42||em ~frio=0|ficar de molho/de molho/em/sossego 22 frio -50 dor -22 higiene 8 suor -40/10-25/3+|K 0 -3 16 18;0 1 1 14 13;=2 4 3 1 10 3 4 0;e 0 10 16 1;K 1 -3 14 7;a 2 -2 12 5;a1 3 -2 5 1;w 9 0 2 1
bancoSauna|banco de sauna|assento:sauna|#c99657|calor assento|em|suar na sauna/suando na sauna//sossego 18 frio -60 suor 30 dor -12/8-16/16+|K 0 -6 16 21;=1 0 -5 16 2 3 0 3;2 0 3 16 1;=0 0 4 16 2 3 0 3;K 0 13 16 1
pedrasQuentes|pedras quentes|fogo:pedras|#59666e|calor|||[m 1 1 14 14;(e 2 -4 6;(f 7 -5 6;(0 4 -1 6;(f 9 0 5;o 6 2 2 1;o 10 -1 1 1;~ 5 -11 1 4;~ 9 -12 1 5
carrinhoLimpeza|carrinho de limpeza|veiculo:limpeza|#e0ad3a|lixo||dar uma geral/dando uma geral//limpeza 12 proposito 4/6-12/10+|K 1 -2 14 12;0 2 -1 6 10;1 2 -1 6 2;a 9 -4 2 4;p 12 -3 2 3;f1 9 0 5 8;K 11 -14 2 12;t 11 -13 1 10;w 9 -14 5 3;(e 2 10 5;(e 10 10 5
`,
escola: `
quadroBranco|quadro branco|armario:quadroBranco|#f6fafb|estudo|||K 0 -10 16 15;f1 1 -9 14 13;0 2 -8 12 11;a 3 -6 6 1;r 3 -3 4 1;n 8 -4 5 4;K 2 5 2 10;K 12 5 2 10;r 5 4 2 1
projetor|projetor|poste:projetor|#39454f|||projetar umas imagens/projetando umas imagens/com/lazer 12 social 3/8-20/9+ luz|[m 2 3 12 12;[0 2 -4 12 7;(f 3 -3 5;*y 5 -1 1 1;f1 10 -2 2 1;n 10 0 1 1
mesaControle|mesa de controle|mesa:controle|#59666e|||acompanhar os controles/acompanhando os controles/em/proposito 11 lazer 4/10-25/16+ luz|{0 -3 17;=K 1 -13 6 9 2 8 0;=*a 2 -12 4 6 2 8 0;=*n 2 -8 4 1 2 8 0;=r 2 1 1 1 3 5 0;=y 4 1 1 1 3 5 0;=1 2 4 2 3 4 4 0;2 1 8 14 5
monitores|parede de monitores|armario:monitores|#2f3b45|||olhar as câmeras/olhando as câmeras//lazer 7 proposito 6/5-15/10+ luz|[0 0 -13 16 28;=K 1 -12 7 7 2 7 0;=K 1 -4 7 7 2 7 0;*a 2 -11 5 5;*n 9 -11 5 5;*n 2 -3 5 5;*a 9 -3 5 5;=~ 2 -11 2 1 2 7 0;=~ 2 -3 2 1 2 7 0;f 2 6 12 1;=r 3 8 1 1 4 3 0
guiche|guichê|mesa:guiche|#3f6fb0|||atender no guichê/atendendo no guichê//social 9 proposito 9/8-20/18+|K 0 -14 16 16;g 1 -13 14 13;~ 3 -12 2 10;K 6 -5 4 5;w 7 -2 3 1;{0 0 15;1 0 1 16 2;y 4 -15 8 2
balcaoRecepcao|balcão de recepção|mesa:recepcao|#a96e42|telefone|||{0 -4 19;1 0 -3 16 3;=2 4 3 1 10 3 4 0;[r 2 -7 5 4;r1 3 -7 3 1;K 10 -8 4 5;w 11 -7 2 3;y 8 -5 1 1
caixaEletronico|caixa eletrônico|armario:atm|#3f6fb0|||sacar dinheiro/sacando dinheiro/em/sossego 8 proposito 4/2-5/18+ luz|[0 1 -11 14 26;1 2 -10 12 3;w 4 -9 8 1;K 3 -6 10 7;*a 4 -5 8 5;*w 5 -4 4 1;f1 3 2 10 3;=K 4 3 1 1 4 2 0;K 4 7 8 1;w 5 8 5 2;n 6 8 3 1
portaForte|porta-forte|armario:cofrao|#8b9aa1|guarda|||[0 0 -13 16 28;(1 2 -9 12;(f 5 -6 6;K 7 -8 2 10;K 3 -4 10 2;y 7 -4 2 2;=K 1 -10 1 2 3 0 9;2 2 6 12 1;1 3 8 10 5
detectorMetais|detector de metais|poste:portal|#8b9aa1||em|passar pelo detector/passando pelo detector//lazer 4 sossego 2/1-2/4+|K 0 -14 16 4;0 1 -13 14 2;K 0 -14 3 29;K 13 -14 3 29;0 1 -11 1 25;0 14 -11 1 25;*n 7 -13 2 1
gravador|gravador|aparelho:gravador|#39454f|||ouvir a gravação/ouvindo a gravação//lazer 8 social 2/6-14/7+ luz|[m 1 3 14 12;m1 2 4 12 3;[0 2 -5 12 9;(f 3 -4 5;(f 8 -4 5;*r 4 2 2 1
vidroEspelhado|vidro espelhado|cerca:vidro|#8fb3c4|espelho|||{0 -13 22;~ 3 -11 2 16;~ 7 -11 1 16;{e 8 7
caixasArquivo|caixas de documentos|monte:documentos|#c99657|||remexer papéis antigos/remexendo papéis antigos/em/lazer 8 proposito 4/6-16/10+|[0 0 4 10 11;[0 7 6 9 9;[0 3 -5 10 9;w 4 -6 8 2;w 5 -2 5 2;2 2 8 5 1;w 10 10 4 2
`,
hospital: `
mesaCirurgica|mesa de cirurgia|leito:cirurgia|#6fb3a2|cama|em sono=.6||K 1 -8 14 22;f1 2 -7 12 4;0 2 -3 12 14;1 2 -3 12 2;2 2 9 12 2;w 5 -6 6 4;K 6 12 4 3;f 7 12 2 2
focoCirurgico|foco cirúrgico|poste:foco|#dfe5e7||~luz=1||K 12 -14 2 28;f1 12 -13 1 26;K 3 -15 11 2;(0 0 -13 12;*w 3 -10 3 3;*w 7 -8 3 3;*y 4 -5 2 2;K 9 12 7 3
monitorCardiaco|monitor cardíaco|poste:cardiaco|#dfe5e7|||medir a pressão/medindo a pressão/em/sossego 7 medo -8/3-6/8+ luz|[0 1 -13 14 12;K 2 -12 12 8;*n 3 -8 3 1;*n 6 -11 1 6;*n 7 -7 2 1;*n 9 -9 1 3;*n 10 -8 3 1;r 3 -3 1 1;|f1 7 -1 13;K 3 12 10 3
carrinhoInstrumentos|carrinho de instrumentos|veiculo:instrumentos|#c3cdd0|kit|||K 1 -3 14 5;0 2 -2 12 3;f 3 -2 1 3;f 6 -2 1 3;r 9 -2 3 2;K 1 5 14 4;0 2 6 12 2;a 4 4 3 2;K 1 -3 1 16;K 14 -3 1 16;(e 0 11 4;(e 12 11 4
cadeiraDentista|cadeira de dentista|assento:dentista|#6fb3c4|assento|em sono=.7||K 3 -10 10 14;0 4 -9 8 12;1 4 -9 8 2;w 5 -8 6 3;K 2 2 12 9;0 3 3 10 7;1 3 3 10 2;2 3 9 10 1;K 5 11 6 4;f 6 11 4 3;f1 1 0 2 5;f1 13 0 2 5
equipo|equipo odontológico|poste:equipo|#dfe5e7|||cuidar dos dentes/cuidando dos dentes/com/higiene 16 dor -10/5-10/4+ luz|[0 3 2 10 13;K 7 -14 2 17;f1 7 -13 1 15;(y 8 -15 7;*w 10 -13 3 3;K 1 -5 10 4;a1 2 -4 2 2;f1 5 -4 1 3;f1 7 -4 1 3;r 9 -4 1 2
negatoscopio|painel de radiografias|armario:raiox|#2f3b45|||olhar as radiografias/olhando as radiografias//lazer 5 proposito 4/3-8/8+ luz|K 0 -12 16 16;*w 1 -11 14 14;0 2 -10 5 12;f1 4 -9 1 9;f1 3 -7 3 1;f1 3 -4 3 1;0 9 -10 5 12;f1 10 -8 3 3;f1 11 -5 1 5;K 2 4 2 11;K 12 4 2 11
autoclave|autoclave|bau:autoclave|#c3cdd0|lavaLouca||esterilizar os instrumentos/esterilizando os instrumentos//proposito 9 limpeza 4/4-10/16+ luz|[0 0 -4 16 19;(1 2 -2 11;(f 4 0 7;*n 13 8 1 1;r 13 6 1 1;2 2 11 12 2
diva|divã|assento:diva|#7a5a8a|assento|em sono=.8 ~comprido=1 ~macio=.7||K 0 -5 16 15;0 1 1 14 8;1 1 1 14 3;0 1 -4 5 8;1 1 -4 5 2;w 2 -3 3 3;K 1 10 2 5;K 13 10 2 5;2 1 8 14 1
gondolaRemedios|prateleira de remédios|armario:farmacia|#62b56a|kit|||[w 0 -9 16 24;0 1 -8 14 3;w 7 -8 2 3;w 6 -7 4 1;:2 -4 12 4 3;f 1 1 14 1;:2 3 12 4 2;f 1 8 14 1;:2 9 12 4 3
`,
rua: `
vaga|vaga pintada|piso:vaga|#f1f1ec||piso||0 0 0 1 16;0 15 0 1 16;0 0 0 16 1;1 6 6 4 5;1 5 8 6 1
cancela|cancela|poste:cancela|#d9483b|||levantar a cancela/levantando a cancela//lazer 4 proposito 2/1-2/5+|[e 1 0 6 15;y 2 1 4 2;K 3 -4 13 4;0 4 -3 3 2;w 7 -3 3 2;0 10 -3 3 2;w 13 -3 2 2
parquimetro|parquímetro|poste:parquimetro|#59666e|||pagar o estacionamento/pagando o estacionamento//sossego 4 proposito 2/1-3/18+|[0 3 -12 10 14;*n 5 -10 6 4;K 5 -4 6 1;y 6 -3 2 1;|f1 7 2 12;_ 4 8
vagao|vagão|veiculo:vagao|#c3cdd0|assento|em||{0 -14 29;r 0 3 16 2;K 2 -10 5 8;g 3 -9 3 6;K 9 -10 5 23;g 10 -9 3 8;f 11 0 1 12;1 0 -13 16 1;K 0 12 16 3;e1 2 13 4 1
onibus|ônibus|veiculo:onibus|#e0ad3a|assento|em||{0 -14 27;=K 1 -11 6 8 2 8 0;=g 1 -10 6 6 2 8 0;=~ 2 -10 1 6 2 8 0;e 0 3 16 1;1 0 -13 16 1;(e 1 8 7;(e 9 8 7
catraca|catraca|bau:catraca|#c3cdd0|||passar na catraca/passando na catraca//lazer 3 proposito 2/1-2/4+|[0 1 -3 7 18;1 2 -2 5 3;*n 3 0 2 1;K 8 2 8 2;f1 8 2 7 1;K 8 7 6 2;f1 8 7 5 1
mapaLinhas|mapa das linhas|poste:mapa|#f1ece0|||estudar o mapa/estudando o mapa//lazer 6 proposito 2/2-6/7+|K 0 -13 16 17;0 1 -12 14 15;r 2 -9 8 1;r 9 -9 1 7;a 3 -11 1 11;a 3 0 10 1;n 2 -4 12 1;=w 5 -4 1 1 3 3 0;|f 3 4 11;|f 12 4 11
painelHorarios|painel de horários|armario:horarios|#2f3b45|||conferir os horários/conferindo os horários//sossego 4 proposito 2/1-4/8+ luz|K 0 -13 16 16;0 1 -12 14 14;=*y 2 -10 6 1 4 0 3;=*n 10 -10 4 1 4 0 3;|f 3 3 12;|f 12 3 12
escadaRolante|escada rolante|piso:rolante|#59666e||piso ~mexe=.7||0 0 0 16 16;=2 2 1 12 1 5 0 3;=1 2 2 12 1 5 0 3;K 0 0 2 16;K 14 0 2 16;r 0 0 1 16;r 15 0 1 16
degraus|degraus|piso:degraus|#b9b2a4|assento|piso em ~alt=.3||0 0 0 16 16;=1 0 0 16 2 4 0 4;=2 0 3 16 1 4 0 4
corrimao|corrimão|cerca:corrimao|#8b9aa1|||deslizar no corrimão/deslizando no corrimão//lazer 10 alegria 5/1-3/4-14|{0 -6 4;K 2 -3 3 18;K 11 -3 3 18;1 3 -2 1 16;1 12 -2 1 16
botoeira|painel do elevador|poste:botoeira|#c3cdd0|||apertar os botões/apertando os botões//lazer 6 alegria 2/1-2/1-11 luz|[0 3 -12 10 22;*r 5 -10 6 3;=*y 5 -5 2 2 3 0 4;=*w 9 -5 2 2 3 0 4;K 6 10 4 5;f1 7 10 2 4
portaElevador|porta de elevador|armario:elevador|#a9b6bc|||chamar o elevador/chamando o elevador//sossego 3 lazer 2/1-2/4+ luz|[f 0 -15 16 30;0 2 -11 12 25;K 8 -11 1 25;1 3 -10 1 23;1 9 -10 1 23;*o 6 -14 4 2
extintor|extintor|bau:extintor|#d9483b|||conferir o extintor/conferindo o extintor//proposito 5/1-3/14+|K 4 -3 8 18;0 5 -2 6 16;1 5 -2 2 16;w 6 4 4 4;K 5 -7 6 4;e1 6 -6 4 2;K 11 -4 3 1;K 13 -3 1 8
`,
lazer: `
arquibancada|arquibancada|assento:arquibancada|#3f8fc4|assento|em|torcer/torcendo/em/lazer 13 alegria 8 social 4/6-18/3+ som|{f -3 18;=0 1 -2 6 4 2 8 0;=1 1 -2 6 1 2 8 0;f 0 4 16 1;=0 1 6 6 4 2 8 0;=1 1 6 6 1 2 8 0;f2 0 11 16 2
placar|placar|armario:placar|#2f5c4a|||acompanhar o placar/acompanhando o placar//lazer 5 social 2/2-5/6+|K 0 -14 16 17;0 1 -13 14 15;w 2 -12 5 1;w 9 -12 5 1;=K 2 -9 5 7 2 7 0;*y 3 -8 3 5;*r 10 -8 3 5;|f 3 3 12;|f 12 3 12
refletor|refletor|poste:refletor|#c3cdd0||~luz=.9||K 7 -6 3 21;f1 8 -5 1 19;K 1 -15 14 9;=*w 2 -14 3 3 3 4 0;=*w 2 -10 3 3 3 4 0;0 5 -14 1 7;_ 4 8
bancoReservas|banco de reservas|assento:reservas|#3f8fc4|assento|em ~sombra=.8||{0 -13 4;~ 1 -9 14 11;K 0 -10 1 22;K 15 -10 1 22;{f 5 5;=0 1 1 4 5 3 5 0;=1 1 1 4 1 3 5 0;K 2 10 2 5;K 12 10 2 5
linhaCampo|linha pintada|piso:linha|#f1f1ec||piso||0 0 7 16 2;2 3 8 3 1;2 9 7 4 1
bolaJogo|bola|brinca:bola|#f1ece0|jogo|||z 3 12 10 2;(0 3 3 10;K 7 7 3 2;K 4 6 1 2;K 11 6 1 2;K 7 4 2 1
pistaBoliche|pista de boliche|piso:boliche|#d9a066|jogo|piso||0 0 0 16 16;=1 3 0 1 16 4 3 0;f 0 0 2 16;f 14 0 2 16;f2 1 0 1 16;f2 14 0 1 16
pinosBoliche|pinos de boliche|esporte:pinos|#39454f|jogo|||[0 0 -8 16 23;3 1 -5 14 12;=w 2 -3 2 8 4 3 0;=r 2 -1 2 1 4 3 0;*y 5 -7 6 1;2 2 9 12 1
bolasBoliche|suporte de bolas|esporte:bolas|#8d6ad0|jogo|||[f 0 4 16 11;(0 0 -3 7;(r 5 -3 7;(a 10 -3 6;(n 2 3 6;(o 8 3 6
pistaDanca|pista de dança|piso:danca|#8d6ad0||piso em|dançar/dançando/em/lazer 22 alegria 12 social 5 suor 14/8-20/2+ som|K 0 0 16 16;0 1 1 7 7;*p 8 1 7 7;*a 1 8 7 7;1 8 8 7 7;~ 2 2 2 1;~ 9 9 2 1
mesaDJ|mesa de DJ|mesa:dj|#39454f|som|||{0 -3 17;(e 1 -2 6;(e 9 -2 6;r 4 0 1 1;r 12 0 1 1;=*n 7 -2 1 1 3 0 2;=*p 2 6 2 4 4 3 0;K 3 -9 10 5;*a 4 -8 8 3
globoEspelhos|globo de espelhos|poste:globoEspelhos|#c3cdd0|olhar|~luz=.6||K 7 -15 2 5;(0 2 -11 12;=w 4 -9 2 1 3 3 0;=*p 4 -6 2 1 3 3 2;=*a 5 -4 1 1 3 3 -2;|f 7 1 14;_ 4 8
caixaSom|caixa de som|armario:caixaSom|#2f3b45|som|||[0 2 -8 12 23;(f 4 -6 8;e 6 -4 4 4;(f 3 3 10;e 6 6 4 4;*n 12 1 1 1
cordasRingue|cordas do ringue|cerca:cordas|#d9483b||~mexe=.4||K 5 -10 6 25;0 6 -9 4 23;1 6 -9 1 23;w 0 -7 16 1;0 0 -2 16 1;a 0 3 16 1
lonaRingue|lona de ringue|piso:lona|#dfe5e7|exercicio|piso em ~macio=.4||0 0 0 16 16;1 1 1 5 1;2 4 11 7 1;2 0 15 16 1
punchingBall|punching ball|poste:punching|#a9403a|exercicio|||K 3 -14 10 2;K 7 -12 2 3;(0 4 -10 9;1 6 -8 2 3;|f1 8 -1 14;_ 4 9
supino|banco de supino|esporte:supino|#a9403a|exercicio|em||K 0 -9 16 3;f1 1 -8 14 1;K 0 -11 3 7;K 13 -11 3 7;e1 1 -10 1 5;e1 14 -10 1 5;K 5 -5 6 17;0 6 -4 4 15;1 6 -4 4 3;K 4 12 8 3;f 5 13 6 1
legPress|leg press|esporte:pernas|#3f6fb0|exercicio|em||K 2 -12 12 8;f1 3 -11 10 6;f 5 -10 6 3;K 3 -4 2 12;K 11 -4 2 12;f1 4 -3 1 8;K 4 4 8 9;0 5 5 6 6;1 5 5 6 2;K 2 12 12 3
polia|polia|esporte:polia|#59666e|exercicio|||K 1 -14 14 3;0 2 -13 12 1;K 1 -14 2 29;K 13 -14 2 29;1 1 -13 1 27;1 14 -13 1 27;=f1 4 -2 8 2 5 0 3;K 8 -11 1 9;y 7 -3 3 1;K 0 13 16 2
colchonete|colchonete|leito:colchonete|#3f9a6b|exercicio palete|em sono=.6||K 1 -3 14 17;0 2 -2 12 14;1 2 -2 12 2;=2 2 3 12 1 3 0 3;2 2 11 12 1
barraBallet|barra de dança|cerca:ballet|#a96e42|exercicio|||{0 -7 3;{0 0 3;K 2 -4 2 19;K 12 -4 2 19;1 2 -3 1 17;1 12 -3 1 17
paredeEspelhos|parede de espelhos|cerca:espelhos|#bfe0ea|espelho|||{0 -14 27;~ 3 -12 2 18;~ 7 -12 1 18;~ 11 -8 2 14;{m 11 4
vitrineTrofeus|vitrine de troféus|armario:trofeus|#7d4e2a|olhar|||[0 0 -11 16 26;=#dff1f6 2 -9 12 9 2 0 11;=y 3 -6 3 3 3 4 0;=y 4 -3 1 2 3 4 0;=y 5 5 3 3 2 5 0;=y 6 8 1 2 2 5 0;~ 2 -9 1 9
trofeu|troféu|poste:trofeu|#e0ad3a|olhar|||[m 3 5 10 10;K 3 -10 10 8;0 4 -9 8 6;1 4 -9 2 6;K 1 -8 3 4;K 12 -8 3 4;K 6 -3 4 6;0 7 -3 2 5;K 4 2 8 3;0 5 3 6 1
mesaCartas|mesa de cartas|mesa:cartas|#2f8a5a|jogo|mesa||@mesa:lisa;w 3 0 3 4;r 4 1 1 1;w 7 -1 3 4;K 8 0 1 1;(r 11 1 4;(a 11 -2 4
`,
criancas: `
piscinaBolinhas|piscina de bolinhas|brinca:bolinhas|#3f8fd6|brinquedo|em ~macio=.6||K 0 -1 16 16;0 1 0 14 14;=r 2 1 2 2 4 3 3;=y 4 2 2 2 4 3 2;=n 2 6 2 2 4 3 1;=p 3 4 2 2 4 3 2;1 1 0 14 1;2 1 12 14 2
camaElastica|cama elástica|brinca:elastica|#3f6fb0|brinquedo|em ~macio=.5 ~som=.4||K 0 -2 16 13;0 1 -1 14 11;e 3 1 10 7;e1 4 2 8 2;K 1 10 2 5;K 13 10 2 5;1 1 -1 14 1
teatroFantoches|teatro de fantoches|brinca:fantoches|#a9403a|brinquedo|||[y 0 -13 16 28;K 2 -10 12 10;#3a2a35 3 -9 10 8;0 3 -9 3 8;0 10 -9 3 8;n 6 -5 2 3;o 8 -6 2 4;0 2 1 12 12;=1 3 1 1 12 4 3 0
`,
arte: `
palco|tablado|piso:palco|#a96e42||piso em|se apresentar/se apresentando/em/lazer 12 alegria 10 social 7 proposito 6/5-14/4+ som|0 0 0 16 16;=2 0 3 16 1 4 0 4;=1 0 0 16 1 4 0 4;2 5 0 1 3;2 11 4 1 3;2 3 8 1 3;2 9 12 1 3
cortina|cortina de palco|cerca:cortina|#a9403a||~fecha=.9 ~macio=.5||{0 -15 29;=1 1 -14 1 27 4 4 0;=2 3 -14 1 27 4 4 0;y 0 -14 16 1;y 0 11 16 1
refletorPalco|refletor de palco|poste:spot|#39454f||~luz=.9||K 7 -5 2 19;f1 7 -4 1 17;[0 3 -14 10 10;(f 4 -12 8;*y 6 -10 4 4;_ 3 10
mesaMaquiagem|mesa de maquiagem|mesa:maquiagem|#f1ece0|espelho|||@mesa:lisa;K 1 -15 14 14;0 2 -14 12 12;g 4 -12 8 9;~ 5 -11 2 5;=*y 2 -13 1 1 2 11 0;=*y 2 -9 1 1 2 11 0;=*y 2 -5 1 1 2 11 0;r 4 1 1 3;p 6 1 3 2;a 11 1 2 2
fundoFoto|fundo de estúdio|cerca:fundo|#8fb3c4|||posar para uma foto/posando para uma foto//lazer 8 alegria 7/2-6/1+|{0 -14 25;1 2 -12 12 10;{e -15 3;0 0 9 16 6;1 0 9 16 1
luzEstudio|luz de estúdio|poste:softbox|#39454f||~luz=1||K 7 -4 2 17;f1 7 -3 1 15;K 1 -15 14 11;*w 2 -14 12 9;0 2 -14 1 9;0 13 -14 1 9;K 3 12 3 3;K 10 12 3 3;K 5 11 6 2
cameraTripe|câmera no tripé|poste:tripe|#2f3b45|arte|||[0 3 -10 9 8;(f 6 -9 6;a 8 -7 2 2;r 4 -9 1 1;K 4 -2 2 17;K 10 -2 2 17;K 7 -2 2 14;f1 4 0 1 13;f1 10 0 1 13
ampliador|ampliador de fotos|aparelho:ampliador|#39454f|arte|||[m 1 3 14 12;m1 2 4 12 3;K 10 -14 2 17;f1 10 -13 1 15;[0 3 -13 8 7;f 5 -6 4 2;*r 6 -4 2 1;w 4 1 6 2
bandejas|bandejas de revelação|mesa:bandejas|#59666e|arte|mesa||@mesa:lisa;=K 1 -2 4 7 3 5 0;r 2 -1 2 5;a 7 -1 2 5;w 12 -1 2 5;w 2 0 2 2
varalFotos|varal de fotos|poste:varalFotos|#c3cdd0|olhar|||K 0 -12 2 27;K 14 -12 2 27;0 0 -11 1 25;0 15 -11 1 25;0 2 -10 12 1;=K 2 -9 4 6 3 4 0;=w 2 -9 3 5 3 4 0;a 3 -8 1 3;n 7 -8 1 3;o 11 -8 1 3;=r 3 -10 1 2 3 4 0
mesaCorte|mesa de corte|mesa:corte|#c99657|arte roupa|mesa||@mesa:lisa;a 2 -1 9 6;a1 2 -1 9 1;y 2 5 12 1;=K 3 5 1 1 5 2 0;f1 12 0 1 4;f1 14 0 1 4;r 12 3 3 1
rolosTecido|rolos de tecido|armario:rolos|#a96e42|roupa|||[0 0 -11 16 26;3 1 -10 14 24;r 2 -9 2 23;a 5 -8 2 22;y 8 -9 2 23;p 12 -8 2 22;~ 2 -9 1 23;~ 5 -8 1 22;~ 12 -8 1 22;0 1 2 14 2
escultura|escultura|poste:escultura|#c9b38c|olhar|||[f 2 7 12 8;K 5 -13 7 20;0 6 -12 5 7;1 6 -12 2 7;0 7 -5 4 5;0 6 0 5 6;1 6 0 2 6;K 8 -9 2 3
pedestal|peça de museu|poste:pedestal|#e0ad3a|olhar|||[b 3 2 10 13;b1 4 3 8 2;K 3 -11 10 13;#dff1f6 4 -10 8 11;K 5 -6 6 7;0 6 -5 4 5;1 6 -5 1 5;~ 5 -9 1 8
mesaGravacao|mesa de gravação|mesa:mixagem|#59666e|som|||{0 -3 17;1 0 -2 16 1;=K 1 0 1 6 7 2 0;=*n 1 1 1 1 4 4 0;=w 3 3 1 1 3 4 0;=r 1 4 1 1 2 8 0;K 3 -11 10 8;*a 4 -10 8 5;*n 5 -8 5 1
teclado|teclado|musica:teclado|#39454f|instrumento|||K 0 -1 16 7;0 1 0 14 2;w 1 2 14 3;=K 2 2 1 2 6 2 0;*r 3 0 1 1;*n 5 0 3 1;K 3 6 2 9;K 11 6 2 9;K 4 9 8 2
guitarra|guitarra|poste:guitarra|#e8503a|instrumento|||K 7 -14 3 14;t 8 -13 1 13;K 5 -15 7 3;w 6 -14 5 1;K 3 -1 10 5;K 4 4 8 3;K 2 6 12 6;0 4 0 8 3;0 5 3 6 4;0 3 7 10 4;1 4 0 2 3;w 6 2 4 2;f1 7 8 2 2;K 5 12 2 3;K 9 12 2 3
`,
fe: `
urna|urna com flores|bau:urna|#6b4527|oracao|~plano=0||K 1 -9 14 23;0 2 -8 12 21;1 2 -8 12 2;2 12 -6 2 19;y 2 2 1 3;y 13 2 1 3;w 4 -6 8 6;p 5 -6 2 2;v 8 -5 2 2;y 9 -3 2 1;p 6 -3 2 1
coroaFlores|coroa de flores|poste:coroa|#4f9a48|olhar|||(0 1 -12 14;#3a2a35 6 -8 4 5;=p 3 -10 2 2 3 4 0;w 2 -6 2 2;w 12 -6 2 2;=p 4 -2 2 2 3 3 0;w 5 1 6 2;|m 4 1 14;|m 11 1 14
livroPresenca|livro de presença|mesa:livro|#7d4e2a|||escrever uma lembrança/escrevendo uma lembrança/em/tristeza -12 afeto 6 culpa -5/3-8/8+|@mesa:lisa;w 3 -1 5 5;w 8 -1 5 5;f 8 -1 1 5;=f1 4 0 3 1 2 0 2;=f1 10 0 2 1 2 0 2;K 11 -5 1 6;y 11 -5 1 1
confessionario|confessionário|armario:confessionario|#6b4527||~fecha=.8|desabafar baixinho/desabafando baixinho/em/culpa -18 sossego 9 tristeza -6/5-12/10+|[0 0 -14 16 29;1 1 -13 14 2;#3a2a35 2 -9 5 22;#3a2a35 9 -9 5 22;l 2 -9 5 12;l1 2 -9 1 12;=2 9 -8 5 1 4 0 3;y 7 -12 2 2
`,
fazenda: `
mudas|bancada de mudas|mesa:mudas|#a96e42|planta|||@mesa:lisa;=K 0 0 4 4 4 4 0;=t 1 1 2 2 4 4 0;=v 1 -3 2 4 4 4 0;=v1 1 -4 1 2 4 4 0;r 6 -4 1 1;p 10 -4 1 1
irrigador|irrigador|poste:irrigador|#3f8fc4||~agua=.4|brincar na água/brincando na água/de/lazer 12 calor -40 alegria 8/4-10/2-12|K 6 5 4 10;0 7 6 2 8;K 4 3 8 3;f1 5 4 6 1;=a1 2 -3 1 3 2 11 0;=a1 4 -6 1 4 2 7 0;a1 7 -8 2 4;a1 0 1 1 3;a1 15 1 1 3
orquideas|orquídeas|verde:orquideas|#c77dd0|planta olhar|||K 4 7 8 8;#b8683c 5 8 6 6;v 4 3 3 4;v 9 4 3 3;=v 6 -8 1 12 2 3 0;K 3 -10 5 4;0 4 -9 3 2;y 5 -9 1 1;K 8 -12 5 4;0 9 -11 3 2;y 10 -11 1 1;K 9 -6 5 4;1 10 -5 3 2
viveiroAves|viveiro de pássaros|bicho:viveiro|#8b9aa1|bicho olhar|||K 0 -14 16 29;#dfeee6 1 -13 14 27;v 2 2 3 8;m 7 -4 1 16;m 3 -4 10 1;a 4 -7 3 3;a1 4 -7 1 1;y 10 -8 3 3;r 9 4 3 3;=0 1 -13 1 27 5 3 0;0 0 -14 16 1
regador|regador|bau:regador|#5b9a6f|||regar em volta/regando em volta//proposito 9 sossego 5/4-9/4+|K 4 3 9 11;0 5 5 7 8;1 5 5 2 8;K 5 -1 7 2;K 11 0 2 5;K 0 3 5 3;0 1 4 4 1;K 0 1 2 4;a1 6 4 5 1
vasosEmpilhados|vasos empilhados|monte:vasos|#b8683c|||plantar uma muda num vaso/plantando uma muda num vaso//proposito 12 sossego 6/8-16/5+|K 1 6 8 9;0 2 7 6 7;1 2 7 6 2;K 0 4 10 4;1 1 5 8 2;K 9 8 7 7;0 10 9 5 5;K 9 6 7 4;1 10 7 5 2;K 2 0 6 5;0 3 1 4 3;v 4 -5 1 6;v 2 -4 2 2;v 5 -6 2 2
cavalo|cavalo|bicho:cavalo|#8a5632|bicho|||K 2 -4 11 9;0 3 -3 9 7;1 3 -3 7 2;K 10 -12 6 11;0 11 -11 4 9;e 10 -12 2 9;K 14 -8 1 1;=K 3 4 3 11 2 6 0;=0 4 4 1 10 2 6 0;K 0 -3 3 9;e 1 -2 1 7
vaca|vaca|bicho:vaca|#f1ece0|bicho|||K 1 -3 12 10;0 2 -2 10 8;e 3 -1 3 3;e 8 1 3 4;K 10 -7 6 8;0 11 -6 4 6;p 11 -2 4 2;K 14 -5 1 1;K 9 -8 2 2;=K 2 6 3 9 2 7 0;=0 3 6 1 8 2 7 0;p 6 7 3 2
ovelha|ovelha|bicho:ovelha|#e8e2d2|bicho|||K 2 -3 11 11;K 1 -1 13 7;0 3 -2 9 9;0 2 0 11 5;1 3 -2 7 2;2 4 6 7 1;K 10 -3 6 6;e 11 -2 4 4;w 13 -1 1 1;=K 3 8 2 7 2 6 0
porco|porco|bicho:porco|#f0a6b0|bicho|||K 1 1 13 10;0 2 2 11 8;1 2 2 9 2;K 10 2 6 6;0 11 3 4 4;2 13 5 2 2;K 12 4 1 1;=K 3 10 2 5 2 7 0;K 0 3 2 2
coelheira|coelheira|bicho:coelho|#f1ece0|bicho|||[m 0 -2 16 17;#3a2620 1 1 14 9;=f1 2 1 1 9 5 3 0;K 4 3 7 6;0 5 4 5 4;K 4 0 3 4;0 5 0 1 3;p 5 1 1 2;K 5 5 1 1;#dcb74f 1 10 14 3
patos|patos|bicho:pato|#f1ece0|bicho|||K 1 5 9 6;0 2 6 7 4;K 6 0 5 7;0 7 1 3 5;o 10 3 3 1;K 8 2 1 1;K 9 9 7 5;y 10 10 5 3;K 12 6 4 4;y 13 7 2 2;o 3 11 1 2;o 6 11 1 2
tartaruga|tartaruga|bicho:tartaruga|#5b9a58|bicho|||K 2 4 11 8;0 3 5 9 5;1 4 5 5 2;=2 5 6 1 4 2 3 0;K 12 6 4 4;v1 13 7 2 2;K 14 7 1 1;=v1 3 11 2 2 2 7 0
cafezal|pé de café|verde:cafe|#3f7d3a|colheita|||K 7 4 3 11;t 8 5 1 9;^2 -8 12 13;=r 4 -6 2 1 3 4 2;=r 5 -1 1 2 3 3 0
laranjeira|laranjeira|verde:laranja|#4f9a48|colheita|~alt=4||K 5 1 6 14;t 6 2 4 12;^0 -8 9 9;^7 -9 9 9;^3 -14 10 9;=o 2 -6 2 2 4 4 -1;=o 5 -11 2 2 2 4 1
videira|parreira|verde:videira|#4f9a48|colheita|~alt=2||K 0 -12 2 27;K 14 -12 2 27;m 0 -11 1 25;m 14 -11 1 25;^1 -13 14 7;=l 3 -5 2 4 3 4 0;=l 3 -1 1 2 3 4 0
girassol|girassóis|verde:girassol|#f2c84a|olhar planta|||=v 3 -5 1 20 3 5 0;=v 4 4 2 1 3 5 0;(0 1 -11 6;(0 6 -14 6;(0 10 -9 6;t 3 -9 2 2;t 8 -12 2 2;t 12 -7 2 2
`,
natureza: `
capimAlto|capim alto|verde:capim|#8fb84a||~fecha=.5 ~alt=1||=K 1 -3 3 18 5 3 0;=0 2 -2 1 16 5 3 0;=1 2 -4 1 4 3 5 0;=2 3 2 1 12 4 3 0
feto|samambaia do mato|verde:feto|#4fa556|olhar|~alt=.6||K 6 8 5 7;K 1 2 6 4;K 9 2 7 4;K 3 -2 5 6;K 9 -3 5 6;K 0 5 4 6;K 13 5 3 6;0 2 3 5 2;0 10 3 5 2;0 4 -1 3 4;0 10 -2 3 4;0 1 6 2 4;0 14 6 1 4;1 4 -1 1 3;1 12 -2 1 3;1 2 3 3 1;1 12 3 3 1;2 7 5 3 9;1 7 5 1 7;0 5 5 7 2
arbustoFlorido|arbusto florido|verde:florido|#4f8c43|olhar planta|~alt=1||^1 -4 14 17;=p 3 -2 2 2 4 3 2;=w 3 5 2 2 3 4 1
rochedo|rochedo|monte:rochedo|#8d8f98||~alt=1.8 ~plano=.2 ~duro=1 ~frio=.3 ~sombra=.6||K 1 -12 13 26;K 0 -4 16 19;0 2 -11 10 24;0 1 -3 14 17;1 2 -11 4 10;1 1 -3 4 8;2 10 -8 3 20;2 3 8 11 5;3 6 -4 1 8;v 3 12 4 2
fonteTermal|fonte termal|agua:termal|#5fc0c4|nadar olhar|em agua ~frio=0|ficar de molho na água quente/de molho na água quente//sossego 20 frio -60 dor -16 higiene 8/10-22/3+|0 0 0 16 16;1 2 4 5 1;1 8 10 5 1;~ 4 -6 1 6;~ 10 -8 1 7;~ 7 2 1 4;f 0 0 2 3;f 13 1 3 2;f 1 13 3 3;f 12 12 3 3
caixaDagua|caixa d'água|agua:caixadagua|#3f8fc4|nascente|~alt=3||K 1 -14 14 14;0 2 -13 12 12;1 3 -13 3 12;K 0 -15 16 3;1 1 -14 14 1;K 3 0 2 15;K 11 0 2 15;f1 3 1 1 13;f1 12 1 1 13;K 3 7 10 1
`,
acampamento: `
jangada|jangada|leito:jangada|#a96e42|palete assento|em sono=.66||K 0 -6 16 21;=0 1 -5 2 19 5 3 0;=1 1 -5 1 19 5 3 0;=b 1 -1 14 1 2 0 9
conchas|conchas|piso:conchas|#f1d9c4|olhar|piso ~belo=.7|catar conchas/catando conchas//lazer 9 alegria 4 sossego 3/4-10/2+|0 3 4 4 3;1 4 4 2 1;2 4 6 2 1;p 10 8 3 3;w 11 8 1 1;0 5 11 2 2;o 11 3 2 2
binoculo|binóculo fixo|poste:binoculo|#59666e|||olhar ao longe/olhando ao longe//lazer 10 sossego 7/3-8/4+|K 7 -2 3 17;f1 8 -1 1 15;_ 4 9;K 1 -10 14 8;0 2 -9 5 6;0 9 -9 5 6;a1 2 -8 2 3;a1 9 -8 2 3
telescopio|telescópio|poste:telescopio|#3f6fb0|||olhar o céu/olhando o céu//lazer 14 sossego 8 alegria 3/5-14/5+|K 1 -12 6 6;0 2 -11 4 4;K 5 -9 6 6;0 6 -8 4 4;K 9 -6 5 5;0 10 -5 3 3;a1 2 -11 1 4;K 7 -2 2 8;K 3 5 2 10;K 11 5 2 10;K 7 5 2 10;f1 3 7 1 7;f1 11 7 1 7
`,
oficina: `
elevadorCarro|carro no elevador|veiculo:elevador|#4d7dbb|||trabalhar no carro/trabalhando no carro//proposito 16 lazer 4 higiene -7/15-35/16+|K 0 -14 2 29;K 14 -14 2 29;y 0 -13 1 27;y 15 -13 1 27;K 2 -14 12 12;0 3 -10 10 7;1 3 -10 10 1;K 4 -14 8 5;g 5 -13 6 3;(e 2 -4 4;(e 10 -4 4;K 1 0 14 2;y 2 0 12 1;f 7 4 3 2
caixaFerramentas|caixa de ferramentas|bau:ferramentas|#d9483b|arte|||[0 1 4 14 11;1 2 5 12 3;K 0 3 16 2;K 4 -1 8 2;K 4 -1 2 5;K 10 -1 2 5;f1 3 1 1 3;y 7 1 2 2;K 7 8 2 2;y 7 8 2 1
compressor|compressor de ar|bau:compressor|#3f6fb0|||encher uns pneus/enchendo uns pneus//proposito 7 lazer 2/3-7/12+ luz som|K 0 2 16 9;0 1 3 14 7;1 1 3 14 2;[e 3 -5 7 8;(f 9 -5 6;*r 11 -3 1 1;(e 1 10 5;(e 10 10 5
caldeira|caldeira|fogo:caldeira|#8b5a4a|calor|||[0 1 -11 14 26;=2 1 -6 14 1 3 0 6;(f 4 -9 7;*r 7 -7 1 3;K 4 4 8 7;*o 5 5 6 5;*y 6 7 4 2;K 11 -15 3 5;f 12 -15 1 5
bombaAgua|bomba d'água|bau:bomba|#3f6fb0|energia|||[0 2 3 9 12;(f 3 5 7;K 10 5 6 4;f1 10 6 5 2;K 4 -8 4 12;f1 5 -7 2 10;K 4 -9 10 3;f1 5 -8 8 1;r 13 10 2 2
tubulacao|tubulação|cerca:tubos|#8b9aa1||~som=.8 ~frio=.3||{0 -11 5;{0 -4 5;{0 4 6;K 4 -12 3 23;1 5 -12 1 23;(r 9 -7 6
valvula|registro|poste:valvula|#d9483b|||ajustar o registro/ajustando o registro//proposito 6 lazer 2/2-5/10+|K 6 -1 4 16;f1 7 0 2 14;(0 1 -13 14;#3a2a35 4 -10 8 8;K 7 -12 2 12;K 2 -7 12 2;y 7 -7 2 2
motorGrande|motor|bau:motor|#59666e||~som=.8|escutar o motor/escutando o motor//lazer 5 proposito 4/2-6/6+|[0 0 -4 16 19;=f1 2 -2 3 7 3 4 0;=2 2 0 3 1 3 4 0;r 2 7 3 2;y 12 8 2 2;K 5 -9 6 6;f 6 -8 4 4;2 1 11 14 3
transpaleteira|transpaleteira|veiculo:transpalete|#e0ad3a|||arrumar o estoque/arrumando o estoque//proposito 13 limpeza 5 suor 10/10-25/18+|K 2 -12 2 17;0 2 -11 1 15;K 0 -13 6 3;r 1 -12 4 1;[0 1 4 14 5;K 3 9 3 6;K 10 9 3 6;f1 4 9 1 5;f1 11 9 1 5;[m 6 -5 9 9;m1 7 -4 7 2
estanteEstoque|estante de estoque|armario:estoque|#8b9aa1|guarda|||K 0 -14 2 29;K 14 -14 2 29;0 0 -13 1 27;0 15 -13 1 27;3 2 -12 12 25;[m 2 -13 6 7;[r 8 -12 6 6;[a 3 -5 9 7;[m 2 4 5 7;[y 8 5 6 6;=K 0 -6 16 2 3 0 8;=1 1 -6 14 1 3 0 8
placaSolar|placa solar|poste:solar|#2f4f8a|energia|||K 0 -9 16 14;0 1 -8 14 12;=1 1 -5 14 1 3 0 3;=1 4 -8 1 12 3 4 0;|f1 7 5 9;_ 4 8
`,
loja: `
carrinhoMalas|carrinho de malas|veiculo:malas|#e0ad3a|||arrumar as malas/arrumando as malas//proposito 6 limpeza 2/3-8/8+|K 0 -14 16 2;0 1 -14 14 1;K 0 -14 2 27;K 14 -14 2 27;0 0 -13 1 25;0 15 -13 1 25;K 0 11 16 2;r 1 11 14 1;[t 2 1 7 10;[a 8 4 6 7;[r 3 -5 8 7;(e 1 12 3;(e 11 12 3
`,
};
const USOS = {
  porquinho: 'guardar umas moedas/guardando umas moedas/em/proposito 5 alegria 3/1-2/4+', cestoRoupa: 'separar a roupa/separando a roupa//limpeza 8/3-6/7+', varalChao: 'recolher a roupa/recolhendo a roupa//limpeza 7 proposito 3/3-6/8+', baldeEsfregao: 'passar um pano no chão/passando um pano no chão//limpeza 15 suor 6/5-12/9+',
  impressora: 'imprimir uns papéis/imprimindo uns papéis/em/proposito 7/2-5/8+ luz', servidor: 'conferir as máquinas/conferindo as máquinas//proposito 8 lazer 3/3-8/16+ luz', balanca: 'se pesar/se pesando/em/proposito 4 lazer 2/1-2/5+', caixaCorreio: 'ver se chegou carta/vendo se chegou carta//lazer 4 social 5/1-2/6+',
  moto: 'lustrar a moto/lustrando a moto//lazer 9 proposito 4/6-14/14+', registradora: 'atender no caixa/atendendo no caixa//social 8 proposito 9/8-20/16+ luz', carrinhoMercado: 'passear de carrinho/passeando de carrinho//lazer 11 alegria 6/2-5/2-12', manequim: 'provar combinações/provando combinações/em/lazer 7 proposito 3/4-9/6+',
  escada: 'subir na escada/subindo na escada//lazer 6 proposito 4/1-4/6+', trocador: 'arrumar o trocador/arrumando o trocador//limpeza 6 proposito 4/2-5/12+', cone: 'brincar de zigue-zague/brincando de zigue-zague//lazer 8/2-5/3-12', lampiao: 'acender o lampião/acendendo o lampião//escuro -70 medo -10 sossego 3/1-2/10+', telaCinema: 'ver o que está passando/vendo o que está passando//lazer 8/4-10/3+ luz', semaforo: 'esperar o sinal/esperando o sinal//sossego 2 proposito 1/1-2/4+', placa: 'ler a placa/lendo a placa//lazer 3 proposito 1/1-1/6+', carroca: 'subir na carroça/em cima da carroça//lazer 9 alegria 4/3-8/3-14', entulho: 'procurar algo que sirva/procurando algo que sirva/em/proposito 7 lazer 4 higiene -4/5-12/9+', tijolos: 'empilhar tijolos/empilhando tijolos//proposito 9 suor 9/6-15/12+', lenha: 'rachar lenha/rachando lenha//proposito 11 suor 16 raiva -14/6-14/15+', guardaSol: 'ficar na sombra/na sombra/de/calor -34 sossego 6/6-15/0+', soro: 'ajeitar o soro/ajeitando o soro//proposito 4/1-2/16+',
};
J.CATEGORIAS_NOVAS = { salao: ['Salão de beleza', `
cadeiraBarbeiro|cadeira de barbeiro|assento:barbeiro|#a9403a|assento|em|cortar o cabelo/cortando o cabelo/em/higiene 14 sossego 7 alegria 6/12-25/2+|K 3 -10 10 13;0 4 -9 8 11;1 4 -9 8 2;K 5 -13 6 4;w 6 -12 4 2;K 1 -1 14 8;0 2 0 12 6;1 4 1 8 3;f1 2 -1 2 2;f1 12 -1 2 2;K 6 7 4 5;f1 7 7 2 5;K 3 12 10 3;f1 4 13 8 1
posteBarbearia|poste de barbearia|poste:barbeiro|#e8503a|olhar|||(f 4 -15 8;K 4 -8 8 17;w 5 -7 6 15;=0 5 -6 6 2 3 0 5;=a 5 -4 6 1 3 0 5;K 3 9 10 6;f1 4 10 8 4
lavatorio|lavatório de cabelo|assento:lavatorio|#39454f||em ~agua=.3|lavar o cabelo/lavando o cabelo/em/higiene 20 suor -20 sossego 9/5-10/2+|K 2 -12 12 8;w 3 -11 10 6;a1 5 -10 6 3;f1 7 -14 2 4;K 3 -4 10 12;0 4 -3 8 10;1 4 -3 8 2;K 2 7 12 6;0 3 8 10 3;1 3 8 10 1;K 5 12 6 3
secadorSalao|secador de salão|assento:secador|#c98dd0|assento|em ~vento=.4||K 3 -15 10 9;w 4 -14 8 7;f1 5 -8 6 2;K 12 -10 2 20;K 3 -4 10 9;0 4 -3 8 7;1 4 -3 8 1;K 2 4 12 7;0 3 5 10 4;1 3 5 10 1;K 4 11 2 4;K 10 11 2 4
mesaManicure|mesa de manicure|mesa:manicure|#f49ac1||mesa|fazer as unhas/fazendo as unhas/em/higiene 10 sossego 8 social 2/10-22/8+|@mesa:lisa;w 2 0 6 4;r 9 -1 1 3;p2 11 -1 1 3;l 13 -1 1 3;K 3 -6 2 6;*w 3 -6 5 2
`] };
for (const a in NOVAS) J.somarPecas(a, null, NOVAS[a]); for (const a in J.CATEGORIAS_NOVAS) J.somarPecas(a, J.CATEGORIAS_NOVAS[a][0], J.CATEGORIAS_NOVAS[a][1]);
for (const t in USOS) J.OBJ[t].faz = J.lerUso(USOS[t]);

const b = (nome, no, dormir, piso, parede, leg, linhas, mais) => { const l = {}; for (const x of leg.split(' ')) if (x) { const q = x.split('='); l[q[0]] = q[1]; } return Object.assign({ nome, no, dormir, piso, parede, leg: l, linhas: linhas.split('/') }, mais); }, como = c => ({ como: c }), ar = c => ({ como: c || 'patio', ar: 1 }), mato = c => ({ como: c || 'mata', ar: 1, natural: 1 });
Object.assign(J.BLOCOS, {
  acougue: b('Açougue', 'no açougue', -3, 'banheiro', 'banheiro', 'C=balcaoCarnes g=ganchos k=cepo z=balancaMesa f=freezer', 'ggg.ffW/......./k.....k/......./CCC.CCC/......./L.z.O.N', como('mercado')),
  adega: b('Adega', 'na adega', 1, 'corredor', 'pedra', 'a=adega p=pipa b=barril m=mesaRedonda t=banqueta v=velas', 'aaa.aaa/......./p.....p/......./tm...mt/......./b.v.b.b', como('almoxarifado')),
  banco: b('Agência bancária', 'na agência', 0, 'corredor', 'escritorio', 'g=guiche v=portaForte q=arquivo s=poltrona e=caixaEletronico d=detectorMetais', 'vgg.ggq/......./......./......./s.s.s.s/......./eee.d.L', como('escritorio')),
  alfaiataria: b('Alfaiataria', 'na alfaiataria', 1, 'nobre', 'madeira', 'r=rolosTecido a=arara C=mesaCorte q=maquinaCostura m=manequim u=espelho p=provador', 'rrr.rra/......./C.....q/......./C.....q/......./m.m.u.p', como('mercado')),
  alojamento: b('Alojamento', 'no alojamento', 6, 'almoxarifado', 'madeira', 'k=beliche a=armarioVestiario', 'k.k.k.k/......./k.....k/......./k.....k/......./aaL.Laa', como('quarto')),
  ambulatorio: b('Ambulatório', 'no ambulatório', 3, 'enfermaria', 'enfermaria', 'm=maca b=biombo k=armarioRemedio i=carrinhoInstrumentos h=monitorCardiaco z=balanca', 'mbm.bmk/......./i.....h/......./K.....W/c....../c.c.z.L', como('enfermaria')),
  apartamento: b('Apartamento conjugado', 'no apartamento', 5, 'quarto', 'sala', 'a=guardaRoupa', 'B.a.GFW/b...cM./......./......./S...%.V/T...%.D/L.E.%.W', como('quarto')),
  arquibancada: b('Arquibancada', 'na arquibancada', -4, 'calcada', 'patio', 'a=arquibancada r=refletor p=placar', 'r.p.p.r/......./aaa.aaa/......./aaa.aaa/......./aaa.aaa', ar()),
  arquivo: b('Arquivo', 'no arquivo', 2, 'escritorio', 'escritorio', 'a=arquivo x=caixasArquivo', 'aaa.aaa/......./xxx.xxx/......./EEE.EEE/......./Kc..x.L', como('escritorio')),
  atelieArtes: b('Ateliê', 'no ateliê', 2, 'sala', 'corredor', 'b=bancada k=cavalete t=torno e=escultura q=quadro', 'bb..bbW/......./k.....k/......./t.....e/......./E.q.S.L', como('sala')),
  auditorio: b('Auditório', 'no auditório', 3, 'nobre', 'nobre', 't=telaCinema p=palco m=microfone s=poltronaCinema r=projetor', 'ttt.ttt/pmppppp/......./......./sss.sss/......./sss.ssr', como('sala')),
  banheiroPublico: b('Banheiro público', 'no banheiro público', -20, 'banheiro', 'banheiro', 'm=mictorio d=secadorMaos p=piaDupla t=trocador x=lixeira', 'V%V.V%V/......./m.m.m.m/......./......./......./ppp.dtx', como('banheiro')),
  barbearia: b('Barbearia', 'na barbearia', 0, 'cozinha', 'madeira', 'e=penteadeira b=cadeiraBarbeiro l=lavatorio s=poltrona j=bancaJornal p=posteBarbearia', 'eee.eeW/bbb.bb./......./......./l.....l/......./s.s.j.p', como('sala')),
  bilheteria: b('Bilheteria', 'na bilheteria', -1, 'mercado', 'praca', 'g=guiche h=painelHorarios c=cordao b=bancoPraca m=maquinaRefri', 'ggg.ggh/......./cc...cc/......./cc...cc/......./b.b.m.L', como('caixas')),
  boate: b('Boate', 'na boate', -4, 'asfalto', 'nobre', 's=caixaSom j=mesaDJ A=chopeira d=pistaDanca b=balcaoBar q=banqueta g=globoEspelhos p=poltrona', 'sjj.jsA/......./ddddddd/ddddddd/ddddddd/qqq..../bbb.gpp', como('sala')),
  boliche: b('Boliche', 'no boliche', 0, 'nobre', 'sala', 'n=pinosBoliche p=pistaBoliche b=bolasBoliche m=maquinaRefri', 'nnn.nnn/ppp.ppp/ppp.ppp/......./b.b.b.b/......./S.S.m.N', como('sala')),
  brinquedoteca: b('Brinquedoteca', 'na brinquedoteca', 3, 'quadra', 'infantil', 's=estanteBaixa f=teatroFantoches c=casinha p=piscinaBolinhas b=blocosMontar t=trenzinho u=urso q=pufe E=escorregador', 's.s.f.c/......./p.....b/......./t.....u/......./q.E.q.L', como('sala')),
  cafeteria: b('Cafeteria', 'na cafeteria', -1, 'sala', 'madeira', 'e=maquinaEspresso v=vitrineDoces m=mesaRedonda', 'eNv.vOW/......./cmc.cmc/......./cmc.cmc/......./S.L.L.S', como('praca')),
  camarim: b('Camarim', 'no camarim', 3, 'nobre', 'rosa', 'm=mesaMaquiagem a=arara u=espelho f=frigobar', 'mmm.mmm/ccc.ccc/......./......./a.....a/......./S.u.f.L', como('quarto')),
  campoFutebol: b('Campo de futebol', 'no campo', -5, 'patio', 'patio', 'r=refletor t=trave l=linhaCampo b=bolaJogo', 'r.t.t.r/......./..b..../lllllll/......./......./r.t.t.r', mato('patio')),
  capela: b('Capela', 'na capela', 3, 'corredor', 'pedra', 'f=coroaFlores v=velas a=altar i=bancoIgreja c=confessionario', 'fva.avf/......./ii...ii/......./ii...ii/......./ii...ic', como('sala')),
  centralMonitoramento: b('Central de monitoramento', 'na central', 1, 'escritorio', 'escritorio', 'm=monitores d=mesaControle s=servidor', 'mmm.mmm/......./......./......./ddd.ddd/ccc.ccc/s.s.S.L', como('escritorio')),
  centroCirurgico: b('Centro cirúrgico', 'no centro cirúrgico', 0, 'enfermaria', 'enfermaria', 'k=armarioRemedio p=piaDupla f=focoCirurgico h=monitorCardiaco m=mesaCirurgica i=carrinhoInstrumentos z=autoclave', 'kkz.ppp/......./f.h.h.f/......./m.....m/......./i.A.A.i', como('enfermaria')),
  salaCirurgia: b('Sala de cirurgia', 'na sala de cirurgia', 0, 'enfermaria', 'banheiro', 'k=armarioRemedio f=focoCirurgico h=monitorCardiaco i=carrinhoInstrumentos m=mesaCirurgica s=soro n=negatoscopio', 'kn..n.W/......./.f...f./......./imh.imh/......./A.s.s.k', como('enfermaria')),
  churrasco: b('Área de churrasco', 'na churrasqueira', -2, 'calcada', 'patio', 'h=churrasqueira r=rede', 'hhN.NWG/......./cMc.cMc/......./cMc.cMc/......./r.L.L.r', ar()),
  clinica: b('Clínica', 'na clínica', 1, 'enfermaria', 'enfermaria', 'm=maca s=soro k=armarioRemedio z=balanca r=balcaoRecepcao q=quadro', 'm%k.k%m/s.....s/......./......./z.....W/......./rr..cqc', como('enfermaria')),
  consultorioDentista: b('Consultório odontológico', 'no consultório', 0, 'enfermaria', 'escritorio', 'e=equipo d=cadeiraDentista n=negatoscopio k=armarioRemedio a=autoclave j=bancaJornal', 'e.n.k.W/d....../......./......./K.....a/c....../c.c.j.L', como('enfermaria')),
  cozinhaIndustrial: b('Cozinha industrial', 'na cozinha industrial', -4, 'banheiro', 'banheiro', 'f=fogaoIndustrial o=fornoIndustrial m=masseira i=bancadaInox t=balcaoTermico z=freezer e=armarioCozinha l=lavaLoucas', 'fff.oom/......./iii.iii/......./ttt.iii/......./zzG.eWl', como('cozinha')),
  deposito: b('Depósito', 'no depósito', 4, 'almoxarifado', 'almoxarifado', 'e=estanteEstoque t=transpaleteira c=caixas s=sacos', 'eee.eee/......./eee.eee/......./c.....t/......./ccs.sXX', como('almoxarifado')),
  dormitorio: b('Dormitório', 'no dormitório', 6, 'quarto', 'quarto', 'n=criadoMudo a=guardaRoupa u=espelho', 'BnB.BnB/b.b.b.b/......./......./......./......./aau.Yaa', como('quarto')),
  elevador: b('Elevador', 'no elevador', -3, 'almoxarifado', 'escritorio', 'e=paredeEspelhos b=botoeira p=portaElevador', 'eee.eee/......./b.....b/......./......./......./ppp.ppp', como('corredor')),
  escadaria: b('Escadaria', 'na escadaria', -5, 'corredor', 'corredor', 'd=degraus r=corrimao e=extintor', 'rdd.ddr/rdd.ddr/rdd.ddr/......./rdd.ddr/rdd.ddr/e.L.L.e', como('corredor')),
  estacionamento: b('Estacionamento', 'no estacionamento', -4, 'asfalto', 'patio', 'C=carro m=moto p=parquimetro k=cone c=cancela v=vaga', 'C.C.C.C/v.v.v.v/......./......./v.v.v.v/C.m.C.C/p.k.k.c', ar()),
  estudioDanca: b('Estúdio de dança', 'no estúdio de dança', 2, 'sala', 'rosa', 'e=paredeEspelhos b=barraBallet p=piano s=caixaSom f=bebedouro', 'eee.eee/......./b.....b/......./b.....b/......./p.s.f.L', como('sala')),
  estudioFoto: b('Estúdio fotográfico', 'no estúdio fotográfico', 1, 'corredor', 'corredor', 'l=luzEstudio f=fundoFoto c=cameraTripe m=mesaMaquiagem a=arara', 'lff.ffl/......./......./......./c.....c/......./m.a.S.L', como('sala')),
  estudioMusical: b('Estúdio musical', 'no estúdio musical', 2, 'nobre', 'madeira', 's=caixaSom d=bateria g=guitarra t=teclado m=microfone p=piano v=vidroEspelhado i=mesaGravacao', 's.d.g.s/......./t.m.m.p/......./vv...vv/......./iic.S.Y', como('sala')),
  estufa: b('Estufa', 'na estufa', 1, 'terra', 'enfermaria', 'm=mudas o=orquideas s=samambaia r=regador i=irrigador v=vasosEmpilhados', 'mmm.mmm/......./UUU.UUU/......./o.s.o.s/......./r.v.W.i', como('patio')),
  farmacia: b('Farmácia', 'na farmácia', 0, 'mercado', 'enfermaria', 'k=armarioRemedio b=balcaoRecepcao g=gondolaRemedios z=balanca m=monitorCardiaco', 'kkk.kkk/......./Obb.bbW/......./ggg.ggg/......./z.m.c.c', como('mercado')),
  conveniencia: b('Loja de conveniência', 'na loja de conveniência', 0, 'mercado', 'praca', 'g=geladeiraVidro r=maquinaRefri s=sorveteria e=maquinaEspresso j=bancaJornal c=cestoPromo', 'ggg.rse/......./HHH.HHH/......./HHH.HHH/......./j.c.O.L', como('mercado')),
  salaEspera: b('Sala de espera', 'na sala de espera', 1, 'corredor', 'corredor', 'r=balcaoRecepcao p=painelHorarios b=bebedouro s=poltrona j=bancaJornal a=aquario', 'rr..p.b/......./sss.sss/......./sss.sss/......./j.a.L.L', como('sala')),
  salaReuniao: b('Sala de reunião', 'na sala de reunião', 2, 'escritorio', 'escritorio', 'q=quadroBranco p=projetor m=mesaReuniao e=cafeteira', 'qq..qqp/.cc.cc./cmm.mmc/......./cmm.mmc/.cc.cc./e.E.E.L', como('escritorio')),
  salaControle: b('Sala de controle', 'na sala de controle', 0, 'almoxarifado', 'escritorio', 'm=monitores d=mesaControle p=painel s=servidor x=extintor', 'mmm.mmp/......./......./......./ddd.ddd/ccc.ccc/x.s.s.p', como('escritorio')),
  salaJantar: b('Sala de jantar', 'na sala de jantar', 1, 'sala', 'nobre', 'r=cristaleira a=aparador m=mesaPosta q=quadro', 'r.a.a.r/.c...c./cmc.cmc/......./cmc.cmc/.c...c./L.q.q.L', como('sala')),
  salaMaquinas: b('Sala de máquinas', 'na sala de máquinas', -3, 'almoxarifado', 'almoxarifado', 't=tubulacao m=motorGrande c=caldeira b=bombaAgua v=valvula p=painel g=gerador', 'ttt.ttt/......./m.m.c.c/......./m.....b/......./v.p.p.g', como('almoxarifado')),
  salaMusculacao: b('Sala de musculação', 'na musculação', -1, 'quadra', 'escritorio', 'e=paredeEspelhos s=supino l=legPress p=polia h=halteres c=colchonete', 'eee.eee/......./s.s.s.s/......./l.p.p.l/......./h.c.c.h', como('almoxarifado')),
  salaServidores: b('Sala de servidores', 'na sala de servidores', -3, 'mercado', 'escritorio', 's=servidor a=arCondicionado p=painel x=extintor', 'sss.sss/......./sss.sss/......./a.....a/......./pKc.x.p', como('escritorio')),
  salaTerapia: b('Sala de terapia', 'na sala de terapia', 3, 'escritorio', 'rosa', 'e=estanteBaixa a=aquario q=quadro l=luminaria d=diva p=poltrona t=tapeteRedondo r=pufe', 'e.a.q.l/......./d.....p/..ttt../p.....p/......./L.r.r.L', como('sala')),
  salaoBeleza: b('Salão de beleza', 'no salão', 0, 'cozinha', 'rosa', 'e=mesaMaquiagem b=cadeiraBarbeiro l=lavatorio s=secadorSalao m=mesaManicure j=bancaJornal', 'eee.eel/bbb.bbl/......./......./s.....s/......./cmc.j.L', como('sala')),
  salaoFestas: b('Salão de festas', 'no salão de festas', 0, 'nobre', 'sala', 's=caixaSom j=mesaDJ b=bufe m=mesaFesta d=pistaDanca r=mesaRedonda', 'sjs.bbm/......./ddddddd/......./crc.crc/......./crc.crc', como('sala')),
  sauna: b('Sauna', 'na sauna', -4, 'deque', 'madeira', 's=bancoSauna p=pedrasQuentes t=toalheiro d=ducha', 'sss.sss/......./p.....p/......./s.....s/......./t.d.d.t', como('banheiro')),
  solario: b('Solário', 'no solário', 0, 'deque', 'patio', 'e=cadeiraPraia g=guardaSol d=ducha f=frigobar o=ofuro', 'e.e.e.e/......./g.....g/......./e.e.e.e/......./d.o.L.f', ar()),
  teatro: b('Teatro', 'no teatro', 2, 'nobre', 'nobre', 'c=cortina p=palco r=refletorPalco s=poltronaCinema', 'ccc.ccc/ppppppp/r.....r/......./sss.sss/......./sss.sss', como('sala')),
  vestiarioAcademia: b('Vestiário de academia', 'no vestiário', -8, 'banheiro', 'banheiro', 'a=armarioVestiario b=bancoVestiario t=toalheiro u=espelho', 'aaa.aaa/......./bb...bb/......./t.....u/......./DDW.WVV', como('banheiro')),
  vestiarioLoja: b('Provadores', 'nos provadores', -3, 'nobre', 'rosa', 'p=provador a=arara e=espelho q=pufe', 'p.p.p.p/......./......./......./a.....a/......./e.q.q.e', como('quarto')),
  vestiarioEsportivo: b('Vestiário esportivo', 'no vestiário esportivo', -6, 'banheiro', 'mercado', 'a=armarioVestiario b=bancoVestiario q=quadroBranco d=ducha', 'aaa.aaa/bbb.bbb/......./......./q.....A/......./ddd.WVV', como('banheiro')),
  mecanica: b('Oficina mecânica', 'na oficina mecânica', -1, 'almoxarifado', 'almoxarifado', 'b=bancada f=caixaFerramentas e=elevadorCarro c=compressor m=motorGrande p=pneus t=tamborOleo', 'bbb.bbf/......./e.....e/......./c.....m/......./pp..ttW', como('almoxarifado')),
  padaria: b('Padaria', 'na padaria', -2, 'cozinha', 'sala', 'f=fornoPizza m=masseira v=vitrinePaes d=vitrineDoces p=cestoPao e=maquinaEspresso', 'fff.mmW/......./vvv.ddO/......./p.....p/......./cMc.cMe', como('mercado')),
  metro: b('Plataforma de metrô', 'na plataforma', 0, 'mercado', 'banheiro', 't=vagao b=bancoPraca m=mapaLinhas h=painelHorarios x=lixeira c=catraca e=escadaRolante', 'ttt.ttt/......./b.....b/......./m.h.h.x/......./cce.ecc', como('praca')),
  quartoHotel: b('Quarto de hotel', 'no quarto de hotel', 6, 'nobre', 'corredor', 'n=criadoMudo q=quadro f=frigobar p=poltrona e=escrivaninha a=guardaRoupa m=carrinhoMalas', 'BnB.q.f/b.b..../......./......./p.....e/......c/a.a.T.m', como('quarto')),
  recepcao: b('Recepção', 'na recepção', 0, 'corredor', 'madeira', 'k=quadroChaves r=balcaoRecepcao s=poltrona m=carrinhoMalas j=bancaJornal', 'krr.rrk/......./......./......./s.s.s.s/......./L.m.j.L', como('sala')),
  restaurante: b('Restaurante', 'no restaurante', -1, 'sala', 'nobre', 'a=adega u=bufe b=balcaoBar m=mesaPosta', 'auu.bba/......./cmc.cmc/......./cmc.cmc/......./cmc.cmc', como('praca')),
  ringue: b('Ringue de boxe', 'no ringue', 0, 'quadra', 'praca', 's=sacoPancada p=punchingBall c=cordasRingue l=lonaRingue b=bancoReservas', 's.....p/.clllc./.lllll./.lllll./.lllll./.clllc./b.s.p.b', como('almoxarifado')),
  saguao: b('Saguão', 'no saguão', 1, 'corredor', 'nobre', 'c=coluna r=balcaoRecepcao s=poltrona t=tapeteLiso e=estatua f=fonte', 'c.r.r.c/......./s.....s/..ttt../s.....s/......./c.e.f.c', como('sala')),
  exposicao: b('Sala de exposição', 'na exposição', 1, 'mercado', 'corredor', 'q=quadro p=pedestal e=escultura c=cordao b=bancoPraca', 'q.q.q.q/......./p.....p/......./e.....e/......./c.b.b.c', como('corredor')),
  interrogatorio: b('Sala de interrogatório', 'na sala de interrogatório', 0, 'almoxarifado', 'escritorio', 'v=vidroEspelhado g=gravador l=luminaria a=arquivo x=cameraTripe', 'vvv.vvv/......./cMc..../......./......./......./a.g.l.x', como('escritorio')),
  revelacao: b('Sala de revelação fotográfica', 'na sala de revelação', 0, 'almoxarifado', 'praca', 'a=ampliador b=bandejas v=varalFotos e=estanteBaixa', 'a.b.b.W/......./v.....v/......./b.....a/......./e.X.c.E', como('escritorio')),
  trofeus: b('Sala de troféus', 'na sala de troféus', 1, 'nobre', 'madeira', 'v=vitrineTrofeus t=trofeu f=painelFotos b=bancoPraca', 'vvv.vvv/......./t.....t/......./t.....t/......./f.b.b.f', como('sala')),
  velorioSala: b('Sala de velório', 'na sala de velório', 0, 'corredor', 'corredor', 'c=coroaFlores v=velas u=urna b=bancoIgreja l=livroPresenca e=cafeteira', 'cvu.vvc/......./bb...bb/......./bb...bb/......./l.L.L.e', como('sala')),
  quadra: b('Quadra', 'na quadra', -4, 'quadra', 'patio', 'b=bancoReservas c=cestaBasquete t=trave l=linhaCampo o=bolaJogo', 'b.c.t.b/......./......./lllllll/o....../......./b.t.c.b', ar()),
  tunel: b('Túnel', 'no túnel', 0, 'almoxarifado', 'pedra', 't=tubulacao l=luminaria b=bueiro e=lampiao', 'ttt.ttt/......./X.....l/b.....b/e.....r/......./ttt.ttt', como('corredor')),
  viveiro: b('Viveiro', 'no viveiro', -3, 'patio', 'patio', 'v=viveiroAves c=coelheira p=patos l=lago t=tartaruga a=arbustoFlorido', 'vvv.vvv/......./c.....p/......./l.....t/l....../a.a.a.a', ar()),
  jardim: b('Jardim', 'no jardim', -3, 'patio', 'patio', 'c=cercaViva g=girassol f=flores b=bancoPraca r=regador o=arbustoFlorido', 'cgg.ffc/......./b.....b/......./f.....r/......./oUU.UUo', mato('patio')),
  pasto: b('Pasto', 'no pasto', -4, 'patio', 'patio', 'k=cercaMadeira v=vaca h=cavalo o=ovelha p=porco c=cocho f=feno', 'kkk.kkk/......./v.....h/......./o.....p/......./c.f.v.o', mato('patio')),
  pontoOnibus: b('Ponto de ônibus', 'no ponto de ônibus', -5, 'calcada', 'patio', 'o=onibus l=posteLuz x=lixeira b=bancoPraca m=mapaLinhas', 'ooo.ooo/......./......./......./l.....x/......./b.m.b.b', ar()),
  observatorio: b('Observatório', 'no observatório', 1, 'escritorio', 'nobre', 't=telescopio b=binoculo q=quadroNegro g=globo m=mapaLinhas', 't.t.t.t/......./......./......./b.....b/......./qqE.gmL', como('escritorio')),
  areia: b('Areal', 'na areia', 0, 'praia', 'patio', 'c=conchas', 'q.....q/......./..c..../......./.....c./......./q.r....', mato()),
  coqueiral: b('Coqueiral', 'no coqueiral', 1, 'praia', 'patio', 'c=conchas', 'q...q../......./..f..c./......./q.....q/......./..q.q..', mato()),
  clareira: b('Clareira', 'na clareira', 2, 'patio', 'patio', 's=feto g=capimAlto', 'a.s...a/......./s.....g/......./f.....s/......./a.t.t.g', mato()),
  campo: b('Campo aberto', 'no campo aberto', -2, 'patio', 'patio', 'g=capimAlto f=flores', 'g.....a/......./..f..../......./.....g./......./a.g...r', mato()),
  rio: b('Beira de rio', 'na beira do rio', 0, 'mata', 'patio', 'l=lago g=capimAlto b=bambuzal', 'lll.lll/lll.lll/......./......./r.....g/......./a.b...a', mato()),
  encosta: b('Encosta de pedra', 'na encosta', 1, 'terra', 'patio', 'R=rochedo', 'RRR.RRR/R.....R/......./......./r.....R/......./a.r.r.a', mato()),
  caverna: b('Caverna', 'na caverna', 6, 'terra', 'pedra', 'R=rochedo m=cogumelos p=poca', 'RRR.RRR/R.....R/......./......./m.p...R/R....../RRm.RRR', { como: 'mata', natural: 1 }),
  termas: b('Termas', 'nas termas', 0, 'terra', 'patio', 't=fonteTermal s=feto', 'a.....a/.tt.tt./.tt.tt./......./r.....r/......./a.s.t.s', mato()),
});
J.BLOCOS.cela.nome = 'Cela de prisão'; J.BLOCOS.atelie.nome = 'Sala de música e arte'; J.BLOCOS.cozinha.nome = 'Cozinha'; J.BLOCOS.sala.nome = 'Sala de estar'; J.BLOCOS.mercado.nome = 'Supermercado'; J.BLOCOS.salaoJogos.nome = 'Sala de jogos';
J.BLOCOS.mata.leg = { s: 'feto', g: 'capimAlto', u: 'cogumelos' }; J.BLOCOS.mata.linhas = ['a.s.q.a', '.......', 's.a...f', '.......', 'g...a.u', '.......', 'a.f.s.a'];
J.BLOCOS.nascente.leg = { s: 'feto', g: 'capimAlto' }; J.BLOCOS.nascente.linhas = ['a.r.f.a', '.......', 'r.n.n.s', '.......', 'g.t.t.r', '.......', 'a.s.g.a'];
J.BLOCOS.praia.linhas = ['mmm.mmm', 'mm...mm', '.......', '.......', 'q.t...q', '.......', 'r.X...q']; J.BLOCOS.neve.linhas = ['p...r.p', '.......', 'r.p....', '.......', 'p.....r', '.......', 'p.o.o.p']; J.BLOCOS.pomar.linhas = ['m...m.b', '.......', 'b.....m', '.......', 'm.....b', '.......', 'b.m...m'];
J.PRATELEIRAS = {
  'Casa': ['quarto', 'dormitorio', 'quartoCrianca', 'sala', 'salaJantar', 'cozinha', 'banheiro', 'corredor', 'apartamento', 'varanda', 'patio', 'jardim', 'churrasco', 'lavanderia', 'garagem', 'porao'],
  'Comida e compras': ['mercado', 'caixas', 'praca', 'restaurante', 'cafeteria', 'bar', 'padaria', 'acougue', 'adega', 'cozinhaIndustrial', 'conveniencia', 'loja', 'vestiarioLoja', 'farmacia', 'alfaiataria'],
  'Trabalho e serviço': ['escritorio', 'salaReuniao', 'recepcao', 'salaEspera', 'saguao', 'banco', 'arquivo', 'almoxarifado', 'deposito', 'oficina', 'mecanica', 'salaMaquinas', 'salaServidores', 'salaControle', 'centralMonitoramento', 'interrogatorio', 'cela', 'alojamento', 'quartoHotel', 'elevador', 'escadaria', 'banheiroPublico'],
  'Saúde e beleza': ['enfermaria', 'hospital', 'ambulatorio', 'clinica', 'centroCirurgico', 'salaCirurgia', 'consultorioDentista', 'salaTerapia', 'barbearia', 'salaoBeleza', 'sauna', 'solario'],
  'Escola, arte e cultura': ['salaAula', 'biblioteca', 'laboratorio', 'observatorio', 'brinquedoteca', 'atelie', 'atelieArtes', 'estudioMusical', 'estudioDanca', 'estudioFoto', 'revelacao', 'museu', 'exposicao', 'teatro', 'auditorio', 'camarim', 'cinema', 'bilheteria'],
  'Esporte e festa': ['academia', 'salaMusculacao', 'vestiarioAcademia', 'vestiarioEsportivo', 'ringue', 'quadra', 'campoFutebol', 'arquibancada', 'trofeus', 'piscina', 'boliche', 'salaoJogos', 'boate', 'salaoFestas'],
  'Fé e despedida': ['templo', 'capela', 'velorioSala'], 'Rua e transporte': ['rua', 'estacionamento', 'pontoOnibus', 'estacao', 'metro', 'tunel', 'parque', 'parquinho'],
  'Campo': ['fazenda', 'pasto', 'pomar', 'celeiro', 'estufa', 'viveiro', 'acampamento', 'conves'], 'Natureza': ['praia', 'areia', 'coqueiral', 'mata', 'clareira', 'nascente', 'rio', 'campo', 'encosta', 'caverna', 'termas', 'deserto', 'neve'], 'Do zero': ['vazio', 'terreno'],
};
})(MLS);
