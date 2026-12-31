(function (J) {
'use strict';
const P = J.PROLOGOS = {}, por = (k, t) => { P[k] = (P[k] || []).concat(t.trim().split('\n').map(x => x.trim()).filter(Boolean)); }; J.somarPrologos = por;

por('rotina', `
alba piano | ceu:amanhece O dia começa sem avisar ninguém. | janelas Atrás de cada {janela|porta} tem alguém procurando o outro {chinelo|sapato|pé de meia}. | tela:a,b {a} e {b} vão dividir a mesma manhã. | marca:sobe,mundo Hoje é um dia comum. Repare nele.
tarde violao | planta Alguém desenhou este lugar num papel. | voo Depois veio gente morar no desenho. | rosto:ordem {ordem} já sabe onde fica cada coisa. | rosto:baguna {baguna} já perdeu uma delas. | marca:maquina,mundo Bem-vindo à vizinhança.
cobre vitrola | conta:gente São {gente}. | fila Cada uma com uma pressa diferente. | rosto:pavio {pavio} anda com pouca paciência. | rosto:calma {calma} empresta um pouco da sua. | marca:foca,cor A semana é comprida.
noite conversa | ceu:volta Um dia inteiro cabe em vinte e quatro horas. | relogio Quase sempre falta uma. | rosto:a {a} queria usar a sua para {sonho:a}. | marca:neon,ceu Vamos ver se sobra tempo.
festa bateria | encaixa Junte {comodos}. | malas Ponha {gente} dentro. | tela:fala,quieto {fala} fala por dois. {quieto} agradece. | marca:bloco,mundo Pronto. Agora é com essa gente.
papel piano | carta Querida pessoa do outro lado da tela: | rosto:a {a} mora aqui e {mania:a}. | rosto:b {b} finge que não reparou. | marca:maquina,mundo Escreva quando puder.
lima violao | tira Nada de extraordinário aconteceu hoje. | sala:mesa Alguém derrubou {café|suco|farinha} e alguém limpou. | teia E um fio novo apareceu entre duas pessoas. | marca:onda,cor É assim que começa.
mar radio | radio Bom dia, vizinhança. | geral:perto Hoje tem {conta para pagar|roupa no varal|louça de ontem} e {conversa na porta|assunto novo|gente chegando}. | rosto:fala {fala} já está sabendo de tudo. | marca:varre,mundo Fique na escuta.
vinho piano | iris:a Guarde este rosto. | iris:b E este também. | junto:a {a} e {b} ainda vão {brigar por uma bobagem|rir de uma bobagem|precisar um do outro}. | marca:foca,mundo Ninguém marcou a data.
azul conversa | porta De manhã, a porta abre. | relogio De noite, ela abre de novo. | sala:porta Entre uma coisa e outra, acontece a vida toda. | marca:sobe,cor Pode entrar.
cobre violao | fotos Um dia isso vai ser foto antiga. | retrato {velho} vai apontar e dizer quem era quem. | rosto:novo {novo} não vai acreditar no penteado. | marca:vira,cor Por enquanto, é agora.
chuva piano | ceu:tempo O céu está assim lá fora. | sala:mesa Aqui dentro o tempo depende de {pavio}. | rosto:bom {bom} costuma trazer o guarda-chuva. | marca:poeira,mundo Previsão para hoje: gente.
tarde vitrola | mesa Todo dia, a mesma mesa. | tela:a,b,c {a}, {b}, {c} e as histórias de sempre. | rosto:velho {velho} conta a mesma pela décima vez. | marca:maquina,mundo E ainda muda o final.
mato violao | sala:fora Lá fora cresce {mato|flor|uma planta que ninguém plantou}. | sala:mesa Aqui dentro crescem os assuntos. | teia {fala} rega todos eles. | marca:onda,mundo Dê tempo ao tempo.
roxo conversa | nomes Decore estes nomes. | rosto:seco {seco} não vai sorrir logo de cara. | rosto:bom {bom} vai tentar mesmo assim. | marca:bate,cor A vida é feita de insistência.
alba violao | rosto:crianca {crianca} fez uma pergunta que ninguém soube responder. | geral:longe Foi há cinco minutos. | sala:mesa Até agora os adultos disfarçam. | marca:sobe,mundo Criança repara em tudo.
areia piano | sala:comida {bicho} já descobriu onde guardam a comida. | voo E conhece todos os esconderijos daqui. | retrato As pessoas ainda acham que mandam no lugar. | marca:bloco,mundo Deixe que pensem.
noite radio | janelas Uma janela, uma vida. | lanterna:a Escolha uma e chegue perto. | rosto:a {a} pensa em {sonho:a} enquanto {lava um copo|procura a chave|amarra o sapato}. | marca:neon,mundo Ninguém vê. Você vê.
aco bateria | relogio Segunda-feira. | conta:comodos {Comodos}, uma fila para o banheiro. | tela:ordem,baguna {ordem} fez uma lista. {baguna} sentou em cima dela. | marca:bate,mundo Começou.
lima piano | encaixa Um lugar é só parede até alguém reclamar do barulho. | rosto:quieto {quieto} gosta do silêncio. | rosto:fala {fala} ainda não foi avisado disso pela parede. | marca:foca,cor Boa sorte para a parede.
`);

por('confinamento', `
aco tensao | porta:fecha A porta fechou. | conta:gente {Gente} do lado de dentro. | tela:pavio,calma {pavio} mediu o corredor em passos. {calma} sentou. | marca:bate,cor A comida chega todo dia. O resto, não.
noite piano | planta Dá para decorar este lugar numa tarde. | geral:perto Depois disso, sobra olhar para os outros. | rosto:a {a} {mania:a}. | rosto:b No terceiro dia, {b} vai notar. | marca:maquina,mundo Ninguém sai.
vinho conversa | chave Uma volta na chave. | encaixa {Comodos} e nenhum a mais. | teia Daqui para a frente, toda conversa tem testemunha. | marca:varre,mundo Fale baixo.
azul tensao | relogio Lá fora são {hora}. | sala:mesa Aqui dentro, a hora é quando alguém resolve. | rosto:fala {fala} resolveu falar. | rosto:quieto {quieto} resolveu contar os azulejos. | marca:neon,cor Sem pressa. Ninguém vai a lugar nenhum.
cobre vitrola | malas Mandaram trazer só o necessário. | fotos Cada pessoa entendeu do seu jeito. | rosto:baguna {baguna} trouxe três pares de sapato e nenhuma meia. | marca:foca,cor Agora é dividir.
roxo prova | nomes Estes nomes vão se misturar muito. | tela:a,b {a} e {b} chegaram no mesmo dia. | sala:cama E vão ouvir o mesmo ronco. | marca:bloco,mundo Convivência é um esporte.
brasa bateria | fila Entraram em fila. | porta:fecha Não vão sair em fila. | rosto:pavio Fique de olho em {pavio}. | rosto:bom E torça por {bom}. | marca:bate,mundo Está fechado.
chuva piano | janelas Tem dias em que o maior acontecimento é {uma janela aberta|um talher que sumiu|um banho demorado}. | rosto:receio {receio} guarda isso para contar depois. | geral:longe Depois quando? | marca:poeira,mundo Boa pergunta.
gelo conversa | carta Regra um: ninguém sai. | carta Regra dois: a comida vem na medida. | rosto:coragem {coragem} perguntou se tinha regra três. | marca:maquina,cor A três é de vocês.
tarde violao | mesa Todo mundo na mesma mesa, todo dia. | rosto:seco {seco} já escolheu a cadeira. | rosto:novo {novo} sentou nela sem saber. | marca:sobe,mundo É assim que começa uma guerra.
[semcama] noite tensao | conta:camas {Camas}. | fila {Gente}. | rosto:ordem {ordem} foi quem fez a conta primeiro. | marca:bate,mundo A noite vem aí.
lima conversa | tira Primeiro dia: todo mundo é simpático. | folhas Espere passar mais alguns. | rosto:pavio {pavio} prometeu a si que não ia reclamar de nada. | marca:vira,cor Vamos contar as horas.
mar radio | radio Aqui dentro não chega notícia. | teia Então a notícia são vocês. | rosto:fala {fala} já tem três. | marca:varre,cor Fonte segura.
vinho piano | iris:a {a} entrou querendo {sonho:a}. | iris:b {b} entrou querendo {sonho:b}. | junto:b Nenhum dos dois cabe em {comodos}. | marca:foca,mundo Vão ter que se contentar com a companhia.
azul bateria | conta:comodos {Comodos}. | voo Dá para atravessar tudo em {quinze|vinte|trinta} segundos. | rosto:coragem {coragem} já atravessou quarenta vezes. | marca:onda,mundo E ainda é de manhã.
aco conversa | lanterna:porta A saída é esta. | porta:fecha Era esta. | retrato Sobrou a companhia. | marca:neon,mundo Cuidem bem dela.
festa vitrola | encaixa Paredes no lugar. | malas Gente no lugar. | rosto:baguna {baguna} fora do lugar. | marca:bloco,cor Podem começar.
roxo piano | relogio Uma hora aqui dentro dura mais. | tela:fala,quieto {fala} mede em assuntos. {quieto} mede em suspiros. | sala:cama À noite, os dois medem o teto. | marca:sobe,mundo Tempo é o que não falta.
[est] cobre tensao | fotos {Gente} que nunca se viram. | porta:fecha E que agora não vão ver mais ninguém. | rosto:calma {calma} puxou a primeira conversa. | marca:maquina,mundo Alguém tinha que puxar.
alba piano | sala:porta O que você levaria para um lugar de onde não se sai? | rosto:a {a} levou {um caderno|uma foto|um baralho|um travesseiro}. | rosto:b {b} levou {um isqueiro sem gás|três livros|um pente|uma dúvida}. | marca:foca,mundo Vai ter que dar.
`);

por('sobrevivencia', `
brasa tensao | sirene Aconteceu depressa. | porta:fecha Quando a porta fechou, eram {gente}. | conta:comida Tem comida para {dias}. | marca:bate,mundo Alguém precisa pensar no quarto.
noite radio | radio Tem alguém ouvindo? | geral:perto Aqui são {gente}, e estão bem. | conta:comida Se ninguém repetir, tem comida para {dias}. | marca:varre,mundo Repetindo: ainda estão bem.
aco tensao | lanterna:comida Primeiro, contar o que tem. | lanterna:agua Depois, contar quem bebe. | rosto:ordem {ordem} escreveu os números duas vezes. | marca:maquina,cor Deram a mesma coisa.
chuva piano | ceu:anoitece A primeira noite é a mais comprida. | velas {Gente} e uma luz para cada. | rosto:receio {receio} prefere não dormir. | marca:poeira,mundo Alguém fica de vigia.
azul conversa | mapa O socorro sabe que este lugar existe. | relogio Só não sabe quando chega. | rosto:calma {calma} disse que chega. | rosto:pavio {pavio} perguntou como sabia. | marca:foca,mundo Esperar também cansa.
brasa bateria | pulso Ainda bate. | tela:a,b {a} e {b} não se escolheram. | sala:porta Mas vão ter que confiar na mesma porta. | marca:bate,cor Um dia de cada vez.
cobre tensao | sala:comida Isto aqui valia pouco ontem. | conta:comida Hoje vale {dias}. | teia E hoje cada pessoa vale pelas mãos que tem. | marca:neon,mundo Contem uns com os outros.
noite piano | janelas Lá fora as luzes foram apagando. | rosto:a {a} pensou na {mãe|rua de casa|panela que ficou no fogo}. | rosto:bom {bom} dividiu o que tinha no bolso. | marca:sobe,mundo Já é um começo.
aco prova | porta Sair é perigoso. | conta:comida Ficar tem prazo. | rosto:coragem {coragem} já amarrou o sapato. | marca:bate,mundo Alguém vai ter que ir.
vinho conversa | carta Se alguém achar isto: | retrato éramos {gente}. | carta Cuidamos bem uns dos outros. | marca:maquina,cor Quase todos os dias.
areia tensao | encaixa Feche as entradas. | lanterna:porta Confira de novo. | rosto:receio {receio} vai pedir para conferir outra vez. | marca:bloco,mundo E vai ter razão.
gelo radio | radio Frequência de emergência. | mapa Estamos perto do ponto marcado. | conta:gente {Gente}, sem ferimentos. | marca:varre,cor Câmbio.
lima violao | sala:mesa Em caso de fim do mundo, sente-se. | mesa Conte os pratos. | rosto:baguna Não deixe {baguna} contar. | marca:onda,mundo E sirva pouco.
tarde piano | ceu:volta O sol continua subindo. | geral:longe Ele não ficou sabendo. | rosto:velho {velho} disse que já viu coisa pior. | marca:foca,mundo Ninguém perguntou qual.
brasa tensao | fosforo:a Restam {dezenove|quarenta e um|vinte e sete} fósforos. | fosforo:b Restam {gente}. | sala:porta E uma porta que range. | marca:poeira,mundo Economize os três.
roxo prova | relogio O resgate pode demorar. | folhas Pode demorar mais. | teia Enquanto isso, alguém aqui vai virar família. | marca:vira,cor Ou outra coisa.
azul bateria | nomes Guarde estes nomes. | tela:coragem,receio {coragem} quer sair. {receio} quer ficar. | conta:comida Os dois comem. | marca:bate,mundo Façam as contas.
chuva conversa | sala:agua A água ainda sai. | lanterna:agua Encha tudo o que tiver. | rosto:ordem {ordem} já encheu até as {botas|gavetas|garrafas de enfeite}. | marca:maquina,mundo Um dia vão agradecer.
cobre violao | rosto:crianca {crianca} perguntou se era de brincadeira. | rosto:bom {bom} disse que era. | sirene As duas pessoas sabiam que não. | marca:sobe,mundo E brincaram mesmo assim.
noite tensao | iris:a {a} {historia:a}. | iris:b {b} {medo:b}. | conta:comida Agora os dois dividem comida para {dias}. | marca:neon,mundo Vai ser preciso conversar.
`);

por('natureza', `
mato violao | ceu:dia Aqui o relógio é o sol. | conta:comida O que trouxeram dá para {dias}. | sala:fora Depois disso, é o que souberem achar. | marca:sobe,mundo Olhe bem para o chão.
tarde piano | mapa Era para ser um caminho curto. | pegadas As pegadas de volta sumiram. | retrato Contando direito, são {gente}. | marca:foca,mundo E um bocado de assunto.
noite conversa | fogueira A primeira coisa que se aprende é fazer fogo. | rosto:ordem {ordem} leu sobre isso uma vez. | rosto:coragem {coragem} já foi tentar. | marca:poeira,mundo Vai demorar um pouco.
areia prova | malas Quase nada nas malas. | rosto:baguna {baguna} trouxe {um guarda-chuva quebrado|um rádio sem pilha|uma vela de aniversário}. | sala:fora Um dia isso vai ser útil. | marca:bate,cor Tudo vai.
mato radio | radio Sem sinal. | geral:longe Sem estrada. | rosto:calma {calma} achou bonito. | rosto:pavio {pavio} achou longe. | marca:varre,mundo Os dois estão certos.
mar violao | sala:fora Primeiro, água. | fogueira Depois, fogo. | sala:cama Depois, onde deitar. | teia Por último, de quem deitar perto. | marca:onda,mundo Nesta ordem.
chuva tensao | ceu:tempo O tempo não pergunta se pode. | pegadas Quem anda na frente escolhe o caminho. | rosto:coragem Hoje é {coragem}. | marca:bate,mundo Amanhã se vê.
lima piano | semente Uma semente leva semanas. | conta:comida A comida leva {dias}. | rosto:ordem {ordem} percebeu o problema. | marca:maquina,cor Comecem cedo.
brasa bateria | pulso Correr faz barulho. | lanterna:fora Ficar em silêncio também. | tela:receio,coragem {receio} ouviu alguma coisa. {coragem} foi ver. | marca:neon,mundo Era {o vento|uma coruja|um galho}. Desta vez.
cobre conversa | mapa Se perguntarem, foi por aqui. | rosto:fala {fala} jura que conhece o caminho. | pegadas É a terceira volta na mesma pedra. | marca:foca,mundo Ninguém comentou.
gelo piano | ceu:estrelas Sem luz por perto, aparecem todas. | fogueira {Gente} embaixo delas. | rosto:a {a} pensou em {sonho:a}. | marca:poeira,ceu Fica para depois.
tarde vitrola | tira Existe um manual para isto. | carta Ficou em casa. | rosto:b {b} lembra de metade. | marca:maquina,mundo Vai ter que ser essa metade.
mato bateria | nomes Aprendam os nomes das plantas. | sala:fora Aprendam quais não se come. | rosto:baguna {baguna} já colocou uma na boca. | marca:bate,mundo Rápido.
azul conversa | relogio {Hora}. | sala:fora Ninguém tem hora marcada. | rosto:quieto {quieto} sorriu pela primeira vez. | rosto:fala {fala} já sente falta de {tomada|fila de banco|vizinho}. | marca:sobe,mundo O dia é todo seu.
vinho piano | iris:velho {velho} sabe acender fogo sem fósforo. | iris:novo {novo} sabe subir em árvore. | junto:velho Juntos, os dois têm uma chance. | marca:foca,mundo Todo mundo serve para alguma coisa.
areia violao | encaixa Alguém vai ter que inventar um teto. | fogueira Alguém vai ter que inventar o jantar. | fila Alguém vai ter que inventar uma desculpa. | marca:bloco,mundo Inventar é com gente.
noite tensao | fosforo:a Escurece de uma vez só. | lanterna:fora E o mato muda de voz. | rosto:receio {receio} pediu para dormir no meio. | marca:neon,mundo Deixem.
roxo violao | teia Na cidade, dava para não falar com ninguém. | fogueira Aqui, o fogo é um só. | tela:a,b {a} e {b} puxaram o mesmo tronco. | marca:varre,cor Sentem.
chuva radio | radio Se alguém estiver ouvindo, | mapa estamos onde o rio faz a curva. | geral:perto Ou onde parecia que fazia. | marca:maquina,mundo Venham com calma.
alba piano | ceu:amanhece Dormiram todos. Ou quase. | rosto:bom {bom} ficou alimentando o fogo. | mesa O café da manhã é {uma ideia|meia laranja|água quente}. | marca:sobe,mundo Bom dia mesmo assim.
`);

por('enchente', `
chuva piano | porta:fecha A saída sumiu. | conta:gente Ficaram {gente}. | conta:comida E comida para {dias}. | marca:poeira,mundo Alguém vem. Só não disse quando.
azul tensao | relogio Era para durar vinte minutos. | geral:perto {pavio} parou de perguntar a hora. | rosto:calma {calma} continua otimista. | marca:bate,mundo Sente-se.
noite conversa | velas Quando a luz falha, todo mundo vira vizinho. | tela:a,b {a} segurou a vela. {b} segurou o assunto. | teia Foi assim que começaram a se falar. | marca:neon,mundo Tem cera para a noite toda.
cobre radio | radio Atenção: aguardem no local. | geral:longe Aguardar onde mais? | rosto:seco {seco} fez essa pergunta em voz alta. | marca:varre,cor Obrigado pela compreensão.
[est] mar violao | fotos {Gente} que não tinham combinado nada. | sala:mesa Uma mesa, pouca comida. | rosto:bom {bom} abriu a própria {bolsa|mochila|marmita}. | marca:sobe,mundo Lembrem disso amanhã.
chuva vitrola | ceu:tempo Lá fora, o tempo decide. | sala:porta Aqui dentro, o tempo é só o que tem. | rosto:fala {fala} vai preencher os silêncios. | marca:onda,mundo Todos eles.
aco prova | conta:comida {Dias} de comida. | sala:agua Pouca água. | rosto:ordem {ordem} já propôs um rodízio. | rosto:baguna {baguna} já furou. | marca:bate,mundo E é só o primeiro dia.
tarde piano | carta Avise em casa que eu vou atrasar. | sala:porta Não tem como avisar. | rosto:a {a} ensaiou a explicação mesmo assim. | marca:maquina,mundo É uma boa história.
vinho conversa | iris:a {a} ia encontrar alguém hoje. | iris:b {b} ia {pedir demissão|começar uma dieta|devolver um livro}. | junto:a Acabaram se encontrando aqui. | marca:foca,mundo O resto fica remarcado.
lima violao | encaixa O lugar encolheu. | fila As pessoas ficaram do mesmo tamanho. | rosto:quieto {quieto} achou um canto. | rosto:fala {fala} achou {quieto}. | marca:bloco,cor Paciência.
gelo piano | janelas Daqui dá para ver a rua que ninguém alcança. | rosto:crianca {crianca} acenou para ela. | geral:longe Ninguém acenou de volta. | marca:poeira,mundo Ainda.
brasa bateria | sirene Mantenham a calma. | rosto:pavio {pavio} não gosta que mandem manter a calma. | rosto:calma {calma} foi buscar água. | marca:bate,mundo Isso ajudou mais.
azul conversa | mapa O resgate sabe o endereço. | relogio Falta saber a hora. | mesa Até lá, dividam. | marca:varre,mundo Inclusive as más notícias.
roxo vitrola | tira Num filme, isto se resolvia em duas horas. | folhas Aqui, talvez leve uns dias. | rosto:baguna {baguna} já escolheu quem faria o seu papel. | marca:vira,cor Sem cortes.
noite radio | radio Continuam aí? | conta:gente Continuam. Contei {gente}. | rosto:receio {receio} pediu para contar de novo. | marca:neon,mundo Ninguém faltou.
cobre tensao | chave A chave existe. | sala:porta O que não existe é o outro lado. | rosto:coragem {coragem} tentou assim mesmo. | marca:foca,mundo Vai tentar outra vez.
chuva violao | sala:cama Vai ser preciso dormir aqui. | rosto:seco {seco} disse que não dorme fora de casa. | geral:perto Está roncando desde as {nove|dez}. | marca:onda,mundo Boa noite a todos.
alba piano | teia Ontem, eram pessoas numa fila. | mesa Hoje, são pessoas numa mesa. | rosto:velho {velho} pediu para contarem as novidades. | marca:sobe,mundo Eram poucas. Contaram devagar.
areia conversa | malas Ninguém fez mala para isto. | rosto:a {a} tem {um pente|dois bilhetes|meia barra de chocolate} no bolso. | rosto:b {b} tem uma ideia. | marca:maquina,cor Troca justa.
aco piano | pegadas Tem gente procurando por vocês. | radio Ouviram uma batida. Ou foi o cano. | retrato Fiquem juntos. | marca:poeira,mundo Fica mais fácil de achar.
`);

por('fartura', `
festa festa | mesa Tem comida. Tem mais comida. | sala:cama Tem onde deitar depois. | rosto:pavio {pavio} procurou do que reclamar. | marca:bloco,mundo Dê uns dias.
tarde vitrola | ceu:dia Um dia sem nada para resolver. | rosto:ordem {ordem} resolveu organizar o descanso. | rosto:baguna {baguna} já começou pelo descanso. | marca:onda,mundo Fiquem à vontade.
lima violao | geral:perto E se não faltasse nada? | tela:a,b {a} quer {sonho:a}. {b} quer dormir até tarde. | marca:foca,mundo Vamos ver quanto dura.
alba piano | relogio Hoje ninguém olha o relógio. | sala:mesa O almoço é quando der fome. | rosto:seco {seco} ficou {sem saber o que fazer com as mãos|de olho na porta}. | marca:sobe,mundo Demora um pouco para acreditar.
roxo conversa | teia Sem pressa, sobra espaço para os outros. | rosto:fala {fala} ocupou quase todo. | rosto:quieto {quieto} guardou um pedacinho. | marca:varre,cor Cabe todo mundo.
mar vitrola | malas Tragam roupa leve. | fila Tragam gente. | sala:fora Deixem os problemas do lado de fora. | marca:neon,mundo Eles sabem nadar, mas demoram.
cobre piano | carta Está tudo pago. | carta Está tudo servido. | rosto:receio {receio} leu as letras pequenas. | marca:maquina,cor Não tinha.
vinho tensao | mesa Mesa farta. | iris:seco {seco} sorriu para {bom}. | iris:bom {bom} achou esquisito. | marca:foca,mundo Fartura também dá trabalho.
festa bateria | encaixa Um lugar só de coisa boa. | conta:gente {Gente} e nenhuma obrigação. | rosto:coragem {coragem} já inventou uma. | marca:bate,mundo Aposta quanto?
azul conversa | janelas Todas as luzes acesas, porque pode. | rosto:velho {velho} apagou duas por costume. | sala:mesa Ninguém reclamou. | marca:sobe,mundo Costume é costume.
lima piano | sala:comida A despensa enche sozinha. | rosto:crianca {crianca} acha que é mágica. | rosto:ordem {ordem} acha que é logística. | marca:poeira,mundo Tem para os dois.
tarde violao | fotos Vão sair bem em todas as fotos. | retrato Olhem para cá. | rosto:baguna {baguna} piscou. | marca:vira,cor De novo.
mato violao | ceu:volta Um dia bom é igual ao outro. | folhas Quantos cabem em sequência? | rosto:pavio {pavio} aposta em três. | marca:bloco,mundo Vamos contar.
festa vitrola | nomes Convidados da noite. | tela:a,b,c {a}, {b} e {c} já escolheram a música. | rosto:quieto {quieto} escolheu o sofá. | marca:neon,cor O lugar é de vocês.
gelo piano | porta Trancaram por fora. | mesa E deixaram o jantar pronto. | rosto:receio {receio} achou suspeito. | rosto:baguna {baguna} já está no segundo prato. | marca:foca,mundo Podia ser pior.
alba conversa | pulso Coração tranquilo. | sala:cama Colchão macio. | rosto:a Agora {a} pode pensar em {sonho:a}. | marca:sobe,mundo Não tem mais desculpa.
roxo violao | iris:a Quem é {a} quando não falta nada? | iris:b E {b}? | teia Perguntem entre vocês. | marca:varre,mundo Tem tempo.
cobre vitrola | radio Hoje não tem notícia ruim. | sala:mesa Aumentem o volume. | rosto:fala {fala} vai cantar junto. | marca:onda,mundo Desculpem por isso.
areia piano | mapa Todo caminho termina aqui. | sala:fora Rede, sombra, água fresca. | rosto:pavio {pavio} reclamou da sombra. | marca:bate,mundo Tudo normal.
azul festa | planta Quem desenhou este lugar pensou em tudo. | conta:camas {Camas}. Lençol limpo. | rosto:seco Só não pensou em {seco}. | marca:maquina,cor Isso é com vocês.
`);

por('aperto', `
aco bateria | moedas O salário entrou. O salário saiu. | relogio Dia {cinco|seis|sete} do mês. | rosto:ordem {ordem} fez a conta de novo. | marca:bate,mundo Deu o mesmo.
brasa conversa | carta Prezados moradores: | carta venceu ontem. | tela:a,b {a} olhou para {b}. {b} olhou para a parede. | marca:maquina,cor Atenciosamente, a vida.
chuva piano | ceu:tempo Tem dia em que tudo quebra. | sala:agua Hoje foi {a torneira|o chuveiro|o cano da pia}. | rosto:coragem {coragem} disse que sabe consertar. | marca:foca,mundo Tragam um balde.
tarde violao | sala:comida O que dá para fazer com {um ovo|meia cebola|arroz de ontem}? | mesa Jantar para {gente}. | rosto:bom {bom} deu um jeito. | marca:sobe,mundo Sempre dá.
cobre tensao | sirene Tudo resolve acontecer junto. | rosto:calma {calma} respirou fundo. | rosto:pavio {pavio} respirou alto. | marca:bate,mundo A semana mal começou.
noite radio | radio Procura-se bico. | mapa Qualquer lado da cidade. | rosto:a {a} faz de tudo e {mania:a}. | marca:varre,mundo Tratar aqui.
roxo vitrola | porta A porta fica aberta. | sala:porta O dinheiro aproveita e sai. | rosto:baguna {baguna} jura que não foi com ninguém. | marca:onda,cor Foi com alguém.
alba piano | relogio Cinco da manhã. | janelas Tem luz acesa em quase toda janela. | rosto:a {a} sai antes do sol. O plano é {sonho:a}. | marca:poeira,mundo Um dia chega.
lima violao | teia Quando falta para um, corre para o outro. | rosto:bom {bom} emprestou {vinte|dez|trinta}. | rosto:baguna {baguna} vai devolver na sexta. | marca:foca,mundo Não disse qual.
azul bateria | conta:gente {Gente}, {comodos}. | moedas Uma conta só no fim do mês. | rosto:seco {seco} quer dividir por consumo. | marca:bate,mundo Lá vamos nós.
vinho conversa | iris:a {a} precisa de um favor. | iris:b {b} precisa de dois. | junto:a Alguém vai começar pedindo desculpa. | marca:maquina,mundo É mais barato.
aco radio | nomes Lista de quem está devendo. | rosto:velho {velho} anota tudo num caderno. | rosto:novo {novo} achou o caderno. | marca:vira,cor Faltam páginas.
brasa violao | encaixa Está tudo de pé. | geral:perto Preso com fita e boa vontade. | rosto:ordem A fita é de {ordem}. | marca:bloco,mundo A boa vontade está acabando.
tarde piano | folhas Faltam {nove|onze|treze} dias para o pagamento. | sala:comida Faltam {sal|óleo|café} e paciência. | rosto:calma {calma} tem um pouco de cada. | marca:sobe,mundo Emprestem.
chuva tensao | pulso Bateram na porta. | sala:porta Ninguém está esperando ninguém. | rosto:receio {receio} fez sinal de silêncio. | marca:neon,mundo Pode ser o {aluguel|vizinho|gás}.
mar vitrola | tira Já foi pior. | fotos Tem foto para provar. | rosto:velho {velho} lembra de um mês inteiro de banana. | marca:onda,mundo Hoje tem banana também.
cobre conversa | mesa Sentem, que é rápido. | rosto:ordem {ordem} trouxe a calculadora. | rosto:baguna {baguna} trouxe um primo. | marca:bate,mundo Mais um para o jantar.
areia bateria | malas Vende-se quase tudo. | sala:mesa Menos a mesa. | teia É em volta dela que a gente resolve. | marca:foca,cor Sentem de novo.
lima piano | semente Plantaram para economizar. | relogio Vai demorar uns meses. | rosto:pavio {pavio} já foi olhar três vezes hoje. | marca:poeira,mundo Nasce. Calma.
festa violao | sala:mesa Sem dinheiro para festa. | rosto:fala {fala} já convidou todo mundo. | rosto:quieto {quieto} descobriu agora. | marca:neon,mundo Tragam cadeira.
`);

por('missao', `
azul piano | ceu:estrelas Daqui até o próximo rosto conhecido tem muito escuro. | conta:gente {Gente} dividem a mesma luz. | conta:comida A comida dá para {dias}. | marca:poeira,mundo Está tudo contado.
gelo radio | radio Base, aqui é a equipe. | geral:perto A equipe inteira está no posto. | radio Base? | marca:varre,cor Seguimos.
aco tensao | chave Última conferida. | porta:fecha A porta fecha por dentro. | rosto:ordem {ordem} riscou o último item da lista. | marca:maquina,mundo Dia um.
noite conversa | relogio Aqui não tem manhã. | sala:cama Tem turno. | tela:a,b {a} dorme quando {b} acorda. | teia Vão se conhecer por bilhetes. | marca:foca,mundo Letra bonita ajuda.
azul bateria | encaixa Cada parafuso tem uma função. | fila Cada pessoa também. | rosto:baguna {baguna} achou um parafuso no chão. | marca:bate,mundo Ninguém entre em pânico.
roxo piano | longe Olhe de longe. | geral:perto Agora chegue perto. | rosto:a {a} deixou para depois {sonho:a}. | marca:poeira,cor Depois é daqui a muito tempo.
cobre tensao | pulso Todos os sinais normais. | sirene Todos menos um. | rosto:calma {calma} disse que é só a luz do painel. | marca:neon,mundo É quase sempre a luz do painel.
gelo violao | malas Cada um podia trazer um objeto pessoal. | rosto:quieto {quieto} trouxe {uma gaita|uma pedra|uma foto dobrada}. | rosto:fala {fala} trouxe {um baralho sem o sete|um violão imaginário|piadas}. | marca:sobe,mundo Vai ser longo.
mar radio | carta Diário, primeira página. | conta:comida Despensa conferida: comida para {dias}. | rosto:seco {seco} sentou no meu lugar. | marca:maquina,cor Não vou escrever sobre isso.
brasa prova | conta:comodos {Comodos} contra o lado de fora. | lanterna:porta Esta porta é a mais importante. | rosto:receio {receio} confere de hora em hora. | marca:bate,mundo Que bom que confere.
azul conversa | nomes Decorem a voz de cada um. | radio No escuro, é só o que se tem. | rosto:fala A de {fala} é fácil. | marca:varre,mundo A que falta é a sua.
chuva piano | mapa Ajuda mais próxima: longe. | relogio Próximo contato: incerto. | retrato Companhia: esta. | marca:foca,mundo Tratem bem dela.
aco bateria | planta Cabe tudo o que é preciso. | sala:cama Não cabe segredo. | tela:seco,bom {seco} já percebeu. {bom} fingiu que não. | marca:bloco,cor Boa estadia.
vinho tensao | iris:coragem {coragem} se ofereceu para vir. | iris:receio {receio} veio porque alguém apontou. | junto:receio Agora o caminho é o mesmo. | marca:foca,mundo E não tem volta marcada.
lima violao | semente Trouxeram uma semente. | rosto:bom {bom} conversa com ela todo dia. | sala:mesa Ela já ouviu queixa de todo mundo. | marca:sobe,mundo Ainda não respondeu.
noite radio | ceu:volta Lá fora o sol segue o horário dele. | folhas Aqui o dia demora. | rosto:pavio {pavio} já contou os parafusos da parede. | marca:vira,cor São {duzentos e doze|cento e oito|quinhentos e três}.
cobre piano | mesa Jantar às sete. Sempre. | rosto:ordem {ordem} inventou essa regra. | teia É ela que segura {gente} no lugar. | marca:maquina,mundo Não atrasem.
gelo conversa | pegadas Saíram para olhar e voltaram depressa. | porta:fecha Lá fora não é lugar de gente. | sala:mesa Aqui dentro vai ter que ser. | marca:poeira,mundo Arrumem do jeito de vocês.
roxo tensao | lanterna:agua Um barulho atrás da parede. | rosto:receio {receio} ouviu. | rosto:seco {seco} disse que não ouviu nada. | marca:neon,mundo Ouviu, sim.
tarde vitrola | tira Um dia vão fazer um filme sobre isto. | rosto:baguna {baguna} já pratica o autógrafo. | conta:comida Antes, precisa sobreviver a {dias} de {sopa|pasta de tubo|feijão enlatado}. | marca:onda,mundo Bom apetite.
`);

por('recomeco', `
mato violao | semente Tudo o que vai existir aqui cabe na mão. | conta:gente {Gente} chegaram com ela. | sala:fora E um chão que ainda não tem dono. | marca:sobe,mundo Comecem por onde quiserem.
alba piano | ceu:amanhece Primeiro dia. | pegadas Primeiras pegadas. | tela:a,b {a} e {b} vão discutir onde fica a porta. | marca:foca,mundo Primeira discussão.
azul conversa | carta Aqui ainda não tem lei. | rosto:ordem {ordem} já pensou em sete. | rosto:baguna {baguna} já desobedeceu quatro. | marca:maquina,cor Escrevam a lápis.
areia bateria | malas Trouxeram o que coube. | sala:porta O que não coube vai ter de ser inventado. | rosto:coragem {coragem} começou pela {roda|sopa|cerca}. | marca:bloco,mundo Mãos à obra.
noite piano | longe Ninguém sabe que vocês estão aqui. | fogueira Melhor deixar uma luz acesa. | rosto:receio {receio} cuida dela. | marca:poeira,mundo Do zero.
lima violao | arvore Daqui a cem anos, alguém vai perguntar quem chegou primeiro. | retrato Foram vocês. | rosto:novo {novo} vai ser o nome de uma rua. | marca:varre,mundo Comportem-se.
cobre tensao | mapa O mapa acaba aqui. | geral:perto O resto vai ser desenhado a passos. | rosto:coragem {coragem} já passou da margem. | marca:foca,cor Levem lápis.
mato conversa | nomes Tudo aqui precisa de nome. | rosto:fala {fala} batizou {a pedra|o morro|o vento}. | rosto:seco {seco} chama de pedra mesmo. | marca:bate,mundo Votação às seis.
tarde piano | porta Atrás ficou tudo o que conheciam. | rosto:a {a} deixou {uma chave|uma carta|um cachorro com a vizinha}. | rosto:b {b} não disse o que deixou. | marca:sobe,mundo À frente, isto.
gelo prova | conta:comida Provisões para {dias}. | semente A primeira colheita demora mais do que isso. | rosto:ordem {ordem} fez um calendário. | marca:maquina,mundo Não rasguem.
roxo vitrola | encaixa Uma parede de cada vez. | sala:mesa A primeira coisa que ficou pronta foi a mesa. | mesa Fazia sentido. | marca:bloco,cor Sentem, vizinhos.
chuva piano | folhas Ninguém vem buscar. | teia Então vão ter que servir uns para os outros. | rosto:bom {bom} já serve. | marca:foca,mundo Uma já é muita coisa.
brasa violao | fogueira O primeiro fogo é uma cerimônia. | rosto:velho {velho} disse umas palavras. | rosto:crianca {crianca} jogou um graveto. | marca:poeira,mundo Valeu.
azul bateria | iris:a Sobre {a}, sabe-se que {historia:a}. | iris:b {b} {mania:b}. | sala:fora Aqui, todo mundo é aprendiz. | marca:vira,mundo Troquem de crachá.
mar conversa | ceu:volta Um dia aqui vale uma semana. | relogio Vai dar para ver crescer. | rosto:quieto {quieto} plantou alguma coisa e não contou. | marca:onda,mundo Vai aparecer.
aco tensao | pulso Sem resgate. | radio Sem ninguém na linha. | retrato Só {gente}. | marca:neon,cor Já houve começo com menos.
lima piano | carta Lista do que falta: | carta tudo. | rosto:calma {calma} dobrou o papel e guardou no bolso. | marca:maquina,mundo Uma coisa por vez.
vinho violao | teia Alguém aqui vai se apaixonar. | tela:pavio,seco Alguém aqui vai mudar de lado da rua. | sala:fora Assim que houver rua. | marca:foca,mundo É assim que nasce uma cidade.
areia vitrola | tira Toda história de cidade começa igual. | fila Chegou gente. | rosto:baguna {baguna} perguntou onde ficava o banheiro. | marca:bate,mundo Capítulo um: cavar.
mato festa | planta Tem um plano. | rosto:ordem Quem fez foi {ordem}. | geral:perto O lugar não leu. | marca:bloco,mundo Vai ser do jeito que der.
`);

por('geracoes', `
alba piano | folhas:anos Aqui, cada dia vale um ano. | idades:a {a} vai mudar enquanto você olha. | arvore E deixar gente no lugar. | marca:sobe,mundo Não pisque muito.
cobre violao | rosto:velho {velho} lembra de quando isto era só mato. | rosto:novo {novo} vai lembrar de quando {velho} contava. | arvore É assim que um lugar tem memória. | marca:foca,mundo Alguém guarda, alguém passa.
tarde vitrola | fotos Guarde estas fotos. | folhas:anos Daqui a pouco vão parecer antigas. | retrato Eles vão achar graça da roupa. | marca:vira,cor Vocês também.
mato piano | semente Alguém plantou uma árvore hoje. | idades:a Quem vai sentar na sombra ainda não nasceu. | rosto:a {a} plantou mesmo assim. | marca:poeira,mundo Tem gente que é assim.
noite conversa | ceu:volta O sol dá uma volta, e lá se foi um ano. | tela:a,b {a} e {b} vão envelhecer na mesma semana. | teia Tomara que perto. | marca:foca,ceu A vida inteira passa aqui.
azul violao | nomes Um dia, alguém vai herdar um destes nomes. | arvore Junto com o nariz. | rosto:pavio Tomara que não o gênio de {pavio}. | marca:onda,cor Costuma vir junto.
vinho piano | iris:a {a} quer {sonho:a}. | folhas:anos Tem uns quarenta dias para isso, com sorte. | idades:a É uma vida. | marca:maquina,mundo Dá. Se começar logo.
lima vitrola | arvore Toda família começa com alguém que ficou. | sala:mesa E com uma mesa. | rosto:velho {velho} não troca a sua por nada. | marca:bloco,mundo Tem marca de copo de três gerações.
[con] roxo conversa | retrato Todo ano, a mesma foto. | folhas:anos Muda quem segura o bebê. | rosto:novo Hoje a menor pessoa é {novo}. | marca:varre,mundo Por enquanto.
chuva piano | relogio O tempo aqui corre. | rosto:calma {calma} não vai correr atrás dele. | idades:calma Vai chegar no mesmo lugar. | marca:sobe,mundo Com menos dor nas costas.
areia violao | porta Vai entrar muita gente por esta porta. | sala:porta Vai sair também. | rosto:bom {bom} vai abraçar todas. | marca:foca,mundo As que chegam e as que vão.
gelo piano | carta Para quem vier depois: | carta a chave fica embaixo do vaso. | rosto:ordem {ordem} deixou tudo anotado. | marca:maquina,cor Até a receita do pão.
festa festa | conta:gente Hoje são {gente}. | folhas:anos Conte de novo no fim da semana. | arvore Vai precisar de mais pratos. | marca:bate,mundo Parabéns a quem está por vir.
cobre conversa | rosto:crianca {crianca} tem {idade:crianca}. | idades:crianca Na semana que vem, faz mais sete. | rosto:velho {velho} acha que cresce depressa demais. | marca:poeira,mundo Sempre foi depressa.
mar violao | tira Nascer, crescer, brigar pela janela. | tela:a,b,c {a}, {b} e {c} estão no meio disso. | rosto:seco {seco} já escolheu a janela. | marca:neon,mundo E não vai ceder.
aco piano | pulso Cada coração, um tempo. | velas Cada vela, um nome. | arvore Quando uma apaga, a casa fala dela no jantar. | marca:poeira,mundo É um jeito de ficar.
tarde bateria | encaixa Construíram para durar. | folhas:anos Vai durar mais do que quem construiu. | rosto:novo {novo} vai pintar as paredes de outra cor. | marca:bloco,mundo E dizer que sempre foi assim.
mato vitrola | teia Quem vai casar com quem? | rosto:fala {fala} tem palpites. | rosto:quieto {quieto} tem um segredo. | folhas:anos O calendário tem a resposta. | marca:onda,mundo Espere passar.
noite piano | janelas Uma luz acende, e nasce alguém. | idades:b Outra se apaga, e alguém conta uma história de {velho}. | janelas No meio, uma casa inteira. | marca:neon,mundo Vida longa a todos.
lima violao | mesa Domingo é ano-novo. | rosto:baguna {baguna} fez a mesma promessa do ano passado. | folhas:anos E do anterior. | marca:foca,cor Desta vez vai.
`);
})(MLS);
