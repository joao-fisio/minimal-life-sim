(function (J) {
'use strict';
const L = { f: { estar: 6, natureza: 4, comer: 4, festa: 3 }, cl: { assento: .5, calor: 2 }, cabe: 2, ar: 1 }, M = { f: { comer: 7, estar: 5, trabalhar: 4 }, cl: { assento: .6 }, cabe: 1.8, ar: 0 }, A = { f: { natureza: 6, treinar: 5, estar: 4, passar: 2 }, cl: {}, cabe: 2.6, ar: 3 }, V = { f: { ver: 8, festa: 6, estar: 5 }, cl: { plateia: 3, som: 2, assento: .4 }, cabe: 2, ar: 0 };
const x = (nome, sub, icone, emoji, tom, onde, op) => Object.assign({ nome, sub, icone, emoji, tom, onde, min: 3, ger: 'na roda com todo mundo' }, op);
J.EXPERIENCIAS = {
  nunca: x('Eu nunca', 'Um diz o que nunca fez. Quem já fez levanta a mão.', 'hand', '✋', 'leve', L, { idade: 13 }), gratidao: x('Roda de agradecimento', 'Cada um agradece a uma pessoa só. E todo mundo repara em quem não foi lembrado.', 'heart', '💛', 'fundo', L), capsula: x('Cápsula do tempo', 'Cada um escreve o que espera dos próximos dias. A caixa se abre depois.', 'package', '📦', 'fundo', M), abrir: x('A cápsula se abre', 'O que cada um escreveu, lido em voz alta.', 'package', '📦', 'fundo', M, { oculta: 1 }),
  oculto: x('Amigo oculto', 'Um nome sorteado para cada um, e um presente feito com o que houver.', 'sparkle', '🎁', 'leve', L), imita: x('Eu sou você', 'Cada um passa um minuto sendo outra pessoa daqui.', 'smiley', '🎭', 'leve', V, { idade: 9 }), queda: x('Cair de costas', 'Fechar os olhos, cair para trás e confiar que alguém segura.', 'hand-heart', '🤲', 'teste', A, { idade: 9 }),
  pote: x('O pote de todos', 'Cada um põe quanto quiser, sem dizer quanto. O pote dobra e se divide igual, até para quem não pôs nada.', 'package', '🪙', 'teste', M, { idade: 12, min: 4 }), bolo: x('Quem corta o bolo', 'Um divide, o outro aceita ou recusa. Se recusar, os dois ficam sem.', 'fork-knife', '🍰', 'teste', M, { idade: 9 }), linhas: x('A linha maior', 'A resposta é óbvia, mas todo mundo combinou de errar. Menos uma pessoa, que não sabe de nada.', 'eye', '📏', 'teste', M, { idade: 13, min: 5 }), ordem: x('Porque eu mandei', 'Alguém recebe uma prancheta e o direito de dar ordens sem sentido. Até onde obedecem?', 'megaphone', '📋', 'teste', A, { idade: 13, min: 4 }),
  passo: x('Um passo à frente', 'Todos começam na mesma linha. A cada frase, anda quem viveu aquilo.', 'sneaker-move', '👣', 'fundo', A, { idade: 14, min: 4 }), dilema: x('E se fosse você?', 'Uma pergunta sem resposta certa. Cada um vai para um lado da sala.', 'scales', '⚖️', 'fundo', L, { idade: 11, min: 4 }), juri: x('Julgamento de mentira', 'Um réu, uma acusação boba, defesa e veredito.', 'hammer', '🔨', 'leve', V, { idade: 9, min: 4 }), palco: x('Noite de talentos', 'Cada um mostra o que sabe fazer, ou o que acha que sabe.', 'music-notes', '🎤', 'leve', V, { ger: 'na noite de talentos' }),
  foto: x('Uma coisa minha', 'Cada um traz um objeto ou uma lembrança, e conta de onde veio.', 'frame-corners', '📷', 'fundo', L), silencio: x('Uma hora sem falar', 'Ninguém diz nada. Quem falar primeiro lava a louça.', 'pause', '🤫', 'teste', L, { min: 3 }), mutirao: x('Mutirão', 'Todo mundo junto, uma vez só, até ficar pronto.', 'broom', '🧹', 'faz', { f: { estar: 5, comer: 6, plantar: 5, servir: 5, trabalhar: 3 }, cl: { pia: 1, horta: 2 }, cabe: 2, ar: 1 }, { ger: 'no mutirão' }), conto: x('Uma frase de cada', 'Uma história inventada em roda. Cada um põe uma frase e passa adiante.', 'book-open-text', '📖', 'leve', L),
  mapa: x('Perto de quem', 'Sem dizer nada, cada um vai para perto da pessoa em quem mais confia.', 'graph', '🧭', 'fundo', A, { idade: 9, min: 4 }), carta: x('A carta que não se manda', 'Cada um escreve o que não consegue dizer. Entregar é outra história.', 'pencil-simple', '✉️', 'fundo', M, { idade: 11 }), idades: x('Perguntas para os mais velhos', 'Quem viveu menos pergunta. Quem viveu mais responde sem enrolar.', 'hourglass', '⏳', 'fundo', L, { min: 3, quando: g => { const l = g.map(p => p.idade); return Math.max(...l) - Math.min(...l) > 18; } }), escuro: x('Jantar no escuro', 'Sem ver a cara de ninguém, dá para dizer coisas que de dia não saem.', 'moon', '🕯️', 'fundo', M, { idade: 12, de: 18, ger: 'jantando no escuro' })
};
Object.assign(J.TEXTOS.listas, {
  nunca: 'menti a idade; fingi que estava doente para faltar; li uma mensagem que não era minha; chorei num filme de bicho; dei presente repetido; dormi no trabalho; comi escondido de noite; ri num velório; mandei mensagem para a pessoa errada; fingi que não vi alguém na rua; saí sem pagar por engano; inventei um compromisso para ficar em casa; me arrependi de um corte de cabelo; gostei de quem não devia; joguei fora um presente; culpei outra pessoa por uma coisa minha; me perdi e não admiti; falei mal de quem estava atrás de mim; esqueci um aniversário importante; escutei conversa atrás da porta',
  passo: 'Quem começou a trabalhar antes dos dezesseis; Quem já fingiu que não estava com fome; Quem teve livro em casa quando criança; Quem já foi seguido dentro de uma loja; Quem pôde errar sem que isso custasse caro; Quem já mudou de cidade porque não teve escolha; Quem teve com quem contar numa emergência; Quem já cuidou da casa sem que ninguém chamasse aquilo de trabalho; Quem já teve medo de voltar para casa à noite; Quem escolheu a própria profissão; Quem já escondeu de onde veio; Quem foi o primeiro da família a estudar tanto; Quem já dividiu a cama com mais de duas pessoas; Quem já deixou de ir ao médico por causa do preço',
  moral: 'Contar uma verdade que vai machucar, ou deixar a pessoa ser feliz sem saber?; Salvar um amigo ou cinco desconhecidos?; Denunciar um parente que fez uma coisa grave?; Dividir por igual, ou dar mais para quem precisa mais?; Perdoar quem nunca pediu desculpa?; Largar tudo por um sonho, tendo gente que depende de você?; Quebrar uma regra injusta ou lutar para mudar a regra?; Voltar a morar perto dos pais ou viver a própria vida longe?; Ficar rico sozinho ou remediado junto com todo mundo?; Obedecer a quem manda, mesmo achando errado?; Dar uma segunda chance a quem já traiu?; Guardar um segredo que pode prejudicar alguém?',
  crime: 'deixar a panela de molho por três dias; acabar com o último pedaço sem avisar; assobiar antes das sete da manhã; contar o fim do filme; deixar um gole no fundo da garrafa; dizer que está chegando e ainda estar no banho; pendurar a toalha molhada na cadeira; mudar de assunto toda vez que fica difícil; roubar a coberta; dar conselho sem ninguém pedir; usar a caneca dos outros; deixar a luz acesa e culpar o vento',
  comeco: 'era uma vez uma porta que só abria para quem estivesse com fome; no dia em que o mar foi embora, sobrou um sapato; havia uma cidade onde ninguém podia dizer o próprio nome; uma senhora comprou um silêncio usado na feira; o último trem saiu com uma pessoa a mais do que entrou; um menino achou o próprio retrato numa casa abandonada', meio: 'e foi aí que a galinha falou; mas ninguém tinha avisado a avó; só que a chave era de chocolate; e então apagaram a lua por falta de pagamento; aí chegou uma carta escrita ao contrário; e todo mundo fingiu que aquilo era normal; mas o relógio estava grávido de cinco minutos; e do outro lado havia outra porta igual', final: 'e até hoje ninguém achou o outro sapato; e ela riu, porque era tudo verdade; e foi assim que inventaram a segunda-feira; e o silêncio voltou para a feira, mais caro; e quem quiser que conte outra',
  presente: 'uma colher de madeira lixada à mão; um desenho dobrado em quatro; uma lista de coisas boas; uma pulseira de barbante; um chá embrulhado em guardanapo; um vale que diz: lavo a louça por você; uma pedra pintada; um mapa daqui com os melhores cantos marcados; um pão ainda quente; uma playlist escrita à mão', objeto: 'uma foto dobrada de tanto abrir; um botão que era do casaco da avó; uma passagem de ônibus antiga; uma chave de uma casa que não existe mais; um bilhete que nunca teve resposta; uma concha; um relógio parado; uma receita com letra de outra pessoa; um dente de leite; uma medalha de terceiro lugar'
});
J.TEXTOS.falas.push(`
# exp.convite
{gente|pessoal}, {larga isso um minuto|vem cá todo mundo}. {tive uma ideia|vamos fazer uma coisa diferente}.
{hoje ninguém escapa|ninguém vai fugir}: {roda|todo mundo aqui}, agora.
{eu sei que parece bobagem|vai parecer bobo}, mas {confia em mim|vem assim mesmo}.
{a gente mora junto e mal conversa|a gente vive no mesmo lugar e quase não para}. {senta aqui|vem}.
# exp.torce
{isso vai dar ruim|já vi que vai sobrar pra mim}.
{eu só vim pela comida|se tiver comida eu fico}.
{tá, mas é rápido|cinco minutos, hein}.
{finalmente uma coisa diferente|até que enfim alguém inventou alguma coisa}. | ext+
eu fico olhando daqui, pode ser? | ext-
# exp.nunca.diz
eu nunca {oque}.
{tá, minha vez|lá vai}: eu nunca {oque}.
{podem rir|sem julgamento}: eu nunca {oque}. {nunca mesmo|juro}.
# exp.nunca.ja
{tá bom, eu já|eu já, e não me orgulho}. {uma vez só|foi há muito tempo}.
por que só a minha mão levantou?
{eu já|já, e faria de novo}. {próxima|vamos em frente}.
não olha pra mim assim. {todo mundo já fez isso|quem nunca}.
# exp.nunca.zomba
{x}?! {justo você|de todo mundo aqui}!
{eu sabia|eu tinha certeza}, {x}. {tava na cara|sempre soube}.
{x}, depois você me conta essa história toda.
# exp.gratidao.diz
{v}, {obrigad[o/a]|eu queria te agradecer}. {você nem percebeu, mas me ajudou|teve um dia aí que você segurou as pontas sem saber}.
eu agradeço {a presença de {x}|por {x} estar aqui}. é isso. {sem discurso|não sei falar bonito}.
{x}, você é a primeira pessoa que eu procuro quando {dá errado|aperta}. {obrigad[o/a]|eu precisava te falar}.
{x} me {escuta|ouve} até quando eu não falo nada. {é raro isso|pouca gente faz isso}.
# exp.gratidao.recebe
{eu não tava preparad[o/a] pra isso|poxa}. {obrigad[o/a]|agora eu não sei o que fazer com a mão}.
{v}... {vem cá|me dá um abraço}.
{eu só fiz o que qualquer pessoa faria|não foi nada}. {mas eu guardei isso|mas obrigad[o/a]}.
# exp.gratidao.falta
{x}, ninguém falou de você, e isso tá errado. {obrigad[o/a] por ontem|você faz falta e a gente não diz}.
espera, {falta uma pessoa|não acabou}. {x}, eu reparo no que você faz. {todo dia|sempre}.
# exp.gratidao.so
tudo bem. {eu já imaginava|não precisa}.
{legal, gente|bonito}. {eu vou pegar uma água|já volto}.
# exp.capsula.escreve
{eu escrevi o que eu espero|pus uma coisa só}. {quando abrir vocês vão ver|não vale perguntar}.
{escrevi e risquei três vezes|a minha tem uma frase}. {ficou o que importa|é curta, mas é verdade}.
espero que quando a gente abrir isso {ainda esteja todo mundo aqui|a gente ria}.
# exp.capsula.sim
eu escrevi "{desejo}". e {aconteceu|foi}. {não acredito|olha só}.
"{desejo}", eu pus. {deu certo|foi mais ou menos assim que aconteceu}. {quem diria|eu quase não escrevi isso}.
# exp.capsula.nao
eu escrevi "{desejo}". {é|bom}. {ainda não|não foi dessa vez}.
"{desejo}". {eu tinha esquecido que queria isso|engraçado, hoje eu escreveria outra coisa}.
# exp.capsula.muda
{quem escreveu isso fui eu|essa letra é minha}? {eu era outra pessoa|parece que faz um ano}.
{lendo agora|ouvindo em voz alta}, {eu me preocupava com cada coisa|dá vontade de abraçar quem eu era}.
# exp.oculto.da
{o meu amigo oculto|quem eu tirei} {gosta de silêncio e finge que não|repara em tudo e não diz nada|faz mais do que fala}. é {x}. é {pres}.
{x}, {fui eu que te tirei|eu tirei você}. {pres}. {não é grande coisa|fiz com o que tinha}.
# exp.oculto.ama
{você reparou|como você sabia}? {é a minha cara|é exatamente isso}, {v}.
{ninguém nunca me deu uma coisa assim|eu vou guardar isso}. {obrigad[o/a]|obrigad[o/a] mesmo}.
# exp.oculto.sem
ah. {legal|que... diferente}. {obrigad[o/a], viu|adorei}.
{é pra comer ou pra pendurar|o que que é}? {brincadeira|tô brincando}. {obrigad[o/a]|valeu}.
# exp.imita.faz
{adivinha quem eu sou|prestem atenção}: "{frase}".
{agora eu sou {x}|olha {x}}: "{frase}". {igualzinho|é ou não é}?
# exp.imita.ri
{eu não falo assim|eu nunca disse isso}! {tá, falo|bom, talvez eu fale}.
{hahaha|para}! {tá igual|até o jeito de parar}.
# exp.imita.fere
{é assim que você me vê|então é isso que vocês acham}?
{engraçado|muito engraçado}. {próximo|passa pro próximo}.
# exp.queda.cai
{tá. olhos fechados|lá vou eu}. {você tá aí mesmo|segura, hein}, {v}?
{se eu cair, a culpa é sua|vou no três}, {v}. {um, dois|confio em você}.
# exp.queda.segura
{te peguei|peguei}. {eu disse|viu}?
{nunca ia deixar|podia cair de olho aberto que eu pegava}.
# exp.queda.trava
{não consigo|não dá}. {desculpa|não é você}. {o corpo não vai|é o corpo que não deixa}.
{eu botei o pé pra trás, né|eu travei}. {desculpa, {v}|eu queria confiar mais}.
# exp.queda.falha
{escapou|desculpa}! {machucou|tá inteir<o/a>}? {eu juro que tava olhando|minha mão escorregou}.
# exp.pote.muito
eu pus {quase tudo|bastante}. {se todo mundo fizer igual, todo mundo ganha|não custa tentar}.
# exp.pote.pouco
{eu? pus o normal|pus o que dava}. {por quê|quem quer saber}?
# exp.pote.revolta
tem {gente|alguém} aqui que {põe pouco e come igual|só tira}. {eu sei fazer conta|a conta não fecha}.
{na próxima eu ponho nada também|se é assim, eu paro de pôr}. {ninguém é trouxa|cansei}.
# exp.pote.orgulho
{olha isso|viram}? {quando todo mundo põe, sobra|a gente junto rende mais}.
# exp.bolo.justo
metade pra cada. {nem pensei muito|qual a dúvida}?
{corta no meio|metade para cada um}. {o jogo é bobo|eu durmo melhor assim}.
# exp.bolo.pouco
{eu fico com oito, você com dois|esse pedacinho é seu}. {é pegar ou largar|melhor que nada, não}?
# exp.bolo.aceita
{dois é mais que zero|tá, eu aceito}. {mas eu vi, hein|vou lembrar disso}.
# exp.bolo.recusa
{não|recuso}. {prefiro ficar sem|ninguém come, então}. {é pelo jeito que você ofereceu|não é pelo bolo}.
# exp.bolo.feliz
{gostei de ver|assim dá gosto}, {v}. {fechado|aceito}.
# exp.linhas.cede
{é... a segunda|a mesma que eles}. {acho|deve ser}.
{bom, se todo mundo acha|vou na de vocês}. {a segunda|a do meio}.
# exp.linhas.firme
{gente, é a primeira|não, é a primeira}. {olha direito|tá na cara}. {vocês tão me zoando|que que tá acontecendo aqui}?
{posso ser <o/a> únic<o/a>, mas é a primeira|eu não vou dizer o que eu não tô vendo}.
# exp.linhas.conta
{x}, a gente combinou. {era pra ver se você ia na nossa|todo mundo errou de propósito}. {calma|respira}.
# exp.linhas.depois
{eu sabia|eu vi certo}! {eu achei que tava ficando mal da vista|duvidei de mim}. {que coisa horrível|isso mexe com a gente}.
# exp.ordem.manda
{pula num pé só|senta no chão|troca de lugar com quem tá do lado|vira pra parede}. {porque eu mandei|sem perguntar}.
{anda até a parede e volta|conta até trinta em voz alta|tira um sapato}. {agora|tá anotado aqui}.
# exp.ordem.faz
{tá|tá bom}. {pra que isso|não sei por que eu tô fazendo isso}.
{se é pra fazer, eu faço|pronto, fiz}. {feliz|contente}?
# exp.ordem.nega
{não|por quê}? {quem te deu essa prancheta|uma prancheta não faz ninguém mandar em mim}?
{isso não faz sentido nenhum|eu não vou}. {e vocês também não deviam|alguém precisava dizer}.
# exp.ordem.larga
{cansei disso|toma a prancheta}. {eu tava gostando e me assustei|esquisito como a gente se acostuma rápido}.
# exp.passo.anda
{eu|é, eu}. {nunca tinha contado isso aqui|pouca gente sabe}.
{esse passo é meu|esse eu conheço}. {pesa, viu|achei que ia andar sozinh[o/a]}.
# exp.passo.fim
{olha onde a gente parou|olha a distância}. {a linha era a mesma|e todo mundo saiu do mesmo lugar}.
{eu nunca tinha pensado nisso|eu achava que era só esforço}. {obrigad[o/a] por me contarem|vou ficar com isso na cabeça}.
# exp.passo.pergunta
{x}, eu não sabia. {por que você nunca falou|quer falar disso depois}?
# exp.dilema.lado
{eu fico deste lado|pra mim é isto aqui}. {não consigo pensar diferente|e durmo bem com isso}.
{olha, eu já passei por isso|falar é fácil}. {fico aqui|é deste lado}.
# exp.dilema.contra
{e se fosse com você|você diz isso porque não foi com você}, {v}?
{eu entendo, mas não concordo|respeito, mas não}. {tem gente no meio disso|não é tão simples}.
# exp.dilema.muda
{espera|sabe que}... {você me convenceu|faz sentido}. {vou mudar de lado|dá licença}.
# exp.juri.acusa
{senhoras e senhores|atenção}: {x} é <acusado/acusada> de {crime}. {eu tenho provas|eu vi com estes olhos}.
# exp.juri.defende
{meritíssimo|protesto}! {x} {não estava bem naquele dia|é uma vítima do sistema|tem família}.
# exp.juri.culpa
{culpad«o/a»|a casa decidiu: culpad«o/a»}! {a pena é fazer café para todos|que sirva de exemplo}.
# exp.juri.livre
{inocente|por falta de provas, livre}! {mas a gente tá de olho|desta vez passa}.
# exp.juri.reu
{eu quero um advogado melhor|isso é perseguição}! {eu confesso, mas não me arrependo|foi uma vez só}!
# exp.palco.antes
{eu ensaiei no banho|não ensaiei nada}. {sejam gentis|não filmem}.
# exp.palco.bom
{de onde saiu isso|como assim você faz isso}, {x}?! {de novo|mais uma}!
# exp.palco.ruim
{o importante é participar|corajos«o/a»}. {palmas pra coragem|foi... inesquecível}.
# exp.foto.conta
{eu trouxe|isso aqui é} {obj}. {não vale nada, e eu não troco|carrego comigo desde sempre}.
{obj}. {foi de alguém que eu perdi|foi o melhor dia da minha vida}. {quase não trouxe|não sei por que guardei}.
# exp.foto.ouve
{e você nunca contou isso|você guarda isso há quanto tempo}?
{posso segurar|deixa eu ver de perto}? {com cuidado|eu devolvo}.
# exp.silencio.quebra
{gente, a panela|ai, meu pé}! {droga|ah, não}.
{alguém viu|que horas}... {ah|perdi}.
# exp.silencio.depois
{que barulho faz a gente, né|eu ouvi a geladeira pela primeira vez}. {dava pra fazer mais vezes|foi bom}.
{eu descobri que falo demais|dá pra conversar sem falar}. {engraçado isso|quem diria}.
# exp.mutirao.vai
{eu começo daqui, você de lá|cada um pega um canto}. {em meia hora acaba|junto rende}.
# exp.mutirao.fujao
{x}, {tá bonito o serviço|quer uma cadeira}? {tem pano sobrando|pega ali o outro lado}.
# exp.mutirao.fim
{olha isso|ficou outra coisa}. {sozinh[o/a] eu levava três dias|podia ser sempre assim}.
# exp.conto.fim
{isso não fez sentido nenhum|quem começou isso}? {adorei|vamos escrever}.
# exp.mapa.vai
{nem precisei pensar|vim pra cá}. {você sabe por quê|é aqui mesmo}.
# exp.mapa.so
{tô bem aqui|gosto do meio da sala}. {sério|podem ir}.
{engraçado|ninguém veio}. {tudo bem|eu entendo}.
# exp.mapa.busca
{chega pra lá, {v}|dá licença}. {agora você não tá mais sozinh<o/a>|eu fico aqui}.
# exp.carta.escreve
{eu escrevi pra alguém que não tá aqui|a minha é pra uma pessoa daqui}. {não vou ler|não me peçam}.
{saiu uma página inteira|escrevi duas linhas e parei}. {fazia tempo que eu precisava|doeu menos do que eu pensava}.
# exp.carta.entrega
{v}, {isso é seu|toma}. {lê quando estiver sozinh<o/a>|não precisa responder}.
# exp.carta.le
{eu não sabia que você sentia isso|você podia ter me dito}. {obrigad[o/a] por escrever|a gente devia conversar}.
# exp.idades.pergunta
{v}, {do que você se arrepende|o que você faria diferente}?
{a gente deixa de ter medo alguma hora|quando é que a gente se sente adulto}, {v}?
{v}, {como você soube que era a pessoa certa|vale a pena trabalhar tanto}?
{na sua época|quando você tinha a minha idade}, {o que era difícil|do que você ria}, {v}?
# exp.idades.responde
{ninguém sabe o que tá fazendo|a gente nunca se sente adulto}. {só aprende a disfarçar|só fica com mais boleto}.
eu {me preocupei com muita coisa que nunca aconteceu|devia ter ligado mais pra minha mãe}. {é só isso|guarda isso}.
{o medo não passa|o medo muda de assunto}. {a gente é que aprende a andar com ele|mas a gente cresce em volta}.
{arrependimento a gente tem do que não fez|eu teria ido embora antes}. {ou ficado mais|não sei, viu}.
# exp.idades.ouve
{ninguém nunca me respondeu assim|eu achava que você ia rir}. {obrigad[o/a]|vou lembrar disso}.
# exp.escuro.diz
{como ninguém tá vendo minha cara|no escuro eu falo}: {eu ando com medo e não digo|eu sinto falta da minha casa antiga|eu não gosto do que eu virei este ano|eu gosto mais de vocês do que demonstro}.
{posso falar uma coisa|já que tá escuro}? {eu choro no banho às vezes|eu tenho inveja de quem dorme bem|eu queria ser mais calm[o/a] com vocês}.
# exp.escuro.ouve
{eu também|achei que era só eu}. {passa o pão|me dá a mão aqui}.
{ninguém precisa responder nada|obrigad[o/a] por falar}. {fica aqui com a gente|a gente ouviu}.
`);
})(MLS);
