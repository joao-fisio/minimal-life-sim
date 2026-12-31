(function (J) {
'use strict';
J.TEXTOS.roteiros = J.TEXTOS.roteiros || [];
J.TEXTOS.roteiros.push(`
## laco |
# aprender com quem sabe :🎓 | k=mestre.0 quer:quer
a eu vi você tentando. posso te mostrar um jeito?
b+ pode. eu já tava quase desistindo.
b- não precisa. eu gosto de errar sozinh[o/a].
a+ então olha a minha mão. devagar. depois você faz o seu.
b+ de novo. mais uma vez.
a- tá certo. se mudar de ideia, eu tô por aqui.
# o que você já aprendeu :🎓 | k=mestre.1 quer:quer
a faz você hoje. eu só olho.
b+ e se eu estragar?
b- hoje não. eu não tô com cabeça pra ser corrigid[o/a].
a+ estraga. eu estraguei muito antes de saber.
b+ ó. ficou torto, mas ficou de pé.
a+ ficou bom. eu não tô falando por educação.
a- justo. eu aperto demais às vezes.
# quando o aluno passa o mestre :🎓 | k=mestre.2 quer:quer
a eu tenho que te falar uma coisa. você já faz isso melhor do que eu.
b+ para. eu só repito o que você me ensinou.
b- eu sei. faz tempo que eu sei.
a+ não repete, não. tem um jeito aí que é seu.
b+ então o mérito é dos dois.
a- olha só. e nem agradeceu.
b- obrigad[o/a]. sério. sem você eu não tinha começado.
# um favor grande :🤝 | k=favor.0 quer:quer
a você tem um minuto? eu preciso pedir uma coisa e tô com vergonha.
b+ fala. vergonha a gente resolve depois.
b- depende da coisa.
a+ me cobre hoje? eu não dou conta de tudo.
b+ cubro. vai descansar.
a- deixa. eu dou um jeito.
b- não falei que não. falei que depende.
# o favor que ficou :🤝 | k=favor.1 quer:quer
a lembra que eu te cobri naquele dia? hoje eu que preciso.
b+ nem precisava lembrar. o que é?
b- logo hoje?
a+ só fica no meu lugar um pouco.
b+ fico. a gente tá quite, e mesmo que não estivesse.
a- é. logo hoje. favor não escolhe dia.
b- desculpa. hoje eu não consigo mesmo.
# quem é melhor :🔥 | k=rival.0 quer:corajoso
a você acha mesmo que faz isso melhor do que eu?
b+ acho. e você também acha, senão não perguntava.
b- eu não tô competindo com ninguém.
a+ então vamos ver. você e eu.
b+ fechado. sem desculpa depois.
a- tá. mas eu tô.
# a revanche :🔥 | k=rival.1 quer:sorte
a e aí, já engoliu a última?
b+ já. e treinei. pode vir.
b- aquilo foi sorte sua e você sabe.
a+ eu gosto disso, sabia? você me obriga a melhorar.
b+ não espalha, mas você também me obriga.
a- sorte tem quem treina.
b- continua falando. eu tô anotando.
# o respeito de quem disputa :🤝 | k=rival.2 quer:quer
a posso falar uma coisa sem você usar contra mim?
b+ pode. hoje eu tô de folga.
b- não prometo nada.
a+ se fosse pra escolher alguém do meu lado, era você.
b+ eu também. que coisa horrível de admitir.
a- então esquece. você ia estragar.
# a distância que cresceu :🍂 | k=longe.0 quer:conta
a a gente não conversa direito faz um tempo, né?
b+ eu reparei. achei que era coisa minha.
b- a gente tá conversando agora.
a+ o que aconteceu com a gente?
b+ nada. foi isso. não aconteceu nada, um dia atrás do outro.
a+ então vamos fazer acontecer alguma coisa.
a- não é disso que eu tô falando.
b- eu sei. eu só não sei o que dizer.
# de volta :🍂 | k=longe.1 quer:quer
a senti falta disso aqui. de falar besteira com você.
b+ eu também. a gente devia ter marcado antes.
b- dá pra ver que você tá se esforçando.
a+ não vamos sumir de novo.
b+ combinado. se eu sumir, me puxa pela orelha.
a- tô mesmo. e você podia ajudar.
# quem carrega a casa :🧺 | k=carga.0 quer:quer
a posso te mostrar uma conta? eu limpei, lavei e cozinhei. você sabe quantas vezes?
b+ não sei. e isso já responde, né.
b- você nunca pediu ajuda.
a+ responde. eu não quero ajuda. eu quero que seja nosso.
b+ tá certo. a partir de hoje, me diz qual parte fica comigo.
a- pedir também é trabalho. ficar vendo o que falta também é.
b- eu nunca tinha pensado assim. e não gostei de ouvir.
# o combinado da casa :🧺 | k=carga.1 quer:quer
a você viu que eu reparei, né?
b+ viu o quê? a pia? eu disse que era minha.
b- eu esqueci esses dias. eu sei. não precisa falar.
a+ vi. e dormi melhor. não é pela louça.
b+ eu demorei a entender que não era pela louça.
a- eu preciso falar, sim. porque se eu paro de falar, eu paro de tentar.
b- amanhã. sem você lembrar.
# me sentir de fora :🫥 | k=ciumeamigo.0 quer:conta
a você e {x} andam grudados, né?
b+ andamos. você tá sentindo falta?
b- a gente conversa. tem problema?
a+ tô. parece bobo falar isso com essa idade.
b+ não é bobo. eu que devia ter te chamado.
a- problema não. só reparei.
b- então pronto.
# três em vez de dois :🫂 | k=ciumeamigo.1 quer:quer
a eu passei um tempo com {x}. não é que é legal?
b+ eu te falei! vocês têm o mesmo mau humor de manhã.
b- cuidado pra não gostar mais dele do que de mim, hein.
a+ eu tava com medo de sobrar. não sobrei.
b+ aqui ninguém sobra.
a- impossível. mas foi por pouco.
# o nosso costume :☕ | k=ritual.0 quer:animado
a você reparou que a gente sempre acaba aqui na mesma hora?
b+ reparei. eu já venho contando com isso.
b- coincidência.
a+ então agora é oficial. é o nosso horário.
b+ não falta, hein. eu guardo lugar.
a- coincidência todo dia tem outro nome.
# a falta no nosso horário :☕ | k=ritual.1 quer:quer
a ontem você não veio. eu fiquei olhando a cadeira.
b+ eu sei. eu pensei em você na hora.
b- eu não sabia que era obrigação.
a+ não é cobrança. é que ficou sem graça.
b+ hoje eu vim mais cedo pra compensar.
a- não é. por isso mesmo que era bom.
# fazer igual a você :🪞 | k=espelho.0 quer:quer
a não ri. eu comecei a fazer igual você faz.
b+ jura? logo eu?
b- eu percebi. é meio estranho se ver em outra pessoa.
a+ logo você. você faz parecer fácil.
b+ não é fácil. mas obrigad[o/a]. ninguém nunca me copiou por gosto.
a- estranho ruim ou estranho bom?
b- estranho. deixa eu me acostumar.
# achar o próprio jeito :🪞 | k=espelho.1 quer:quer
a eu parei de fazer do seu jeito.
b+ eu vi. o seu é melhor pra você.
b- ah. cansou de mim?
a+ eu precisei do seu pra achar o meu.
b+ então serviu pra alguma coisa. fico feliz.
a- não. é que agora eu sei o que é meu.
# defender você :🛡️ | k=defesa.0 quer:quer
a eu ouvi como {x} falou com você. isso não tá certo.
b+ obrigad[o/a]. eu achei que tava exagerando.
b- deixa quieto. eu sei me defender.
a+ não tava. quer que eu fale com {x}?
b+ quero que você fique perto quando eu falar.
a- eu sei que sabe. só não precisa ser sozinh<o/a>.
b- se piorar, eu te chamo. prometo.
# quem ficou do meu lado :🛡️ | k=defesa.1 quer:quer
a eu nunca te agradeci direito por aquele dia com {x}.
b+ não precisa. você faria o mesmo.
b- eu nem fiz nada.
a+ eu quero acreditar que faria. mas quem fez foi você.
a- fez. você ficou. quase ninguém fica.
b- então da próxima eu fico também.
# a gente pensa muito diferente :⚖️ | k=oposto.0 quer:dela
a eu fico pensando em como você consegue achar aquilo normal.
b+ e eu fico pensando em como você não acha.
b- a gente vai mesmo entrar nesse assunto de novo?
a+ me explica. sem querer me convencer. só explica.
b+ eu cresci vendo o contrário dar errado. é isso.
a- vai. porque eu ainda não entendi.
b- então senta, porque é comprido.
# o meio do caminho :⚖️ | k=oposto.1 quer:quer
a pensei no que você disse. continuo não concordando.
b+ eu também não mudei. mas entendi de onde vem o seu.
b- eu já imaginava.
a+ engraçado. eu durmo tranquil[o/a] sabendo que você pensa diferente e não me odeia.
b+ dá trabalho te odiar. você traz café.
a- mas parei de achar que você é burr<o/a>.
b- uau. que avanço.
# no meu tempo :📻 | k=geracao.0 quer:quer
a no meu tempo a gente fazia isso de outro jeito, sabia?
b+ sei. me conta como era?
b- no seu tempo não tinha nem isso.
a+ era devagar. a gente esperava a coisa ficar pronta.
b+ eu acho que não sei esperar. ninguém me ensinou.
a- tinha outra coisa. tinha gente na calçada.
b- hoje tem também. só que ninguém olha.
# uma troca justa :📱 | k=geracao.1 quer:animado
a me ensina a mexer nisso aqui e eu te ensino a fazer pão.
b+ fechado. mas não pode apertar com força, tá?
b- de novo? eu ensinei ontem.
a+ eu aperto como eu amasso massa. é o costume.
b+ então primeiro o pão. eu preciso ver isso.
a- ontem você fez. eu quero que você ensine.
b- é. tem diferença mesmo. desculpa.
# o que cansa em cuidar :🩹 | k=cuidar.0 quer:quer
a eu amo cuidar de {x}. e tô exaust[o/a]. as duas coisas.
b+ pode ser as duas. senta. eu fico no seu lugar um pouco.
b- você devia ter falado antes.
a+ eu tenho medo de sair de perto e acontecer alguma coisa.
b+ se acontecer, eu te chamo. dorme.
a- eu falei. de outros jeitos. ninguém leu.
b- tá. agora eu li.
# dividir o cuidado :🩹 | k=cuidar.1 quer:quer
a dormi seis horas seguidas. seis!
b+ dá pra ver no seu rosto. amanhã eu fico de novo.
b- que bom. hoje foi pesado aqui.
a+ eu achava que pedir ajuda era falhar.
b+ falhar é cair as duas pessoas.
a- agora você sabe como é. obrigad[o/a] por ficar.
# um dinheiro emprestado :💵 | k=emprestimo.0 quer:quer
a é chato pedir isso. você me empresta um dinheiro? pago até a semana que vem.
b+ empresto. não precisa explicar.
b- eu não posso agora. e não gosto de misturar as coisas.
a+ eu vou explicar mesmo assim, pra eu dormir em paz.
b+ explica pagando. brincadeira. fica tranquil<o/a>.
a- entendo. melhor um não do que cara feia depois.
# a dívida :💵 | k=emprestimo.1 quer:quer
a eu não esqueci do seu dinheiro. tá aqui. certinho.
b+ eu nem tava contando os dias.
b- achei que eu ia ter que cobrar.
a+ eu tava. obrigad[o/a] por não perguntar.
a- eu sei que demorou. pode ficar brav<o/a>, você tem razão.
b- já passou. só não some da próxima.
# mostrar como funciona aqui :🗺️ | k=novato.0 quer:animado
a você ainda tá perdid<o/a> aqui, né? vem, eu te mostro.
b+ tô. eu fico com medo de sentar no lugar de alguém.
b- eu me viro. obrigad[o/a].
a+ todo mundo senta onde quer e reclama depois. é assim.
b+ então eu já posso reclamar?
a- tá bom. mas o copo azul é de alguém. só isso.
# já ser daqui :🏠 | k=novato.1 quer:quer
a hoje alguém perguntou uma coisa e você respondeu antes de mim.
b+ nossa. eu nem percebi.
b- eu ainda me sinto visita.
a+ pronto. já é daqui.
b+ obrigad[o/a] por ter me mostrado o copo azul.
a- visita não lava louça. e você lavou.
# a gente virou rotina :🛏️ | k=casalmorno.0 quer:conta
a você tá feliz com a gente? sem resposta pronta.
b+ eu tô com você. mas sinto falta de você. faz sentido?
b- por que essa pergunta agora?
a+ faz. eu também sinto. e tô do seu lado todo dia.
b+ a gente fala de conta, de comida, de horário. e só.
a+ então hoje não pode falar de nada disso.
a- porque faz tempo que ninguém pergunta.
b- deixa eu pensar. não é um não. é um deixa eu pensar.
# só nós dois :🌹 | k=casalmorno.1 quer:animado
a hoje eu reservei a noite. sem ninguém. sem assunto de casa.
b+ eu vou até trocar de roupa.
b- eu tô mort[o/a] de cansaço, amor.
a+ não precisa. mas eu quero ver.
b+ então finge que não me conhece quando eu chegar.
a- então a gente cansa junto. eu levo o cobertor.
b- você existe mesmo?
# o que cada um quer da vida :🧭 | k=casalfuturo.0 quer:concorda
a onde você se vê daqui a uns anos? comigo aí dentro da resposta.
b+ num lugar menor. com mais janela. e com você reclamando do vento.
b- eu tenho medo dessa pergunta.
a+ eu aceito o vento. e uma mesa grande.
b+ mesa grande. fechado.
a- eu também. por isso perguntei junto com você.
b- eu quero coisas que talvez você não queira.
a- então a gente precisa falar delas. não hoje. mas logo.
# voltar ao assunto difícil :🧭 | k=casalfuturo.1 quer:quer
a pensei naquilo que a gente não terminou de falar.
b+ eu também. e eu cedo num ponto se você ceder em outro.
b- ainda não mudei de ideia.
a+ eu ia dizer a mesma coisa. que raiva.
b+ olha a gente, resolvendo coisa de gente grande.
a- eu sei. e eu não quero te convencer. quero saber o que a gente faz com isso.
b- a gente continua. e fala de novo quando doer menos.
# gostar de quem não gosta igual :💔 | k=naogosta.0 quer:conta
a eu vou falar uma vez só, pra não ficar guardado. eu gosto de você. de outro jeito.
b+ eu já desconfiava. e eu não sinto igual. mas não quero te perder.
b- eu não sei o que dizer.
a+ eu sabia. eu só precisava parar de imaginar.
b+ você foi corajos<o/a>. eu tô falando sério.
a- não precisa dizer nada. só não fica estranh<o/a> comigo.
# continuar amigo :🌿 | k=naogosta.1 quer:quer
a tô melhor, viu. já consigo te ouvir falar sem doer.
b+ eu fiquei com medo de você sumir.
b- eu não sei bem como agir com você agora.
a+ eu sumi um pouquinho. por dentro. já voltei.
b+ que bom. ninguém ri das minhas piadas do jeito que você ri.
a- age igual. é disso que eu preciso.
# rir de novo :🕊️ | k=depois.0 quer:conta
a hoje você riu. fazia tempo.
b+ eu ri e na mesma hora me senti mal.
b- eu não percebi.
a+ rir não é esquecer.
b+ às vezes parece. parece que eu tô deixando pra trás.
a+ você tá levando junto. só que andando.
a- eu percebi. fiquei quiet[o/a] pra não espantar.
# falar de quem se foi :🕊️ | k=depois.1 quer:quer
a me conta uma história boa de quem você perdeu. uma engraçada.
b+ você quer mesmo ouvir? todo mundo muda de assunto.
b- hoje não. mas obrigad[o/a] por perguntar.
a+ quero. eu tenho tempo.
b+ então senta, porque essa tem até bicho no meio.
a- quando quiser. a história não vence.
# o que andam dizendo :👂 | k=boato.0 quer:quer
a eu ouvi uma coisa de você e preferi vir perguntar.
b+ obrigad[o/a] por perguntar. o que foi?
b- e você acreditou?
a+ que você tinha falado de mim pelas costas.
b+ não falei. falei de cansaço, e alguém pôs o seu nome.
a- se eu tivesse acreditado, não tinha vindo.
b- então olha pra mim. não é verdade.
# de onde veio o boato :👂 | k=boato.1 quer:sorte
a descobri de onde saiu aquela história.
b+ deixa eu adivinhar. ninguém inventou, foi mudando no caminho.
b- eu não quero saber quem foi.
a+ isso. cada um pôs um pedacinho.
b+ que perigo a gente é quando tá sem assunto.
a- melhor assim. só queria que você soubesse que acabou.
# pôr panos quentes :🕊️ | k=ponte.0 quer:quer
a você e {x} vão ficar nessa até quando?
b+ eu nem lembro direito como começou.
b- até {x} vir falar comigo.
a+ então metade já passou. quer que eu chame {x}?
b+ chama. mas fica por perto.
a- {x} tá dizendo a mesma coisa. uma das duas pessoas vai ter que andar.
b- eu ando meio passo. é o que eu tenho.
# quem manda e por quê :📣 | k=poder.0 quer:quer
a posso te falar uma coisa como quem gosta de você? você decide tudo sem perguntar.
b+ eu achei que era isso que esperavam de mim.
b- alguém precisa decidir.
a+ esperam que você decida depois de ouvir.
b+ tá. da próxima eu pergunto. me cobra.
a- precisa. mas hoje ninguém concorda, só obedece. não é a mesma coisa.
b- você tá me chamando de quê, exatamente?
a- de alguém que ainda dá tempo de ouvir.
# decidir junto :📣 | k=poder.1 quer:quer
a você perguntou antes de decidir. eu vi.
b+ foi mais demorado. e saiu melhor.
b- e não adiantou nada, cada um quis uma coisa.
a+ é sempre mais demorado. a pressa cobra depois.
a- adiantou. ninguém saiu dizendo que não foi ouvido.
b- é. isso é verdade.
# mais liberdade :🚪 | k=redea.0 quer:quer
a eu não sou mais criança. queria que você confiasse em mim.
b+ confio em você. não confio no resto do mundo.
b- quando você mostrar que dá, a gente conversa.
a+ então me deixa mostrar. uma vez. se eu falhar, eu mesm[o/a] falo.
b+ uma vez. e você me avisa quando chegar.
a- como é que eu mostro se você não deixa?
b- essa foi boa. deixa eu pensar.
# a confiança que cresce :🚪 | k=redea.1 quer:quer
a eu avisei quando cheguei. viu?
b+ vi. e fiquei olhando a mensagem um tempão.
b- avisou tarde.
a+ você ficou acordad<o/a>, né?
b+ fiquei. isso não passa. mas eu fiquei menos preocupad[o/a].
a- avisei. antes eu nem avisava.
b- é verdade. tá. ponto pra você.
# quem é o preferido :👫 | k=irmaos.0 quer:conta
a você sabe que sempre foi <o preferido/a preferida>, né?
b+ eu achava que era você.
b- lá vem você com isso.
a+ eu?! eu passei a vida tentando ser igual a você.
b+ e eu tentando ter a sua coragem. que desperdício.
a- lá venho. porque ninguém nunca respondeu.
b- não tinha preferido. tinha quem dava mais trabalho.
# do mesmo lado :👫 | k=irmaos.1 quer:quer
a se um dia apertar, você sabe que é pra mim que você liga, né?
b+ sei. você é a primeira pessoa. sempre foi.
b- eu ligo pra quem atende.
a+ e você é a minha. só não conta pra ninguém.
a- injusto. eu atendo. eu só demoro.
# o que ainda dói :🩹 | k=perdao.0 quer:quer
a faz tempo, eu sei. mas aquilo que você fez ainda dói quando eu lembro.
b+ eu sei. eu também lembro. e não me orgulho.
b- de novo isso?
a+ eu não quero brigar. queria que você soubesse que ficou.
b+ desculpa. dessa vez sem mas nenhum.
a- de novo. porque da outra vez você não ouviu.
b- tá. fala. agora eu tô ouvindo.
# soltar a mágoa :🩹 | k=perdao.1 quer:quer
a eu acordei hoje e percebi que não tava mais com raiva de você.
b+ assim, do nada?
b- que bom pra você.
a+ do nada, não. deu um trabalhão.
b+ obrigad[o/a] pelo trabalhão.
a- é pra mim mesm[o/a]. mas achei que você ia querer saber.
b- queria. eu só não sabia como dizer.
# contar com você no trabalho :🧰 | k=parceria.0 quer:animado
a a gente trabalha bem junto. já reparou?
b+ já. a gente nem precisa falar.
b- quando você não muda tudo no meio, sim.
a+ e se a gente fizesse uma coisa nossa? pequena. pra começar.
b+ tô dentro. antes de você se arrepender.
a- eu mudo porque melhora.
b- às vezes. às vezes só muda.
# o plano a dois :🧰 | k=parceria.1 quer:quer
a então, aquele nosso plano. tá andando ou foi só conversa?
b+ tá andando. fiz a minha parte ontem à noite.
b- foi conversa. a semana me engoliu.
a+ eu fiz a minha hoje cedo. olha a gente.
a- me engoliu também. mas eu não queria que virasse só conversa.
b- então marca um dia. dia marcado eu respeito.
# você não é obrigado :🙅 | k=limite.0 quer:quer
a eu reparei que você diz sim pra todo mundo.
b+ é mais fácil do que explicar o não.
b- é o meu jeito. qual o problema?
a+ e quem diz sim pra você?
b+ ai. essa doeu.
a- nenhum. só queria saber se você gosta ou se tem medo.
b- não sei. nunca me perguntaram.
# o primeiro não :🙅 | k=limite.1 quer:conta
a me contaram que você disse não hoje. é verdade?
b+ é. minhas mãos tremeram. e o mundo não acabou.
b- disse. e tô me sentindo péssim[o/a].
a+ eu tô orgulhos[o/a] de você.
b+ amanhã eu digo outro. pra treinar.
a- passa. na terceira vez já não treme.
b- você jura?
`);
})(MLS);
