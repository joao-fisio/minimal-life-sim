(function (J) {
'use strict';
J.TEXTOS.roteiros = J.TEXTOS.roteiros || [];
J.TEXTOS.roteiros.push(`
## jogo | jogo
# quem sai desta vez :🗳️ | berlinda x=alvo !soualvo !qalvo quer:gostax faz:opiniao
a cê acha que {x} sai desta vez?
b+ espero que não. eu gosto de {x}. // tomara que fique. eu e {x} nos damos bem.
b- acho que sai. e não vou fingir que vou sentir falta. // acho que sim. pouca gente aqui defende {x}.
a+ eu também não queria. só que aqui ninguém sabe a cabeça de ninguém.
b+ é isso que me tira o sono.
a- e depois de {x}, quem você acha que é o próximo?
b- não sei. só sei que não quero que seja eu.
# estar na berlinda :😟 | soualvo quer:quer faz:acalma
a eu não paro de pensar na votação. // eu tentei descansar e não consegui. só penso na votação.
b+ imagino. mas você ainda tá aqui. aproveita hoje.
b- pois é. não deve ser fácil.
a+ você acha que eu saio?
b+ eu acho que não. e se eu pudesse decidir, você ficava.
a+ obrigad[o/a]. eu precisava ouvir isso de alguém.
a- é só isso que você tem pra me dizer?
b- eu não quero te dar falsa esperança.
# pedir uma opinião sincera na berlinda :😟 | soualvo quer:sorte
a me fala a verdade: o que eu fiz pra parar na berlinda?
b+ nada demais. você não combinou voto com ninguém, e os outros combinaram.
b- você quer mesmo saber? tem gente que te acha difícil.
a+ então o problema foi eu jogar sozinh[o/a].
b+ foi. se você ficar, não comete esse erro de novo.
a- difícil como?
b- você fala na hora da raiva. e o pessoal guarda.
a- tá. isso eu consigo mudar.
# consolar quem está na berlinda :🫂 | qalvo gen+ faz:acalma quer:quer
a como você tá? de verdade. // e aí, como tá essa cabeça?
b+ com medo. mas melhor agora que alguém perguntou.
b- prefiro não falar disso.
a+ quer conversar ou quer se distrair?
b+ me distrair. fala de qualquer coisa que não seja votação.
a- tá bom. se mudar de ideia, eu tô por aqui.
b- valeu.
# medo de ser a próxima vez :😟 | berlinda !soualvo !qalvo x=alvo
a hoje é {x}. amanhã pode ser qualquer um de nós.
b eu penso nisso toda vez que alguém arruma a mala.
a você já deixou a sua pronta?
b deixei. melhor do que arrumar chorando.
# a saída de {x} :👋 | x=saiu quer:gostax
a tá estranho aqui sem {x}, né?
b+ muito. eu ainda procuro {x} de manhã. // demais. parece que falta barulho.
b- vou ser sincer[o/a]: pra mim ficou mais leve.
a+ e ninguém fala no assunto. todo mundo finge que não viu.
b+ porque todo mundo votou, {v}.
a- eu não esperava ouvir isso de você.
b- só tô falando o que muita gente tá pensando.
# quem sentiu a saída de {x} :👋 | x=saiu
a você achou justa a saída de {x}?
b achei rápida. nem deu tempo de {x} se defender.
a eu fiquei mal. a gente toma café com a pessoa e à noite manda embora.
b é o jogo. mas eu também não me acostumo.
# o quarto de quem saiu :🛏️ | x=saiu dupla
a alguém já pegou a cama de {x}?
b ainda não. ninguém quis ser o primeiro.
a eu queria, mas fiquei com vergonha.
b espera até amanhã. aí ninguém repara.
# a prova que vem aí :🏆 | antesprova quer:corajoso
a cê tá pront<o/a> pra prova?
b+ tô. eu quero ganhar essa. // nasci pronto. hoje eu não perco.
b- mais ou menos. dormi mal e tô com o corpo pesado.
a+ o que você faz se ganhar?
b+ respiro uns dias sem ter medo do voto.
a- come alguma coisa antes. prova de barriga vazia ninguém aguenta.
b- vou fazer isso. valeu.
# palpite sobre a prova de hoje :🏆 | antesprova
a será que hoje é prova de resistência?
b tomara que não. eu não aguento ficar em pé.
a eu prefiro. força não adianta, é só não desistir.
b então torce você, que eu torço por uma de memória.
# combinar antes da prova :🤝 | antesprova aliado
a se a gente ficar por último na prova, nós dois, como faz?
b a gente não se derruba. quem estiver pior, sai.
a e quem ganhar protege o outro.
b fechado. mas só se for você e eu. pros outros, nada.
# a vitória de {x} :🏆 | depoisprova x=venceu quer:gostax
a {x} ganhou de novo ou é impressão minha? // o que você achou da vitória de {x}?
b+ mereceu. foi até o fim.
b- mereceu, mas me preocupa.
a+ foi mesmo. eu já tinha desistido no lugar de {x}.
b+ eu também. minhas pernas nem me obedeciam mais.
a- por quê?
b- porque quem ganha não recebe voto. e aí sobra pra gente.
# parabéns pela prova :🎉 | qvenceu faz:anima
a parabéns pela prova! você foi demais. // que prova foi aquela? parabéns!
b obrigad[o/a]! eu achei que ia cair antes de todo mundo.
a no que você tava pensando no final?
b em nada. eu só contava até dez e começava de novo.
# perdão por ter perdido a prova :😮‍💨 | depoisprova !venci !qvenceu
a eu tô com raiva de mim. dava pra ter aguentado mais na prova.
b dava nada. você saiu tremendo.
a eu queria era ter ganhado uma vez, só uma.
b vai ter outra. e você já sabe onde errou.
# contar da vitória :🏆 | venci
a ainda não caiu a ficha de que eu ganhei a prova.
b como é que tá aí por dentro?
a aliviad[o/a]. e com o corpo todo doendo.
b então descansa. hoje você pode.
# as escolhas da liderança :👑 | soulider dupla
a ser líder parece bom até a hora de indicar alguém.
b já sabe quem vai ser?
a tenho dois nomes. e gosto dos dois.
b então pensa em quem ia te indicar no seu lugar.
a é. pensando assim, fica mais fácil.
# pedir proteção ao líder :🙏 | qlider !aliado dupla quer:quer
a eu queria te perguntar uma coisa, já que a liderança é sua. eu tô nos seus planos de indicação?
b+ não. pode ficar tranquil<o/a>.
b- eu ainda não decidi. e prefiro não prometer.
a+ obrigad[o/a] por falar. eu não vou esquecer.
a- tá. pelo menos você não mentiu.
b- mentir aqui só piora depois.
# a liderança de {x} :👑 | temlider x=lider !soulider !qlider quer:gostax faz:opiniao
a o que você tá achando de {x} na liderança?
b+ tá indo bem. ouve antes de decidir.
b- mudou. depois que ganhou, quase não fala com a gente.
a+ tomara que continue assim até a indicação.
b+ é aí que a gente vai ver de verdade.
a- eu também senti. passou por mim hoje e nem olhou.
b- a liderança acaba. e aí a conversa volta a ser de igual pra igual.
# quem {x} vai indicar :👑 | temlider x=lider !soulider !qlider antesvoto
a quem você acha que {x} vai indicar?
b alguém que não vá se vingar. líder nenhum gosta de problema.
a então pode ser a gente. a gente é quietinh[o/a].
b não fala isso nem brincando.
# em quem votar :🗳️ | antesvoto x=voto dupla !soualvo quer:concorda faz:opiniao
a você já sabe em quem vai votar? eu tô pensando em {x}.
b+ eu também tava com {x} na cabeça.
b- em {x}? eu não votaria.
a+ por quê? o que {x} te fez?
b+ pra mim, nada. mas com {x} aqui a gente não chega na final.
a- então em quem?
b- não sei ainda. mas em {x}, não.
# o peso de votar :🗳️ | antesvoto
a eu odeio dia de votação.
b eu durmo mal desde a véspera.
a o pior é olhar pra pessoa no café e já saber em quem você vai votar.
b eu tento votar pelo jogo. mas no fim é sempre alguém que tem nome.
# votos secretos :🤫 | antesvoto dupla curio+ quer:conta
a posso te perguntar uma coisa? em quem você votou da última vez?
b+ se eu contar, não sai daqui?
b- isso eu não conto pra ninguém. nem pra você.
a+ não sai.
b+ votei em quem eu achava que ia votar em mim. foi só isso.
a- tá certo. eu também não ia contar.
b- então por que perguntou?
a- pra ver se você cai.
# uma ameaça chamada {x} :♟️ | x=ameaca dia3 dupla quer:concorda faz:opiniao
a repara em {x}. ninguém fala nada, mas {x} tá crescendo no jogo.
b+ eu reparei. todo mundo senta perto de {x}.
b- eu acho que você tá vendo coisa. {x} só é simpátic«o/a».
a+ se chegar na final com {x}, a gente perde.
b+ então não pode chegar.
a- simpatia aqui também é jogo.
b- pode ser. mas eu não vou votar em alguém por ser legal.
# confiar em {x} :🤨 | x=desafeto dupla quer:gostax faz:opiniao
a você confia em {x}?
b+ confio. até hoje não me deu motivo pra desconfiar.
b- não muito. {x} fala uma coisa pra cada um.
a+ comigo foi diferente. eu soube de umas conversas.
b+ que conversas? se é pra falar, fala inteiro.
a+ depois eu te conto. não quero falar aqui.
a- eu achei que era só comigo.
b- não é. a gente devia comparar o que {x} disse pra cada um.
# um clima entre os outros :👀 | x=casalx
a você viu {x} hoje? tá num amor que só.
b vi. acho bonito, mas no jogo é perigoso.
a por quê?
b porque casal vota junto. são dois votos de uma vez só.
# formar um grupo :🤝 | dia1 cor+ quer:quer
a a gente chegou agora, mas eu já queria saber com quem dá pra conversar.
b+ comigo dá. eu também tô sem saber em quem confiar.
b- calma. a gente nem desfez a mala.
a+ então vamos combinar uma coisa: se ouvir o nome do outro, avisa.
b+ combinado. isso é fácil de cumprir.
a- é que jogo começa cedo.
b- eu sei. mas eu prefiro conhecer as pessoas antes.
# por que entrar no programa :🎬 | comeco
a por que você resolveu entrar aqui?
b+ pelo dinheiro. não vou mentir.
b- eu queria provar pra mim que eu conseguia.
a+ o que você faria com o prêmio?
b+ pagava as contas da minha família e dormia uma semana seguida.
a- provar o quê?
b- que eu aguento ficar longe de tudo que é meu. por enquanto, tô aguentando.
# a primeira impressão :👋 | comeco
a quando você entrou, o que achou de mim?
b achei que você era sér<io/ia> demais.
a eu tava era com medo.
b eu também. a diferença é que eu falo quando tô com medo.
# as câmeras :🎥 | comeco
a você já esqueceu que tem câmera?
b às vezes. aí eu lembro no meio de uma frase.
a eu acordei hoje e dei bom dia pra uma.
b e ela respondeu?
a ainda não. no dia em que responder, eu peço pra sair.
# saudade de casa :🏠 | dia3
a do que você mais sente falta lá de fora?
b da minha cama. e de saber que horas são sem ninguém me avisar.
a eu sinto falta de barulho de rua.
b engraçado. lá fora a gente reclama disso.
# saudade da família :🏠 | dia3 faz:aproxima
a hoje me bateu uma saudade da minha família...
b quer falar deles?
a minha mãe deve estar vendo isso e reclamando que eu tô magr[o/a].
b então come alguma coisa e olha pra câmera. ela vai gostar.
# o que o público acha :📺 | dia3 quer:sorte
a será que o público gosta da gente?
b+ eu acho que de você, sim. você fala o que sente.
b- eu tento não pensar nisso, senão eu fico fingindo.
a+ e se eles acharem que eu falo demais?
b+ pior é quem não fala nada. desse ninguém lembra.
a- faz sentido. mas é difícil não pensar.
b- é. por isso eu disse que tento.
# {x} que quase não aparece :🪴 | x=calado dia3 quer:concorda faz:opiniao
a {x} não fala nada nunca. você reparou?
b+ reparei. ninguém sabe o que {x} pensa do jogo.
b- comigo {x} conversa. é só chegar com calma.
a+ isso é estratégia ou é o jeito?
b+ não sei. mas tá dando certo, porque ninguém vota.
a- sério? vou tentar, então.
b- tenta. mas não começa pelo voto.
# brigar pelo jogo ou pela pessoa :♟️ | dia3 dupla quer:dela
a você jogaria contra um amigo aqui dentro?
b+ se fosse pra ganhar, sim. lá fora eu pedia desculpa.
b- não. dinheiro acaba, amigo não.
a+ e se o amigo não aceitasse a desculpa?
b+ aí eu ia ter perdido mais do que ganhei. é, tem isso.
a- bonito. mas e se o amigo jogasse contra você?
b- aí eu descobria que não era amigo.
# a aliança :🤝 | aliado dupla quer:quer
a a nossa aliança continua de pé, né?
b+ claro. por que a pergunta?
b- continua. mas eu ando sentindo você longe.
a+ porque eu vi você conversando com muita gente.
b+ conversar eu converso com todos. combinar, só com você.
a- longe eu não tô. eu tô é com medo de darem conta da gente.
b- então vamos conversar menos na frente dos outros.
# o próximo passo da aliança :♟️ | aliado dupla dia3
a a gente precisa de mais um do nosso lado.
b por quê? dois já é difícil de combinar.
a porque dois votos não salvam ninguém. três, talvez.
b tá. então pensa num nome e eu penso em outro. amanhã a gente compara.
# desconfiar de um aliado :🤨 | aliado dupla quer:conta x=outro
a me disseram que você andou falando com {x} sobre voto.
b+ falei. {x} me procurou, e eu ouvi. não prometi nada.
b- quem te disse isso?
a+ podia ter me contado antes.
b+ podia. você tem razão. da próxima vez eu te aviso na hora.
a- isso importa? eu queria saber se é verdade.
b- eu converso com todo mundo, {v}. não dá pra você se assustar com isso.
# o lado bom da casa :🛋️ | vip !qvip
a eu fico sem graça de comer bem enquanto vocês contam arroz.
b não fica. da outra vez pode ser você contando.
a quer que eu guarde alguma coisa pra você?
b quero. mas não deixa ninguém ver, senão a gente leva castigo.
# a comida contada :🍚 | xepa qvip
a como tá aí do lado bom?
b tem queijo. eu não devia ter te contado.
a queijo... eu não lembro mais do gosto.
b eu não posso te dar. mas posso comer mais longe de você.
# viver com menos :🍚 | xepa !qvip quer:animado
a hoje de novo é arroz com o que tiver?
b+ é. mas ontem inventaram um tempero bom. dá pra repetir.
b- é. e eu não aguento mais arroz.
a+ então vamos cozinhar juntos. pelo menos a gente ri.
b+ bora. eu corto, você mexe.
a- pensa que é uma semana só.
b- você falou isso na semana passada.
# a festa de hoje :🎶 | antesfesta quer:animado
a hoje tem festa. você vai dançar?
b+ vou até a música acabar. eu tô precisando.
b- vou ficar um pouco e subo cedo. tô sem cabeça.
a+ me chama quando tocar uma boa.
b+ chamo. e não vale dizer que tá cansad<o/a>.
a- fica pelo menos até o bolo.
b- tá, até o bolo eu fico.
# o que se diz na festa :🎶 | antesfesta
a em festa eu tenho medo é do que eu falo.
b então fala pouco e dança muito.
a e se alguém vier conversar de jogo?
b diz que não tá ouvindo por causa da música. sempre funciona.
# chegar na final :🏁 | fimperto quer:dela
a já pensou que a gente pode mesmo chegar na final?
b+ penso todo dia. já até ensaiei o discurso.
b- não gosto de pensar. dá azar.
a+ e o que você diz no discurso?
b+ agradeço todo mundo e choro na metade. a segunda parte eu nem escrevi.
a- azar é não se preparar.
b- então se prepara por nós dois.
# quem merece ganhar :🏁 | fimperto quer:sorte
a se não fosse você, quem merecia ganhar?
b+ você. e não tô falando pra agradar.
b- quem não mudou de lado no meio do caminho.
a+ não faz isso, que eu começo a chorar.
b+ chora depois. ainda falta uma votação.
a- e tem alguém assim ainda?
b- tem pouca gente. dá pra contar numa mão.
# a vida depois do programa :🚪 | fimperto
a o que você vai fazer na primeira hora depois que sair daqui?
b tomar um banho sem fila e ligar pra todo mundo.
a eu vou andar em linha reta. até cansar.
b eu entendo. aqui a gente dá sempre a mesma volta.
# as regras do jogo :📺 | dia1
a você entendeu direito como funciona a votação?
b+ mais ou menos. o que eu entendi é: não pode ser o mais votado.
b- não. eu balancei a cabeça e fingi.
a+ isso até eu entendi.
b+ então tamo igual. o resto a gente aprende apanhando.
a- eu também fingi.
b- que bom. quando alguém explicar de novo, a gente presta atenção.
# o confessionário :🎥 | dia3
a o que você fala quando vai sozinh<o/a> pra câmera?
b reclamo de quem ronca. e às vezes choro um pouco.
a eu falo do almoço. fico com medo de falar de alguém e me arrepender.
b esperto. eu devia fazer isso.
# um voto que doeu :💔 | qalvo dupla devendo quer:quer faz:culpaMenos
a eu preciso te contar. um dos votos em você foi meu.
b+ eu já desconfiava. obrigad[o/a] por falar na minha cara.
b- e você vem me contar agora?
a+ eu não consegui dormir com isso.
b+ dorme hoje. a gente se acerta.
a- eu fiquei com vergonha de contar antes.
b- pois devia ter ficado com vergonha de votar.
# ficar sem dormir por causa do voto :🌙 | noite berlinda
a ninguém tá dormindo hoje, né?
b em noite assim, ninguém. dá pra ouvir todo mundo virando na cama.
a eu fico repassando tudo o que eu falei na semana.
b eu também. e o pior é que eu falei muita coisa.
# a formação dos times :🚩 | times mesmotime
a o nosso time precisa ganhar a próxima, senão a gente perde mais um.
b o problema é que todo mundo quer mandar.
a então a gente escolhe um só pra gritar.
b boa. você fala com eles? de mim eles já cansaram.
# gente do outro time :🚩 | times !mesmotime
a como estão as coisas no seu time?
b eu não devia falar com você sobre isso.
a eu não quero segredo. só queria saber se vocês também brigam por causa de comida.
b todo dia.
a então é igual.
# suspeitar de {x} :🕵️ | sab !sousab x=suspeito dupla quer:concorda faz:opiniao
a eu acho que {x} joga contra a gente.
b+ eu também tava achando. {x} sempre muda de assunto.
b- por quê? {x} parece tão assustad«o/a» quanto eu.
a+ de noite, quando some alguém, {x} nunca se espanta.
b+ então hoje eu não tiro o olho.
a- é justamente isso. parece demais.
b- se a gente errar, manda embora um inocente. pensa bem.
# fingir que é inocente :🕵️ | sousab x=outro dupla quer:sorte
a eu fico tentando descobrir quem é. pra mim, é {x}.
b+ {x}? eu não tinha pensado. mas faz sentido.
b- engraçado você falar isso. {x} disse a mesma coisa de você.
a+ só repara. depois me conta o que achou.
b+ vou reparar. obrigad[o/a] por me avisar.
a- de mim? então é porque {x} tá com medo.
b- ou porque {x} viu alguma coisa.
# dormir com medo :🌙 | sab noite
a você tranca a porta de noite?
b tranco. e ponho uma cadeira.
a será que alguém some hoje de novo?
b não sei. só sei que de manhã a gente conta quem ficou.
# o cansaço do jogo :😮‍💨 | dia7 quer:quer faz:acalma
a tem dia que eu penso em pedir pra sair.
b+ todo mundo pensa. eu pensei ontem.
b- a porta é ali. ninguém te obriga a ficar.
a+ e por que não pediu?
b+ porque no dia seguinte sempre passa. espera até amanhã.
a- nossa. eu só queria conversar.
b- desculpa. eu também tô no meu limite.
# um dia sem jogo :☀️ | dia3 !berlinda !antesvoto
a hoje a gente podia combinar de não falar de jogo.
b topo. do que a gente fala, então?
a de comida. de comida todo mundo gosta.
b então começa: qual é a primeira coisa que você vai comer lá fora?
a pão na chapa. com café. sem fila.
# ser querido por todos :♟️ | dia7
a às vezes eu acho que ser bonzinho aqui não leva a lugar nenhum.
b leva até a metade. depois os bonzinhos viram alvo.
a e quem briga?
b quem briga sai cedo. o certo é ficar no meio e calad[o/a].
a então por que você tá me contando isso?
b porque eu nunca consegui ficar calad[o/a].
# a convivência apertada :🏠 | dia3
a eu não sabia que ia ser tão difícil dividir tudo.
b o que te incomoda mais?
a nunca ficar sozinh[o/a]. nem pra pensar.
b vai lá fora de manhã cedo. é a única hora que tá vazio.
# o castigo :🥴 | depoisprova !venci
a perder a prova eu até aguento. o que eu não quero é o castigo.
b qual você não aguentaria de jeito nenhum?
a lavar a louça de todo mundo. e você?
b dormir no chão. eu já acordo ruim dormindo em cama.
# quem manda aqui :☝️ | dia3 temlider !qlider !soulider
a você ia querer ser líder?
b queria a cama. a responsabilidade, não.
a e se ganhasse, quem você colocava na berlinda?
b tá vendo? é por causa dessa pergunta que eu não quero ser.
`, `
## exp | programa
# esse tipo de convivência :🏠 | dia1
a você já morou com gente desconhecida antes?
b nunca. a primeira noite foi estranha.
a eu acordei e levei um susto com alguém passando.
b era eu. eu também levei susto com você.
# o que se aprende aqui :🌱 | dia7
a você mudou desde que chegou?
b mudei. antes eu saía da sala quando alguém brigava. agora eu fico.
a eu aprendi a pedir. antes eu preferia passar vontade.
b pedir é difícil mesmo. mas aqui não tem como esconder nada.
`);
})(MLS);
