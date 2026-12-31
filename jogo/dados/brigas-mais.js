(function (J) {
'use strict';
J.TEXTOS.conflitos += `
# louça
cobra {v}, {tem prato seu na pia desde ontem|a pia tá cheia e eu só sujei um copo}. // {v}, {a esponja também aceita a sua mão|louça não anda até a pia sozinha}.
aceita {tá certo|é verdade}. {eu lavo tudo, inclusive o que não é meu|hoje a louça é minha, pode sentar}.
nega {aquele copo nem é meu|eu cozinhei, achei que tava empatado}.
insiste {eu também tô cansad[o/a], e mesmo assim lavo|combinar não adianta se só eu lembro}.
revida {você deixa de molho e chama de lavar|e as suas canecas espalhadas, eu conto ou você conta}?
# cheiro
cobra {v}, {eu prefiro ser eu a te dizer: tá na hora de um banho|não leva a mal, mas hoje você chegou antes de você}.
aceita {obrigad[o/a] por falar comigo, e não de mim|eu suspeitava. já resolvo}.
nega {eu trabalhei o dia inteiro, queria que eu cheirasse a flor|é a roupa, não sou eu}?
insiste {então a roupa também precisa|eu sei que foi trabalho. por isso eu tô falando baixo}.
# ronco
cobra {v}, {essa noite você derrubou uma floresta inteira|eu contei: você ronca, para, e ronca mais alto}.
aceita {hoje eu durmo por último, pra você pegar no sono antes|me vira de lado sem dó}.
nega {alguém gravou? então não vale|deve ter sido o vento}.
insiste {vento não fala o meu nome dormindo|a casa inteira acordou, pergunta}.
# barulho
cobra {v}, {a parede daqui é fina e você é gross[o/a]... de volume|baixa um pouco, por favor? a minha cabeça tá estourando}. // {v}, eu tô ouvindo tudo o que você faz, até o que não devia.
aceita {opa. eu me empolguei|desculpa, eu tava no meu mundo}. {já baixei|parou}.
nega {ainda é cedo|isso aqui é baixo pra mim}.
insiste {pra você. pra quem quer dormir, é um desfile|eu pedi com jeito. não me faz pedir sem}.
# bagunça|sujeira
cobra {v}, {isso aqui já foi um chão|eu tropecei em três coisas suas em dois passos}. // {v}, {faz dias que eu desvio daquilo ali|aquilo ali tem dono}. é seu, não é? // {v}, {eu arrumei de manhã. olha agora|não parece, mas eu tinha limpado aqui}.
aceita {nossa, eu nem tava mais enxergando|você tem paciência, viu}. {eu cuido disso|me dá dez minutos}. // {justo|sem defesa}. {eu começo por aquele canto|hoje sai tudo}.
nega {eu sei onde tá cada coisa|bagunça é o que não tem dono. isso tem}. // {foi agora há pouco|ainda tô usando}. {não deu tempo|já ia tirar}.
insiste {você sabe. o resto da casa pula|eu não quero saber de quem é. quero passar}. // {hoje eu peço. amanhã eu ponho tudo na sua cama|eu não sou empregad[o/a] de ninguém aqui}.
revida {arrumação sua dura uma hora e a cobrança dura o dia|se tudo fica no lugar, ninguém mora aqui}.
# privacidade
cobra {v}, {porta fechada é um recado|eu preciso de um lugar sem ninguém dentro}. // {v}, você sempre aparece quando eu quero sumir.
aceita {entendi. eu espero do lado de fora|eu devia ter batido. eu volto depois}.
nega {eu só ia pegar uma coisa|se eu for esperar a sua porta abrir, eu envelheço}.
insiste {pede. eu alcanço|não é com você. é com ter alguém o tempo todo}.
# mexer nas coisas
cobra {v}, {isso tava dobrado do meu jeito, e agora não tá|sumiu uma coisa minha, e eu lembrei de você}.
aceita {fui eu. tava com pressa e não pensei|peguei, usei e ia devolver melhor do que tava}.
nega {eu peguei emprestado. é diferente|tava em cima da mesa, parecia de todos}.
insiste {emprestado tem pergunta antes|eu tenho pouca coisa. por isso eu conto}.
# comida
cobra {v}, {tinha mais ontem à noite. eu contei|a embalagem tava no seu canto}. // {v}, {eu não vou gritar. só me diz se foi você}. // {v}, {tava guardado|era|tinha ficado} pra todo mundo, e você sabia.
aceita {fui eu. a fome falou mais alto que a vergonha|comi. não consegui dormir de fome}. {tira da minha parte de amanhã|eu saio pra buscar mais}.
nega {eu comi o que me cabia, só que mais cedo|vi a embalagem lá também. não é minha}. // {por que sempre eu? pergunta pros outros|se eu tivesse pegado, eu não tava com essa cara de fome}.
insiste {não é a comida. é a gente não poder confiar no armário|alguém vai ficar sem, e vai ser quem não reclama}. // {você olhou pra baixo agora|então ajuda a descobrir quem foi}.
revida {você conta comida e não conta quem foi buscar|se dividissem direito, ninguém pegava escondido}.
# ajuda
cobra {v}, {eu passei por você três vezes carregando peso|tem hora que ver e não ajudar é pior do que não ver}.
aceita {eu vi e fingi que não. isso foi feio|me dá a metade mais pesada}.
nega {você disse que não precisava|eu também tava no meu limite}.
insiste {eu digo que não precisa e torço pra ninguém acreditar|limite todo mundo tem. o meu só não aparece}.
# janela
cobra {v}, {tá entrando frio, e fui eu que levantei as duas últimas vezes|eu abro pra respirar e você fecha pra dormir. como a gente faz}?
aceita {metade aberta, então. ninguém ganha, ninguém perde|pode deixar. eu ponho mais uma coberta}.
nega {se fechar, isso aqui vira forno|entra bicho se deixar aberta}.
# ciúme
cobra {v}, {você ri diferente quando tá com outra pessoa. eu notei|eu não queria sentir isso, mas senti}.
aceita {eu entendo. no seu lugar eu também ia notar|vem cá. é com você que eu volto}.
nega {eu ri de uma piada. só isso|você tá brigando com uma coisa que não existe}.
insiste {não existe, mas dói igual|eu não quero mandar em você. quero não ficar sem lugar}.
# fofoca|falando pelas costas
cobra {v}, {a minha vida chegou em mim contada por outra pessoa|falaram o meu nome e olharam pra você}.
aceita {fui eu que falei demais. eu conserto com quem ouviu|eu quis parecer interessante às suas custas. desculpa}.
nega {aumentaram. eu disse a metade disso|eu falei bem de você, e a parte boa não chegou}.
insiste {a metade já era minha pra contar|então da próxima fala perto de mim}.
# segredo
cobra {v}, {só você sabia. só você|eu ouvi o meu segredo da boca de outra pessoa}.
aceita {eu quebrei uma coisa que não cola fácil. eu sei|não vou pedir pra você confiar de novo. vou tentar merecer}.
nega {eu achei que já não era segredo|me perguntaram e eu fiquei sem saída}.
insiste {tinha saída: "não sei". duas palavras|eu demorei anos pra contar aquilo pra alguém}.
# bicho
cobra {v}, {tem pelo no meu travesseiro e eu não tenho pelo|o bicho é seu, mas a sujeira é nossa, né}?
aceita {eu limpo antes de você acordar|deixa comigo. hoje ele também toma banho}.
nega {ele fez isso porque ninguém brincou com ele hoje|bicho é bicho. a gente é que tem que ter paciência}.
insiste {eu tenho paciência. não tenho é outro travesseiro|gostar é fácil. limpar é que mostra}.
# banho|água contada
cobra {v}, {eu vi o chão molhado. era a água de beber|a gente combinou: água só pra boca}.
aceita {eu fiquei com vergonha do meu estado e não pensei|hoje eu não bebo. é o certo}.
nega {foi um pano úmido, não foi um banho|ninguém me disse que tava tão pouco}.
insiste {agora você sabe. e agora falta|um pano hoje, um pano amanhã, e acabou}.
# quebrou|desfeito|esconder
cobra {v}, {eu achei os pedaços atrás do móvel|tem uma coisa quebrada aqui e um silêncio esquisito}.
aceita {fui eu. eu juntei os pedaços pra ver se colava|eu ia contar quando você tivesse de bom humor}.
nega {já tava trincado|eu só encostei}.
insiste {coisa quebra. o que não precisa quebrar é a conversa|eu ia rir, se você tivesse me contado na hora}.
# gesto atravessado
cobra {ei|epa}, {v}. {isso foi comigo|que cara foi essa}? // {v}, {eu não merecia isso agora|se tem alguma coisa, fala com a boca}.
aceita {não era com você. é o dia|passei do ponto. desculpa}.
nega {eu só passei|você tá vendo coisa}.
insiste {eu conheço você. isso tinha endereço|ninguém esbarra desse jeito sem querer}.
revida {você me olha torto desde cedo|quem começou com cara feia não fui eu}.
# opinião diferente
cobra {v}, {você não me deixou terminar|eu penso o contrário, e queria poder dizer}. // {v}, {você riu do que eu acredito|aquilo que você disse era sobre gente como eu}.
aceita {fala. agora eu escuto até o fim|eu ataquei você em vez da ideia. foi mal}.
nega {eu falei alto porque eu acredito|não era pra você, era em geral}.
insiste {em geral tem gente dentro. eu, por exemplo|acreditar não te dá o direito de me calar}.
# piada
cobra {v}, {eu ri por educação, mas aquilo doeu|dessa parte de mim eu não rio}.
aceita {eu vi a sua cara e soube na hora. desculpa|risquei essa. não falo mais}.
nega {você ri de coisa pior|se eu soubesse que doía, eu não falava}.
insiste {agora sabe|então pergunta antes de me usar de graça}.
# .
cobra {v}, {tem uma coisa entalada desde aquele dia|a gente pode conversar sem ninguém em volta}? // {v}, {eu fiquei remoendo e não quero mais remoer|você me deixou falando sozinh[o/a] mais cedo}. // {v}, {eu não sei se você percebeu, mas eu fiquei mal|aquilo ficou comigo}.
aceita {eu percebi e fingi que não. isso foi pior|você tem todo o direito}. // {fui injust[o/a] com você|não tenho desculpa boa, então fico com a ruim: eu tava cansad[o/a]}. // {obrigad[o/a] por falar em vez de guardar|eu também não gostei de mim naquela hora}.
nega {a intenção era outra|eu nem lembro de ter dito isso}. // {foi o jeito, não foi a coisa|você ouviu o que quis}. // {hoje não, {v}|isso de novo}?
insiste {intenção eu não escuto. eu escuto o que você diz|esquecer é fácil pra quem falou}. // {eu só preciso que você entenda, nem precisa concordar|não muda de assunto}. // {eu fiquei quiet[o/a] três dias esperando você notar|se fosse o contrário, você já tinha feito um discurso}.
revida {você guarda tudo pra cobrar de uma vez|falou quem nunca pede desculpa}. // {vamos falar das suas, então|quando é comigo, você também não escuta}.
desprezo {tanto faz|pensa o que quiser}. // {boa sorte com isso aí|acabou a minha paciência}. // {eu já ouvi essa história|você gosta é de plateia}.
dor {eu te defendi tanta vez|eu contava com você}. {por isso dói|não esperava}. // {eu preferia que você gritasse|de você eu não sei me proteger}.
repara {para. isso tá virando outra coisa|vamos começar de novo, mais baixo}. // {eu tô errad[o/a] numa parte. deixa eu dizer qual|não quero ganhar essa}. // {respira comigo|eu falei feio. apaga essa última}.
topa {tá. do começo, e sem dedo na cara|vamos. eu também tô cansad[o/a] disso}. // {eu aceito. senta aqui|obrigad[o/a] por parar primeiro}. // {era só isso que eu queria|a gente é melhor do que essa briga}.
recusa {depois que falou tudo, você quer paz|me deixa ter raiva um pouco}. // {ainda não|agora não dá, {v}}. {tá tudo quente|eu não quero fingir}.
sai {eu volto quando a minha voz baixar|vou dar uma volta antes de dizer o que não volta}. // {parou por aqui|deu}. {amanhã a gente fala|hoje não sai nada bom daqui}. // {eu vou respirar em outro lugar|fica você com a razão, que eu fico com a minha paz}.
`;
J.TEXTOS.falas.push(`
# naorua
{se esse objeto falasse|se essa parede falasse}, {ia me dar bronca|pedia folga}.
{eu devia escrever isso|essa ideia era boa}. {já esqueci|onde tem papel}?
{devagar que eu chego|um passo de cada vez}. {ninguém tá cronometrando|chegar já é muito}.
{hoje eu fui bem|hoje não fui tão bem}. {amanhã tem outro|tá valendo}.
{eu falo e eu mesm[o/a] respondo|pergunto pra mim e eu não sei}. {que dupla|que par}.
{o corpo reclama, a cabeça finge que não ouve|as minhas costas têm opinião}. | maduro
{no meu tempo isso era de outro jeito|quantas vezes eu já fiz isso na vida}? {melhor? sei lá. outro|umas dez mil}. | velho
{ainda sei fazer|a mão lembra sozinha}. {quem diria|a cabeça é que esquece}. | velho
{quando eu mandar em mim, vai ser diferente|ninguém me entende. nem eu}. | teen
{eu devia ter respondido outra coisa naquela mensagem|será que ficou estranho o que eu falei}? | teen
{e agora o herói entra na caverna|a missão continua}. {bum|cuidado com a lava}! | crianca
{um, dois, três, já|quem pisar na linha perde}. {perdi|valendo de novo}. | crianca
{eu sou o mais rápido do mundo inteiro|ninguém sabe do meu plano}. {ninguém viu|shhh}. | crianca
{silêncio assim eu até escuto o meu pensamento|quando não tem ninguém, a casa fica maior}. | sozinho casa
{alguém podia aparecer agora|eu ia gostar de uma visita}. {qualquer uma|até a chata}. | sozinho
{que paz|ninguém me chamou há dez minutos}. {não fala alto que acaba|recorde}. | ext-
{com quem eu falo agora|eu preciso contar isso pra alguém}? {a planta serve|vai ficar pra depois}. | ext+
{isso aqui devia ficar três dedos pra lá|agora sim, reto}. {pronto|respirei}. | org+
{tá uma zona, mas é a minha zona|eu acho isso amanhã}. | org-
{e se eu tentasse do outro jeito|como será que isso funciona}? {vai que dá|só vendo}. | curio+
{conta feita, conta refeita|falta pouco pra dar}. {e falta de novo|quase}. | adulto casa
{amanhã eu tenho que acordar cedo|e amanhã começa tudo de novo}. | trabalha noite
{mais um dia sem resposta|alguém vai me chamar}. {vai|calma}. | procura
{o que eu faço com tanta hora|hoje eu não tinha nada marcado}? {nem ontem|que luxo estranho}. | aposentado
{senhor, me dá paciência|obrigad[o/a] por hoje}. {e pressa|já tá bom}. | fe
{tá doendo menos|vai sarar}. {devagar, mas vai|é só não mexer}. | ferido
{esse nariz não para|que moleza no corpo}. {cama, me espera|eu não tenho tempo pra isso}. | doente
{barriga, eu ouvi|eu comeria um boi}. {já vai|e a sobremesa}. | fome
{o olho tá fechando sozinho|eu tô com sono até no cabelo}. | sono
{eu preciso de um banho urgente|esse cheiro sou eu}? {sou|é}. | sujo
{que tédio|já contei as telhas}. {duas vezes|deu número diferente}. | tedio
{que lua|olha quanta estrela}. {ninguém pra eu mostrar|essa é só minha}. | noite fora !chuva
{o vento tá contando alguma coisa|tá ventando pros lados todos}. | vento fora
{essa neblina apagou o mundo|não vejo nem o meu pé}. | neblina
{o mar não cansa|lá vem outra onda}. {eu canso por ele|igualzinha, e outra}. | mar
{o mato conversa de noite|isso foi galho ou foi bicho}? {galho. eu decidi que foi galho|melhor não saber}. | natureza noite
{se eu sair daqui, eu nunca mais reclamo de fila|quando isso acabar, eu quero um banho de duas horas}. | crise
{ninguém vai saber que eu chorei|foi cisco}. {pronto|já passou}. | triste
{hoje eu acordei com sorte|tá tudo tão bom que dá medo}. | feliz
{amanhã eu peço desculpa|eu devia ir lá falar}. {hoje não consigo|já tô indo. mentira}. | culpa
{faz tempo que ninguém me pergunta como eu tô|bem, obrigad[o/a]}. {e eu ia dizer o quê|treinando}. | sozinho
# alto.lembra
{agora me lembrei|do nada, me lembrei} {dcaso}. {vai entender|a cabeça é uma gaveta}.
{ri sozinh[o/a] aqui lembrando|voltou inteira a lembrança} {dcaso}.
{eu devia contar pra alguém|um dia eu escrevo} {ocaso}.
{quem vê não imagina|ninguém aqui sabe} {dcaso}. {melhor assim|ainda}.
{faz tanto tempo|parece que foi ontem}, {ocaso}. | adulto
{se eu pudesse voltar|às vezes eu volto} {ncaso}. {só pra olhar|em pensamento}.
# alto.fato
{e pensar que {fatoeu}|{fatoeu}}. {quem diria|a vida é isso}.
{ainda não acredito que|toda hora eu lembro que} {fatoeu}.
{eu preciso me acostumar|pronto, falei em voz alta}: {fatoeu}.
{o que eu faço com isso agora|e ninguém tocou no assunto}? {fatoeu}.
# alto.gente
{será que {nome} tá bem|o que será que {nome} tá fazendo}? {depois eu passo lá|deve tá bem}.
{{nome} ia gostar disso|preciso mostrar isso pra {nome}}. {quando der|hoje ainda}.
{tenho que falar com {nome}|faz tempo que eu não sento com {nome}}. {de hoje não passa|amanhã, sem falta}.
{engraçado, eu tava pensando em {nome}|{nome} falou uma coisa que ficou}. {coisa boa|ficou mesmo}.
# alto.falta
{{nome} ia saber o que fazer|{nome} teria rido disso}. {eu tento|eu ri por nós dois}.
{ainda separo o lugar de {nome}|quase chamei {nome} agora}. {força do hábito|que saudade}.
{{nome}, você precisava ver isso|eu tô indo bem, {nome}}. {eu acho|juro}.
# corre
{opa, tão me chamando|esqueci uma coisa no fogo}. {a gente continua|guarda o assunto}!
{preciso ir, senão atraso|vou ter que correr}. {não esquece onde a gente parou|depois eu quero o final}.
`);
J.TEXTOS.pauta.push(`
# fato.outro 😮 .4
{sério|é mesmo}? {eu saio um minuto e o mundo anda|e eu aqui, sem saber de nada}.
{olha|vejam só}. {isso eu não tinha no meu bingo|essa eu quero ouvir direito}.
{conta do começo|devagar, que eu quero os detalhes}. {quem viu|e quem tava lá}? ~quem
{depois disso, o que mais falta acontecer|e a semana nem acabou}.
{hm|poxa}. {eu ainda não sei o que achar|deixa eu digerir}.
{isso muda alguma coisa pra gente|e como fica agora}? ~achou
# fato.outrosegue 🤷 .4
{agora é esperar|o tempo conta o resto}. {a gente fica de olho|eu te aviso se souber de mais}.
{eu fiquei parad[o/a] na hora|na hora eu nem reagi}. {só depois caiu a ficha|ainda tô processando}.
{cada um conta de um jeito|eu só sei a minha metade}. {a sua deve ser melhor|a verdade tá no meio}.
{eu não sei se rio ou se me preocupo|metade de mim achou graça}. {a outra tá pensando|e a outra não}.
{vai ter consequência|isso não acaba aqui}. {anota|sempre tem o dia seguinte}.
# conto.outro 🙂 .8
{coisas da vida|acontece até nas melhores casas}. {e agora eu tenho o que contar|pelo menos rendeu história}.
{eu achei que ninguém tinha visto|na hora foi estranho}. {hoje eu já rio|agora tá mais leve}.
{não sei por que eu te contei|precisava falar com alguém}. {obrigad[o/a] por ouvir|pronto, dividi}.
{dia sim, dia não acontece uma dessas|comigo é sempre assim}. {já me acostumei|podia ser pior}.
# corpo.oferta.molhado 👕 1.1
{você tá pingando|tá fazendo poça}. {troca essa roupa antes que esfrie|vem se secar}.
{pega uma toalha, corre|assim você adoece}. {eu fico de olho aqui|depois você me conta}.
{olha o estado de você|foi um mergulho}? {roupa seca, já|vai lá, sem conversa}.
`);
})(MLS);
