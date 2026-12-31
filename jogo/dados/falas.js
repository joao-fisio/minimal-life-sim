(function (J) {
'use strict';
J.TEXTOS = { falas: [], listas: {} };
J.TEXTOS.falas.push(`
# abre.mirim
oi! quer ver uma coisa?
{v}, brinca comigo?
sabia que eu sei pular num pé só?
o que você tá fazendo?
{v}! {v}! {v}!
posso ficar aqui com você?
adivinha o que eu achei.
tô sem nada pra fazer.
por que você tá com essa cara?
você quer ser do meu time?
quer ouvir um segredo?

# abreQ.mirim
oi!
tô brincando. quer brincar também?
nada.
tô ocupad[o/a]. mentira, não tô não.
oi. você tem alguma coisa de comer?

# fecha.mirim
tchau!
vou ali brincar.
depois eu volto, tá?
cansei. tchau.
vou ver se tem lanche.

# ouve.mirim
e aí? e aí?
de verdade?
e tinha bicho?
por quê?
uau.

# riso.mirim
hahaha! de novo! conta de novo!
que bobo!
eca! hahaha!
eu também quero fazer isso!
hahaha, você caiu!

# dor.mirim
não fica triste.
quer um abraço?
quer o meu desenho?
isso dói?
eu também choro às vezes.

# medo.mirim
tinha monstro?
eu não tenho medo. só um pouquinho.
conta outra! não, não conta.
você é corajos<o/a>.

# orgulho.mirim
uau! você é o máximo!
eu também quero!
você ganhou medalha?
me ensina?

# ternura.mirim
que fofo.
eu também gosto da minha vó.
que legal!
e depois vocês comeram bolo?

# raiva.mirim
que feio!
tem que pedir desculpa.
eu ia contar pra professora.

# concorda.mirim
é!
eu também acho!
igual eu!

# discorda.mirim
não é não!
nada a ver.
eu não acho.
você que pensa.

# evita
ah, isso é uma longa história.
prefiro não falar disso. não hoje.
próxima pergunta.
hum. e esse tempo, hein?
um dia eu te conto.
você é curios<o/a>, hein.
não sei. nunca parei pra pensar. | curio-
isso eu só conto pra quem eu conheço bem. | estranho
não leva a mal, mas isso é meu.
deixa isso quieto. | h:guarda

# diferente.mirim
eu não.
que estranho.
por quê?
eu gosto mais do meu.

# jasei
essa eu já sabia. | intimo
você já tinha me contado, lembra?
eu lembro. você falou disso outro dia.

# silencio
...
é bom ficar em silêncio com alguém. | amigo
que quieto.
ouviu isso? | cor-
às vezes não precisa falar nada, né? | intimo
bom.
pois é...
e não é que o tempo passou?
`);
J.TEXTOS.falas.push(`
# consola.mirim
não chora. toma.
quer brincar pra esquecer?
quando eu fico triste eu desenho.
eu fico aqui com você.
vai passar, tá?

# agradece
obrigad[o/a], {v}. de verdade.
eu precisava ouvir isso.
você não sabe o quanto me ajudou.
valeu. sério.
não vou esquecer disso.
desculpa despejar tudo em você.
você é bo<m/a> nisso.
nossa, até respirei melhor.
nem sei como agradecer.
que bom que você tá aqui.

# agradece.mirim
obrigad[o/a]!
você é legal.
brigad[o/a]. já passou.

# desabafa.cansaco
eu não aguento mais acordar cansad[o/a].
faz dias que eu não durmo direito, {v}.
meu corpo tá pedindo arrego.
eu deito e a cabeça continua andando.

# desabafa.fome
eu sonhei com comida de novo.
tô com fome e com vergonha de dizer que tô com fome.
a barriga vazia deixa a gente pior do que é.

# desabafa.tristeza
tem hora que me dá uma tristeza que eu nem sei de onde vem.
hoje eu acordei com um peso no peito.
eu finjo que tá tudo bem. não tá.
chorei no banheiro hoje. pronto, falei.
me sinto sozinh[o/a] mesmo com gente em volta.
eu queria voltar pra um dia normal. só um. | preso
eu rio com todo mundo e depois fico vazi[o/a]. | ext+

# desabafa.medo
eu tô com medo, {v}. não conta pra ninguém.
e se ninguém vier? | resgate
qualquer barulho e eu já acho que é o fim. | perigo
eu fico imaginando o pior. não consigo parar.
finjo coragem o dia inteiro. de noite ela acaba. | noite

# desabafa.raiva
se eu ouvir mais uma reclamação, eu grito.
eu tô engolindo sapo faz dias.
tem gente aqui que me tira do sério.
eu não gosto de quem eu viro quando fico assim.

# desabafa.culpa
eu fiz uma coisa de que não me orgulho.
fico repassando na cabeça o que eu devia ter dito.
eu magoei alguém e não sei como consertar.
acho que estraguei tudo, {v}.

# desabafa.luto
hoje eu ia ligar pra contar uma coisa e lembrei que não tem mais pra quem ligar. | luto
às vezes eu ainda ponho um lugar a mais na mesa.
ninguém fala o nome. parece que nunca existiu.
eu tenho medo de esquecer a voz.
a saudade vem em onda. hoje a maré tá alta.

# desabafa.estresse
é tanta coisa que eu não sei por onde começar.
minha cabeça não para, {v}.
parece que tudo depende de mim. | org+
eu preciso de um dia sem ninguém me pedir nada. | mae
tô por um fio, e o fio tá fino.
eu sou a pessoa que resolve. e quem resolve pra mim? | lider

# desabafa.dinheiro
as contas não fecham e eu não sei mais de onde tirar.
eu abro a geladeira e faço conta.
tenho vergonha de dizer que o dinheiro acabou.

# desabafa.gravidez
eu tô feliz e apavorad[o/a] ao mesmo tempo. pode isso?
será que eu vou dar conta?
sinto tudo mais forte. o cheiro, o choro, tudo.

# desabafa.amor
eu gosto de uma pessoa e não sei o que fazer com isso.
eu amo, mas tem dia que é difícil gostar.
tenho medo de ficar sozinh[o/a] pra sempre. bobagem, né?

# piada
o que é, o que é: quanto mais se tira, maior fica? o buraco.
o que é, o que é: tem dente e não morde? o pente.
o que é, o que é: anda com os pés na cabeça? o piolho.
o que é, o que é: cai em pé e corre deitado? a chuva.
o que é, o que é: tem coroa e não é rei? o abacaxi.
o que é, o que é: dá muitas voltas e não sai do lugar? o relógio.
por que o livro de matemática vive triste? porque é cheio de problema.
o que o tomate foi fazer no banco? tirar extrato.
qual é o cúmulo da paciência? pintar a parede com cotonete.
qual é o cúmulo da rapidez? fechar a gaveta com a chave dentro.
o que uma parede falou pra outra? a gente se encontra no canto.
por que a planta não fala? porque ela é muda.
o que o zero disse pro oito? belo cinto.
qual é o café mais perigoso do mundo? o ex-presso.
por que o jacaré tirou o filho da escola? porque ele réptil de ano.
o que o pato falou pra pata? vem quá.
o que o canibal vegetariano come? a planta do pé.
qual é o doce mais ansioso? o pé de moleque. não para quieto.
sabe por que a vaca foi pro espaço? pra ver a via láctea.
o que é um pontinho amarelo no céu? um milho voador.
o médico falou pra eu evitar escada. tô usando a janela. | adulto
meu despertador e eu temos uma relação difícil. ele me chama e eu ignoro.
eu tenho memória de elefante. só não lembro onde deixei.
fiz um regime tão bom que perdi duas semanas.
minha conta bancária e eu combinamos de não tocar em assunto delicado. | adulto
meu superpoder é entrar num cômodo e esquecer o que ia fazer.
eu não ronco. eu sonho que sou uma moto. | h:ronca
um dia eu arrumo tudo. hoje não é um dia. | h:adia
sabe o que eu faço com meus problemas? dou nome de gente e evito.
eu tenho um plano infalível. só falta dar certo.
a gente aqui podia montar uma banda. nome: os sem banho. | preso
se aparecer um gênio da lâmpada, eu peço um pastel. | preso

# piada.mirim
sabe o que é, o que é? é uma meia! hahaha!
toc toc. quem é? é a pizza. que pizza? sei lá, tô com fome.
o que o sapo falou? nada, porque sapo não fala!
você sabe por que a galinha atravessou? eu também não.
pum! hahaha!

# piadaRuim
nossa. essa doeu.
ninguém merece, {v}.
eu vou fingir que não ouvi.
de zero a dez? menos dois.
você ensaiou isso?
hahaha. tá, essa eu ri. | feliz
a sua sorte é que eu gosto de você. | amigo
meu Deus do céu.

# proverbio
água mole em pedra dura, {v}. é só insistir.
quem com ferro fere, com ferro será ferido.
devagar se vai ao longe.
de grão em grão a galinha enche o papo.
cavalo dado não se olha os dentes.
quem não tem cão caça com gato.
mais vale um pássaro na mão que dois voando.
em boca fechada não entra mosquito.
depois da tempestade vem a bonança.
quem semeia vento colhe tempestade.
um dia é da caça, outro do caçador.
casa de ferreiro, espeto de pau.
a pressa é inimiga da perfeição.
filho de peixe, peixinho é.
quem canta seus males espanta.
santo de casa não faz milagre.
o combinado não sai caro.
cada macaco no seu galho.
antes tarde do que nunca.
gato escaldado tem medo de água fria.
quem avisa amigo é.

# elogia
sabe o que eu admiro em você? {admiro}.
você nem percebe, mas ajuda todo mundo aqui.
gosto do seu jeito, {v}.
você tá com uma cara boa hoje.
você é uma das poucas pessoas que me escutam.
eu confio em você. não digo isso pra qualquer pessoa. | intimo
se todo mundo fosse assim, {v}...
você tem um talento e não faz ideia.
adoro quando você ri. | amigo
essa cor combina com você.
você me surpreendeu. | estranho
quero ser igual a você quando crescer. e olha que eu já cresci. | maduro

# elogiaQ
para, que eu fico sem graça.
nossa, {v}... obrigad[o/a].
você diz isso pra todo mundo. | ext+
ganhei meu dia.
eu? imagina.
vindo de você, vale muito. | amigo
tá querendo o quê? | tenso
finalmente alguém reparou. | ext+

# agradeceFeito
ei, {v}. obrigad[o/a] por {motivo}.
eu não esqueci, viu? você me ajudou quando {motivo2}.
queria te agradecer direito. {motivo3}.
tô te devendo uma. e das grandes.

# denada
que isso. você faria o mesmo.
não foi nada.
pra isso que serve gente, né?
para. qualquer um fazia. | gen+
um dia você me paga em bolo.
não precisa agradecer, {v}.
fiz porque quis.
`);
J.TEXTOS.falas.push(`
# separa
ei! ei! chega, vocês dois!
parou! ninguém ganha nada com isso.
{x}, vem pra cá. {v}, respira.
quem falar mais alto agora lava a louça de uma semana.
vocês vão se arrepender disso amanhã.
olha as crianças! | crianca
gente, pelo amor de Deus.
um passo pra trás, os dois.

# bronca
{v}, isso não se faz.
vem cá. olha pra mim. por que você fez isso?
não é assim que se fala com as pessoas.
eu não tô brav[o/a]. tô triste. é diferente.
da próxima vez você me chama, tá?
combinado é combinado, {v}.

# broncaQ
desculpa...
foi sem querer.
não fui eu.
tá bom.
mas ele fez primeiro!
não faço mais.

# paz
{v}, eu não quero continuar assim com você.
eu vim pedir desculpa. sem "mas".
errei com você. fiquei pensando nisso o dia inteiro.
a gente briga por bobagem e perde o que importa.
posso começar de novo?
eu sinto falta de falar com você.
trouxe bandeira branca. imaginária, mas trouxe. | ext+
não durmo bem brigad[o/a]. | noite
eu ensaiei um discurso, mas esqueci. desculpa. | ext-
a vida é curta demais, {v}. | velho

# pazSim
vem cá. tá tudo bem.
eu também errei.
demorou, hein? hahaha.
desculpa eu também.
eu tava esperando você vir. ia acabar indo eu.
passou. sério.
combinado: da próxima a gente conversa antes.

# pazNao
ainda não consigo, {v}.
eu ouvi. mas ainda dói.
me dá um tempo.
desculpa é fácil. quero ver mudar.
hoje não.
eu não tô pront[o/a] pra isso.
fala com as atitudes, não com a boca.

# recusa.papo
agora não, {v}. desculpa.
não tô bo[m/a] companhia hoje.
depois a gente fala, pode ser?
tô com a cabeça longe.
agora não dá.
me deixa quiet[o/a] um pouco. | ext-
não tenho nada pra falar com você. | tenso
tô morrendo de sono, {v}. amanhã. | sono
só um minuto, que eu tô no meio de uma coisa.
preciso de um tempo pra mim.

# paquera
você tem um jeito de olhar que atrapalha a minha frase.
posso falar uma bobagem? eu gosto quando você chega.
esse sorriso é sempre assim ou é hoje?
eu ia dizer uma coisa inteligente e esqueci.
engraçado: eu sempre acabo sentando perto de você.
você dança? não agora. um dia. | sonho:danca
se a gente tivesse se conhecido num café, eu te pagava um. | preso
que perfume é esse? ou é só você mesmo?
eu fico melhor quando você tá por perto. pronto, falei.
quando isso tudo acabar, você janta comigo? | preso
tem alguma coisa em você que me deixa calm[o/a] e nervos[o/a] ao mesmo tempo.
você é a melhor parte do meu dia. e olha que o dia nem foi ruim.

# paqueraSim
você fala isso pra todo mundo?
então senta mais perto.
eu tava esperando você falar.
fiquei vermelh[o/a], olha só.
continua. eu tô gostando.
hum. gostei da bobagem.
eu também sempre dou um jeito de sentar perto de você.
{v}... você é impossível.

# paqueraNao
ai, {v}. eu gosto de você como amizade.
fico lisonjead[o/a]. mas não.
hum... não é o momento.
melhor a gente não ir por aí.
desculpa. eu não sinto o mesmo.
você é ótim<o/a>. só não é isso pra mim.

# casal
lembra de quando a gente se conheceu?
eu escolheria você de novo.
sua mão tá gelada. dá aqui.
fala alguma coisa boba. eu gosto da sua voz.
a gente é bom junto, né?
quando você tá quiet<o/a>, eu fico inventando motivo.
encosta aqui. o mundo que espere.
eu não preciso de muita coisa. isso aqui já é muito.
você ainda me deixa nervos[o/a], sabia?
promete que a gente não vai virar aqueles casais que não conversam?
obrigad[o/a] por me aguentar hoje.
um dia a gente ri disso tudo. | preso
eu sei que ando ausente. tô tentando.
adivinha no que eu tô pensando.
me conta o seu dia. inteiro. até a parte chata.

# casalQ
bob<o/a>.
eu também.
lembro. você derrubou o copo.
você é meu lugar preferido.
hum. repete.
te amo, {v}.
prometo. e você promete dividir a coberta.
você fala cada coisa bonita e eu só sei dizer "eu também".
fica aqui mais um pouco.
sempre.

# ciume
então agora você só fala com {x}?
você e {x} tão bem próximos, né?
não, imagina. pode ir lá conversar com {x}.
eu vi como você olhou pra {x}.

# gesto.abracar
vem cá, me dá um abraço.
dá aqui um abraço, {v}.
abraço de verdade, não esse de lado.
hoje você ganhou um abraço. | ext+

# gesto.confortar
ei. eu tô aqui, viu?
força, {v}.
não precisa falar nada.

# gesto.elogiar
mandou bem, {v}.
você é bo<m/a> nisso, hein?
gostei de ver.

# gesto.animar
levanta essa cabeça, {v}!
vamos lá, falta pouco!
bora, {v}! ninguém segura a gente.

# gesto.ordem
{v}, pega aquilo ali pra mim. agora.
você fica aqui. eu resolvo.
para com isso e vem ajudar.

# gesto.gritar
sai da minha frente!
me deixa!
eu já falei que não!

# gesto.indireta
tem gente que acorda e o mundo que se vire, né?
engraçado como sempre sobra pra mim.
bonito. muito bonito, viu?
eu não vou falar nada. mas eu vi.

# gesto.desculpa
desculpa, {v}. sério.
foi mal por aquilo.

# saudacao
{oi|opa|olá}, {v}.
bom dia, {v}! | manha
dia! | manha ext-
boa tarde. | tarde
boa noite. | noite
e aí.
{v}!
tudo bom?
opa, com licença.
salve, salve. | jovem

# saudacao.mirim
oi!
oi, {v}!
olha o que eu sei fazer!
`);
})(MLS);
