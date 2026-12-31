(function (J) {
'use strict';
J.TEXTOS.perguntas = `
?1 praia ou serra? // se fosse pra sumir uma semana: praia ou montanha? @viagem
a praia. o barulho do mar me desliga da tomada.
a praia, e sem hora pra voltar.
b serra. frio, silêncio e café.
b montanha, sem pensar. areia me persegue até novembro.
c tanto faz, desde que ninguém me ligue.
c qualquer lugar com rede.
?1 você é de acordar cedo ou de dormir tarde? // você funciona melhor de manhã ou de noite?
a cedo. o dia é outro antes das sete. | h:madruga
a manhã. depois do almoço eu sou só um corpo.
b noite. é quando a minha cabeça liga. | h:coruja
b de madrugada, quando ninguém me pede nada.
c nenhum dos dois. eu funciono das dez às onze.
c depende de quem tá me acordando.
?1 o que você faria com um dia inteiro sem compromisso? // se amanhã não tivesse nada pra fazer, o que você faria?
a dormia até a cama me expulsar.
a nada. com capricho.
b saía andando até encontrar uma coisa boa. | curio+
b pegava uma estrada. qualquer uma.
c chamava todo mundo pra comer lá em casa. | ext+
c visitava alguém que eu tô devendo visita.
d arrumava a casa. não ri. | org+
d adiantava tudo o que tá atrasado.
?1 qual superpoder você escolheria? // voar, ficar invisível ou voltar no tempo?
a voar. só pra não pegar trânsito.
a voar, e ver a minha rua de cima.
b invisível. eu ia ouvir cada conversa... | h:fofoca
b sumir quando eu quisesse. já ia adiantar muito. | ext-
c voltar no tempo. tem uma conversa que eu queria refazer.
c voltar no tempo e comer de novo certas comidas.
d curar os outros com a mão. | gen+
d ler pensamento. não, espera, melhor não.
?1 doce ou salgado?
a doce. eu tenho dois estômagos.
a doce, e quem discorda nunca comeu um brigadeiro ainda quente.
b salgado. doce me dá sede de água e de arrependimento.
b salgado, sempre. me dá um pão e um queijo que eu fico em paz.
c os dois, alternando. é ciência.
c depois do salgado, doce. depois do doce, salgado.
?1 qual é a sua comida preferida? // se fosse a última refeição, o que você pedia? @comida
a {comida}. nem pisco.
a {comida}, feita por quem sabe.
a olha, por {comida} eu mudo de cidade.
?1 você ronca? seja sincer<o/a>. // vão me contar que você ronca?
a dizem que sim. eu nunca ouvi. | h:ronca
a ronco. já me gravaram. não vi e não quero ver. | h:ronca
b eu não. eu respiro com personalidade. | !h:ronca
b nunca. quer dizer, ninguém reclamou. | !h:ronca
?1 o que te irrita à toa? // qual é aquela coisinha boba que tira você do sério?
a gente que mastiga de boca aberta.
a barulho de colher raspando no prato.
b louça na pia. eu vejo e sobe um calor. | org+
b porta que fica meio aberta. ou abre, ou fecha.
c gente que responde "depende". eu sei, depende.
c quem fala "precisamos conversar" e some.
d quase nada. | est+
d eu mesm[o/a], na maior parte do tempo. | est-
?1 você acredita em destino? // coisas acontecem por um motivo ou por acaso?
a acredito. a gente não veio parar aqui à toa.
a por um motivo. mesmo que ele demore a aparecer. | v:fe
b acaso puro. e isso é até bonito.
b acho que a gente inventa o motivo depois. | curio+
c metade, metade. o destino abre a porta, mas quem anda sou eu.
c só quando dá certo.
?1 cachorro ou gato? @bichos
a cachorro. gato me julga.
a cachorro. eu preciso de alguém que comemore quando eu chego.
b gato. ninguém respeita um limite como um gato.
b gato. me escolheu, tá escolhido.
c os dois, brigando na sala.
c tartaruga. não corre, não late e me enterra.
?1 qual foi a última coisa que te fez rir de verdade? // quando foi que você riu até doer?
a uma besteira que eu falei sozinh[o/a] em voz alta. | mania:sozinho
a foi hoje. e foi de mim.
b um tombo. não o meu, o que é melhor.
b uma piada tão ruim que deu a volta.
c faz tempo. e só percebi agora que você perguntou.
c nem lembro. isso não é bom, né?
?1 você cantaria na frente de todo mundo? // te dou um microfone: você canta ou foge?
a canto. mal, mas canto. | ext+
a canto e ainda faço coreografia.
b nem por dinheiro. | ext-
b fujo. deixo até o sapato.
c se alguém cantar comigo, eu vou.
c depois da meia-noite, talvez.
?1 o que você compraria se achasse um dinheiro na rua? // achou um dinheiro no chão. e aí?
a procurava o dono. sério. | gen+
a eu ia ficar mal o dia inteiro até devolver. | v:justica
b comida. a resposta é sempre comida.
b um sapato. o meu já tem ventilação própria.
c guardava. nunca se sabe. | org+
c pagava uma conta e fingia que era presente.
d gastava antes de pensar. | org-
d pagava uma rodada pra todo mundo. | ext+
?1 você tem alguma superstição? // você passa embaixo de escada?
a não passo nem amarrad[o/a].
a bato na madeira. três vezes. sempre. | mania:sorte
b nenhuma. passo embaixo e ainda dou tchau.
b não acredito, mas também não provoco.
c só a da sexta-feira treze. e a do sal. e a do espelho.
c entro sempre com o pé direito. só isso. e pulo sete ondas.
?1 o que você sempre esquece? // qual é a coisa que você vive perdendo?
a a chave. ela me odeia.
a o que eu fui fazer no cômodo.
b nome de gente. rosto eu guardo pra sempre.
b aniversário. todos. inclusive o meu.
c nada. eu anoto. | mania:caderno
c nada, e isso é uma maldição. | forca:memoria
?1 quando você era criança, queria ser o quê? // o que você dizia que ia ser quando crescesse?
a astronauta. depois descobri que tinha que estudar matemática.
a cientista daqueles de cabelo em pé.
b cantora de rádio... ou motorista de caminhão, dependia do dia.
b dono de sorveteria. e era um plano sério.
c professora. eu dava aula pras panelas.
c quem apagava incêndio.
d adulto. olha que engano.
d nada específico. só queria ficar acordad[o/a] até tarde.
?1 qual cheiro te leva pra longe? // tem algum cheiro que te faz lembrar da infância?
a bolo no forno. eu tenho seis anos na hora.
a café passando na casa dos outros.
b terra molhada.
b mar. mesmo quando não é mar, é só a rua molhada.
c naftalina. guarda-roupa de vó.
c lápis apontado.
d gasolina. não me olha assim.
d fumaça de lenha.
?1 você é de guardar coisa ou de jogar fora? // sua gaveta é um museu ou um deserto?
a guardo tudo. um dia serve. | mania:coleciona
a tenho uma caixa com coisas que nem sei o que são.
b jogo fora. já joguei até o que precisava. | org+
b deserto. bagunça me dá coceira.
c guardo só o que tem história.
c jogo fora e depois vou buscar.
?1 você prefere falar por telefone ou mandar mensagem?
a mensagem. telefone tocando me dá susto. | ext-
a mensagem, e se puder, nem isso.
b telefone. a voz não mente. | ext+
b ligação. digitar é coisa de quem tem polegar fino. | velho
c pessoalmente. olho no olho.
c carta. brincadeira. ou não.
?1 que música tocaria quando você entrasse numa sala? @musica
a uma bem dramática, com trovão.
a um samba, e eu já entrava devendo passo.
b nenhuma. eu entro pela lateral. | ext-
b aquela de elevador. é o meu ritmo.
c um rock com a guitarra no talo.
c a do caminhão do gás. todo mundo reconhece.
?1 você é pontual? // marcaram às oito. que horas você chega?
a dez pras oito. e fico andando em volta. | org+
a às oito. eu sofro com quem não chega.
b oito e meia é oito horas com carinho. | org-
b eu saio de casa às oito. conta?
c depende da comida.
c eu chego. isso já devia bastar.
?1 qual foi o melhor presente que você já ganhou?
a um caderno em branco. usei até a capa.
a um livro com o meu nome escrito dentro.
b uma bicicleta de segunda mão. era a mais rápida do bairro.
b um radinho. dormia com ele embaixo do travesseiro.
c uma tarde inteira com alguém que nunca tinha tempo.
c uma carta. está comigo até hoje.
d um cachorro numa caixa de sapato.
d nada embrulhado. foi uma passagem de volta pra casa.
?1 o que tem sempre na sua geladeira? // sua geladeira tem o quê, agora?
a água e esperança.
a um limão. sempre o mesmo limão.
b tudo organizado em potinho com etiqueta. | org+
b comida pra quinze. nunca se sabe quem vem. | gen+
c o que sobrou de ontem, que é a melhor parte.
c um pote de sorvete com feijão dentro.
?1 se você fosse um bicho, seria qual? @bichos
a coruja. acordo quando todo mundo dorme. | h:coruja
a um gato. durmo dezesseis horas e ninguém reclama.
b cachorro. confio demais e me empolgo com barulho de sacola. | gen+
b um golfinho. sociável e meio exibid[o/a]. | ext+
c tartaruga. levo a casa comigo e não corro.
c formiga. alguém tem que carregar o negócio. | org+
d onça. fico na minha até mexerem comigo. | cor+
d avestruz. enfio a cabeça e espero passar. | cor-
?1 você ri de filme de terror? // você aguenta filme de terror? @cinema
a aguento e ainda aviso a vítima.
a rio. de nervoso, mas rio.
b nem o trailer.
b eu durmo de luz acesa por uma semana.
c assisto por entre os dedos. perco metade e tá ótimo.
?1 banho quente ou frio?
a pelando. eu saio de lá cozid[o/a].
a quente até no verão, me julgue.
b frio. acorda a alma.
b gelado de manhã. é sofrimento, mas passa e o dia fica fácil.
c começo quente e termino frio. por coragem.
?1 você fala sozinh<o/a>? // já te pegaram falando sozinh<o/a>?
a falo. e discordo. | mania:sozinho
a o tempo todo. é a única conversa em que eu ganho.
b eu não. eu penso alto, é diferente.
b só com as plantas. | h:plantas
c só quando tô procurando alguma coisa.
?1 qual é o som mais bonito do mundo? @musica
a chuva de noite.
a a chave na porta de quem a gente tava esperando.
b criança rindo sem motivo.
b café subindo na cafeteira.
c silêncio.
c o sinal da última aula. até hoje.
?1 o que você sabe cozinhar bem? // qual é o seu prato, aquele de impressionar? @comida
a um arroz que nunca me decepcionou.
a {comida}. aprendi errando.
b ovo. de sete jeitos.
b eu sei escolher onde pedir. conta?
c nada. mas lavo a louça com elegância.
c bolo. só não me pergunta da cobertura.
?1 você já ganhou alguma coisa em sorteio?
a um liquidificador. nunca liguei.
a uma galinha. viva.
b nunca. nem no par ou ímpar.
b já perdi sorteio com um participante só.
c uma cesta de Natal, e o panetone era de passas.
c um jantar pra dois. fui sozinh[o/a] e comi pelos dois.
?1 qual tarefa de casa você odeia? // louça, roupa ou chão: qual você faria pra sempre?
a passar roupa. é uma briga que o amassado sempre ganha.
a louça. brota.
b varrer eu gosto. é quase uma meditação. | org+
b estender roupa no sol eu faço até feliz.
c todas. eu devia ter nascido nobre.
c limpar geladeira. a gente encontra o passado.
?1 qual mentirinha você conta sempre? // qual é a mentira que todo mundo conta, você também?
a "já tô chegando."
a "tá uma delícia." e engulo sem respirar.
b "li os termos."
b "não foi nada."
c nenhuma. e tá aí uma. | v:justica
c "imagina, adorei o presente."
?1 você prefere calor ou frio?
a frio. frio se resolve com coberta; calor não se resolve.
a frio, com meia e chocolate quente.
b calor. eu sou movid[o/a] a sol.
b calor. no frio eu viro pedra.
c meia-estação. ninguém fala dela, e é a melhor.
?1 qual foi a pior roupa que você já usou? @moda
a um terno emprestado. cabiam dois de mim.
a uma calça que brilhava. no escuro.
b uma fantasia de abacaxi, numa festa que não era à fantasia.
b um suéter que pinicava até o pensamento.
c todas de quando eu tinha quinze anos.
?1 o que você faria se faltasse luz por uma semana?
a dormia às sete e acordava gente.
a ia descobrir que os vizinhos existem.
b entrava em pânico no segundo dia. | est-
b lia tudo o que tá na estante de enfeite. | curio+
c contava história no escuro. eu sou bo[m/a] nisso.
c comia o congelador inteiro no primeiro dia. por responsabilidade.
?1 você já fez alguma coisa só por aposta?
a raspei o cabelo.
a comi um limão inteiro, com casca, sorrindo.
b atravessei um rio gelado de madrugada. | cor+
b pedi o telefone de uma pessoa. e ela deu.
c eu não aposto. eu perco até pensando em apostar.
c fiquei um dia sem falar. foi o mais longo da minha vida. | ext+
?1 qual parte do dia você mais gosta?
a o primeiro gole de café. | h:cafe
a quando ninguém acordou ainda.
b o fim da tarde. tudo fica com cara de lembrança.
b aquela hora em que o céu não sabe que cor quer.
c a hora de deitar.
c a de comer. qualquer uma delas.
?1 qual palavra você acha bonita?
a "saudade" não vale. então "vaga-lume".
a "aconchego".
b "pago". dito pelos outros.
b "domingo".
c "marimbondo". enche a boca.
c "esparadrapo". não tem explicação.
?1 você é ciument<o/a> com as suas coisas? // você empresta as suas coisas de boa?
a empresto tudo. nunca volta nada. | gen+
a empresto. é só coisa.
b não gosto que mexam. eu sei como deixei. | org+
b minha caneta, por exemplo. ninguém toca.
c empresto e fico olhando.
?2 do que você mais sente falta? // o que você daria tudo pra ter de volta?
a de uma casa que nem existe mais.
a de um cheiro de cozinha às seis da tarde.
b de uma pessoa. | v:familia
b da voz de quem já foi.
c de quem eu era antes de complicar tudo.
c de não ter que decidir nada.
d de quase nada. eu olho pra frente. | est+
d de um tempo em que eu dormia bem.
?2 qual é o seu maior orgulho? // do que você se orgulha, de verdade?
a de ter criado os meus, do jeito que deu. | v:familia
a das pessoas que ainda me procuram.
b de ter recomeçado quando todo mundo achou que eu ia parar.
b de nunca ter ficado no chão.
c do meu trabalho. é pouco, mas é bem feito. | v:trabalho
c de uma coisa que eu fiz e ninguém sabe. tá bom assim.
d de ter pedido ajuda uma vez.
d ainda tô procurando.
?2 você perdoa fácil? // se alguém te magoa, quanto tempo dura?
a perdoo. carregar pesa mais em mim. | gen+
a dura até a pessoa fazer uma piada boa. | briga:piada
b perdoo, mas não esqueço. são duas gavetas.
b perdoar eu perdoo. sentar do lado é outra história. | briga:guarda
c não. e sei que isso não é bonito.
c eu demoro anos. | gen-
d explodo, grito, e em dez minutos passou. | briga:explode
?2 o que as pessoas entendem errado sobre você? // qual é a primeira impressão errada que você causa?
a acham que eu sou brav[o/a]. é só a minha cara.
a que eu sou metid[o/a]. eu sou é tímid[o/a]. | ext-
b que tá sempre tudo bem comigo. | ext+
b que eu não ligo. eu ligo demais.
c que eu sou forte o tempo todo.
c que eu tenho as respostas. eu tenho é tom de voz.
d nada. o que você vê é isso mesmo.
?2 qual conselho você daria pra você de dez anos atrás?
a calma. quase nada era tão urgente.
a dorme mais e discute menos.
b vai embora antes. você sabe do que eu tô falando.
b não espera a coragem chegar. ela vem depois.
c liga mais pros seus pais.
c tira mais foto. e menos conclusões.
d nenhum. eu não ia ouvir mesmo.
?2 você tem medo de quê? // qual é o medo que você não conta?
a {medo}.
a posso ser sincer[o/a]? {medo}.
b de não dar tempo.
b de virar uma pessoa amarga.
c de ficar sozinh[o/a] numa sala cheia.
c de esquecer as coisas boas.
?2 com o que você sonha? // se nada pudesse dar errado, o que você faria? // o que você ainda quer fazer da vida?
a {sonho}. pronto, falei.
a {sonho}. eu penso nisso quase todo dia.
a é bobo, mas é {sonho}.
?2 como era a sua casa quando você era criança? // onde você cresceu?
a {criacao}. dá pra ouvir no meu jeito, né?
a {lar}. até hoje isso explica muita coisa.
a olha, {criacao} e {lar}. já viu, né?
?2 qual foi a melhor fase da sua vida?
a essa agora, por incrível que pareça.
a acho que tá pra começar.
b os vinte. eu não tinha nada e não faltava nada.
b a infância. o verão durava um ano.
c quando a casa vivia cheia. | v:familia
c um ano em que eu trabalhei demais e ri mais ainda.
d nenhuma em especial. foram umas tardes, soltas.
?2 você já largou tudo pra começar de novo?
a já. com uma mala e um endereço errado.
a duas vezes. na segunda dói menos.
b nunca tive coragem. mas já fiz a conta. | cor-
b penso nisso toda segunda-feira.
c largar não, mas já saí de fininho.
c não. eu sou de criar raiz. | est+
?2 o que você nunca contou pra sua família?
a que eu quebrei o vaso. foi eu. sempre fui eu.
a que eu odiava aquele prato que faziam só pra mim.
b que eu passei fome no primeiro ano longe de casa.
b que eu chorei no ônibus o caminho inteiro no dia em que saí.
c nada. lá em casa parede tinha ouvido e boca.
c que eles acertaram muita coisa. preciso contar.
?2 você se acha uma pessoa boa?
a tento. tem dia que eu consigo.
a acho que sim. mas quem devia responder é quem mora comigo.
b sou just[o/a]. boa é outra coisa. | v:justica
b já fui melhor. e já fui pior.
c não penso muito nisso. faço o que dá.
?2 quem te ensinou a coisa mais importante que você sabe?
a minha avó, sem dizer uma palavra.
a uma professora que acreditou em mim quando nem eu.
b um chefe horrível. aprendi tudo o que não fazer.
b a rua. | cor+
c um livro. | curio+
c uma pessoa que nem lembra o meu nome.
?2 você prefere que falem a verdade ou que te poupem?
a a verdade. rápido, feito curativo. | cor+
a verdade. mentira me ofende mais que notícia ruim.
b me poupa um pouquinho. dá uma voltinha antes. | est-
b depende do dia. hoje, me poupa.
c a verdade, com carinho. dá pra ter os dois.
?2 qual foi a decisão mais difícil que você já tomou?
a ir embora de um lugar que eu amava.
a dizer não pra alguém da família.
b ficar. todo mundo achava que era pra ir.
b terminar uma coisa que ainda era boa, mas não era certa.
c assinar um papel. até hoje eu sonho com aquela caneta.
c acho que ainda não tomei. tô adiando. | h:adia
?2 o que você faz quando ninguém tá olhando?
a danço. | mania:danca
a canto como se fosse estádio.
b choro um pouquinho e sigo.
b como em pé, direto da panela.
c a mesma coisa. eu sou chat[o/a] assim mesmo.
c fico olhando pro nada. é o meu esporte.
?2 você gosta de aniversário? o seu, no caso.
a adoro. começo a avisar um mês antes. | ext+
a gosto. quero bolo, vela e gente.
b fujo. ninguém nunca sabe a data. | ext-
b me dá uma tristeza que eu não sei explicar.
c gosto do dos outros. tem bolo e ninguém canta pra mim.
?2 você se arrepende de alguma coisa?
a de não ter ido a um velório. de um amigo.
a de uma frase. uma só. levou dois segundos.
b de não ter dito que gostava, quando dava tempo.
b de ter esperado tanto.
c não. tudo isso me trouxe até aqui. | est+
c de cortar a franja sozinh[o/a].
?2 o que é uma vida boa pra você?
a uma mesa cheia e ninguém doente. | v:familia
a poder dormir com a consciência leve. | v:paz
b liberdade. ninguém me dizendo a hora. | v:liberdade
b conhecer o máximo de coisas antes de acabar. | v:saber
c trabalho que presta e um dinheirinho sobrando. | v:trabalho
c conforto. sem vergonha nenhuma de dizer. | v:conforto
d ter com quem contar às três da manhã. | v:amizade
d ser lembrad[o/a] por alguma coisa. | v:reconhecimento
?2 qual foi a última vez que você chorou?
a ontem, por causa de um comercial. | est-
a faz pouco. nem sei bem por quê.
b nem lembro. eu travo. | est+
b faz anos. e às vezes eu queria.
c vendo criança cantar. me quebra.
c cortando cebola. e aproveitei e chorei o resto.
?2 você é de pedir ajuda?
a sou péssim[o/a] nisso.
a só quando já pegou fogo.
b peço. aprendi depois de velh[o/a]. | maduro
b peço, sim. ninguém faz nada sozinho.
c eu ofereço. pedir é que me trava. | gen+
?2 em que você é teimos<o/a>?
a em tudo. não, em quase tudo. não, em tudo.
a em achar caminho sem perguntar.
b em gostar de quem não devia.
b em não ir ao médico.
c eu não sou teimos[o/a]. e ninguém me convence do contrário.
?3 qual foi a maior dor da sua vida?
a perder alguém sem me despedir.
a ver quem eu amo não me reconhecer.
b uma traição. não de amor. de amizade.
b descobrir que eu tava sozinh[o/a] naquilo o tempo todo.
c um ano inteiro que eu não gosto de lembrar.
c ainda não consigo dizer em voz alta. mas obrigad[o/a] por perguntar.
?3 se você pudesse falar com alguém que já se foi, o que diria?
a que deu certo. que eu consegui.
a que eu entendi, enfim. demorou.
b desculpa. só isso.
b que eu ainda faço a receita, e que nunca fica igual.
c nada. eu só queria ficar perto um pouco.
c perguntava se dói.
?3 você já quis jogar tudo pro alto?
a já. arrumei a mala e tudo. aí tocou o telefone e era alguém que precisava de mim.
a já joguei. duas vezes. uma foi ótima.
b não de tudo. mas de muita coisa ao mesmo tempo.
b já quis sumir por um mês. só um mês.
c não. eu sou curios[o/a] demais pra perder o final. | curio+
?3 do que você tem vergonha?
a de como eu tratei uma pessoa que só queria ajudar.
a do tempo em que eu fingi que não conhecia a minha própria família.
b de não saber coisas que todo mundo sabe.
b de precisar dos outros.
c do meu corpo, uns dias. | est-
c de já ter mentido tanto pra parecer feliz.
?3 você tem medo de morrer? | qadulto
a tenho. mas tenho mais medo de não viver.
a de morrer, não. de sofrer, sim. | adulto
b não. acho que é tipo dormir. | est+
b não. eu sei pra onde eu vou. | v:fe
c nem gosto de falar. bate na madeira.
c tenho medo por quem fica.
?3 você acha que alguém te conhece de verdade?
a uma pessoa. talvez duas.
a conhecia. já se foi.
b não. e a culpa é minha: eu escondo bem. | h:guarda
b acho que você tá começando a conhecer.
c acho que nem eu.
?3 o que falta na sua vida?
a alguém pra dividir o silêncio. | coracao:procura
a paz com umas pessoas. | sonho:pazes
b tempo.
b acreditar mais em mim. | est-
c nada que se compre.
c hoje? nada. é raro eu dizer isso. | feliz
?3 qual foi a coisa mais bonita que já te disseram?
a "ainda bem que você veio."
a "com você eu não preciso explicar."
b "você parece com a sua mãe." eu não sabia que ia gostar tanto.
b "confio em você." de alguém que não confiava em ninguém.
c não lembro das palavras. lembro da mão no meu ombro.
?! dinheiro traz felicidade?
a traz calma. e calma já é meio caminho.
a quem diz que não, nunca ficou sem.
b não. conheço gente rica que janta sozinha.
b compra a cama, não o sono.
?! mentir pra proteger alguém é certo?
a às vezes é a única coisa decente a fazer.
a é. a verdade pode esperar a pessoa melhorar.
b mentira é mentira. a pessoa tem o direito de saber. | v:justica
b nunca. ela sempre aparece, e aparece com juros.
?! a gente nasce bom ou aprende?
a nasce. a vida é que entorta.
a nasce bom. já viu criança dividir bala?
b aprende. já viu criança dividir brinquedo?
b nasce com fome. ser bom é treino.
?! regra é pra ser cumprida ou pra ser entendida? // regra é regra?
a cumprida. senão cada um inventa a sua. | org+
a regra é o que segura a gente nos dias ruins.
b entendida. regra burra não merece obediência. | v:liberdade
b eu cumpro as que fazem sentido.
?! é melhor ser temid<o/a>, amad<o/a> ou deixad<o/a> em paz?
a amad[o/a]. o resto é teatro.
a amad[o/a], nem que seja por um só.
b em paz. nem precisa pensar. | ext-
b em paz. amor dá muito trabalho.
c respeitad[o/a]. é diferente de temid[o/a]. | cor+
?! todo mundo merece uma segunda chance?
a merece. eu tive a minha.
a merece. e às vezes uma terceira. | gen+
b depende do que fez.
b não. tem porta que se fecha uma vez só. | gen-
?! quem trabalha mais devia comer mais? // na divisão da comida: igual pra todos ou por esforço?
a igual pra todos. fome não olha currículo. | gen+
a igual. senão vira briga e ninguém come.
b quem faz mais força precisa de mais. é corpo, não prêmio.
b por esforço. senão os espertos deitam. | v:trabalho
?! num grupo, alguém tem que mandar?
a tem. senão são dez opiniões e nenhum almoço. | org+
a tem, mas tem que poder sair quando errar.
b ninguém. gente grande se combina. | v:liberdade
b mandar não. puxar, talvez.
?! contar o segredo de alguém pra ajudar essa pessoa vale?
a vale. prefiro a pessoa brava comigo e bem.
a se for grave, eu conto na mesma hora.
b não. segredo é segredo. | v:lealdade
b quem conta uma vez, conta sempre.
?! a gente muda de verdade?
a muda. eu sou a prova.
a muda, mas só quando dói mais ficar igual.
b muda a roupa. o resto é o mesmo.
b a gente só fica mais parecido com o que já era. | velho
?! ciúme é prova de amor?
a um pouquinho é. zero me preocupa.
a é medo de perder, e a gente só tem medo de perder o que ama.
b é prova de insegurança. | est+
b amor é confiança. ciúme é outra coisa com a mesma roupa.
?! é melhor pedir desculpa ou mudar?
a mudar. desculpa eu tenho uma gaveta cheia.
a mudar. palavra não lava louça.
b desculpa primeiro. sem ela ninguém repara na mudança.
b os dois, nessa ordem.
?! criança tem que trabalhar em casa?
a tem. lavar um prato nunca matou ninguém.
a tem que ajudar, sim. é a casa dela também.
b criança tem que brincar. o resto vem.
b um pouquinho. sem virar obrigação de gente grande.
?! família é sangue ou é quem fica?
a quem fica. sangue eu tenho no braço.
a é quem atende às três da manhã. | v:amizade
b sangue é sangue. a gente briga, mas não acaba. | v:familia
b os dois. mas o sangue tem uma teimosia que os outros não têm.
?! o passado de uma pessoa importa?
a importa. é dali que ela vem.
a importa, mas não manda.
b só o que ela faz agora. | v:paz
b não. senão ninguém passava da porta.
?! é errado comer escondido quando falta pra todo mundo? | falta
a é. é tirar da boca de quem tá do seu lado.
a é a pior coisa que alguém pode fazer aqui.
b errado é, mas eu entendo. fome muda a gente.
b não sei julgar. ainda não cheguei nesse ponto.
?! a gente devia sair procurando ou esperar? | resgate
a sair. ninguém acha quem não se mexe. | cor+
a sair, com calma e com comida.
b esperar. quem anda se perde duas vezes. | org+
b esperar junto. separar é pior.
?k qual bicho é mais forte: leão ou tubarão?
a leão! ele tem juba!
a leão. tubarão nem tem perna.
b tubarão! ele tem três fileiras de dente!
b na água é tubarão. na terra o tubarão só fica lá deitado.
?k você tem um lugar secreto?
a tenho. mas se eu contar deixa de ser.
a embaixo da mesa. ninguém olha embaixo da mesa.
b não. você tem? me mostra?
?k o que você quer ser quando crescer?
a quero ser {sonhok}.
a eu queria ser {sonhok} e também um pouco pirata.
b nada. quero ficar assim.
?k por que os adultos ficam cansados?
a porque eles não dormem à tarde.
a porque eles ficam pensando em conta.
b porque eles esqueceram como brinca.
b porque eles são velhos.
?k se você fosse invisível, o que você fazia?
a comia todos os doces.
a ficava no armário ouvindo tudo.
b assustava todo mundo!
b ia no cinema de graça. várias vezes.
?k você gosta de brócolis?
a eca. não.
a só se tiver escondido no arroz.
b eu gosto. parece uma arvorezinha.
b gosto e ninguém acredita em mim.
?k você acredita em fantasma?
a acredito. tem um no corredor.
a sim, mas ele é legal.
b não. é só o vento. eu acho.
b não existe. mas eu durmo coberto até a cabeça.
?k quantos anos você tem?
a {idade}. e você?
a tenho {idade}, mas quase {idade1}.
?k qual é a melhor sobremesa do mundo?
a brigadeiro. de colher.
a sorvete! no frio também!
b bolo. a parte do meio.
b gelatina, porque ela dança.
?k você tem amigo imaginário?
a tenho. ele tá do seu lado. | hist:imaginario
a tinha. ele se mudou.
b não. só amigo que existe.
?k qual é o seu desenho preferido?
a o do cachorro detetive.
a aquele que o menino voa.
b o que tem robô. todos que têm robô.
b os antigos, que passam na casa da minha vó.
`;
})(MLS);
