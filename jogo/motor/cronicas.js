(function (J) {
'use strict';
const regra = J.regraDoDiario;
regra('saiubusca', /^(\d) saiu para procurar mantimentos\.$/, `
{a} saiu para procurar mantimentos.
{a} respirou fundo e foi lá fora buscar o que faltava.
{a} pôs a mochila nas costas e atravessou a porta.
"Se eu não voltar até a noite, não venham atrás." {a} saiu.
{a} foi ver o que ainda dava para achar por aí.
A porta abriu, {a} passou, a porta fechou. Agora é esperar.
{a} conferiu a lanterna duas vezes antes de sair.`);
regra('voltouagua', /^(\d) voltou com (água|comida) para (mais um dia|\d+ dias)\.$/, `
{a} voltou com {r}. Dá para respirar.
{a} apareceu na porta com {r} nos braços.
{a} chegou sem fôlego, mas com {r}.
Voltou! {a} trouxe {r}, e a casa inteira foi ajudar a carregar.
{a} largou {r} na mesa e sentou no chão, sem dizer nada.`);
regra('comidadodia', /^Chegou a comida do dia\.$/, `
Chegou a comida do dia.
A caixa com a comida do dia apareceu na porta.
A comida chegou, e todo mundo achou um motivo para passar pela cozinha.
A entrega de hoje veio na hora certa.
Hoje tem comida de novo. Dividir é que são elas.
Bateram na porta, deixaram a comida e foram embora.`);
regra('temporal', /^Caiu um temporal\.$/, `
Caiu um temporal.
O céu ficou preto e desabou.
Trovão, vento e água por todo lado. Alguém contou os segundos.
Uma chuva daquelas que fazem todo mundo falar mais alto.
O temporal chegou de uma vez só, sem avisar.
A chuva bateu tão forte que a conversa parou.`);
regra('fraldas', /^Acabaram as fraldas\. (\d) rasgou um lençol e fez fraldas de pano\.$/, `
Acabaram as fraldas. {a} rasgou um lençol e fez fraldas de pano.
Sem fraldas no armário, {a} sacrificou um lençol inteiro.
{a} descobriu que lençol velho vira fralda, e que ninguém nunca agradece por isso.
A última fralda se foi. {a} pegou a tesoura e um lençol.`);
regra('compressa', /^(\d) levou uma compressa fria para (\d)\.$/, `
{a} levou uma compressa fria para {b}.
{a} molhou um pano e ficou do lado de {b} até a febre ceder um pouco.
"Fecha o olho." {a} pôs um pano gelado na testa de {b}.
{b} não pediu nada, mas {a} apareceu com uma compressa.`);
regra('levou', /^(\d) levou (um lanche|um suco|água|um chá|um café|uma sopa|um prato de comida|um cobertor|uma fruta|um doce|uma flor) para (\d)\.$/, `
{a} levou {r} para {b}.
{a} apareceu com {r} para {b}, sem fazer alarde.
"Achei que você ia querer." {a} deixou {r} com {b}.
{a} pensou em {b} na hora de pegar {r}.
{b} ganhou {r} de {a} e tentou esconder o sorriso.
Sem ninguém pedir, {a} foi levar {r} para {b}.`);
regra('atravessou', /^(\d) (resmungou perto de|virou as costas para|foi grosseiro com|soltou uma indireta para|desviou o olhar de|bufou para|ignorou) (\d), que (se afastou|ficou sem resposta|respondeu no mesmo tom)\.$/, `
{a} {r} {b}, que {s}.
Clima pesado: {a} {r} {b}, que {s}.
Todo mundo viu quando {a} {r} {b}, que {s}.
Foi rápido: {a} {r} {b}, que {s}. O resto da sala fingiu que não viu.
Pequeno, mas doeu: {a} {r} {b}, que {s}.`);
regra('cano', /^Um cano estourou perto (d[ao] .+) e a água tomou o chão\.$/, `
Um cano estourou e a água tomou o chão, bem perto {r}.
Primeiro um estalo, depois um jato. Um cano se foi, do lado {r}.
A água começou a correr pelo chão antes que alguém entendesse de onde vinha.`);
regra('semagua', /^(?:Faltou água na rua\. As torneiras secaram|Abriram a torneira e saiu só ar)\.$/, `
Faltou água na rua. As torneiras secaram.
Abriram a torneira e saiu só ar.
A torneira tossiu duas vezes e parou.
Sem água na rua. De repente todo mundo ficou com sede.
Alguém abriu a torneira e ficou olhando para o nada.`);
regra('voltaluz', /^A luz voltou\.$/, `
A luz voltou.
A geladeira tremeu, a lâmpada piscou, e a luz voltou.
A luz voltou de uma vez e todo mundo fechou os olhos.
Alguém bateu palma: a luz voltou.
A luz voltou, e com ela a bagunça que ninguém tinha visto no escuro.
A luz voltou, e a geladeira puxou conversa. | so casa`);
regra('ratos', /^A sujeira atraiu ratos e parte da comida se perdeu\.$/, `
A sujeira atraiu ratos e parte da comida se perdeu.
Acharam marcas de dente nos pacotes. Uma parte da comida foi para o lixo.
Os ratos chegaram antes da faxina. Lá se foi um pedaço da despensa.`);
regra('fogareiro', /^(\d) juntou latas e tijolos e montou um fogareiro (.+)\.$/, `
{a} juntou latas e tijolos e montou um fogareiro {r}.
Duas latas, quatro tijolos e muita teimosia: {a} montou um fogareiro {r}.
{a} inventou um fogão {r}. Fica torto, mas esquenta.
Agora tem onde cozinhar {r}, graças a {a}.`);
regra('camachao', /^(\d) forrou o chão com (.+) e fez uma cama (.+)\.$/, `
{a} forrou o chão com {r} e fez uma cama.
{a} empilhou {r} até o chão parar de doer.
Sem cama sobrando, {a} se ajeitou com {r}.
{a} fez um ninho com {r}. Dormiu melhor do que esperava.`);
regra('bacia', /^(\d) encheu uma bacia para servir de pia (.+)\.$/, `
{a} encheu uma bacia para servir de pia {r}.
{a} pôs uma bacia {r} e decretou: aqui é a pia.
Uma bacia, um pano e pronto: {a} montou uma pia {r}.`);
regra('mantimento', /^(\d) achou uma caixa de comida e avisou o grupo\.$/, `
{a} achou uma caixa de comida e avisou o grupo.
{a} encontrou comida e podia ter guardado para si. Chamou todo mundo.
"Gente! Vem ver!" {a} achou uma caixa inteira de comida.
{a} achou uma caixa de comida e contou item por item, em voz alta. | so
Uma caixa inteira de comida, e {a} sem ter a quem contar. | so
{a} achou uma caixa de comida. O jantar de hoje tem sobremesa. | so`);
regra('fora1', /^De fora, conseguiram entregar água e comida para (mais um dia|\d+ dias)\.$/, `
De fora, conseguiram entregar água e comida.
Uma entrega chegou de fora. Alguém ainda lembra deles.
Passaram água e comida por uma fresta. Junto, um bilhete: aguentem.`);
regra('verdura', /^(\d) passou mal: a verdura da horta não foi bem lavada\.$/, `
{a} passou mal: a verdura da horta não foi bem lavada.
{a} pagou o preço da pressa: a verdura foi direto da terra para o prato.
A horta estava linda. O estômago de {a} discorda.`);
regra('colheu', /^(\d) colheu (.+) da horta\.$/, `
{a} colheu {r} da horta.
Deu certo! {a} arrancou {r} da terra e mostrou para todo mundo.
Dias e dias de cuidado, e hoje {a} colheu {r}.
{a} voltou da horta com {r} e barro até o cotovelo.`);
regra('plantou', /^(\d) abriu a terra e plantou (.+)\.$/, `
{a} abriu a terra e plantou {r}.
{a} enterrou {r} e regou com o que tinha. Agora é paciência.
{a} plantou {r}. Se vingar, tem comida daqui a uns dias.`);
regra('magoasatras', /^Algumas mágoas ficaram para trás\.$/, `
Algumas mágoas ficaram para trás.
Teve choro, teve silêncio, e teve gente se abraçando no fim.
Saiu da boca o que estava entalado. O ar ficou mais leve.
Falar doeu menos do que guardar.`);
regra('naoresolveu', /^A conversa não resolveu muita coisa\.$/, `
A conversa não resolveu muita coisa.
Falaram, falaram, e cada um saiu com a mesma opinião.
Muita gente falou, pouca gente ouviu.
A conversa andou em círculo e acabou por cansaço.`);
regra('tremeu', /^O chão tremeu de novo\.$/, `
O chão tremeu de novo.
Os copos andaram sozinhos pela mesa. Mais um tremor.
Dessa vez o tremor durou o bastante para todo mundo correr.
O chão tremeu, e o silêncio depois foi pior.`);
regra('tarefa', /^(\d) ficou com a tarefa\.$/, `
{a} ficou com a tarefa.
{a} levantou a mão antes de pensar.
"Deixa comigo." {a} assumiu.
Sobrou para {a}, que nem reclamou.`);
regra('naoouviu', /^(\d) fez que não ouviu, e (\d) ficou com a tarefa\.$/, `
{a} fez que não ouviu, e {b} ficou com a tarefa.
Olharam para {a}. {a} olhou para o teto. {b} acabou assumindo.
{a} teve uma dor súbita nas costas, e {b} ficou com a tarefa.`);
regra('tregua', /^(\d) lembrou da trégua e engoliu a raiva de (\d)\.$/, `
{a} lembrou da trégua e engoliu a raiva de {b}.
{a} ia responder a {b}. Contou até dez e saiu de perto.
A trégua segurou por um fio: {a} mordeu a língua na frente de {b}.`);
regra('chamouperto', /^(\d) foi buscar (\d) para ficar com o grupo\.$/, `
{a} foi buscar {b} para ficar com o grupo.
{a} sentou do lado de {b} e só levantou quando {b} veio junto.
"Vem, tem lugar." {a} puxou {b} de volta para a roda.`);
regra('aranha', /^(\d) viu uma aranha e gritou\. (\d) levou o bicho para longe com a mão\.$/, `
{a} viu uma aranha e gritou. {b} levou o bicho para longe com a mão.
A aranha era pequena. O grito de {a}, não. {b} resolveu.
{b} tirou uma aranha da parede com a calma que {a} não teve.`);
regra('resgatefim', /^O resgate chegou\. Todo mundo saiu dali\.$/, `
O resgate chegou. Todo mundo saiu dali.
Acabou. Vieram buscar, e ninguém ficou para trás.
O último a sair apagou a luz. O resgate levou todo mundo.
O resgate chegou. Acabou a solidão. | so
Vieram buscar. O lugar ficou vazio pela primeira vez. | so
O resgate chegou, e o silêncio daquele lugar perdeu a única testemunha. | so`);
regra('fogovive', /^(\d) conseguiu fazer fogo esfregando gravetos\. Agora dá para cozinhar\.$/, `
{a} conseguiu fazer fogo esfregando gravetos. Agora dá para cozinhar.
Bolha na mão, fumaça no olho e, enfim, fogo. {a} conseguiu.
Uma fagulha, um sopro, e {a} fez fogo do nada. Todo mundo gritou.`);
regra('fogueira1', /^(\d) conseguiu acender uma fogueira\.$/, `
{a} conseguiu acender uma fogueira.
{a} acendeu uma fogueira, e as pessoas foram chegando perto.
A primeira fogueira é de {a}. A noite ficou menor.`);
regra('peixe1', /^(\d) pegou o primeiro peixe\.$/, `
{a} pegou o primeiro peixe.
{a} levantou o primeiro peixe como se fosse um troféu.
Horas de paciência e, enfim, um peixe. {a} não para de contar a história.`);
regra('abrigo1', /^(\d) juntou galhos e folhas e fez um abrigo\.$/, `
{a} juntou galhos e folhas e fez um abrigo.
{a} trançou galho com folha até aquilo virar teto.
Agora existe um lugar para fugir da chuva. {a} construiu.`);
regra('banhoescondido', /^(\d) tomou banho escondido, mesmo com a água contada\.$/, `
{a} tomou banho escondido, mesmo com a água contada.
Cabelo molhado, cara de inocente: {a} gastou água que não podia.
{a} saiu do banheiro cheirando a sabonete. A água era para beber.
Banho rápido, disse {a}. A caixa de água discorda.
Alguém ouviu a água correr. Era {a}, de banho tomado e desculpa pronta.
{a} trancou a porta, abriu a água e torceu para ninguém contar os litros.`);
regra('pe', /^(\d) torceu o pé\.$/, `
{a} torceu o pé.
{a} pisou em falso, e agora anda pulando num pé só.
Um passo errado, e {a} foi parar no chão segurando o tornozelo.`);
regra('quebrou', /^(\d) quebrou ((?:(?! e contou| e saiu).)+)\.$/, `
{a} quebrou {r}.
Um barulho seco, e {a} com cara de susto: lá se foi {r}.
{a} usou {r} com força demais.
{r} não resistiu a {a}.`);
regra('quebrouconta', /^(\d) quebrou (.+) e contou para todo mundo\.$/, `
{a} quebrou {r} e contou para todo mundo.
"Fui eu." {a} assumiu na hora que quebrou {r}.
{a} chamou o grupo e mostrou o estrago: {r}.
{a} quebrou {r} e pediu desculpa em voz alta, para o vazio. | so
{a} quebrou {r} e ficou um tempo olhando os pedaços. | so`);
regra('quebrouquieto', /^(\d) quebrou (.+) e saiu de perto sem dizer nada\.$/, `
{a} quebrou {r} e saiu de perto sem dizer nada.
{r} amanheceu em pedaços, e {a} de repente só tinha olhos para a parede.
{a} quebrou {r}, olhou para os lados e foi embora assobiando.`);
regra('banheiroseco', /^(\d) montou um banheiro seco (.+)\.$/, `
{a} montou um banheiro seco {r}.
Um balde, uma tábua e um pouco de coragem: {a} resolveu o problema do banheiro.
{a} fez um banheiro seco {r}. Ninguém elogiou, todo mundo usou.`);
regra('vazou2', /^A água começou a vazar (.+) e ninguém acha o registro\.$/, `
A água começou a vazar {r} e ninguém acha o registro.
Vaza água {r}. Três pessoas procuram o registro, duas dão palpite.
Tem água saindo {r}, e o registro sumiu da face da Terra.`);
regra('pinga', /^Um pinga-pinga virou poça: (.+) deu defeito\.$/, `
Um pinga-pinga virou poça: {r} deu defeito.
Pingou a noite inteira, e de manhã {r} já não prestava.
Alguém pisou de meia numa poça. {r} deu defeito.`);
regra('abracou', /^(\d) deu um abraço apertado em (\d), que (precisava disso|retribuiu)\.$/, `
{a} deu um abraço apertado em {b}, que {r}.
{a} abraçou {b} sem dizer nada. {b} fechou os olhos.
Durou mais do que um abraço comum: {a} e {b}, no meio de tudo.
{b} estava segurando o choro. {a} percebeu e abriu os braços.`);
regra('ultimasair', /^(\d) olhou para trás mais uma vez e foi a última pessoa a sair\.$/, `
{a} olhou para trás mais uma vez e foi a última pessoa a sair.
{a} foi por último. Passou a mão na parede antes de ir.
Quando não restava mais ninguém, {a} saiu também.`);
regra('devolveu', /^(\d) devolveu a comida que tinha guardado\.$/, `
{a} devolveu a comida que tinha guardado.
{a} pôs na mesa o que andava escondendo e não olhou para ninguém.
A consciência pesou mais do que a fome: {a} devolveu a comida.`);
regra('ofereceu', /^(\d) se ofereceu para ir\.$/, `
{a} se ofereceu para ir.
"Eu vou." {a} falou antes de todo mundo.
{a} já estava de pé quando perguntaram quem ia.`);
regra('consertou', /^(\d) consertou (.+)\.$/, `
{a} consertou {r}.
{a} ficou de joelhos no chão até {r} voltar a funcionar.
Funcionou! {a} deu um jeito n{r}.
{a} consertou {r} e fingiu que era fácil.`);
regra('desmontou', /^(\d) desmontou (.+?),? para alimentar o fogo\.$/, `
{a} desmontou {r} para alimentar o fogo.
Ou o frio, ou {r}. {a} escolheu.
{a} jogou {r} no fogo, pedaço por pedaço.`);
regra('aproveitou', /^(\d) desmontou (.+?),? para aproveitar o material\.$/, `
{a} desmontou {r} para aproveitar o material.
{a} viu em {r} o que ninguém via: madeira, prego e futuro.
{r} virou matéria-prima nas mãos de {a}.`);
regra('dor', /^(\d) está com (dor [^.]+|enjoo|resfriado|alergia|tosse)\.$/, `
{a} está com {r}.
{a} amanheceu com {r} e avisou todo mundo três vezes.
{a} tentou esconder, mas está com {r}.`);
regra('acordoucom', /^(\d) acordou com (.+)\.$/, `
{a} acordou com {r}.
O dia de {a} começou mal: {r}.
{a} abriu os olhos e já sentiu: {r}.`);
regra('roendo', /^(\d) pegou (.+) roendo (.+)\.$/, `
O bicho foi pego em flagrante, com a boca na mobília.
Marca de dente na madeira. O culpado tem quatro patas.
Alguém está roendo os móveis, e não é gente.`);
regra('decomer', /^(\d) deu de comer a (\d)\.$/, `
{a} deu de comer a {b}.
{a} teve paciência, e {b} comeu tudo.
{b} só abriu a boca depois que {a} provou antes.
Metade foi para {b}, metade para a roupa de {a}.
{a} inventou uma história por colherada, e {b} comeu.
{b} fez careta na primeira colher e esticou a mão para a segunda.
Primeiro {b}, depois o resto: {a} deixou o próprio prato esfriar.`);
regra('cozinhou', /^(\d) cozinhou para o grupo\.$/, `
{a} cozinhou para o grupo.
Quem fez a comida hoje foi {a}.
O cheiro da comida de {a} juntou todo mundo.
{a} fez a comida render para todos.
{a} cuidou da panela, e ninguém reclamou.
Hoje ninguém comeu por conta própria: {a} cozinhou.
{a} provou, pôs mais sal, provou de novo e chamou o pessoal.
{a} cozinhou, pôs a mesa para um e comeu sem pressa. | so
{a} fez comida de verdade, mesmo sem plateia. | so
{a} provou, pôs mais sal e deu nota dez para si. | so
Já virou costume: quando {a} cozinha, todo mundo aparece. | n3`);
regra('roupalavada', /^(\d) lavou a roupa e pôs para secar\.$/, `
{a} lavou a roupa e pôs para secar.
Roupa limpa para todo mundo, por conta de {a}.
{a} encarou a pilha de roupa suja e venceu.
{a} esfregou, torceu e estendeu até a última peça.
A roupa está secando. Quem lavou foi {a}.
{a} separou as cores, lavou tudo e ainda achou uma meia perdida.`);
regra('fraldas2', /^(\d) lavou as fraldas de pano e pôs para secar\.$/, `
{a} lavou as fraldas de pano e pôs para secar.
Alguém tinha que lavar as fraldas. Foi {a}.
{a} prendeu a respiração e lavou as fraldas de pano.
As fraldas de pano estão secando, graças a {a}.`);
regra('brincou', /^(\d) brincou com (\d)\.$/, `
{a} brincou com {b}.
{a} e {b} inventaram uma brincadeira {o}.
{b} gargalhou, e {a} fez de novo só para ouvir outra vez.
Por um tempo, {a} só teve olhos para a brincadeira com {b}.
{a} perdeu de propósito, e {b} comemorou.
{a} virou monstro, {b} fugiu, e depois trocaram.
{b} pediu "de novo" umas dez vezes. {a} topou todas.`);
regra('banhonene', /^(\d) deu banho em (\d)\.$/, `
{a} deu banho em {b}.
{b} saiu do banho cheirando bem. Quem deu foi {a}.
Entre {a} e {b}, quem saiu com mais água foi {a}.
{a} testou a água com o cotovelo antes do banho de {b}.
{b} espirrou água para todo lado, e {a} terminou o banho rindo.
Banho dado: {a} cuidou de {b}.`);
regra('fezdormir', /^(\d) fez (\d) dormir\.$/, `
{a} fez {b} dormir.
{a} cantou baixinho até {b} pegar no sono.
{b} dormiu no colo de {a}.
{a} esperou a respiração de {b} mudar e saiu na ponta do pé.
{b} lutou contra o sono. {a} ganhou.
Demorou, mas {b} dormiu. {a} ficou mais um minuto, só olhando.`);
regra('choro', /^(\d) acordou com o choro de (\d)\.$/, `
{a} acordou com o choro de {b}.
{b} chorou, e {a} já estava de pé antes de abrir os olhos.
{b} chorou {q}. {a} contou até três e levantou.
{a} foi até {b} no escuro, tateando a parede. | noite
O sono de {a} durou até {b} chorar.
{a} já reconhece o choro de {b} até dormindo. | n2
Mais uma noite picada para {a}, por causa do choro de {b}. | n2 noite`);
regra('trocacima', /^(\d) trocou (a parte de cima|a parte de baixo|a roupa) de (\d)\.$/, `
{a} trocou {r} de {b}.
{a} trocou {r} de {b}, que não ajudou em nada.
{b} ganhou roupa limpa das mãos de {a}.
Depois de alguma negociação, {b} deixou {a} trocar {r}.
{a} trocou {r} de {b} antes que alguém notasse a mancha.`);
regra('semfralda', /^Não sobrou fralda nem pano limpo para (\d)\.$/, `
Não sobrou fralda nem pano limpo para {a}.
Acabaram as fraldas e os panos limpos. {a} vai ter que esperar.
{a} precisa de uma troca, e não há mais nada limpo.`);
regra('naroda', /^(\d), (\d) e (\d) estão na mesma conversa\.$/, `
{a}, {b} e {c} estão na mesma conversa.
A conversa de {a} e {b} ganhou {c}.
{c} chegou perto, e a conversa virou roda: {a}, {b} e {c}.
{a}, {b} e {c} falam ao mesmo tempo e se entendem.
Formou-se uma roda {o}: {a}, {b} e {c}.
De longe dá para ouvir {a}, {b} e {c}.
{a} contou, {b} aumentou, {c} duvidou.`);
regra('falamde', /^(\d) e (\d) falam de (\d)\.$/, `
{a} e {b} falam de {c}.
O assunto de {a} e {b} é {c}, que nem imagina.
{a} baixou a voz para falar de {c} com {b}.
Se a orelha de {c} esquentou, a culpa é de {a} e {b}.
{a} quis saber o que {b} acha de {c}.
{a} e {b} pararam de falar de {c} quando ouviram passos.`);
regra('prosa', /^(\d) e (\d) conversam sobre (.+)\.$/, `
{a} e {b} conversam sobre {r}.
{a} puxou assunto com {b}: {r}.
O assunto entre {a} e {b} foi {r}.
{q}, {a} e {b} falaram sobre {r}.
{a} e {b} perderam a hora falando sobre {r}.
Conversa vai, conversa vem, e o assunto de {a} e {b} virou {r}.
{a} tinha uma opinião sobre {r}. {b} tinha outra.
{a} e {b} concordaram em quase tudo sobre {r}.
Quem passou {o} ouviu {a} e {b} falando sobre {r}.
Sobre {r}, {a} falou mais, e {b} ouviu.`);
regra('prosa3', /^(\d), (\d) e (\d) conversam sobre (.+)\.$/, `
{a}, {b} e {c} conversam sobre {r}.
O assunto da roda é {r}, e {a}, {b} e {c} têm muito a dizer.
{a}, {b} e {c} falaram sobre {r} até alguém bocejar.
{a} começou, {b} e {c} entraram: {r}.`);
regra('ensinou', /^(\d) ensinou (\d) a (.+)\.$/, `
{a} ensinou {b} a {r}.
{b} agora sabe {r}. Quem ensinou foi {a}.
{a} mostrou uma vez, {b} repetiu três e aprendeu a {r}.
"Olha a minha mão." Foi assim que {a} ensinou {b} a {r}.
{b} perguntou como se faz, e {a} ensinou a {r}.
{a} teve paciência, e {b} aprendeu a {r}.`);
regra('pegoujeito', /^(\d) está pegando o jeito de (.+)\.$/, `
{a} está pegando o jeito de {r}.
De tanto {r}, {a} melhorou a olhos vistos.
{a} já não precisa pensar para {r}.
Quem viu {a} começar a {r} nem acredita.
{r} ficou mais fácil para {a}.`);
regra('pediu', /^(\d) pediu (um|uma|água) ?([^\d]*?) ?a (\d)\.$/, `
{a} pediu {r} {s} a {b}.
{a} foi atrás de {b} para pedir {r} {s}.
"Me arruma {r} {s}?" {a} pediu, e {b} ouviu.
{a} precisava de {r} {s} e recorreu a {b}.
{a} pensou duas vezes antes de pedir {r} {s} a {b}.`);
regra('abraco2', /^(\d) (?:abraçou|deu um abraço apertado em) (\d), que retribuiu\.$/, `
{a} abraçou {b}, que retribuiu.
{a} e {b} se abraçaram {o}.
Um abraço de {a} em {b}, sem motivo anunciado.
{a} abriu os braços, e {b} entendeu.
O abraço de {a} e {b} durou mais que o normal.
{b} estava precisando daquele abraço de {a}.`);
regra('gostade', /^(\d) disse o quanto gosta de (\d), que retribuiu\.$/, `
{a} disse o quanto gosta de {b}, que retribuiu.
{a} falou sem rodeio que gosta de {b}. Ouviu o mesmo de volta.
"Eu gosto muito de você." {a} disse, e {b} respondeu igual.
{a} criou coragem e disse a {b} o quanto gosta. Era recíproco.`);
regra('combinaram', /^(\d) e (\d) combinaram de (.+) às (\d+:\d+)\.$/, `
{a} e {b} combinaram de {r} às {s}.
Está marcado: {a} e {b} vão {r} às {s}.
{a} chamou, {b} topou: {r} às {s}.
Às {s}, {a} e {b} têm compromisso: {r}.`);
regra('bolo', /^(\d) esqueceu o combinado, e (\d) ficou esperando\.$/, `
{a} esqueceu o combinado, e {b} ficou esperando.
{b} esperou por {a} até desistir.
Tinha hora marcada, e {a} não apareceu. {b} reparou.
{b} olhou para a porta umas dez vezes. {a} esqueceu.`);
regra('queixaaceita', /^(\d) reclamou sobre (.+) e (\d) reconheceu\.$/, `
{a} reclamou sobre {r} e {b} reconheceu.
{a} falou o que pensava sobre {r}, e {b} deu razão.
"Nisso você tem razão", {b} admitiu a {a}. Era sobre {r}.
{a} tocou no assunto: {r}. {b} ouviu e pediu desculpa.
{b} ouviu a queixa de {a} sobre {r} e não se defendeu.`);
regra('janelaolhar', /^(\d) ficou um tempo olhando pela janela, como se esperasse alguém\.$/, `
{a} ficou um tempo olhando pela janela, como se esperasse alguém.
{a} encostou a testa no vidro e ficou.
Alguma coisa lá fora prendeu {a} na janela.
{a} olhou pela janela até a respiração embaçar o vidro.
{a} foi à janela, voltou, foi de novo.`);
regra('janelafecha', /^(\d) fechou a janela que (\d) tinha acabado de abrir\.$/, `
{a} fechou a janela que {b} tinha acabado de abrir.
{b} abriu a janela, {a} fechou. Ninguém disse nada.
A guerra da janela continua: {b} abre, {a} fecha.
{a} esperou {b} virar as costas e fechou a janela.`);
regra('fingiu', /^(\d) fingiu que não viu (\d)\.$/, `
{a} fingiu que não viu {b}.
{a} viu {b} e achou o chão muito interessante.
{b} acenou. {a} olhou para o outro lado.
{a} mudou de caminho para não cruzar com {b}.`);
regra('sumiucoisa', /^(\d) não achou (.+) onde tinha deixado\.$/, `
{a} não achou {r} onde tinha deixado.
{a} jura que tinha deixado {r} ali.
Alguém mexeu em {r}, e {a} quer saber quem.
{a} procurou {r} em tudo que é canto e nada.`);
regra('diaruim', /^(\d) voltou de um dia ruim no trabalho\.$/, `
{a} voltou de um dia ruim no trabalho.
{a} chegou do trabalho sem querer conversa.
O trabalho de hoje deixou {a} no limite.
{a} largou as coisas na entrada e suspirou. Dia ruim.`);
regra('ralou', /^(\d) caiu e ralou o joelho\.$/, `
{a} caiu e ralou o joelho.
{a} tropeçou {o} e levou um joelho ralado de lembrança.
Um tombo, um joelho ralado e o orgulho de {a} no chão.`);
regra('cortou', /^(\d) se cortou\.$/, `
{a} se cortou.
Um descuido, e {a} se cortou.
{a} soltou um "ai" e segurou o dedo. Foi um corte.`);
regra('melhorou', /^(\d) melhorou\.$/, `
{a} melhorou.
{a} acordou com outra cara. Passou.
O pior já passou para {a}.
{a} já está de pé outra vez.`);
regra('fogovolta', /^(\d) acendeu o fogo de novo\.$/, `
{a} acendeu o fogo de novo.
{a} soprou a brasa até o fogo voltar.
O fogo voltou pelas mãos de {a}.
{a} não deixou o fogo morrer.`);
regra('fogoapaga', /^O fogo apagou\. Falta o que queimar\.$/, `
O fogo apagou. Falta o que queimar.
A última brasa se apagou. Alguém precisa achar lenha.
Sem lenha, o fogo não durou.
Ficou só a cinza. O fogo acabou.`);
regra('luznao', /^(\d) tentou religar a luz e não conseguiu\.$/, `
{a} tentou religar a luz e não conseguiu.
{a} mexeu no quadro de luz. Nada.
{a} fez de tudo, e a luz não voltou.
A luz continua sem voltar. {a} tentou.`);
regra('baldehorta', /^(\d) levou o balde para adubar a horta\.$/, `
{a} levou o balde para adubar a horta.
Nada se perde: {a} adubou a horta com o balde.
{a} fez careta, mas o balde virou adubo na horta.
A horta agradece. {a} cuidou do adubo.`);
regra('vasilhas', /^(\d) deixou vasilhas na chuva para juntar água\.$/, `
{a} deixou vasilhas na chuva para juntar água.
Choveu, e {a} espalhou tudo que segura água.
{a} aproveitou a chuva: cada vasilha conta.
Enquanto os outros fugiam da chuva, {a} punha as vasilhas para fora.`);
regra('banhochuva', /^(\d) tomou banho de chuva\.$/, `
{a} tomou banho de chuva.
Todo mundo correu da chuva, menos {a}.
{a} abriu os braços e deixou chover.
{a} voltou da chuva pingando e sorrindo.`);
regra('varalmolha', /^A chuva molhou de novo a roupa do varal\.$/, `
A chuva molhou de novo a roupa do varal.
A roupa estava quase seca quando a chuva voltou.
Ninguém lembrou do varal, e a chuva lembrou.`);
regra('chuvadentro', /^A chuva entrou pela janela (.+)\.$/, `
A chuva entrou pela janela {r}.
Esqueceram a janela aberta, e choveu dentro: {r}.
Tem uma poça embaixo da janela {r}.`);
regra('esfriou', /^Esfriou de repente\.$/, `
Esfriou de repente.
O frio chegou sem avisar.
A temperatura caiu, e todo mundo foi atrás de agasalho.
Bateu um vento gelado, e o dia mudou de cara.`);
regra('garoa', /^Caiu uma garoa fina\.$/, `
Caiu uma garoa fina.
Uma garoa fina, dessas que molham sem fazer barulho.
O céu fechou e começou a garoar.
Garoa. Nem chove, nem para.`);
regra('comecachuva', /^Começou a chover\.$/, `
Começou a chover.
Primeiro um pingo, depois todos.
O cheiro de terra molhada chegou antes da chuva.
A chuva pegou todo mundo no meio de alguma coisa.`);
regra('vento', /^O vento ficou forte\.$/, `
O vento ficou forte.
O vento aumentou, e uma porta bateu.
Ventania. O que estava solto já não está.
O vento assobia nas frestas.`);
regra('neblina', /^A neblina baixou\.$/, `
A neblina baixou.
A neblina engoliu tudo que ficava longe.
Mal dá para ver o outro lado. É a neblina.`);
regra('sinal', /^O sinal voltou\.$/, `
O sinal voltou.
O telefone voltou a ter sinal, e todos correram para ele.
Tem sinal de novo.`);
regra('anos', /^(\d) fez (\d+) anos\.$/, `
{a} fez {r} anos.
Hoje {a} completa {r} anos.
{r} anos: parabéns, {a}.
{a} soprou uma vela de {r} anos, mesmo que imaginária.`);
regra('levou2', /^(\d) levou ([^\d]+) para (\d)\.$/, `
{a} levou {r} para {b}.
{a} apareceu com {r} para {b}, sem que ninguém pedisse.
{b} não disse nada, mas {a} trouxe {r}.
{a} lembrou de {b} e levou {r}.
Nas mãos de {a}, {r}. Era para {b}.`);
regra('levoudorme', /^(\d) levou ([^\d]+) para (\d), que dormia\.$/, `
{a} levou {r} para {b}, que dormia.
{b} dormia quando {a} chegou com {r}.
{a} deixou {r} ao lado de {b} e saiu sem fazer barulho.`);
regra('estragou', /^Parte da comida fresca estragou\.$/, `
Parte da comida fresca estragou.
Abriram a comida fresca e veio o cheiro. Uma parte se perdeu.
Tem comida que não esperou por ninguém: estragou.
Menos comida do que ontem: uma parte passou do ponto.`);
regra('jogouestragado', /^(\d) (queimou|jogou na água|pôs na rua) o que tinha estragado\.$/, `
{a} {r} o que tinha estragado.
Sobrou para {a} dar um fim na comida estragada.
{a} prendeu o nariz e se livrou do que tinha estragado.
Limpeza feita: {a} {r} o que já não prestava.`);
regra('ovos', /^(\d) recolheu os ovos do galinheiro\.$/, `
{a} recolheu os ovos do galinheiro.
Tem ovo fresco: {a} passou no galinheiro.
As galinhas reclamaram, mas {a} voltou com os ovos.
{a} contou os ovos duas vezes antes de levar para dentro.`);
regra('compras', /^(\d) fez as compras da casa\.$/, `
{a} fez as compras da casa.
{a} voltou com as sacolas, e a casa respirou.
Quem foi às compras desta vez foi {a}.
{a} esqueceu um item da lista, mas trouxe o resto.`);
regra('naomontou', /^(\d) tentou montar (.+) e não conseguiu\.$/, `
{a} tentou montar {r} e não conseguiu.
{a} montou, caiu, montou de novo: nada de {r}.
Desta vez não saiu {r}. {a} guardou as peças para depois.
{a} descobriu do pior jeito como não se faz {r}.`);
regra('foradacama', /^(\d) deixou a própria cama e foi dormir ([^\d]+)\.$/, `
{a} deixou a própria cama e foi dormir {r}.
{a} pegou o travesseiro e foi dormir {r}.
A cama de {a} ficou vazia. O sono foi parar {r}.
{a} cansou de virar de um lado para o outro e se mudou: vai dormir {r}.`);
regra('ladoalado', /^(\d) ficou em silêncio ao lado de (\d), (?:que retribuiu|que precisava disso)\.$/, `
{a} ficou em silêncio ao lado de {b}, que precisava disso.
{a} e {b} ficaram lado a lado, sem dizer nada. Bastou.
{a} sentou perto de {b} e não perguntou nada.
Às vezes ajudar é só ficar. {a} ficou com {b}.`);
regra('maonoombro', /^(\d) pôs a mão no ombro de (\d), que retribuiu\.$/, `
{a} pôs a mão no ombro de {b}, que retribuiu.
Uma mão no ombro: {a} disse muito a {b} sem abrir a boca.
{b} sentiu a mão de {a} no ombro e respirou melhor.`);
regra('casinho', /^(\d) contou ((?!a \d)[^\d]+)\.$/, `
{a} contou {r}.
Hoje saiu mais uma de {a}: {r}.
{r}: essa {a} contou com gestos e tudo.
{a} jurou que é verdade: {r}.
{q}, {a} contou {r}.
{a} contou {r}, e quem ouviu pediu os detalhes.
Todo mundo já sabe de cor, mas {a} contou outra vez: {r}. | n3`);
})(MLS);
