(function (J) {
'use strict';
J.TEXTOS.pauta = [`
# faz.abre 👀 .3
{v}, o que te deu pra ficar {ger} agora?
posso saber por que você tá {ger}?
{ger}, {v}? que foi que te deu?
eu passei, vi você {ger} e fiquei curios[o/a]. por quê?
me explica uma coisa: por que você resolveu ficar {ger}?
eu tô te olhando {ger} faz um tempinho. por quê?
{ger} a essa hora? por quê? | noite
{ger} logo cedo? qual é o motivo? | manha
com esse calor e você {ger}? por quê? | calor
com esse frio e você {ger}? por quê? | frio
todo mundo quieto e você {ger}. o que houve? | madrugada
chove lá fora e você {ger}. por quê? | chuva dentro
# faz.abre.mirim 👀 .4
por que você tá {ger}?
{v}, por que você tá {ger}?
você tá {ger}? por quê?
pra que ficar {ger}?
# faz.motivo 💬 .3
porque {motivo}.
{motivo}.
{motivo}. só isso.
sabe como é: {motivo}.
nada de mais. {motivo}.
é simples: {motivo}.
# faz.motivo.mirim 💬 .3
porque {motivo}.
{motivo}.
# faz.volta 🙂 .3
e você, {v}? também não para, hein. | $ocupado
e você, o que anda fazendo?
e você, tá fazendo o quê por aqui?
mas e você, {v}? tá fazendo o quê?
# faz.volta.mirim 🙂 .3
e você, tá fazendo o quê?
e você?
# faz.eu 💬 .4
eu tô {ger2}. {motivo2}.
{ger2}. {motivo2}.
por enquanto, {ger2}. {motivo2}.
# faz.toa 😌 .5
eu? agora, nada. e tá ótimo assim.
tô de folga por cinco minutos. não conta pra ninguém.
nada de útil. vim ver gente.
eu tava procurando alguém pra conversar. achei você.
tô decidindo. enquanto isso, fico aqui.
# faz.toa.mirim 😌 .4
nada. vim ver você.
eu tô procurando o que fazer.
# faz.ajuda 🤝 .9
quer uma mão?
eu tô livre. quer que eu ajude?
quer ajuda com isso?
quer companhia pra terminar isso?
quatro mãos acabam mais rápido. quer?
# faz.ajuda.mirim 🙋 .9
quer que eu ajude?
eu sei fazer também. quer que eu ajude?
# faz.aceita 👍 1.4
quero. chega mais.
quero, antes que você se arrependa.
quero sim. pega daquele lado.
opa, quero. assim a gente acaba junto.
não vou nem fingir que não quero. vem.
# faz.dispensa 🙂 .4
deixa, {v}. já tô quase acabando.
não precisa, mas foi bom você oferecer.
hoje eu dou conta. guarda essa vontade pra amanhã.
melhor não. eu tenho um jeito chato de fazer isso.
# faz.dispensado 🙂 .4
tá bom. se mudar de ideia, me grita.
combinado. eu fico por perto.
tudo bem. depois não diz que eu não ofereci.
# faz.gratidao 💛 1.2
ainda bem que você faz. eu ia deixar pra depois.
eu reparo nessas coisas, viu? obrigad[o/a].
sem você isso aqui já tinha virado bagunça.
um dia alguém ainda te dá uma medalha por isso. ~medalha
eu falo pouco, mas eu vejo quem faz as coisas por aqui. é você. ~vejo
# faz.gratidaofim ☺️ .9
de nada. da próxima vez a vez é sua.
fala isso mais alto, pra todo mundo ouvir.
que bom que alguém viu.
> medalha
eu aceito a medalha e um copo d'água.
medalha pesa. eu prefiro um cafezinho.
> vejo
poxa. isso me deu mais energia que dormir.
olha que eu acostumo com elogio.
# faz.folga 😏 .1
eu, no seu lugar, já tinha parado. ~parado
você não cansa, não? ~cansa
isso eu deixo pra você, que tem talento. ~talento
eu até ajudava, mas acabei de sentar. ~sentar
# faz.folgado 🙄 .1
folgad<o/a>. eu vou lembrar disso.
> parado
eu também queria. mas aí ninguém termina.
> cansa
canso. mas alguém tem que começar.
canso. o truque é não pensar nisso.
> talento
talento nada, é teimosia.
folgad<o/a>. talento a gente pega treinando.
> sentar
você acabou de sentar faz uma hora.
então levanta devagar, pra não assustar o sofá.
# faz.junta 🙋 .8
posso ir junto? ~posso
posso ficar com você nisso? ~posso
gostei. cabe mais um? ~cabe
me deu vontade também. posso? ~posso
# faz.junta.mirim 🙋 .9
posso ir também? ~posso
eu também quero! posso? ~posso
# faz.vem 😄 1.5
vem. sozinh[o/a] tava sem graça.
vem logo, antes que apareça mais gente.
> posso
pode. eu tava torcendo pra alguém pedir.
pode, claro. chega aí.
> cabe
cabe, claro. chega aí.
cabe. a gente aperta.
# faz.depois 😌 -.1
hoje eu queria um tempinho sozinh[o/a]. não é com você.
daqui a pouco? agora eu queria ficar um tempo comigo.
deixa eu ficar quiet[o/a] mais um pouco e eu te chamo.
# faz.respeita 🙂 .7
claro. eu volto depois.
sem problema. todo mundo precisa disso.
tá certo. eu não vou levar pro lado errado.
# faz.quieto 💛 1
quer que eu saia ou quer que eu fique?
eu posso ficar aqui, sem falar nada. quer?
quer companhia calada? eu sei fazer.
# faz.quietosim 🫂 1.6
fica. só não precisa falar nada.
fica. faz diferença.
quero. silêncio com alguém é melhor.
# faz.quietonao 😶 .1
prefiro ficar sozinh[o/a]. depois eu te procuro.
agora não. mas obrigad[o/a] por perguntar.
me dá só um tempo. já passa.
# faz.leve 🙂 .5
faz bem. a gente corre demais.
aproveita, então.
tá certo. às vezes é disso que a gente precisa.
faz sentido. ontem era eu.
# faz.leve.mirim 🙂 .3
ah, tá.
legal.
entendi.
`, `
# razao.cozinhar 🍳 .5
porque cozinhar me acalma. a cabeça vai pra panela e fica lá.
se eu não fizer, todo mundo vive de biscoito.
eu queria comida de verdade hoje.
eu gosto de mexer com fogão, e aqui sempre tem alguém com fome.
eu tô testando um tempero. se der errado, foi tradição de família.
panela no fogo junta gente. eu queria movimento.
# razao.lanchar 🍪 .4
bateu aquela fome que não espera o almoço. | manha
eu ia pegar só um pedaço. já é o terceiro.
comer pouco e toda hora. é o meu método.
minha barriga começou a fazer discurso.
# razao.comer 🍽️ .4
porque se esfriar, perde a graça.
eu tava com fome fazia tempo.
o cheiro me chamou da outra ponta do corredor. | dentro
comer é a melhor hora do meu dia.
# razao.beber 💧 .3
eu esqueço de beber água o dia inteiro e lembro tudo de uma vez.
minha garganta tava parecendo lixa.
me falaram que dor de cabeça às vezes é só sede.
tô tentando criar o hábito. um copo por hora.
# razao.cafe ☕ .5
porque antes do café eu não respondo por mim. | manha
o cheiro me puxou pela camisa.
eu precisava de uma desculpa pra parar um pouco.
café é a única reunião do dia de que eu gosto.
# razao.descansar 😌 .4
porque a minha perna pediu as contas.
se eu não parar agora, eu paro na marra.
eu tô parad[o/a], mas a cabeça tá correndo.
só dez minutos. eu falei isso faz meia hora.
# razao.ficarSo 🍃 .3
eu precisava ouvir meu próprio pensamento.
muita gente falando ao mesmo tempo me cansa.
eu viro companhia melhor depois de um tempo quiet[o/a].
nada grave. acabou a minha bateria pra gente.
# razao.andarNervoso 😟 .4
eu não consigo ficar parad[o/a] quando tô preocupad[o/a].
eu penso melhor andando. ou acho que penso.
se eu sentar, a preocupação senta junto.
tô gastando o nervoso no chão.
# razao.rezar 🙏 .6
porque tem hora que só conversando com quem escuta calado.
me dá uma paz que eu não sei explicar.
eu tava pedindo por todo mundo aqui. você também entrou na lista.
eu aprendi com a minha avó. quando aperta, eu volto.
# razao.verTV 📺 .4
é o único jeito que eu achei de desligar a cabeça.
eu só ia ver o começo. agora quero saber quem é o culpado.
eu nem tô prestando atenção. gosto do barulho.
porque hoje eu mereço não pensar em nada.
# razao.ler 📖 .5
porque o livro ficou bom justo agora.
eu tava no meio de um capítulo e não consegui largar.
é o jeito mais barato de viajar.
eu leio duas páginas e a minha respiração já muda.
# razao.jogar 🎮 .4
só mais uma partida. eu juro que é a última.
porque perder pra máquina dói menos do que perder pra gente.
eu tô quase passando de fase. faz uma hora que tô quase.
aqui pelo menos eu posso começar de novo.
# razao.trabalhar 💼 .3
tem prazo, e prazo não quer saber se eu tô cansad[o/a].
se eu deixar pra amanhã, amanhã vira segunda-feira.
eu queria adiantar pra ficar livre depois.
trabalho é igual louça: se junta, assusta.
# razao.tocar 🎵 .6
tem uma música na minha cabeça e ela não sai se eu não tocar.
eu tô treinando a parte difícil. por isso repete tanto.
porque os meus dedos sentem falta.
aqui tava quieto demais.
# razao.cartas 🃏 .5
porque baralho não acaba a bateria.
eu tô querendo revanche.
me distrai e ainda ensina a perder. pouco, mas ensina.
é o único jogo em que mentir é educado.
# razao.radio 📻 .4
eu gosto de não saber qual vai ser a próxima música.
pra ouvir uma voz diferente das nossas.
de vez em quando passa uma notícia boa. eu fico esperando.
# razao.celular 📱 .2
eu só ia ver a hora. isso foi há vinte minutos.
tô esperando uma resposta que não chega.
eu tava vendo foto antiga. dá uma saudade boa.
nada importante. é a minha mão que vai sozinha.
# razao.pensar 💭 .5
tem uma coisa que eu ainda não resolvi aqui dentro.
eu tava lembrando de uma conversa e mudando o final.
tô tentando decidir uma coisa e fingindo que é descanso.
às vezes a cabeça precisa arrumar as gavetas.
# razao.caminhar 🚶 .4
eu precisava esticar as pernas antes que elas esquecessem.
andar me arruma por dentro.
eu tava olhando sempre pra mesma parede. | dentro
quando eu volto da volta, o problema tá menor.
# razao.regar 🌱 .5
elas tavam com as folhas caídas. eu fiquei com pena.
porque se depender de eu lembrar amanhã, elas morrem hoje.
eu converso com as plantas. elas não me interrompem.
me relaxa ver a terra escurecendo.
# razao.horta 🥕 .5
eu quero comer uma coisa que eu mesm[o/a] plantei.
tinha mato tomando conta de tudo.
mexer na terra me tira o peso das costas e põe nos joelhos.
se cuidar agora, daqui a uns dias tem colheita.
# razao.limpar 🧹 .4
eu não consigo pensar no meio da bagunça.
eu pisei numa coisa e prefiro não saber o que era.
porque ninguém ia começar.
quando eu tô irritad[o/a], eu limpo. hoje vai brilhar. | estressado
# razao.lavarLouca 🍽️ .4
a pilha já tava olhando pra mim.
água, barulhinho, ninguém chama. eu quase gosto.
eu sujei metade. é justo.
porque a próxima pessoa que abrir o armário merece um copo limpo.
# razao.consertar 🔧 .5
porque no escuro eu tropeço até no que não existe.
alguém tem que tentar antes de reclamar.
eu acho que é só um fio. eu sempre acho que é só um fio.
# razao.vigiar 🔦 .4
eu durmo melhor sabendo que alguém olhou a porta.
ouvi um barulho lá fora. deve ser nada, mas eu fico.
alguém tem que ser [o chato/a chata] da segurança. hoje sou eu.
# razao.vigiarComida 🥫 .2
sumiu coisa daqui e eu não gosto de desconfiar de todo mundo.
a gente combinou de tomar conta. é a minha vez.
enquanto eu tô aqui, ninguém discute quem comeu.
# razao.brincar 🧸 .7
porque eu tô ganhando! | crianca
isso aqui é um navio, só você não viu. | crianca
eu cansei de ficar quiet[o/a]. | crianca
porque criança sabe descansar melhor que a gente. | !crianca
eu esqueci como era bom não ter motivo nenhum. | !crianca
# razao.estudar 📚 .4
tem prova e a matéria não entra sozinha.
eu quero entender, não só decorar. dá mais trabalho.
se eu estudar agora, depois eu fico livre.
eu errei isso da última vez e fiquei com raiva.
# razao.lavarRoupa 🧺 .3
eu abri a gaveta e tinha uma meia. uma.
com esse sol, seca rapidinho. | sol
a roupa já tava pedindo socorro.
eu gosto de cheiro de roupa limpa. é besteira, mas me anima.
# razao.montarFogo 🔥 .5
sem fogo não tem comida quente nem conversa boa.
pra ninguém passar frio mais tarde.
eu quero deixar pronto antes de escurecer. | !noite
# razao.buscarAgua 🪣 .4
porque a água não anda até aqui.
eu não quis esperar acabar.
# razao.colher 🧺 .5
antes que os passarinhos comam tudo.
tava no ponto. amanhã já passou.
# razao.pescar 🎣 .5
porque peixe é janta e silêncio é de graça.
eu tenho paciência pra peixe. pra gente é que falta.
hoje eles tão mais espertos do que eu. mas eu insisto.
# razao.sinalizar 🔥 .5
porque um dia alguém olha pra cá.
se passar um barco e a gente não fizer nada, eu não me perdoo.
# razao.olharJanela 🪟 .4
eu gosto de ver quem passa. ou o que não passa.
aqui dentro tá tudo igual. lá fora sempre muda alguma coisa.
eu tava vendo o tempo. e pensando.
me dá a sensação de que o mundo continua.
# razao.jogarJunto 🏐 .6
faltava gente e sobrava vontade.
porque eu não aguentava mais ficar sentad[o/a].
# razao.exercitar 💪 .4
se eu não me mexer, amanhã dói tudo.
eu prometi pra mim. dessa vez eu cumpro.
é isso ou descontar nos outros.
na minha idade, se parar, enferruja. | velho
# razao.criar 🎨 .6
eu vi uma coisa na cabeça e quis ver do lado de fora.
não sei se vai prestar. mas quando eu faço, o tempo some.
porque ficar só olhando o que os outros fazem me entope.
# razao.esquentar 🔥 .5
porque eu não sentia a ponta dos dedos.
fogo é melhor que cobertor: tem luz e tem barulho.
chega mais perto que você entende.
# razao.nadar 🏊 .6
porque dentro d'água nada pesa.
com esse calor, era isso ou derreter. | calor
eu saio outra pessoa. mais enrugada, mas outra.
# razao.apreciar 🌅 .6
porque é bonito e é de graça.
eu parei pra olhar um segundo e fiquei.
tem coisa que a gente só vê se parar.
# razao.telefonar ☎️ .5
eu queria ouvir uma voz conhecida.
eu prometi que ligava e já tava devendo.
# razao.ouvirMusica 🎶 .5
essa música me leva pra outro lugar.
silêncio demais me dá aflição.
eu tava precisando de trilha sonora.
# razao.assistir 🎬 .4
porque eu já vi três vezes e ainda choro no mesmo pedaço.
eu queria duas horas de problema dos outros.
# razao.refrescar 🌬️ .3
porque lá dentro tá um forno.
eu tava quase colando na cadeira.
# razao.cuidarRoupa 🧵 .4
um botão solto hoje é uma camisa perdida amanhã.
eu gosto de consertar. dá pra ver o resultado.
# razao.levarLixo 🗑️ .3
porque aquele cheiro já tinha nome e sobrenome.
se ninguém leva, ele não sai andando. por enquanto.
# razao.petCarinho 🐾 .7
porque {b} fica me olhando daquele jeito. | $bicho
é melhor que remédio.
aqui ninguém me pede explicação de nada.
# razao.petBrincar 🐾 .7
porque {b} tava com energia e eu precisava de uma alegria boba. | $bicho
veio com o brinquedo na boca. eu não sou de ferro.
# razao.petPassear 🐕 .6
porque se {b} não gastar energia aqui, gasta no sofá. | $bicho
a desculpa é o passeio. quem precisava andar era eu.
# razao.outra 💬 .3
eu comecei e só vou sossegar quando acabar.
porque eu disse que ia fazer. e eu tento ser gente de palavra.
se eu não fizer agora, eu não faço nunca.
melhor isso do que ficar olhando pro teto.
# razao.outra.mirim 💬 .4
porque eu quis.
porque sim! quer ver?
porque é legal.
porque eu já tô grande.
`, `
# fez.abre 👀 .5
{v}, vi que você {fez}. valeu a pena?
fiquei sabendo que você {fez}. foi bom?
e aí, como é que foi {inf}?
então você {fez} hoje. valeu a pena?
você {fez}, não foi? me conta como foi.
# fez.abreobra 👀 .6
{v}, vi que você {fez}. deu certo?
você {fez}, não foi? me conta como ficou.
e aí, deu certo {inf}?
# fez.abre.mirim 👀 .5
você {fez}? foi legal?
como foi {inf}?
# fez.bem 😄 .9
foi melhor do que eu esperava. saí até mais leve.
foi bom. eu devia fazer isso mais vezes.
foi tudo certo. pode me elogiar, eu deixo. ~elogiar
valeu. fiquei orgulhos[o/a], mas não espalha.
foi ótimo. eu nem vi a hora passar.
# fez.bem.mirim 😄 .9
foi muito legal!
foi! eu fiz quase tudo sozinh[o/a].
# fez.mal 😕 .3
mais ou menos. eu tava sem paciência.
foi trabalhoso, e eu acabei mais cansad[o/a] do que comecei.
podia ter sido melhor. minha cabeça tava em outro lugar.
foi. mas não foi nenhuma maravilha.
sinceramente? eu fiz no automático.
# fez.mal.mirim 😕 .3
foi chato.
mais ou menos. demorou muito.
# fez.festeja 👏 1.4
dá pra ver na sua cara. você tá até andando diferente.
que bom. você tava precisando de uma coisa que desse certo.
gostei de ver. da próxima vez me chama. ~chama
> elogiar
tá elogiad<o/a>, então. e com razão.
eu elogio, mas só uma vez por dia. gasta.
# fez.festejafim ☺️ .8
obrigad[o/a]. fez bem ouvir isso.
fico até sem graça.
> chama
chamo. mas aí você não pode reclamar.
combinado. amanhã tem mais.
# fez.consola 💛 1.3
tem dia que é assim. amanhã você faz de novo e sai diferente.
pelo menos você fez. eu fiquei só olhando.
descansa um pouco. ninguém rende cansado.
quer me contar o que tá te tirando a paciência? ~conta | !crianca
# fez.consolafim 🙂 1
é. eu tô me cobrando demais.
hoje eu só quero que o dia acabe. mas melhorou agora.
vou tentar parar um pouco. valeu, {v}.
> conta
nem eu sei direito. mas foi bom você perguntar.
é muita coisa junta. outra hora eu te conto com calma.
# fez.aprende 🤓 1
que bom! um dia você me ensina? ~ensina
eu nunca sei por onde começar. qual é o segredo? ~segredo
sério? comigo sempre dá errado. tem algum truque? ~truque
# fez.ensina 💡 1
> ensina
ensino. a primeira coisa é: {dica}
agora mesmo, se quiser. começa assim: {dica}
> segredo
o segredo é simples: {dica}
não tem mistério: {dica}
> truque
tem um só: {dica}
tem. ninguém conta, mas eu conto: {dica}
# fez.ensinafim 😮 1
só isso? eu fiz errado a vida inteira.
anotado. se der errado, eu digo que foi você.
agora fez sentido. vou tentar.
então amanhã eu quero testar.
# dica.cozinhar
fogo baixo e paciência.
sal aos poucos, e provar toda hora.
não mexe demais. deixa a panela trabalhar.
# dica.limpar
de cima pra baixo. o chão é o último.
um canto de cada vez, sem olhar pro resto.
abre a janela antes de qualquer coisa. | dentro
# dica.lavarLouca
copo primeiro, panela por último.
deixa de molho antes. metade sai sozinha.
# dica.regar
põe o dedo na terra. se tiver úmida, não rega.
água na raiz, nunca na folha com sol forte.
# dica.horta
tira o mato antes que ele dê semente.
planta com espaço. planta também não gosta de aperto.
# dica.pescar
silêncio e isca fresca.
para de olhar pro anzol. sente a linha.
# dica.tocar
devagar primeiro. a velocidade vem sozinha.
repete o pedaço difícil dez vezes, e não a música inteira.
# dica.exercitar
pouco, tão pouco que dá até vergonha. e volta no outro dia.
respira. todo mundo esquece de respirar.
# dica.estudar
explica em voz alta, como se eu fosse a parede.
vinte minutos sem distração valem uma hora com ela.
# dica.lavarRoupa
nunca mistura a vermelha com nada. confia em mim.
vira do avesso e sacode antes de estender.
# dica.criar
faz feio mesmo. depois a gente arruma.
não mostra pra ninguém antes de gostar.
# dica.cartas
decora o que já saiu, não o que você tem na mão.
perde a primeira de propósito.
# dica.trabalhar
faz antes a parte que você tá evitando.
uma coisa de cada vez. o resto pode esperar.
# dica.montarFogo
galho fino embaixo, ar no meio, grosso por cima.
fogo precisa de ar mais do que de lenha.
# dica.outra
faz errado uma vez, com calma. na segunda já sai.
não tenta fazer bonito de primeira.
olha alguém fazendo antes. eu aprendi assim.
`, `
# fato.abre 👂 .5
você ficou sabendo? {fato}
{v}, já te contaram? {fato}
você viu o que aconteceu? {fato}
ficou sabendo, {v}? {fato}
sabe da última? {fato}
# fato.abre.mirim 👂 .5
{v}, sabia? {fato}
você já sabe? {fato}
# fato.naosabia 😮 .6
sério? quando foi isso?
não sabia de nada! quando?
espera, isso foi quando?
ninguém me conta as coisas. quando foi?
# fato.quando ⏱️ .4
{quando}. eu também custei a acreditar.
{quando}. todo mundo já tava comentando.
{quando}. foi tudo muito rápido.
foi {quando}. eu fiquei sabendo logo depois.
# fato.briga 😬 .5
eu soube. deu um aperto no peito.
eu soube. e cada um conta de um jeito.
não me surpreende. tava no ar faz tempo.
que pena. os dois devem tá remoendo. | $dois
> novo
nossa. eu não esperava isso.
que pena. e eu achando que tava tudo em paz.
# fato.brigasegue 😟 .5
você acha que eles se acertam? ~acertam | $dois
alguém devia falar com os dois. separado. ~falar | $dois
eu não quero ter que escolher lado. ~lado
o que me preocupa é sobrar pra todo mundo. ~sobra
# fato.brigafim 🤝 .7
vai passar. briga assim faz barulho e passa.
> acertam
com o tempo. primeiro o orgulho tem que cansar.
acho que sim. ninguém aguenta muito tempo de cara fechada.
> falar
eu falo com um e você fala com o outro, então.
pode deixar que eu começo. eu tenho jeito com gente brava.
> lado
lado nenhum. a gente escuta e fica quiet[o/a].
então não escolhe. ser amig<o/a> dos dois também é um lado.
# fato.boa 🥳 .9
que notícia boa! eu tava precisando de uma dessas.
fiquei feliz de verdade.
finalmente uma coisa boa por aqui.
olha só! eu fiquei content[e/e].
# fato.boasegue 😄 .7
a gente devia comemorar. ~comemorar
isso muda até o clima do lugar.
eu fiquei sorrindo sozinh[o/a] quando soube. ~sorrindo
tomara que seja só o começo. ~tomara
# fato.boafim 😄 .8
também acho. deu até ânimo.
> comemorar
concordo. nem que seja com um café.
eu topo. só falta alguém arrumar a desculpa oficial.
> sorrindo
imagino a cena. você fica bem sorrindo.
eu também. e nem era comigo.
> tomara
tomara. e enquanto dura, a gente aproveita.
# fato.triste 😢 .6
eu ainda não sei o que dizer.
nem me fala. fiquei com um nó na garganta.
é tão difícil de acreditar.
eu fico pensando nisso toda hora.
# fato.tristesegue 😔 .8
você tá bem com isso? ~bem
eu queria ter feito alguma coisa. ~feito
fica um vazio no lugar.
a gente devia ficar mais junto agora. ~junto
# fato.tristefim 🫂 1.2
eu também sinto. é bom não sentir sozinh[o/a].
> bem
vou ficar. mas hoje dói.
não muito. mas falar com você ajuda.
> feito
ninguém podia ter feito diferente. eu acho.
não faz isso com você. não era sua culpa.
> junto
é. não quero ninguém quieto demais num canto.
devia mesmo. hoje eu janto com todo mundo.
# fato.susto 😨 .6
nossa! eu fiquei com as pernas bambas.
que susto! ainda tô com o coração disparado.
eu pensei no pior.
nem me lembra. eu ainda tô ouvindo o barulho.
> novo
nossa! e eu nem percebi nada.
que susto. só de ouvir eu já fiquei com medo.
# fato.sustosegue 😰 .7
se acontecer de novo, o que a gente faz? ~faz
a gente tem que combinar o que fazer da próxima vez. ~faz
eu contei todo mundo duas vezes depois. ~contei
eu não vou conseguir dormir direito hoje. ~dormir
# fato.sustofim 🤝 1
> faz
sai de perto de vidro e de armário. e a gente se encontra num lugar só.
quem tiver perto das crianças pega as crianças. o resto se vira. | temcrianca
primeiro respira. depois conta todo mundo. depois decide.
> contei
eu também contei. todo mundo aqui.
eu vi. foi bom saber que alguém tava contando.
> dormir
qualquer coisa, me acorda. não fica sozinh<o/a> com isso.
eu também não. a gente reveza quem fica acordado.
# fato.jogo 🎯 .5
eu fiquei sabendo. e já fiz as minhas contas.
esse jogo muda numa tarde.
eu ainda tô digerindo. mudou tudo.
todo mundo sorriu, mas ninguém gostou.
> novo
então mudou tudo. eu preciso pensar.
esse jogo muda numa tarde.
# fato.jogosegue 🤔 .6
e agora, quem você acha que se complica? ~quem
isso ajuda ou atrapalha a gente? ~ajuda
eu já não sei em quem confiar. ~confiar
agora todo mundo vai refazer as contas. ~contas
# fato.jogofim 🤐 .7
> quem
quem falar demais. é sempre quem fala demais.
quem achou que tava tranquilo.
> ajuda
depende de quem tá ouvindo a gente agora.
ajuda, se a gente não abrir a boca.
> confiar
confia em quem aparece quando você tá mal. o resto é jogo.
em mim, pode. e eu sei que todo mundo diz isso.
> contas
deixa os outros correrem. a gente observa.
então a gente refaz as nossas antes.
# fato.saude 🤒 .6
coitad«o/a». eu vi como «ele/ela» tava.
eu tô preocupad[o/a] também.
eu fiquei com pena quando soube.
alguém tá cuidando? ~cuidando
> novo
coitad«o/a». alguém tá cuidando? ~cuidando
eu não sabia. agora fiquei preocupad[o/a].
# fato.saudesegue 💛 .8
eu ia levar alguma coisa pra «ele/ela» comer. ~levar
o melhor é deixar descansar. ~descansar
a gente podia revezar pra ficar de olho. ~revezar
> cuidando
acho que tem alguém por perto. mas é bom a gente passar lá. ~passar
não sei. a gente podia revezar pra ficar de olho. ~revezar
# fato.saudefim 🤝 1
pode contar comigo.
> levar
leva sim. e me avisa se piorar.
> descansar
tá certo. mais tarde eu passo lá.
> revezar
boa ideia. eu fico com o primeiro turno.
> passar
vamos. eu passo lá daqui a pouco.
# fato.outro 😮 .4
eu soube agora há pouco.
aqui não dá pra piscar.
e eu achando que ia ser um dia comum.
> novo
eu sempre perco tudo.
aqui não dá pra piscar.
# fato.outrosegue 🤷 .4
e o que você achou? ~achou
cada dia aqui é uma novela.
eu queria saber como isso vai acabar. ~acabar
# fato.outrofim 🙂 .4
do jeito que as coisas andam, amanhã já é outra coisa.
> achou
eu achei que falta alguém contar a história toda.
eu achei bom ter assunto novo.
> acabar
vamos ver no que dá. eu não aposto mais nada.
do jeito que ninguém espera. é sempre assim.
# fato.abrevoce 👀 .6
{v}, eu fiquei sabendo que {fato2}. é verdade? ~verdade
me contaram que {fato2}. como é que você tá com isso? ~como
então {fato2}. me conta direito essa história. ~conta
# fato.eubem 😄 1
> verdade
é verdade. e eu tô bem, acredita?
é, sim. ainda tô rindo sozinh[o/a].
> como
eu tô feliz, {v}. de verdade.
melhor do que eu esperava. ainda tá caindo a ficha.
> conta
foi isso mesmo. eu nem acreditei na hora.
não tem muito mais: foi assim, de repente, e eu gostei.
# fato.eumal 😔 .7
> verdade
é verdade. eu ainda tô digerindo.
é. e eu preferia que não fosse.
> como
eu não tô bem com isso, não.
fingindo que tá tudo certo. mais ou menos.
> conta
foi isso. eu fico repetindo a cena na cabeça.
não tem muito o que contar. foi rápido e foi ruim.
# fato.euneutro 🙂 .6
> verdade
é verdade. mas não foi nada de outro mundo.
é, sim. notícia corre aqui dentro.
> como
tô bem. nem pensei muito nisso.
normal. amanhã ninguém lembra.
> conta
foi isso mesmo. o resto é enfeite de quem te contou.
não tem segredo nenhum. foi só isso.
# fato.eubemsegue 🥳 1.4
dá pra ver. fico feliz por você.
que bom! guarda essa sensação.
quero ouvir com detalhe depois. ~detalhe
# fato.eumalsegue 💛 1.4
quer falar disso ou prefere que eu mude de assunto? ~mudar
eu não vou te dar sermão. só queria saber de você.
se precisar xingar, xinga aqui comigo. ~xinga
# fato.eufim 🙂 1
valeu, {v}. é bom ter com quem falar.
obrigad[o/a]. eu tava precisando ouvir isso.
> detalhe
depois eu te conto tudo. com café.
> mudar
muda de assunto. mas fica aqui.
prefiro mudar. só de você perguntar já ajudou.
> xinga
vou aceitar. já tenho uma lista.
você não sabe o que tá oferecendo. mas obrigad[o/a].
# conto.abre 💬 .6
deixa eu te contar: {fatoeu}. ~conto
{v}, você não sabe: {fatoeu}. ~conto
sabe o que aconteceu comigo? {fatoeu}. ~conto
# conto.boa 🥳 1.6
mentira! que notícia boa.
olha você! e tá feliz?  ~feliz
eu sabia que uma hora ia dar certo. parabéns.
# conto.boafim 😄 1
eu precisava contar pra alguém. ainda bem que foi você.
obrigad[o/a]. tô até com medo de acordar.
> feliz
tô. faz tempo que eu não me sentia assim.
tô, mas ainda tô desconfiad[o/a] de tanta sorte.
# conto.ruim 😟 1.4
poxa. e você, tá bem? ~bem
nossa. quer que eu faça alguma coisa? ~faca
que chato. eu não sabia. sinto muito.
# conto.ruimseco 😐 -.5
acontece. amanhã você nem lembra.
hm. aqui todo mundo tem um problema.
# conto.ruimfim 😔 .9
obrigad[o/a] por escutar. só isso já ajuda.
> bem
não muito. mas falando fica menor.
vou ficar. hoje eu só precisava contar.
> faca
só fica um pouco aqui comigo.
já tá fazendo. obrigad[o/a] por ouvir.
# conto.ruimsecofim 😒 -.4
tá. esquece que eu falei.
é. eu devia ter ficado quiet[o/a].
# conto.outro 🙂 .8
e como você se sentiu? ~sentiu
sério? e o que você fez depois? ~depois
olha só. todo dia uma novidade.
# conto.outrofim 🙂 .6
pois é. achei que você ia gostar de saber.
> sentiu
normal, eu acho. só estranhei um pouco.
meio surpres[o/a]. ainda tô pensando nisso.
> depois
nada. fiquei parad[o/a], pensando.
vim te contar.
`, `
# clima.chuva 🌧️ .3
{v}, ouviu o tamanho dessa chuva? ~ouviu | dentro
essa chuva não quer parar.
olha a água descendo lá fora. | dentro
a gente vai se molhar aqui, hein. | fora
# clima.temporal ⛈️ .4
{v}, esse trovão foi perto.
que temporal é esse?
o vento tá querendo entrar pela parede. | dentro
# clima.calor 🥵 .3
{v}, tá um forno hoje.
esse calor tá derretendo a gente.
eu não paro de suar.
hoje o sol não tá pra brincadeira. | !noite
# clima.frio 🥶 .3
{v}, esfriou de um jeito.
esse frio entra até no osso.
eu não sinto meus dedos hoje.
que frio é esse, {v}?
# clima.vento 💨 .3
que ventania, {v}.
esse vento tá levando tudo lá fora.
{v}, ouviu o assobio desse vento? ~ouviu
# clima.neblina 🌫️ .3
não dá pra ver nada lá fora com essa neblina.
{v}, reparou nessa neblina? sumiu tudo. ~ouviu
# clima.sol ☀️ .3
que dia bonito, {v}.
olha esse sol. dá até vergonha de ficar parad[o/a].
o céu hoje tá sem uma nuvem.
# clima.chuva.gosta 😌 .5
eu adoro. dormir com esse barulho é um presente. | dentro
por mim podia chover três dias.
eu gosto. a chuva deixa todo mundo mais perto.
> ouviu
ouvi, e adorei. dormir com esse barulho é um presente.
# clima.chuva.reclama 😩 .4
nem me fala. eu fico mais triste com tempo assim.
pois é. me dá preguiça até de pensar.
e a roupa que tava no varal? já era. | $varal
> ouviu
ouvi, e já me deu preguiça de tudo.
ouvi. eu tô torcendo pro telhado aguentar.
# clima.temporal.gosta 😌 .5
eu acho bonito. dá medo, mas é bonito.
eu gosto. fico contando os segundos entre o raio e o trovão.
# clima.temporal.reclama 😨 .5
eu não gosto. qualquer estalo eu pulo.
só espero que não acabe a luz. | $luz
eu tô torcendo pra passar logo.
# clima.calor.gosta 😎 .4
eu prefiro mil vezes isso ao frio.
eu gosto. calor me dá vontade de viver.
# clima.calor.reclama 🥵 .5
eu tô pingando desde que acordei.
nem fala. eu queria morar dentro da geladeira.
até pensar tá dando calor.
# clima.frio.gosta 😌 .5
eu gosto. frio é desculpa pra ficar enrolad[o/a] em alguma coisa.
pra mim tá ótimo. no frio eu durmo que nem pedra.
# clima.frio.reclama 🥶 .5
nem me fala. eu tô com duas camadas e não adianta.
eu fui feit[o/a] pro sol. isso aqui é castigo.
meu nariz tá gelado desde cedo.
# clima.vento.gosta 😌 .4
eu gosto. parece que limpa o ar.
eu acho bom. leva embora o que não presta.
# clima.vento.reclama 😣 .4
me dá um nervoso. fico achando que é gente chegando.
nem me fala. eu não durmo com esse barulho.
# clima.neblina.gosta 😌 .4
eu acho lindo. parece que o mundo acaba ali na frente.
eu gosto. fica tudo com cara de segredo.
# clima.neblina.reclama 😟 .4
me dá aflição não enxergar longe.
não gosto. parece que alguém vai sair dali.
# clima.sol.gosta 😄 .6
tá lindo mesmo. me deu vontade de fazer tudo.
dia assim conserta a gente.
# clima.sol.reclama 😕 .3
tá bonito, sim. pena que eu não tô no clima.
bonito pra quem não tem dor de cabeça.
# clima.gostafim 🙂 .5
eu queria ser assim. aproveita por nós dois.
cada um com seu gosto. eu já quero que mude.
então pronto, alguém tá feliz com isso.
# clima.solfim 🌤️ .6
é. tem dia que não precisa de mais nada.
então vamos fazer valer.
# clima.solanima 💛 .8
fica um pouco no sol, vai. mesmo sem clima.
então a gente vai devagar. o dia espera.
# clima.solanimafim 🙂 .7
tá. cinco minutos. depois você me deixa reclamar.
você tem razão. obrigad[o/a], {v}.
# clima.banho 🚿 .8
um banho frio agora resolvia a sua vida.
por que você não toma um banho gelado?
# clima.agua 💧 .8
bebe uma água, vai. com esse calor a gente esquece.
toma um copo d'água antes que você passe mal.
# clima.agasalho 🧣 .9
põe mais uma camada, então. depois adoece e eu que escuto.
tem coberta guardada. por que você não pega uma? | $coberta
# clima.cha ☕ .9
um café quente agora caía bem. vamos? ~vamos
o que salva é uma coisa quente na mão. bora pra cozinha? ~vamos
# clima.fogo 🔥 .9
vamos ficar perto do fogo? lá tá melhor. ~vamos
o fogo tá aceso. vamos chegar mais perto dele? ~vamos
# clima.janela 🪟 .6
tem janela aberta. você fecha ou eu fecho? ~quem
melhor fechar a janela antes que molhe tudo. você faz isso? ~faz
# clima.sair 🚶 .9
vamos dar uma volta? dia assim não se guarda. ~vamos
larga isso e vem andar um pouco. vamos? ~vamos
# clima.ficar 🙂 .7
o jeito é ficar por aqui e fazer companhia um pro outro.
hoje é dia de ficar quieto e inventar assunto.
# clima.passa 🙂 .5
daqui a pouco passa. sempre passa.
amanhã muda. o tempo é igual a gente.
# clima.topa 👍 1.2
boa ideia. eu vou.
você me convenceu. já vou.
é isso que eu vou fazer.
> vamos
boa ideia. vamos.
vamos. era o que eu precisava ouvir.
> quem
eu fecho. fica aí.
deixa que eu fecho. eu tô mais perto.
> faz
faço. já tô indo.
# clima.naotopa 😌 .2
agora não. deixa eu criar coragem.
daqui a pouco. eu tô acomodad[o/a] aqui.
> vamos
agora não. vai você primeiro e me conta.
daqui a pouco. deixa eu criar coragem.
> quem
fecha você, por favor. eu não quero nem chegar perto.
> faz
pede pra outra pessoa? eu não quero nem chegar perto.
# clima.concorda 🙂 .7
é. e com companhia passa mais rápido.
verdade. pelo menos aqui a gente conversa.
tomara. por enquanto a gente vai levando.
`, `
# corpo.sono 🥱 .8
{v}, você tá com cara de quem não dormiu.
seus olhos tão fechando sozinhos, {v}.
você bocejou três vezes desde que eu cheguei.
# corpo.fome 🍽️ .8
{v}, eu ouvi a sua barriga daqui.
você tá com cara de fome, {v}.
quando foi a última vez que você comeu? ~quando
# corpo.sede 💧 .8
{v}, sua boca tá seca.
você bebeu água hoje, {v}? ~quando
# corpo.frio 🥶 .8
{v}, você tá tremendo.
você tá encolhid<o/a> de frio, {v}.
# corpo.calor 🥵 .7
{v}, você tá vermelh<o/a> de calor.
você tá pingando de suor, {v}.
# corpo.dor 🤕 .9
{v}, você tá andando torto. tá doendo?
você fez uma careta agora. onde dói? ~onde
eu vi você segurando o corpo. tá machucad<o/a>?
# corpo.doente 🤒 .9
{v}, você tá pálid<o/a>. tá passando mal?
você não tá com uma cara boa. o que você tem?
# corpo.sujo 🧼 .3
{v}, com todo carinho: você precisa de um banho.
tem sujeira até na sua testa, {v}.
# corpo.molhado 💦 .6
{v}, você tá pingando no chão todo.
você tá encharcad<o/a>! o que houve? ~houve
# corpo.cansaco 😟 .9
{v}, você tá com um peso nas costas hoje.
você tá no limite, não tá?
faz quanto tempo que você não para um pouco?
# corpo.admite.sono 🥱 .6
eu dormi mal. acordei mais cansad[o/a] do que deitei.
tô caindo. se eu encostar, eu apago.
não tô rendendo mais nada. é sono puro.
# corpo.admite.fome 😩 .6
eu não comi direito hoje. fui deixando.
tô com um buraco no estômago.
> quando
faz horas. eu nem reparei no tempo.
boa pergunta. e isso já é uma resposta ruim.
# corpo.admite.sede 😩 .5
é verdade. minha cabeça tá até latejando.
pois é. tá tudo grudando.
> quando
nem lembro qual foi o último copo.
quase nada. eu fui esquecendo.
# corpo.admite.frio 🥶 .5
eu não achei nada quente pra vestir.
tô gelad[o/a] desde cedo e não passa.
# corpo.admite.calor 🥵 .5
eu não aguento mais. parece que tô dentro de uma panela.
tá insuportável. eu só penso em água.
# corpo.admite.dor 🤕 .6
tá, sim. eu tava tentando não reclamar.
um pouco. eu achei que ia passar.
> onde
aqui do lado. desde cedo.
no corpo todo, mas mais aqui. eu achei que ia passar.
# corpo.admite.doente 🤒 .6
não tô bem, não. o corpo todo tá mole.
acho que peguei alguma coisa.
# corpo.admite.sujo 😳 .2
eu sei, eu sei. tava enrolando.
nossa, tá tão na cara assim?
# corpo.admite.molhado 💦 .4
eu sei. nem deu tempo de me secar.
nem me fala. até a meia tá molhada.
> houve
me peguei no meio da água sem querer.
longa história. o final é esse aqui.
# corpo.admite.cansaco 😮‍💨 .7
nem sei mais. eu fui emendando uma coisa na outra.
tô no limite, sim. e não é cansaço de dormir, é de tudo.
# corpo.esconde 😶 -.1
que nada. é impressão sua.
tô bem. só tô num dia estranho.
não é nada. não precisa se preocupar comigo.
> quando onde houve
nem lembro. mas não é nada, pode ficar tranquil<o/a>.
# corpo.insiste 💛 1
eu te conheço. mas não vou insistir.
sei. quando quiser falar, eu tô por aqui.
tá bom. mas eu vou ficar de olho.
# corpo.oferta.sono 💛 1.4
então deita um pouco. eu seguro as pontas aqui.
vai cochilar. eu te chamo se acontecer alguma coisa.
# corpo.oferta.fome 🍲 1.4
tem comida. vai lá antes que acabe.
come alguma coisa agora. depois você volta pro que tava fazendo.
# corpo.oferta.sede 💧 1.3
vai beber um copo agora. eu espero.
vai pegar água. eu fico aqui até você voltar.
# corpo.oferta.frio 🧣 1.4
veste mais alguma coisa, vai. nem que seja feia.
pega uma coberta. eu te espero aqui. | $coberta
# corpo.oferta.calor 🚿 1.2
joga uma água no corpo. melhora na hora.
vai se refrescar um pouco. isso aí pode esperar.
# corpo.oferta.dor 🩹 1.4
para de fazer força. deixa isso pros outros hoje.
senta um pouco. dor avisada duas vezes a gente obedece.
# corpo.oferta.doente 🛏️ 1.5
deita e fica quietinh<o/a>. hoje o resto é com a gente.
nada de bancar <o/a> forte. hoje você descansa.
# corpo.oferta.sujo 🧼 .6
o banheiro tá livre. corre que ainda dá tempo. | $livre
um banho e você vira outra pessoa.
# corpo.oferta.molhado 👕 1.1
vai trocar de roupa antes que você fique doente.
se enxuga e troca isso logo. eu espero.
# corpo.oferta.cansaco 😌 1.5
então larga tudo por meia hora. o mundo espera.
para um pouco agora. eu cuido do resto.
# corpo.semjeito.fome 🫂 1.5
queria te oferecer alguma coisa, mas tá faltando pra todo mundo.
a gente vai dividir o que tiver. você não fica sem.
# corpo.semjeito.sede 🫂 1.5
a água tá no fim. mas metade da minha é sua.
vamos dar um jeito de arrumar água. você não fica sem.
# corpo.semjeito.outro 🫂 1.2
queria poder fazer mais. fica perto da gente, tá?
eu não tenho a solução, mas tenho o ombro.
# corpo.aceita 👍 1.4
tá bom. você tem razão, eu vou.
vou agora. obrigad[o/a] por reparar.
eu vou. é que eu precisava que alguém mandasse.
certo. quem manda hoje é você.
# corpo.recusa 😌 .4
daqui a pouco. deixa eu só terminar uma coisa.
eu aguento. mas gostei de você reparar.
depois eu vou. prometo de dedo cruzado.
# corpo.comove 🥹 1.6
só de você falar isso já melhorou.
obrigad[o/a], {v}. eu não esqueço dessas coisas.
você é boa gente. eu precisava dizer isso.
# continua.abre 👀 .9
e aí, {v}, conseguiu {inf}? ~conseguiu
{v}, você disse que ia {inf}. foi? ~foi
eu fiquei com aquilo na cabeça. você foi {inf}? ~foi
# continua.cumpriu 😊 1.4
> conseguiu
consegui. e você tinha razão, melhorei muito.
consegui! eu tava precisando mais do que imaginava.
> foi
fui. e você tinha razão, melhorei muito.
fui sim. fiz direitinho o que você mandou.
# continua.furou 😅 .3
> conseguiu
ainda não. eu fui enrolando.
não deu. apareceram mil coisas.
> foi
ainda não. eu fui enrolando.
esqueci. pode brigar comigo. ~brigar
# continua.orgulho 😌 1.2
viu? de vez em quando eu acerto.
que bom. dá pra ver a diferença no seu rosto.
agora sim. da próxima vez não espera eu mandar.
# continua.cobra 🤨 .6
então vai agora. eu fico olhando até você ir.
tá bom. eu pergunto de novo mais tarde, hein.
> brigar
eu não vou brigar. mas vai, por favor.
# continua.ta 🙂 .7
tá, tá. tô indo.
você não desiste. eu vou.
pode perguntar. dessa vez eu vou mesmo.
# roupa.gosta 😊 .9
{v}, gostei {dpeca}. combinou com você. ~gostei
{essepeca} ficou bem em você, hein. ~gostei
onde você arrumou {essepeca}? ~onde
# roupa.gostafim ☺️ .8
> gostei
achou? eu quase não saí do quarto com isso. ~quase
era a única coisa limpa. mas aceito o elogio. ~limpa
você acha? eu tenho isso faz anos. ~anos
> onde
eu tenho isso faz anos. nem lembro mais. ~anos
foi presente. eu quase não uso. ~quase
# roupa.gostavolta 🙂 .7
> quase
pois devia usar mais.
> limpa
tá vendo? sem querer é que fica bom.
> anos
roupa boa envelhece melhor que a gente.
então cuida, que não fazem mais assim.
# roupa.quente 🥵 .4
{v}, você não tá com calor com {essepeca}?
nesse calor e você com {essepeca}? não tá cozinhando?
# roupa.fria 🥶 .5
você não tá com frio só com {essepeca}?
{v}, com {essepeca} nesse tempo? não tá com frio?
# roupa.temrazao 😅 .7
tô. eu vou trocar assim que der.
tô sim. saí com pressa e nem pensei.
agora que você falou, tô. vou resolver isso.
# roupa.razaofim 👍 .7
vai lá. eu guardo o seu lugar.
isso. depois você volta e a gente continua.
# roupa.teimosa 😤 .1
não. eu tô bem assim. sou feit[o/a] de outro material.
não. eu gosto. me sinto mais eu.
tô ótim[o/a]. o clima é que tá errado.
# roupa.fim 🤷 .3
depois não diz que eu não avisei.
você é quem sabe. eu só reparei.
tá bom. cada um com o seu termômetro.
# leva.abre 👀 .3
{v}, pra que {essecoisa}? ~que
o que você vai fazer com {essecoisa}? ~que
aonde você vai com {essecoisa}? ~aonde
# leva.plano 💬 .4
é pra {plano}. eu não queria ir de mãos vazias.
eu vou {plano} e preciso disso.
> aonde
vou {plano}. sem isso não dá certo.
# leva.guarda 💬 .3
nada demais. tô levando de volta pro lugar.
tava jogado por aí. vou guardar antes que alguém pise.
# leva.boa 👍 .7
bem pensado. eu ia lembrar só no meio do caminho.
prevenid<o/a>. gostei.
então tá. se faltar mais alguma coisa, me fala.
# leva.boa.mirim 😮 .6
ah! depois eu quero ver.
que legal.
# leva.boaguarda 🙂 .6
boa. é uma coisa a menos pelo chão.
se todo mundo fizesse isso, a gente achava as coisas.
`, `
# falta.comida 🥫 .3
{v}, eu contei a comida. dá pra {n}, se ninguém exagerar.
a comida que a gente tem dura {n}. eu fiz a conta duas vezes.
você reparou na comida? sobrou pra {n}.
# falta.agua 💧 .3
{v}, a água guardada dá pra {n}. eu medi.
{v}, a gente tem água pra {n}. mais nada.
# falta.raciona 📋 .5
então a partir de hoje é metade no prato. começando por mim. | $comida
vamos dividir por escrito. assim ninguém desconfia de ninguém.
criança come primeiro. o resto a gente ajeita. | temcrianca $comida
então água é só pra beber. o banho espera. | $agua
# falta.busca 🎒 .6
então alguém vai ter que sair e procurar mais.
eu não quero esperar acabar. vamos atrás de mais.
# falta.medo 😨 .4
eu tô tentando não pensar nisso. não tá dando certo.
eu já tava com esse medo e você acabou de confirmar.
# falta.calma 🙂 .8
calma. {n} é bastante coisa. já passei por pior.
a gente se vira. até hoje deu.
# falta.topa 💪 1.1
eu vou junto. dois enxergam mais que um.
fechado. mas a gente avisa os outros antes.
tô dentro. melhor do que ficar contando.
# falta.acolhe 🫂 1.4
ei. a gente tá junto nisso, tá?
se apertar, a minha parte é sua também.
um dia de cada vez. hoje ainda tem.
# falta.concorda 👍 .8
certo. eu falo com os outros.
é justo. ninguém vai gostar, mas é justo.
# falta.fim 🙂 .9
tá. falando assim, dá até pra respirar.
obrigad[o/a]. eu precisava de alguém que não entrasse em pânico.
# ausente.abre 👀 .3
{v}, você viu {x} por aí?
{v}, cadê {x}?
{x} sumiu. sabe pra onde foi?
# ausente.trabalho 💼 .4
foi trabalhar. saiu {quando}.
tá no trabalho. só volta mais tarde.
# ausente.escola 🏫 .4
foi pra escola. saiu {quando}.
tá na escola a essa hora.
# ausente.compras 🛒 .4
foi fazer compras. saiu {quando}.
foi buscar umas coisas que tavam faltando.
# ausente.busca 🎒 .4
foi procurar mantimento lá fora. saiu {quando}.
saiu {quando} pra ver se achava alguma coisa pra gente comer.
# ausente.passeio 🚶 .4
saiu pra dar uma volta {quando}. disse que precisava de ar.
foi espairecer. deve voltar logo.
# ausente.outro 🤷 .3
saiu {quando}. não me disse aonde ia.
eu vi sair {quando}, com pressa.
# ausente.preocupa 😟 .7
fico com o coração na mão enquanto «ele/ela» não volta.
eu preferia que ninguém fosse sozinho.
se demorar mais, eu vou atrás. ~atras
# ausente.saudade 💛 .6
isso aqui fica quieto demais sem «ele/ela».
ah. eu tinha uma coisa pra contar. ~recado
quando «ele/ela» chegar, me avisa? ~avisa
# ausente.alivio 😌 .2
melhor assim. hoje eu não tava com paciência.
que bom. um pouco de paz.
# ausente.neutro 🙂 .3
ah, tá. era só pra saber.
entendi. depois eu falo com «ele/ela».
# ausente.calma 🤝 1
volta, sim. «ele/ela» é mais espert«o/a» do que a gente.
vamos esperar mais um pouco antes de imaginar coisa.
> atras
se for, me chama. sozinh<o/a> você não vai.
# ausente.saudadefim 🙂 .8
verdade. quando volta, parece que acende a luz.
> recado
conta pra mim. eu guardo até «ele/ela» voltar.
> avisa
aviso. mas do jeito que você tá de olho na porta, vai ver antes de mim.
aviso, pode deixar.
# ausente.entende 😏 .4
credo, {v}. eu não vou contar que você disse isso.
aproveita, então. paz por aqui dura pouco.
# ausente.ta 🙂 .4
de nada. eu vejo tudo que passa por essa porta.
qualquer coisa, eu dou o recado.
# terceiro.abre 👀 .5
olha {x} ali, {ger}.
repara só em {x}, {ger} como se não tivesse mais ninguém no mundo.
{x} tá {ger} faz um tempão, você viu?
# terceiro.gosta 💛 .8
deixa «ele/ela». é o jeito de ficar bem.
eu acho bonito ver «ele/ela» assim.
eu vi. «ele/ela» não para. eu queria metade dessa energia. | $ativo
# terceiro.implica 😒 .2
eu tô vendo. e tô contando até dez.
eu vi. tem gente que faz questão de ser vista.
melhor eu nem comentar.
# terceiro.neutro 🙂 .4
eu vi. deve tá com a cabeça longe.
cada um se distrai como pode.
nem tinha reparado. ficou engraçado agora que você falou.
# terceiro.gostafim 😊 .8
você tem um carinho por «ele/ela», hein.
um dia diz isso pra «ele/ela». faz diferença.
# terceiro.implicafim 😮 .4
aconteceu alguma coisa entre vocês? ~aconteceu
respira. não vale a pena. ~respira
você tá implicando, {v}. ~implicando
# terceiro.implicarazao 😮‍💨 .5
> aconteceu
aconteceu, mas eu não quero alimentar isso hoje.
nada de grande. é o acúmulo.
> respira
eu sei. é uma mistura de coisa antiga com pouco sono.
tô respirando. já tô no sete.
> implicando
talvez eu esteja. foi um dia longo.
tô. deixa eu implicar em paz por cinco minutos.
# terceiro.neutrofim 😄 .6
eu passo o tempo reparando nos outros. é melhor que TV.
aqui a gente vira especialista em gente.
pois é. eu fico inventando o que cada um tá pensando.
# objeto.quebrado 😕 .3
{v}, você viu que {obj} quebrou? ~viu
{obj} não aguentou. quebrou.
{v}, e agora, sem {obj}? ~agora
# objeto.quebradosei 😬 .3
eu vi. tava na cara que ia acontecer.
eu vi, e eu nem encostei. só pra deixar claro.
eu soube. fiquei com pena, era útil.
> agora
agora a gente descobre que dava pra viver sem. ou que não dava.
# objeto.conserta 🔧 .6
eu queria tentar consertar. você me ajuda? ~ajuda
acho que ainda tem jeito. vamos olhar juntos? ~vamos
# objeto.lamenta 🤷 .3
o jeito é viver sem.
vai fazer falta. a gente só repara quando quebra.
# objeto.consertasim 💪 1.2
> ajuda
ajudo. você entra com a ferramenta e eu com a paciência.
ajudo. o pior que pode acontecer é continuar quebrado.
> vamos
vamos. o pior que pode acontecer é continuar quebrado.
vamos. dois olhando acham mais rápido.
# objeto.consertanao 😅 .2
> ajuda
eu e conserto não combinamos. mas eu torço.
hoje não. amanhã a gente tenta.
> vamos
hoje não. amanhã a gente tenta.
olha você. eu e conserto não combinamos.
# objeto.lamentafim 🙂 .5
a gente já se virou com menos.
daqui a uma semana ninguém lembra que tinha.
# objeto.confortavel 😌 .5
{v}, já experimentou {obj}? eu não levantava nunca mais. ~exp
{obj}, pra mim, é o melhor lugar daqui.
se eu sumir, me procura {nobj}.
# objeto.disputa 😄 .7
esse lugar é meu. a gente só não oficializou. ~meu
concordo. eu já perdi uma tarde inteira ali. ~tarde
> exp
já. dormi sem querer, de boca aberta. ~dormi
já, e quero de novo. só que toda vez tem gente. ~tarde
# objeto.disputafim 😄 .7
> meu
então a gente divide: dia par é seu.
sem papel assinado, vale quem chegar primeiro.
> dormi
eu vi. preferi não comentar.
> tarde
devia ter uma lista de espera.
# objeto.bonito 🙂 .5
eu gosto {dobj}. dá uma vida pro lugar.
{v}, repara {nobj}. quem escolheu tinha bom gosto.
toda vez que eu passo, eu olho pra {obj}.
# objeto.bonitosim 😊 .7
eu também gosto. me lembra a casa da minha avó.
verdade. sem isso aqui ia parecer sala de espera. | dentro
eu nunca tinha parado pra olhar. é bonito mesmo.
# objeto.bonitonao 😏 .1
eu acho feio. mas é um feio que a gente se apega.
não é o meu gosto. mas eu respeito.
# objeto.bonitofim 🙂 .5
às vezes é isso que faz um lugar virar nosso.
a gente devia cuidar melhor dessas coisas.
# objeto.bonitoteima 😄 .3
gosto não se discute. mas eu tô cert[o/a].
um dia você muda de ideia. eu espero.
# casa.sujo 🧹 .1
{v}, olha o estado {disso}.
tá difícil andar {nisso} sem pisar em alguma coisa.
quem foi que deixou {isso} assim? ~quem
# casa.divide 🤝 .9
a gente divide: eu pego o chão, você pega o resto?
se nós dois fizermos agora, acaba em dez minutos.
> quem
não importa. se nós dois fizermos agora, acaba em dez minutos.
# casa.culpa 😅 .3
metade é minha. eu confesso.
tá mesmo. e eu passei por cima fingindo que não vi.
> quem
eu não fui. mas também não vou fingir que não vi.
metade fui eu. a outra metade eu não sei.
# casa.foge 😒 -.4
eu limpei da última vez. é só o que eu digo.
hoje eu não tenho forças. amanhã eu juro.
> quem
não fui eu. e eu limpei da última vez.
# casa.topa 💪 1.2
fechado. eu pego a vassoura.
vamos. com companhia até faxina vai.
# casa.reclama 😤 -.2
então ficamos os dois olhando a bagunça.
sempre sobra pra quem se incomoda primeiro.
# casa.cede 😮‍💨 .7
tá, me convenceu. dez minutos e acabou.
tá bom, eu ajudo. mas amanhã eu cobro todo mundo.
# casa.teima 😒 -.6
hoje não, {v}. de verdade.
então vai sobrar pra quem se incomodar mais.
# casa.escuro 🕯️ .3
{v}, até quando a gente vai ficar no escuro?
sem luz o dia fica mais comprido.
eu já bati em três móveis. três.
# casa.escurosente 🕯️ .5
eu tô quase me acostumando. é isso que me assusta.
eu sinto falta até do barulho da geladeira.
pelo menos ninguém fica olhando pra tela.
# casa.escurofim 🙂 .7
quando voltar, eu vou acender tudo de uma vez.
vela é bonito por uma noite. depois é só escuro.
fica perto, então. no escuro eu prefiro ouvir voz.
`, `
# dia.abre 👋 .8
{v}, chegou! como foi {trabalho} hoje?
e aí, {v}, como é que foi {notrabalho}?
{v}! me conta, como foi {notrabalho}?
# dia.bom 😄 .9
foi bom. rendeu e ainda deu pra rir.
surpreendentemente bom. ninguém me tirou do sério.
foi tranquilo. saí com a sensação de dever cumprido.
# dia.bom.mirim 😄 1
foi legal! eu acertei uma que ninguém sabia.
foi bom. no recreio a gente correu muito.
# dia.ruim 😩 .5
foi puxado. eu contei as horas.
foi um daqueles. eu só queria chegar.
nem pergunta. teve de tudo, menos paz.
# dia.ruim.mirim 😕 .5
foi chato. passaram muita lição.
não foi bom. brigaram comigo no recreio.
# dia.bomfim 😊 1.1
adoro quando você chega assim.
que bom. então hoje é você quem conta as histórias.
# dia.ruimcuida 💛 1.6
senta. não precisa fazer mais nada agora.
quer falar disso ou quer esquecer? ~falar
já acabou. agora você tá com a gente.
# dia.ruimfim 😌 1.2
eu precisava ouvir isso.
cinco minutos calad[o/a] e eu volto a ser gente. | !crianca
> falar
esquecer. mas fica aqui.
esquecer. amanhã eu conto, com raiva organizada. | !crianca
# plano.trabalho 😴 .4
{v}, amanhã eu acordo cedo pro trabalho e já tô com sono.
eu tenho que trabalhar amanhã e ainda não organizei nada.
# plano.trabalhoresp 🙂 .8
então deita mais cedo hoje. eu não te deixo enrolar.
quer que eu te acorde? ~acorde
deixa tudo separado agora. de manhã a cabeça não funciona.
# plano.trabalhofim 👍 .8
vou fazer isso. senão eu saio com a blusa do avesso.
tá certo. hoje eu obedeço.
> acorde
quero. mas acorda com jeito, que eu mordo.
quero ver você conseguir. mas obrigad[o/a].
# plano.vai 💭 .5
daqui a pouco eu vou {inf}. tô só tomando coragem.
eu tô pensando em {inf} hoje ainda.
sabe o que eu queria agora? {inf}.
# plano.junto 🙋 1.2
me chama quando for. eu vou com você.
eu também tava querendo. vamos juntos?
# plano.vaivai 👍 .7
então vai. se ficar pensando, não sai do lugar.
boa. aproveita enquanto dá.
# plano.juntofim 😄 1.2
combinado. com gente é melhor.
então pronto, agora não tem mais desculpa.
# plano.vaivaifim 💪 .7
tem razão. vou me mexer.
é o que eu precisava: um empurrão.
# bicho.fome 🐾 .5
{v}, {b} tá olhando pro pote e pra mim, pro pote e pra mim.
{v}, eu acho que ninguém pôs comida pra {b} hoje.
# bicho.fomesim 🥣 1
nossa, é mesmo. eu ponho agora.
esqueci. já vou lá.
# bicho.fomefinge 🐾 .5
{v}, {b} tá me olhando como se não comesse há uma semana.
{b} já tá sentindo cheiro de comida em mim.
# bicho.fomenao 😏 .7
{b} tá fingindo. aquilo é teatro profissional.
comeu faz pouco. {b} come e esquece.
# bicho.sujo 🫧 .4
{v}, {b} tá precisando de um banho urgente.
você sentiu? é {b}. rolou em alguma coisa.
# bicho.sujosim 🛁 .9
eu dou o banho, mas alguém segura.
eu percebi. já vou separar a toalha.
# bicho.sujonao 😅 .4
da última vez quem tomou banho fui eu.
amanhã. hoje {b} ganhou mais um dia de liberdade.
# bicho.fofo 🐾 .8
olha {b} ali. sem uma preocupação na vida.
{v}, {b} me seguiu o dia inteiro hoje.
eu juro que {b} entende tudo que a gente fala.
# bicho.fofosim 😊 .9
{b} sabe quem tá precisando de companhia.
se {b} falasse, a gente tava perdido.
eu queria um dia só na vida de {b}.
# bicho.fofonao 😏 .4
{b} gosta é de quem dá comida.
eu ainda não perdoei {b} pelo que fez com o meu chinelo.
# bicho.fim 💛 .8
isso aqui não ia ser a mesma coisa sem {b}.
é a melhor pessoa daqui.
e a gente achando que manda em alguma coisa.
# bebe.choro 😢 .5
{v}, {x} tá chorando de novo. o que será?
esse choro de {x} é de quê, {v}?
# bebe.fome 🍼 1
esse eu conheço: é fome.
parece fome. já tá na hora de comer.
# bebe.fralda 👶 1
pode ser a fralda. pelo cheiro, é a fralda.
fralda. nem precisa chegar perto.
# bebe.sono 😴 1
é sono. briga até o último segundo.
isso é sono. daqui a pouco apaga.
# bebe.colo 🫂 1
acho que é só colo. todo mundo tem dia assim.
é saudade de colo. eu entendo.
# bebe.chorofim 🤝 1
vamos lá, então. quatro mãos acalmam mais rápido.
você sempre sabe. um dia você me ensina.
# bebe.dorme 🤫 .6
{x} dormiu. fala baixo.
shhh. {x} tá no sono mais gostoso.
# bebe.dormesim 🤫 .7
milagre. então ninguém respira.
finalmente. eu já tava cantando em sonho.
# bebe.dormefim 😌 .8
vamos aproveitar e sentar um pouco.
vou andar na ponta do pé até amanhã.
# bebe.bem 👶 .8
{x} riu pra mim hoje. acabou com o meu dia ruim.
{v}, {x} tá crescendo rápido, você reparou? ~reparou
olha {x} ali, descobrindo que tem pé.
# bebe.bemsim 🥹 1
dá vontade de parar o tempo.
«ele/ela» tem um jeito de olhar que desmonta a gente.
> reparou
reparei. outro dia cabia num braço só.
reparei. as roupas já não fecham.
# bebe.bemfim 🥹 .9
e a gente ficando velho e feliz.
quando crescer, a gente conta tudo isso.
# insonia.abre 🌙 .8
também não dormiu, {v}?
achei que eu era [o único/a única] acordad[o/a].
o que você tá fazendo de pé a essa hora?
# insonia.medo 😨 .8
qualquer barulho e eu abro o olho.
eu fecho o olho e a cabeça começa a imaginar coisa.
# insonia.preocupa 💭 .8
minha cabeça resolveu fazer reunião agora.
eu fico repassando o dia inteiro. e o de amanhã.
# insonia.fome 🍽️ .6
minha barriga me acordou.
deitar com fome não funciona pra mim.
# insonia.nada 🌙 .7
perdi o sono. simples assim.
eu gosto desse silêncio. o dia inteiro ninguém deixa.
# insonia.cuida 🫂 1.4
fica aqui comigo um pouco. acordad[o/a] em dupla é melhor.
respira fundo e conta de trás pra frente. comigo funciona às vezes. ~respira
vamos falar de besteira até dar sono. ~besteira
# insonia.fim 🥱 1
obrigad[o/a]. de noite tudo parece maior.
já tô bocejando. olha que eficiente.
> respira
vou tentar. se eu chegar no zero, a culpa é sua.
> besteira
combinado. você começa.
# comida.eufiz 🍲 .7
fui eu que cozinhei hoje. tá aprovado?
{v}, pode falar a verdade: gostou da comida que eu fiz?
# comida.vocefez 🍲 .9
foi você que cozinhou, {v}?
{v}, foi você que fez essa comida?
# comida.fuieu 😬 .6
fui eu. pode falar a verdade.
fui. por quê? tá ruim?
# comida.quemfez 🍲 .5
{v}, quem cozinhou hoje?
{v}, sabe quem fez essa comida?
# comida.outro 🍲 .5
foi {x}. e eu já repeti.
{x} que fez. tá bom, não tá?
# comida.boa 😋 1.6
tá muito bom. não conta pra ninguém, mas eu ia repetir.
aprovadíssimo. isso tem gosto de casa.
# comida.media 😅 .3
tá honesto. já comi pior e paguei por isso.
falta um sal. mas foi feito com carinho, dá pra sentir.
# comida.boafim ☺️ 1
então amanhã tem de novo.
pode repetir. eu fiz pensando nisso. | $sobra
# comida.mediafim 😏 .3
eu aceito a crítica e a louça lavada.
anotado. amanhã eu erro pro outro lado.
# comida.fimoutro 😋 .7
vou agradecer. todo mundo come e ninguém fala nada.
então a louça é nossa. é o combinado.
# ensina.abre 💡 .6
{v}, posso te dar um toque? {dica}
eu fazia igual a você. aí me ensinaram: {dica}
se me permite uma dica: {dica}
# ensina.ouve 😮 1.1
sério? deixa eu tentar assim.
olha, faz sentido. por que ninguém me falou antes?
# ensina.birra 😤 -.3
eu sei o que eu tô fazendo. mais ou menos.
deixa eu errar do meu jeito primeiro.
# ensina.ouvefim 😊 .8
eu também demorei pra aprender.
isso aí. agora é só repetir.
daqui a pouco você me passa.
# ensina.birrafim 🤷 .3
tá bom. eu sei ser teimos[o/a] também.
sem problema. eu fico aqui, caso precise.
# passado.abre 💭 .8
eu fiquei com {tema} na cabeça depois da nossa conversa.
{v}, lembra da nossa conversa sobre {tema}? eu ainda tô pensando nela.
# passado.sim 🙂 .9
eu também. e não mudei de ideia.
sério? eu achei que só eu tinha ficado pensando.
eu lembro. foi das melhores conversas que eu tive aqui.
# passado.fim 😄 .9
a gente ainda vai conversar muito sobre isso.
é bom ter assunto que não acaba.
# ponte.agora
espera, olha só.
ei, repara nisso.
deixa eu te falar antes que eu esqueça.
# ponte.fala
deixa eu te falar outra coisa.
ah, eu queria te falar.
outra coisa.
# ponte.pergunta
agora me diz uma coisa.
posso te perguntar outra coisa?
mas me conta.
# ponte.historia
isso me lembrou uma história.
deixa eu te contar uma.
`, `
# corpo.admite.sono.mirim 🥱 .6
eu não tô com sono! só um pouquinho.
eu tive um sonho ruim e acordei.
# corpo.admite.fome.mirim 😩 .6
tô com muita fome.
minha barriga tá fazendo barulho.
# corpo.admite.sede.mirim 😩 .5
tô com sede faz tempo.
# corpo.admite.frio.mirim 🥶 .5
tô com muito frio.
# corpo.admite.calor.mirim 🥵 .5
tô derretendo!
# corpo.admite.dor.mirim 🤕 .6
tá doendo aqui, ó.
# corpo.admite.doente.mirim 🤒 .6
tô com o corpo mole.
# corpo.admite.sujo.mirim 😅 .3
eu tava brincando.
é sujeira de aventura.
# corpo.admite.molhado.mirim 💦 .4
eu tava brincando na água.
# corpo.aceita.mirim 👍 1.2
tá bom. tô indo.
tá. mas depois eu volto.
# corpo.recusa.mirim 😤 .2
só mais um pouquinho.
já vou. já vou.
# corpo.comove.mirim 🥹 1.4
tá bom. gosto de você.
# roupa.gostafim.mirim ☺️ .8
> gostei
fui eu que escolhi! ~anos
> onde
eu não sei. tava na gaveta. ~quase
# roupa.temrazao.mirim 😅 .6
tô um pouco. vou trocar.
# leva.plano.mirim 💬 .5
é pra {plano}. eu vou ajudar.
# faz.gratidaofim.mirim ☺️ .9
de nada!
eu sei fazer um monte de coisa.
# faz.folgado.mirim 😝 .4
então levanta e vem.
# faz.aceita.mirim 😄 1.3
quero!
quero. mas eu que mando.
# faz.dispensa.mirim 😤 .2
não. eu sei fazer sozinh[o/a].
# faz.vem.mirim 😄 1.4
pode! mas eu que começo.
vem!
# faz.depois.mirim 😕 -.1
agora não.
# clima.topa.mirim 👍 1
tá bom.
> vamos
vamos!
> quem
eu fecho!
> faz
eu faço!
# clima.naotopa.mirim 😕 .1
agora não. depois.
# clima.gostafim.mirim 🙂 .5
eu também gosto!
# comida.boa.mirim 😋 1.6
tá uma delícia! tem mais?
# comida.media.mirim 😕 .1
tá meio esquisito. mas eu como.
# continua.cumpriu.mirim 😊 1.2
fui! já tô melhor.
# continua.furou.mirim 😅 .3
esqueci.
# continua.ta.mirim 🙂 .6
tá bom, eu vou.
# plano.junto.mirim 🙋 1.3
posso ir junto? eu quero!
# plano.vaivai.mirim 🙂 .4
tá bom. depois me conta.
# bicho.fomesim.mirim 🥣 1
deixa que eu ponho!
# bicho.sujonao.mirim 😅 .4
eu ajudo, mas eu quero ficar molhad[o/a] também.
# ensina.ouve.mirim 😮 1
ah! assim é mais fácil.
# ensina.birra.mirim 😤 -.2
eu já sei!
# conto.boa.mirim 🥳 1.4
que legal! eu quero ver.
# conto.ruim.mirim 😟 1.3
tadinh<o/a>. quer um abraço? ~faca
# conto.outro.mirim 😮 .6
sério? que engraçado.
`];
J.DITO = {}; for (const l of `cozinhar|cozinhar|cozinhou|1
limpar|fazer a faxina|fez a faxina|1
lavarLouca|lavar a louça|lavou a louça|1
regar|regar as plantas|regou as plantas|1
horta|cuidar da horta|cuidou da horta|1
tocar|tocar|tocou|
exercitar|se exercitar|se exercitou|
estudar|estudar|estudou|
trabalhar|trabalhar|trabalhou|
lavarRoupa|lavar a roupa|lavou a roupa|1
criar|criar alguma coisa|criou uma coisa|1
pescar|pescar|foi pescar|
cartas|jogar cartas|jogou cartas|
montarFogo|montar o fogo|montou o fogo|1
buscarAgua|buscar água|foi buscar água|
colher|colher fruta|foi colher fruta|
nadar|nadar|foi nadar|
caminhar|dar uma volta|deu uma volta|
explorar|procurar mantimento|saiu pra procurar mantimento|
sairPasseio|sair pra espairecer|saiu pra espairecer|
sairCompras|fazer compras|foi fazer compras|
cuidarRoupa|remendar a roupa|remendou a roupa|1
brincar|brincar|brincou|
petPassear|passear com o cachorro|passeou com o cachorro|`.split('\n')) { const x = l.split('|'); J.DITO[x[0]] = { inf: x[1], fez: x[2], obra: !!x[3] }; }
})(MLS);
