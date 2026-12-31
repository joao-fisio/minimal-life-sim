(function (J) {
'use strict';
const MAIS = {
  resistencia: ['Mão no gelo :: Todo mundo com a mão num balde de gelo. Quem tirar sai :: posto gelo', 'Parede :: Costas na parede e joelhos dobrados, como se houvesse uma cadeira. Quem escorregar sai :: posto parede', 'Braços abertos :: Segurar duas garrafas de braços abertos. Quem baixar sai :: posto garrafas', 'A última brasa :: Cada um cuida de uma vela com vento de todo lado. Quem deixar apagar sai :: posto vela', 'Abraço de árvore :: Abraçar um tronco e não soltar por nada. Quem soltar sai :: posto barra', 'Madrugada em claro :: Uma luz fraca, uma cadeira e nenhum sono permitido. Quem fechar os olhos sai :: posto botao'],
  forca: ['Queda de colchão :: Dois num colchão. Quem cair dele sai, e entra o próximo :: duelo parede', 'Mala de viagem :: Levar uma mala cheia de tijolos até o outro lado e voltar. Quem derrubar volta ao último ponto. Vence quem chegar primeiro :: percurso saco', 'Tronco :: Segurar um tronco no peito. Quem deixar cair sai :: posto pedra', 'Muro de latas :: Empilhar doze latas grandes sem derrubar. Vence quem terminar primeiro :: obra torre', 'Puxa e fica :: Uma corda curta entre dois. Quem der um passo sai, e entra o próximo :: duelo braco'],
  agilidade: ['Campainha :: Há sinos escondidos pela casa. Vence quem trouxer dois primeiro. Tomar da mão dos outros vale :: caca sino', 'Entrega rápida :: Levar um pacote até o outro lado e voltar com o recibo. Quem derrubar volta ao último ponto. Vence quem chegar primeiro :: percurso saco', 'Dono da rua :: Correr no verde, parar no vermelho. Quem piscar volta ao começo. Vence quem chegar primeiro :: percurso sinal', 'Espadas de jornal :: Dois frente a frente com jornais enrolados. Quem pisar fora sai, e entra o próximo :: duelo espada'],
  equilibrio: ['Livro na cabeça :: De pé, com um livro na cabeça, e o vento ligado. Quem derrubar sai :: posto livro', 'Dominó :: Pôr trinta peças em pé, uma atrás da outra. Vence quem terminar primeiro :: obra domino', 'Taças :: Atravessar a casa com uma pilha de taças e voltar. Quem derrubar volta ao último ponto. Vence quem chegar primeiro :: percurso bandeja', 'Mais um :: Cada um decide quantos copos põe na própria pilha antes de parar. Quem passar do ponto perde tudo. Vence a pilha mais alta :: arrisca copos', 'Barco pequeno :: Todo mundo num barco que balança. Quem cair na água sai :: posto prancha'],
  memoria: ['Quem disse isso? :: Frases ditas aqui dentro, e é preciso lembrar de quem foram. Vence quem acertar mais :: quiz gente', 'Seis tambores :: Os tambores tocam numa ordem, e cada um repete. A cada rodada entra mais uma batida. Quem errar sai :: sequencia luz', 'O que mudou? :: Mexeram nas coisas da casa. Vence quem reparar em mais mudanças :: quiz casa', 'O caminho de casa :: Um guia sem ver, outro dizendo por onde ir. Vence a dupla que lembrar melhor o caminho :: guia venda'],
  logica: ['Leilão :: Todos recebem cem moedas e nenhuma informação completa. Quem der o maior lance leva o lote, valendo muito ou nada. Vence quem terminar com mais :: leilao lote', 'Mapa rasgado :: Vinte pedaços de um mapa. Vence quem montar primeiro :: obra quebra', 'Carta em código :: Quatro símbolos em ordem secreta. A cada palpite, uma dica. Vence quem decifrar primeiro :: cofre cofre', 'Rede embolada :: Desfazer nove nós de uma rede de pesca. Vence quem terminar primeiro :: obra nos', 'Nem mais, nem menos :: Cada um arrisca quantas pedras tira do saco. Quem passar do limite perde tudo. Vence a maior conta :: arrisca pedras'],
  mira: ['Bilhete no balde :: Bolas de papel e um balde cada vez mais longe. Metade passa a cada rodada, e vence quem sobrar :: alvo bola', 'Ferradura :: Três ferraduras para cada um. Metade passa a cada rodada, o pino vai para mais longe, e vence quem sobrar :: alvo argola', 'Feira :: Três bolinhas para derrubar as latas da barraca. Metade passa a cada rodada, e vence quem sobrar :: alvo lata', 'Olho de vidro :: Três dardos com o alvo girando. Metade passa a cada rodada, e vence quem sobrar :: alvo dardo'],
  sorte: ['Só mais uma :: Cartas viradas, uma por vez. Dá para parar quando quiser, e a carta errada leva tudo. Vence quem juntar mais :: arrisca cartas', 'Presente de ninguém :: Uma caixa para cada um, e algumas têm tinta. Quem abrir uma dessas sai :: caixas tinta', 'Despertador :: Um despertador passa de mão em mão e toca quando quer. Quem estiver com ele sai :: roda batata', 'Lote fechado :: Ninguém sabe o que tem nos lotes. Cada um decide quanto arrisca. Vence quem terminar com mais moedas :: leilao lote'],
  cozinha: ['Sem fogo :: Um prato inteiro sem acender o fogão. Todos provam e dão nota. Vence a maior :: palco prato', 'Prato de festa :: Fazer comida de festa num dia comum. Todos provam e dão nota. Vence a maior :: palco prato', 'Cozinha às cegas :: Um cozinha vendado, o outro guia com a voz. Vence a dupla que errar menos :: guia venda', 'Pão de cada um :: A mesma receita, e cada mão faz de um jeito. Todos provam e dão nota. Vence a maior :: palco prato'],
  criar: ['Barro :: Moldar em barro alguém daqui. Vence quem terminar primeiro um busto que pare em pé :: obra barro', 'Poema de gaveta :: Cada um tira um assunto de um pote e escreve quatro versos. Os outros dão nota. Vence a maior :: palco poema', 'Retrato falado :: Desenhar um assunto tirado do pote sem dizer o que é. Os outros dão nota. Vence a maior :: palco desenho', 'Mímica :: Um faz os gestos, os outros adivinham. Pontua quem acerta e quem se fez entender. Vence quem somar mais :: mimica gesto', 'Linha e agulha :: Costurar oito retalhos numa bandeira. Vence quem terminar primeiro :: obra costura'],
  carisma: ['Duas verdades e uma mentira :: Cada um conta três coisas de si, e uma é mentira. Os outros tentam achar. Vence quem enganar e acertar mais :: blefe conta', 'Palanque :: Cada um tira um assunto de um pote e faz um discurso de campanha. Os outros dão nota. Vence a maior :: palco discurso', 'Cara de pau :: Ouvir as piores piadas sem mexer o rosto. Quem rir sai :: posto serio', 'Quem está mentindo? :: Histórias que parecem inventadas. Vence quem descobrir mais mentiras :: blefe conta'],
  coragem: ['Olhos fechados :: Um atravessa a sala vendado, o outro guia com a voz. Vence a dupla que esbarrar menos :: guia venda', 'Aranha de mentira :: A mão numa caixa, e alguém jura que a aranha é de mentira. Quem tirar sai :: posto caixa', 'Na beirada :: Todo mundo sentado numa beirada alta. Quem pedir para descer sai :: posto altura', 'Até onde? :: Cada passo na tábua vale mais, e a tábua pode quebrar. Quem parar guarda o que tem. Vence quem for mais longe :: arrisca passos'],
  conhecer: ['Leitura de rosto :: Cada um conta três coisas, e uma não aconteceu. Vence quem conhecer melhor os outros :: blefe conta', 'Sem palavras :: Dizer com o corpo o que não se pode falar. Quem se entende sem falar pontua mais. Vence quem somar mais :: mimica gesto', 'Minha voz :: No escuro, seguir só a voz de uma pessoa. Vence a dupla que chegar primeiro :: guia venda', 'Dossiê :: O que cada um já contou de si. Vence quem prestou mais atenção :: quiz gente'],
  danca: ['Congela :: A música para, e ninguém mais se mexe. Quem mexer sai :: posto estatua', 'Baile sem fim :: Dançar até sobrar uma pessoa, e a música só acelera. Quem parar sai :: posto danca', 'Coreografia repetida :: Um passo novo a cada rodada, e é preciso repetir todos. Quem errar sai :: sequencia luz'],
  sobreviver: ['Jangada :: Amarrar uma jangada de seis toras que flutue. Vence quem terminar primeiro :: obra barco', 'Fogo na chuva :: Acender uma fogueira com lenha úmida. Vence a primeira chama que chegar à altura da corda :: obra fogo', 'Última água :: Levar água até o acampamento sem derramar. Quem derramar volta ao último ponto. Vence quem chegar primeiro :: percurso balde', 'Pesca de paciência :: Imóvel na beira, com a linha na mão. Quem se mexer sai :: posto estatua', 'Racionamento :: Cada um decide quanto come da reserva sem saber quando ela acaba. Quem passar perde tudo. Vence quem guardar mais :: arrisca pedras'],
  esconder: ['Sardinha :: Uma pessoa procura, e as outras somem pela casa. Vence a última a ser achada, ou quem procura, se achar todas a tempo :: esconde casa', 'Luz apagada :: Todos se escondem no escuro, e uma pessoa procura só ouvindo. Vence a última a ser achada :: esconde casa', 'Tesouro da avó :: Há pistas escondidas pela casa. Vence quem trouxer duas primeiro :: caca pista'],
};
for (const g in MAIS) if (J.GENEROS[g]) J.GENEROS[g].base = J.GENEROS[g].base.concat(MAIS[g]);
J.VIRADAS.push(['Quem estiver na frente começa a próxima parte por último.', { garra: .2 }, /^(alvo|quiz|mimica)$/], ['Ninguém pode falar durante a prova.', { calma: .18 }, /^(posto|obra|cofre)$/], ['Uma pessoa da plateia pode ajudar uma única vez.', { carisma: .15 }, /^(obra|cofre|percurso)$/], ['Quem ganhar escolhe quem lava a louça.', { garra: .1 }, /./]);
J.CASTIGOS.push(['dormir no pior lugar da casa', p => { J.muda(p, 'energia', -14); }], ['escrever uma carta de desculpas para alguém', p => { J.sentir(p, 'vergonha', 14); J.tensionar(p, -4); }], ['ser o garçom do jantar', p => { J.muda(p, 'energia', -8); J.sentir(p, 'vergonha', 12); }], ['ficar sem café até amanhã', p => { J.muda(p, 'energia', -10); J.tensionar(p, 7); }], ['falar só em perguntas até a noite', p => { J.sentir(p, 'vergonha', 18); J.muda(p, 'social', -8); }]);
J.TEXTOS.listas.gesto = 'uma galinha atrasada para o trabalho; alguém procurando a chave no escuro; um cantor sem voz; uma pessoa presa no elevador; pescar uma bota; um casal brigando no telefone; trocar o pneu na chuva; um gato no banho; engolir uma mosca numa reunião; montar uma barraca sozinho; um bebê descobrindo o limão; fugir de uma abelha com elegância; perder o último ônibus; uma estátua com coceira; tentar fechar a mala; alguém fingindo que sabe dançar';
J.TEXTOS.listas.verdade = 'já desmaiei numa fila; ganhei uma rifa e nunca busquei o prêmio; morei seis meses numa casa sem porta no banheiro; já fui confundido com um ator; quebrei o braço dormindo; cantei no casamento de um desconhecido; fiquei preso num elevador com uma noiva; tenho medo de borboleta; já dirigi um caminhão de sorvete; achei uma aliança dentro de um pão; perdi um dente num beijo; dormi numa estação de trem por amor; fui expulso de uma biblioteca; já salvei um pato; apareci no fundo de uma reportagem; sei o hino de um país que nunca visitei';
J.TEXTOS.falas.push(`
# guia.fala
{dois passos|mais um passo}, {v}. {agora para|devagar}. {direita. a outra direita|isso, assim}.
{escuta só a minha voz|esquece os outros}, {v}. {tem um degrau|reto agora}.
{abaixa|levanta o pé}, {v}! {isso|passou}.
# guia.bate
{ai|ui}! {você disse direita|cadê a voz}, {v}?
{isso era uma parede|achei a mesa}, {v}. {com a canela|obrigad[o/a] pelo aviso}.
# guia.chega
{cheguei|a gente conseguiu}? {eu não vi nada e deu certo|pode tirar a venda}, {v}?
{eu ia até o fim do mundo com você falando|a sua voz me acalma}, {v}.
# arrisca.mais
{mais um|só mais um}. {eu sinto que dá|ainda aguenta}.
{quem não arrisca|parar agora}? {não|jamais}. {mais um|vai}.
# arrisca.para
{parei|chega}. {eu me conheço|tá bom assim}. {não olhem pra mim|guardei o meu}.
{melhor pouco na mão|eu fico com o que tenho}. {parei|deu}.
# arrisca.caiu
{eu sabia|eu devia ter parado}! {eu sempre faço isso|por que eu não paro}?
{não|tudo}! {foi por um|era só ter parado}.
# leilao.lance
{r} moedas. {e não é blefe|podem cobrir}.
{r}. {eu quero esse|não perguntem por quê}.
{dou-lhe uma por mim|tá}: {r} moedas.
# leilao.bom
{olha o que tinha dentro|eu sabia}! {valeu cada moeda|quem riu agora}?
# leilao.ruim
{eu paguei isso tudo por quê|era um guarda-chuva quebrado}?! {ninguém ria|não digam nada}.
# mimica.acerta
{é|já sei}: {r}!
{r}! {tá na cara|como vocês não viram isso}?
# mimica.nada
{eu era|era}: {r}! {gente|sério}, {tava óbvio|nem uma pessoa}?
{ninguém|nada}? {era|eu fiz}: {r}. {desisto de vocês|eu ensaiei isso}.
# blefe.conta
{escutem|três coisas}: {r}. {uma é mentira|achem a mentira}.
{r}. {uma dessas eu inventei agora|duas são verdade, por incrível que pareça}.
# blefe.pega
{x}, {seu olho foi pro lado|você sorriu na segunda}. {é essa|te peguei}.
{eu te conheço|não me engana}, {x}. {foi a última|essa aí nunca aconteceu}.
# blefe.engana
{todo mundo caiu|ninguém achou}! {eu devia jogar cartas|podem me chamar de atriz ou ator}.
{a mentira era a mais simples|vocês acreditam em cada coisa}. {adorei|de novo}?
# palco.poema
o poema é sobre {r}. tem quatro versos e eu cortei cinco.
{r} não rima com nada que eu sinta. então eu não rimei.
escrevi no guardanapo. fala de {r} e de uma janela.
é sobre {r}. começa com chuva, porque eu não sei começar de outro jeito.
# palco.desenho
isto aqui é {r}. eu sei que parece um cachorro.
eu desenhei {r} do jeito que eu lembro. vira de lado que melhora.
a parte vazia é {r}. o resto é só moldura.
{r}. fiz com três riscos. se eu fizesse mais um, estragava.
# palco.discurso
povo desta casa! chega de promessa. comigo, {r} vai ser para todos.
eu não prometo muito. prometo {r}, e café quente.
disseram que {r} não tinha solução. disseram isso antes de mim.
companheiras e companheiros: {r}! e, se eleit[o/a], almoço às doze em ponto.
`);
})(MLS);
