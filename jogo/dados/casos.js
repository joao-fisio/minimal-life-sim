(function (J) {
'use strict';
Object.assign(J.TEXTOS.listas, {
  parente: 'minha tia; meu tio; minha avó; meu avô; meu primo; minha prima; minha madrinha; meu padrinho; minha irmã mais velha; meu irmão mais velho',
  cidade: 'Pedra Miúda; Santa Rita do Vau; Barro Alto; Três Coqueiros; Ponte Velha; Lagoa Mansa; Serra do Meio; Porto das Canoas; Campo Largo de Baixo; Morro do Sino; Vila Aurora; Água Santa',
  vizinho: 'a dona Zuleica; o seu Anacleto; a dona Iracema; o seu Valdemar; a dona Neusa; o seu Olímpio; a dona Cotinha; o seu Durval',
  colega: 'o Betão; a Marlene; o Juninho; a Rosa; o Carlão; a Sílvia; o Nando; a Glorinha; o Tonho; a Vera',
  bicho: 'um cachorro caramelo; uma cabra; um ganso; um papagaio; um gato de três patas; uma galinha; um jumento',
  festa: 'um casamento; um batizado; uma formatura; um aniversário de quinze anos; uma festa junina; umas bodas de ouro',
  comidafesta: 'o bolo; a maionese; o pernil; a bandeja de brigadeiro; o ponche; a torta fria',
  admiro: 'a sua paciência; o seu jeito de escutar; como você não desiste; essa sua calma; a sua coragem; que você fala o que pensa; que você cuida de todo mundo; o seu humor',
  sonhok: 'astronauta; quem dirige trem; veterinária de dinossauro; cientista; quem inventa sorvete; jogadora de futebol; quem apaga incêndio; mágico; capitã de navio',
});
J.TEXTOS.casos = `
=riso adulto :: a história do tombo na festa
teve {@festa} na família e me pediram uma coisa só: levar {@comidafesta}. // eu tropecei no {tapete|cachorro|fio do som} bem na entrada, na frente de {oitenta|cento e vinte|duzentas} pessoas. // {aterrissou no colo da sogra|voou em câmera lenta até a noiva|sobrou uma fatia, e eu servi com dignidade}. até hoje me chamam de {Entrega Rápida|Pé de Valsa|Terremoto}.
=riso :: a vez em que acordou na cidade errada
eu dormi no {ônibus|trem} e acordei em {@cidade}. // eu não conhecia ninguém, tinha {três moedas|meia garrafa d'água|um guarda-chuva quebrado} e já era noite. // uma senhora me deu {sopa|café com bolo|um colchão na varanda} e perguntou se eu era da família. eu disse que era. fiquei pro {almoço de domingo|aniversário do neto|enterro do tio}.
=riso adulto :: a entrevista de emprego
fui numa entrevista e chamaram "o próximo". eu entrei. // respondi tudo, falei até dos meus defeitos, foi a melhor conversa da minha vida. // era {uma consulta com nutricionista|a sala de adoção de cachorro|um teste pra coral}. saí de lá com {uma dieta|um vira-lata|vaga de contralto}.
=riso :: a história do bicho que veio só por uma noite
quando eu era criança, {@parente} apareceu em casa com {um ganso|uma cabra|um papagaio|um gato de três patas|um jumento}. // disse que era só por uma noite. o bicho {dormiu na minha cama|comeu a cortina|aprendeu a abrir a geladeira}. // ficou {nove|onze|quatorze} anos. e tinha mais moral que eu dentro de casa.
=riso :: o tombo com estilo
eu tava andando com muito estilo, porque tinha gente me olhando. // aí a {calçada|escada|beira do lago} resolveu acabar antes de mim. // levantei, dei uma corridinha pra disfarçar e {caí de novo|bati num poste|acenei como se fosse combinado}.
=riso maduro :: o casamento em que ninguém conhecia os noivos
entrei num casamento por engano. a festa certa era do lado. // quando eu percebi, já tinha {dançado com a avó da noiva|feito um brinde|aparecido em doze fotos}. // eles me mandaram cartão de Natal por {três|cinco|sete} anos.
=riso papel:cozinha :: o dia do sal
eu troquei o sal pelo açúcar num almoço de {quarenta|sessenta|cem} pessoas. // ninguém falava nada. só mastigavam devagar, me olhando. // no fim, um senhor levantou e pediu {a receita|a conta e um copo d'água|repetição}. virou prato fixo.
=riso papel:ensino :: a pergunta do aluno
um aluno levantou a mão, sério, no meio da prova. // perguntou se {peixe tem sede|o passado tem fim|sombra pesa}. a sala inteira parou de fazer a prova pra discutir. // eu anulei a prova. foi a melhor aula que eu já dei.
=riso papel:transporte :: a passageira do banco de trás
uma vez eu dirigi {quarenta minutos|uma hora} achando que tava sozinh[o/a]. // cantei, reclamei do chefe, chorei um pouco. // uma voz atrás falou: "no próximo você entra à direita, meu bem". quase bati.
=riso papel:salao :: o cabelo colorido da noiva
uma noiva pediu "só um reflexo". // quando eu tirei a toalha, tava {verde|laranja}. faltavam três horas. // ela olhou, respirou e mandou {pintar as flores da mesma cor|chamar as madrinhas pra pintarem também}. foi o casamento mais bonito que eu vi.
=riso papel:entregas :: a entrega do envelope
me mandaram entregar um envelope urgente, correndo, na chuva. // atravessei a cidade, cheguei encharcad[o/a]. a pessoa abriu e era {um cartão escrito "oi"|a lista do mercado|o endereço de onde eu tinha saído}. // eu ri tanto que me deram almoço.
=riso papel:tecnologia :: o dia em que tudo parou
apaguei um arquivo. um só. pequenininho. // aí o prédio inteiro levantou a cabeça ao mesmo tempo. {quatro|sete} andares. // o arquivo se chamava "não apagar". até hoje tem uma placa lá com a data.
=riso hist:palco :: o show da calça rasgada
primeira vez num palco grande, e a minha calça rasgou na segunda música. de ponta a ponta. // eu tinha {quarenta|cinquenta} minutos de show pela frente. // cantei tudo de frente pro público, feito caranguejo. no jornal saiu que eu tinha "presença de palco".
=riso h:ronca :: a noite do acampamento
fui acampar com {sete|oito} amigos, todo mundo junto na mesma barraca. // de manhã eu acordei sozinh[o/a]. eles tinham {me arrastado, com colchão e tudo, pra beira do rio|mudado a barraca de lugar}. // deixaram um bilhete: "é por amor".
=riso mania:apelido :: o apelido que pegou
eu pus apelido num professor. baixinho, só pro colega do lado. // em uma semana a escola inteira usava. em um mês, a mulher dele. // encontrei com ele {vinte|dez} anos depois e ele se apresentou pelo apelido.
=riso sonho:danca :: a aula de dança
entrei numa aula de dança pra {conhecer gente|perder a vergonha|agradar uma pessoa}. // o professor me olhou e falou: "você sente a música... de um jeito que ela não sabia". // fiquei na última fila por {seis meses|um ano}. fui a pessoa mais aplaudida no encerramento, por pena.
=medo :: a noite do barulho
eu tava sozinh[o/a] em casa, {na serra|num sítio|no fim de uma rua sem saída}, e ouvi {passos no telhado|alguém girando a maçaneta|uma respiração do lado da cama}. // apaguei a luz e fiquei sem respirar. contei até {duzentos|quinhentos}. parava quando eu me mexia. // de manhã tinha {marca de pé descalço na varanda|a porta aberta e nada faltando|uma cadeira virada pra minha janela}. nunca soube.
=medo :: a luz na estrada
eu vinha de {@cidade}, de noite, e apareceu uma luz no meio da estrada. // eu piscava o farol, ela piscava de volta. eu parei, ela parou. // {na curva seguinte a ponte tinha caído|quando amanheceu, não tinha estrada nenhuma daquele lado|um senhor me disse que ela aparece desde o tempo do avô dele}. quem quiser explica. eu agradeço e pronto.
=medo hist:acidente :: o acidente
eu lembro do silêncio logo depois. mais do que da batida. // eu mexi um dedo, depois o outro, e fui contando. {um estranho|uma enfermeira de folga|um rapaz de bicicleta} segurou a minha mão até a ajuda chegar. // nunca soube o nome. eu ainda procuro aquele rosto na rua.
=medo hist:mar :: a noite do temporal no mar
teve uma noite em que a onda era mais alta que a cabine. // ninguém gritava. é isso que assusta: ficou todo mundo quieto, trabalhando. {eu amarrei a corda na cintura|eu prometi coisa que nem lembro} e esperei. // quando o sol saiu, o mar tava liso, como se nada tivesse acontecido. eu fiquei com raiva dele.
=medo papel:resgate :: o prédio da fumaça
entramos num prédio que já não dava pra ver a própria mão. // eu ouvi uma batidinha. fraca. três vezes. a ordem era sair. // eu contei mais dez passos. tinha {duas pessoas e um cachorro|um senhor sentado, esperando com calma}. o teto desceu {um minuto|menos de um minuto} depois.
=medo papel:seguranca :: a ronda da madrugada
na ronda das três eu ouvia um piano. num prédio sem piano. // fiz o relatório {quatro|seis} noites. ninguém acreditou, até o chefe ficar comigo. // ele ouviu, anotou "piano, 3h10" e pediu transferência na segunda.
=medo medo:escuro :: a brincadeira que deixou o medo do escuro
quando eu tinha {seis|sete|oito} anos fiquei fechad[o/a] num {porão|armário|depósito} por brincadeira. // esqueceram. foram só {duas|três} horas, me disseram. pra mim foi um inverno. // por isso eu nunca apago a luz sem avisar quem tá perto.
=medo medo:trovao :: o raio na árvore
caiu um raio na árvore da minha casa. eu tava a {dez|vinte} passos. // o mundo ficou branco, e depois ficou sem som. // eu fiquei com um assobio no ouvido por uma semana. toda vez que troveja, ele volta um pouquinho.
=dor hist:perdeu :: a última conversa por telefone
a última vez que a gente se falou foi por telefone, e eu tava com pressa. // eu disse "depois eu te ligo". // não deu tempo do depois. por isso eu atendo todo mundo agora. qualquer um, qualquer hora.
=dor hist:separacao :: as duas escovas de dente
no dia em que a gente se separou, ninguém gritou. a gente dividiu os livros. // o que me quebrou foi a escova de dente. só uma no copo. // fiquei {uma hora|a tarde inteira} sentad[o/a] no chão do banheiro. depois levantei e comprei outra, só pra fazer companhia.
=dor hist:fome :: o prato vazio
teve um tempo em que lá em casa o almoço era {água com farinha|café ralo|sopa de osso, o mesmo osso}. // minha mãe dizia que já tinha comido. eu acreditei por anos. // quando eu entendi, já era adult[o/a]. hoje eu não consigo ver prato com resto sem sentir um aperto.
=dor hist:migrou :: a primeira noite longe
cheguei numa cidade enorme com {uma mala e um papel|uma sacola e um telefone que não atendia}. // sentei na rodoviária e fingi que esperava alguém, pra ninguém perceber. // esperei {até amanhecer|dois dias}. ninguém vinha mesmo. aí eu levantei e comecei.
=dor hist:afastou :: a cadeira que ficou
eu não vejo a minha família faz {seis|nove|doze} anos. // foi por uma coisa que hoje caberia numa frase. só que ninguém disse a frase. // todo Natal eu escrevo uma mensagem inteira. e apago.
=dor hist:falencia :: o último dia da loja
eu tinha uma loja. pequena, mas era minha. meu nome na placa. // no último dia eu varri o chão, como se fosse abrir no dia seguinte. // {um freguês|uma menina} bateu na porta e pediu {um caderno|um pão}. eu dei. foi a última venda, e foi de graça.
=dor hist:doenca :: o ano do hospital
eu passei quase um ano entrando e saindo de hospital. // a gente aprende o nome de todo mundo do turno da noite. e aprende quem não volta. // quando me deram alta, tocaram um sininho. eu nunca mais reclamei de fila.
=dor hist:abrigo :: o abrigo
eu já morei num abrigo. {oito|quatorze} camas no mesmo quarto. // o mais difícil não era o barulho. era guardar as coisas: tudo o que eu tinha cabia embaixo do travesseiro. // até hoje eu durmo com uma mão ali.
=dor hist:paisSeparados :: as duas casas
quando meus pais se separaram, eu ganhei duas casas e nenhuma chave. // eu ficava ouvindo quem ia me levar pra onde. // o que eu queria mesmo era que alguém perguntasse.
=dor coracao:viuvez :: o lado da cama
eu ainda durmo só do meu lado da cama. // no começo eu deixava o rádio ligado, baixinho, pra fingir que tinha conversa. // outro dia eu acordei no meio dela. chorei. mas foi um choro diferente.
=dor coracao:saudade :: a carta que não foi
eu escrevi uma carta pra uma pessoa e deixei no bolso por {um mês|dois anos}. // no dia em que resolvi entregar, vi ela rindo, do outro lado da rua, com alguém. // tava tão feliz que eu só atravessei e desejei bom dia.
=raiva hist:golpe :: o golpe
eu fui sóci[o/a] de uma pessoa que comia na minha mesa. // um dia eu fui no banco e o {gerente|caixa} não conseguia me olhar. tava zerado. // o pior nem foi o dinheiro. foi ficar repassando os almoços, procurando onde eu não vi.
=raiva v:justica :: o chefe do relógio
eu tive um chefe que descontava até {copo d'água|ida ao banheiro}. // uma colega grávida passou mal e ele olhou pro relógio. // eu tirei o avental, dobrei e entreguei. {cinco|onze} pessoas vieram atrás de mim. nunca tive tanto orgulho de ficar sem emprego.
=raiva :: quem ficou com o crédito
passei {um mês|três meses} fazendo um trabalho, e uma pessoa apresentou como se fosse dela. // eu tava na sala. ela me agradeceu "pela força". // eu sorri. e nunca mais sorri daquele jeito.
=raiva teen :: a história do boato
inventaram uma coisa sobre mim na escola. // em um dia, todo mundo me olhava e parava de falar quando eu chegava. // sabe quem foi? quem sentava do meu lado. e ainda me perguntou se eu tava bem.
=orgulho hist:salvou :: o dia do salvamento na água
uma criança caiu no {rio|canal|lago} e todo mundo ficou gritando. // eu nem pensei. quando eu vi, já tava dentro. a água tava tão gelada que eu esqueci como respira. // hoje essa criança {tem dois filhos|me manda mensagem todo ano|é mais alta que eu}. e eu ainda sonho com a água.
=orgulho hist:premio :: o prêmio
eu ganhei um prêmio uma vez. pelo meu trabalho. // na hora de falar, eu tinha um discurso no bolso e o bolso tinha um furo. // eu só disse o nome {da minha mãe|da minha professora|de quem me ensinou}. três vezes. foi o que saiu.
=orgulho hist:voluntario :: a enchente
quando teve a enchente em {@cidade}, eu fui ajudar por um dia. // fiquei {três semanas|um mês}. a gente carregava {colchão|panela|gente} no ombro. // no fim, um senhor que perdeu tudo me deu {uma laranja|um botão da camisa dele}. tá guardado comigo.
=orgulho hist:bolsa :: a carta da bolsa
eu estudei com bolsa a vida inteira. todo ano eu esperava uma carta. // minha mãe não sabia ler direito. ela ficava com a carta na mão, de cabeça pra baixo, esperando eu chegar. // no dia do diploma eu entreguei pra ela. também de cabeça pra baixo. a gente riu até chorar.
=orgulho hist:recomeco :: o primeiro dia de aula depois dos quarenta
depois dos quarenta eu voltei pra sala de aula. // no primeiro dia, me confundiram com {a professora|quem ia consertar a janela|a mãe de alguém}. // no último, a turma inteira levantou quando chamaram o meu nome.
=orgulho hist:invento :: a invenção do quintal
eu inventei uma coisa. {um regador que conta a água|uma tranca que abre com o cotovelo|um varal que recolhe sozinho na chuva}. // disseram que não ia funcionar. e não funcionou. {onze|vinte e três} vezes. // na seguinte, funcionou. tem gente usando até hoje e nem sabe que fui eu.
=orgulho hist:quartel :: a marcha
no quartel, teve uma marcha de {trinta|quarenta} quilômetros. // no meio, um colega caiu e mandaram deixar. // a gente revezou ele nas costas até o fim. chegamos por último. o sargento não falou nada. só tirou o chapéu.
=orgulho papel:enfermagem :: a paciente que não falava
tinha uma senhora que não falava com ninguém havia meses. // toda noite eu contava pra ela o que tinha jantado. bobagem, só pra ter voz no quarto. // um dia eu cheguei calad[o/a] e ela disse: "hoje não teve sopa?"
=orgulho papel:roca :: a primeira colheita
minha primeira colheita veio depois de {duas|três} que não vieram. // eu levantava de madrugada só pra conferir se o verde ainda tava lá. // quando eu mordi o primeiro {tomate|milho|morango}, sentei no chão e fiquei. ninguém entendia por que eu tava chorando com a boca cheia.
=orgulho papel:obras :: o prédio da avenida
tem um prédio na avenida que eu ajudei a levantar. // no {quarto|sétimo} andar, atrás do reboco, eu escrevi o nome {dos meus pais|de quem trabalhou comigo}. // ninguém nunca vai ver. mas toda vez que eu passo, eu dou bom dia.
=orgulho papel:musica :: a senhora da primeira fila
eu toquei num asilo uma vez, por acaso. // uma senhora que não lembrava nem do próprio nome cantou a música inteira. inteira. // a filha dela tava na porta. eu nunca toquei tão mal na vida, de tanto que tremia.
=orgulho papel:criancas :: o primeiro passo
eu cuidava de um menino que todo mundo dizia que não ia andar. // a gente treinava escondido, entre o sofá e a cadeira. {quatro|seis} passos de distância. // um dia ele foi. e continuou. passou da cadeira, passou da porta. eu tive que correr atrás.
=orgulho papel:pesquisa :: a resposta das quatro da manhã
eu passei {dois|quatro} anos numa pergunta. a mesma pergunta. // às quatro da manhã a resposta apareceu na tela, e não tinha ninguém acordado pra contar. // eu contei pro vigia. ele falou "que bom, doutora" e me deu um biscoito. foi a melhor comemoração possível. | 
=orgulho crianca :: o gol de canela
teve um dia que ninguém queria me escolher pro time. // aí faltou gente e eu entrei. // eu fiz o gol. foi de canela, mas ninguém viu que foi de canela.
=ternura lar:avos :: a cadeira da varanda
fui criação de avós. tinha uma cadeira na varanda que era só de esperar. // se eu demorasse, meu avô tava lá. não falava nada. só levantava e entrava quando me via. // hoje a cadeira é minha. e eu entendi o que ele fazia ali.
=ternura criacao:interior :: o cinema da praça
na minha cidade o cinema era um lençol na praça. // quando ventava, os artistas entortavam e todo mundo ria no meio do drama. // eu já fui em cinema de poltrona que deita. nenhum chega perto do lençol.
=ternura criacao:litoral :: o barco azul
eu cresci perto do mar. tinha um barco azul que saía às quatro. // {seu Anísio|meu padrinho} deixava eu segurar o leme quando não tinha onda. eu achava que era eu que tava levando a gente. // anos depois ele me contou que amarrava uma cordinha. eu preferia não saber.
=ternura criacao:sitio :: a égua que sabia a hora
no sítio tinha uma égua velha, a {Estrela|Pipoca}. // ela ia comigo até a escola e voltava sozinha. às duas da tarde tava no portão. // no dia em que ela não foi, eu soube antes de chegar em casa.
=ternura criacao:capital :: a vizinha do cestinho
eu cresci num prédio enorme e a gente mal se cumprimentava. // uma senhora do andar de cima descia um cestinho pela janela, com {bala|bolo de fubá|figurinha}. // nunca vi o rosto dela. só a mão. quando ela se mudou, desceu o cesto vazio, de presente. eu tenho até hoje.
=ternura criacao:estrangeiro :: a primeira palavra em português
quando eu cheguei neste país eu não falava nada. // a primeira palavra que eu aprendi foi {"pode"|"calma"|"saudade"}. usava pra tudo. // {uma vizinha|um feirante} me corrigia rindo e me dava {uma fruta|um pão} a cada acerto. eu engordei muito aprendendo a falar.
=ternura :: a colcha da família
{minha avó|minha tia} fazia uma colcha com pedaço de roupa de todo mundo da família. // dava pra achar a camisa do meu pai, o vestido do batizado, a cortina da casa velha. // quando eu tenho frio de verdade, eu não ponho cobertor. eu ponho a família.
=ternura :: o guarda-chuva emprestado
uma vez, num temporal, uma pessoa que eu nunca vi me deu o guarda-chuva dela e saiu andando na chuva. // tinha um nome no cabo: {"Alice"|"Tomás"|"R. M."}. // eu carreguei por anos pra devolver. acabei dando pra outra pessoa, num outro temporal. acho que era essa a ideia.
=ternura velho :: o baile do sapato emprestado
no baile daquele ano, eu tinha um sapato emprestado, dois números maior. // dancei a noite inteira arrastando o pé, e disseram que era estilo. // a pessoa que dançou comigo sabia do sapato. nunca falou nada. só me contou {no dia das nossas bodas|muitos anos depois, rindo}.
=ternura velho :: o rádio da vizinhança
quando eu era criança, só uma casa na rua tinha rádio. // às seis todo mundo levava a própria cadeira. {@vizinho} mandava fazer silêncio com o dedo. // hoje cada um tem o seu, e ninguém leva mais a cadeira.
=ternura h:plantas :: a planta que veio de herança
eu cuido de uma planta que veio da casa da {minha mãe|minha avó}. // já caiu da janela, já ficou sem água, já levou bolada. // toda vez que nasce uma folha, eu conto as novidades. não ri.
=ternura h:caminha :: o senhor do banco verde
eu caminho todo dia, e tinha um senhor num banco verde. a gente só acenava. // {dois|três} anos de aceno. um dia ele não tava, e tinha uma flor no banco. // eu sentei ali um pouco. agora quem acena sou eu.
=ternura hist:estrada :: o ano na estrada
eu passei um ano na estrada, de carona em carona. // o melhor motorista foi um {caminhoneiro|padre|vendedor de enciclopédia} que não falou nada por {trezentos|quinhentos} quilômetros. // na despedida ele disse: "boa conversa". e foi embora.
=ternura hist:irmaos :: o arroz de panela alta
eu ajudei a criar os meus irmãos. com {onze|doze|treze} anos eu já fazia arroz em cima de um banquinho. // queimava embaixo e ficava cru em cima. eles comiam e diziam que tava ótimo. // outro dia o menor, que tem barba, me pediu o arroz "daquele jeito". eu tive que me concentrar pra errar igual.
=ternura par :: como o casal se achou
sabe do que eu lembro? da primeira vez que você riu de uma coisa que eu falei. // eu não lembro o que eu falei. lembro que eu fiquei procurando outra piada, desesperad[o/a]. // tô procurando até hoje.
=ternura crianca :: a cabana de lençol
eu fiz uma cabana com {três lençóis e uma vassoura|o sofá e um cobertor}. // cabia eu, o cachorro e uma lanterna. era proibido adulto. // mas aí a minha mãe trouxe pipoca e a gente mudou a regra.
=riso crianca :: o peixe no banheiro
eu ganhei um peixe e achei que ele tava com calor. // aí eu coloquei gelo no aquário. {dez|vinte} pedras. // ele ficou bem! só ficou me olhando meio assim, ó.
=riso crianca :: o dia do xampu
eu quis dar banho no {cachorro|gato} sozinh[o/a]. // usei o xampu inteiro. a espuma saiu do banheiro e foi andando pela casa. // minha mãe abriu a porta, olhou e fechou de novo.
=medo crianca :: o barulho no armário
tem uma coisa no meu armário. faz {tec, tec|nheco}. // eu joguei um travesseiro e parou. // depois eu vi que era {o cabide|o gato}. mas só daquela vez. nas outras eu não sei.
=orgulho teen :: a apresentação na escola
eu tinha que apresentar um trabalho na frente da sala inteira e passei mal de nervoso. // aí {@colega} falou baixinho: "olha só pra mim, os outros são mesa". // eu falei os quinze minutos olhando pra um lugar só. tirei a maior nota.
=riso teen :: a mensagem pra pessoa errada
eu escrevi uma mensagem enorme falando de uma pessoa. // e mandei pra pessoa. // eu joguei o celular {no sofá|dentro da gaveta|na piscina}, como se isso ajudasse. ela respondeu: "concordo".
=dor teen hist:escolaNova :: o recreio na escola nova
na escola nova, no primeiro mês, eu passava o recreio no banheiro. // eu levava o lanche e tudo. contava os azulejos: {duzentos e doze|cento e quarenta}. // um dia tinha outra pessoa lá contando também. a gente se olhou e saiu junto.
=riso h:cafe :: o dia sem café
um dia acabou o café e eu achei que ia ser forte. // às dez eu tinha {brigado com uma planta|chorado num elevador|ido trabalhar com dois sapatos diferentes}. // às onze um colega me deu um copo sem dizer nada. eu quis casar com ele.
=riso mania:caderno :: o caderno na mão errada
eu anoto tudo num caderno. TUDO. uma vez eu esqueci ele no {refeitório|ônibus|consultório}. // devolveram com uma página a mais, escrita por outra pessoa: "eu também acho isso do {Nivaldo|chefe|síndico}". // a gente se corresponde pelo caderno até hoje.
=riso h:reza :: o santo que atendeu rápido demais
eu rezei pra {chover|parar de chover|aparecer um dinheiro}. // o santo atendeu em dez minutos, e com exagero: {alagou a rua|secou o poço|achei uma nota e perdi a carteira}. // agora eu rezo com mais detalhe.
=medo hist:segredo tenso- :: um peso antigo
tem uma coisa que eu não conto pra ninguém. // já ensaiei na frente do espelho. já escrevi e rasguei. // um dia, talvez. por enquanto, só saber que você sabe que existe já ajuda.
=orgulho hist:campeonato :: a final do campeonato
a gente tava perdendo de {três|quatro} a zero no intervalo. // o professor não deu bronca. ele só distribuiu laranja e falou: "agora joguem como se já tivesse acabado". // viramos. eu ainda tenho a casca de uma daquelas laranjas. é nojento, eu sei.
=ternura hist:festa :: a festa que acabou de manhã
já dei uma festa pra {dez|quinze} pessoas e vieram {noventa|cento e cinquenta}. // às cinco da manhã tinha gente que ninguém conhecia lavando a louça. // no dia seguinte achei {um sapato|um violão|um senhor dormindo} na minha varanda. o dono voltou, e viramos amigos.
=riso lar:cheia :: o banheiro da casa cheia
na minha casa eram {nove|onze} pessoas e um banheiro. // tinha escala na porta, com carimbo. suborno também tinha. // eu aprendi a tomar banho em {um minuto e quarenta|dois minutos cravados}. é o meu maior talento e ninguém contrata por isso.
=ternura lar:unico :: o amigo inventado
eu não tive irmãos. então eu inventei um. chamava {Horácio|Tito|Zé Ninguém}. // ele levava a culpa de tudo. minha mãe até punha prato. // quando eu cresci, ela me perguntou dele. falei que tinha viajado. ela disse: "sinto falta".
=dor lar:mudancas :: as caixas de mudança
a gente mudou de casa {nove|quatorze} vezes. // eu parei de desfazer a última caixa. tinha escrito "coisas do quarto" em todas. // até hoje eu tenho uma caixa fechada. eu nem sei mais o que tem dentro. acho que é medo de abrir.
=orgulho lar:cedo :: o primeiro salário
eu comecei a trabalhar com {doze|treze|quatorze} anos, {carregando sacola na feira|entregando pão|lavando garrafa}. // com o primeiro dinheiro, comprei {um frango assado|um par de sandálias pra minha mãe}. // carreguei aquilo pela rua como se fosse um troféu. e era.
`;
J.TEXTOS.casos = J.TEXTOS.casos.replace(/=orgulho papel:costura :: x\nx\n/, '').replace(' | \n', '\n').replace(' tenso- ::', ' ::');
})(MLS);
