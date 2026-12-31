(function (J) {
'use strict';
const L = J.LANCES = {};
`
tremor 3 2 brasa queda u | rachadura sismografo lustre prateleira quadrocai | O chão tremeu / Tremor / Segurem-se / O chão mexeu / Tudo balançou / Longe dos vidros / Treme tudo / Ninguém corre
apagao 3 2 noite queda u | olhos lampadaapaga disjuntor velaacende fosforo | Apagão / Cadê a luz? / Tudo escuro / Procurem as velas / Escureceu / Quem apagou? / Sem luz / Fósforo, alguém?
luz 2 2 tarde acerto - | lampadaacende disjuntorliga janelas soprovela | Voltou a luz / Luz! / Acendeu / Agora, sim / Adeus, velas / Tem energia / Claro outra vez / Podem soprar as velas
temporal 2 24 chuva trovao u | raios nuvemraio goteiras guardachuva varal | Temporal / O céu desabou / Fechem as janelas / Vem água / Tempo feio / Recolham a roupa / Vai cair o mundo / Trovoada
nevasca 2 24 gelo trovao u | nevada bonecodeneve termometrofrio nuvemneve | Nevasca / Tudo branco / Ninguém sai / Fechou o tempo / Mais um cobertor / Neve até a porta / Frio de verdade / Sumiu o caminho
agua 2 24 mar acerto - | goteiras balde nuvemraio torneira | Tem água / Água do céu / Encham tudo / Baldes para fora / Na hora certa / Sede adiada / Água! / Caiu do céu
comida 2 40 festa campainha - | paraquedas caminhao despensa bandeja cesta | Chegou comida / A mesa agradece / Comida! / Entrega / Hoje tem jantar / Despensa abastecida / Olha o que chegou / Peguem os pratos
mantimentos 2 12 mato lider - | mochila portaentra despensa cesta pegadas | {a} voltou! / Deu certo lá fora / Abre a porta, é {a} / Valeu a viagem / Olha quem chegou / De volta, e com peso / O que {a} trouxe? / Ninguém voltou à toa
ratos 2 24 cobre erro - | ratinhos queijo ratoeira despensavazia | Ratos / Visita na despensa / Alguém comeu antes / Roeram tudo / Cadê o pão? / Pezinhos na cozinha / Perdemos comida / Não era o vento
achado 2 24 tarde acerto - | bau lupa caixabrilha lanterna | Achado! / Olha só isto / Sorte grande / Estava aqui o tempo todo / {a} achou comida / Um tesouro / Tem mais! / Quem procura, acha
fogo 3 4 brasa plantao u | chamas extintor baldefogo fumaca | Fogo! / Cheiro de queimado / Faísca / Água, rápido / Pegou fogo / Afastem as cortinas / Fumaça / Corre aqui
fogueira 2 48 brasa acerto - | fogueira gravetos chamas fosforo | Fez-se o fogo / Fogo aceso / Primeira chama / Agora tem calor / Cheguem perto / Deu faísca / {a} fez fogo / Acendeu!
contato 3 20 azul radio - | radio morse radar sinalizador antena | Sinal no rádio / Tem alguém ouvindo / Uma voz do outro lado / Resgate por perto? / Contato / Aumenta o volume / Ouviram? / Não desliga
resgate 3 0 mar helice u | helicoptero sinalizador portaabre radar bandeira | O resgate chegou / Chegaram! / Acabou a espera / Podem sair / Tem gente lá fora / Abram a porta / É hoje / Mãos para o alto, de alegria
parto 3 0 alba suspense - | relogiocorre pezinhos mamadeira mao | É agora / Está na hora / O bebê vem aí / Água quente, já / Chamem ajuda / Respira, {a} / Segurem a mão de {a} / Vai nascer
gravidez 2 0 alba bebe - | coracaoduplo sapatinhos mamadeira calendario | Vem bebê aí / Será? / {a} tem novidade / Mais uma cadeira / Dois corações / Notícia pequenina / Alguém a caminho / Comecem o enxoval
nascimento 3 0 alba bebe - | cegonha pezinhos mobile berco balao | Nasceu! / Chegou ao mundo / Primeiro choro / Mais um nome na casa / Olha quem chegou / Dez dedinhos / Falem baixo / Uma vida nova
morte 3 0 noite sino s | velaapaga petalas retratoluto cadeira estrelasobe | {a} / Adeus, {a} / Um silêncio por {a} / {a} se foi / Fica a saudade / Uma luz a menos / Para {a} / Faltou alguém à mesa
despedida 2 10 roxo sino s | petalas velas flores estrelasobe | Despedida / Um minuto / Em memória / O grupo se juntou / Palavras difíceis / Flores / Ninguém fala alto / Até um dia
casamento 3 0 vinho vence - | aneis bolonoivos sinos rostoscoracao arroz | Sim! / Casaram / {a} e {b} / Viva o casal / Aliança no dedo / Joguem arroz / Teve choro / Disseram sim
pedido 2 24 vinho erro - | anelcaixa coracaoparte rostoscostas relogiocorre | Ainda não / A resposta foi não / Joelho no chão / Fica para depois / Que silêncio / Anel guardado / Não foi hoje / Um dia, quem sabe
namoro 3 0 festa coracao - | coracaoune rostoscoracao maosdadas flecha banco | {a} e {b} / É oficial / Tem casal novo / Finalmente / Já era hora / Mãos dadas / Agora é namoro / Quem diria
fim 3 0 chuva eliminado - | coracaoparte rostoscostas fotorasga caixafotos | Acabou / Cada um para um lado / {a} e {b}, fim / Devolve a blusa / Caminhos separados / Coração partido / Fim da história / Silêncio entre os dois
briga 2 30 brasa voto - | rostosbatem punhos estilhaco portabate balaozinho | Briga! / Fechou o tempo / Subiu o tom / {a} contra {b} / Sai da frente / Ninguém respira / Portas batendo / Agora esquentou
pazes 2 60 mato acerto - | bandeira rostosabraco cha arcoiris | Pazes / Passou / Bandeira branca / {a} e {b} se acertaram / Enfim, conversa / Página virada / Já era tempo / Desculpa aceita
alianca 2 40 lima lider - | maosdadas nocorda rostosmao pecas | Aliança / Combinado / {a} + {b} / Fechou / Aperto de mão / Até quando? / Temos um pacto / Segredo de dois
segredo 2 30 roxo suspense - | cochicho olho cadeadoabre megafone | Vazou! / O segredo saiu / Todo mundo já sabe / Boca aberta / Psiu… tarde demais / Quem contou? / Correu a casa / Não era para contar
flagra 2 40 cobre suspense - | lanterna lupa olho potevazio | Flagra / Mão na lata / Alguém viu / Explica isso, {a} / De novo a despensa / Sem desculpa / Na hora errada / Olhos por toda parte
traicao 3 0 vinho erro - | mascara rostoscostas bolsovazio cartas | Traição / Levou tudo / Pelas costas / {a} virou a mesa / Confiou em quem? / Não sobrou nada / Golpe / Era tudo teatro
motim 2 20 brasa voto - | punho megafone correntequebra balaozinho | Não! / {a} disse não / Motim / Chega de ordens / Quem manda aqui? / Braços cruzados / Ordem recusada / Subiu a temperatura
lider 3 30 cobre lider - | coroa bussola rostoluz bandeira | {a} no comando / Nova liderança / Agora é com {a} / Todos olham para {a} / Alguém tem que decidir / O grupo escuta {a} / Uma voz na frente / Sigam {a}
decisao 2 30 aco lider - | maosvoto urna martelo carimbo | Decidido / Mãos levantadas / O grupo votou / Votação encerrada / Está combinado / A maioria falou / Vai ser assim / Voto contado
impasse 2 30 aco erro - | nocorda balanca balaozinho relogiocorre | Ninguém cede / Sem acordo / Cada cabeça, um voto / Travou / Fica para amanhã / Empacou / Todo mundo tem razão / Voltamos ao começo
expedicao 2 20 mato aviso - | mochila pegadas mapa portasai bussola | {a} saiu / Lá fora / Porta aberta / Boa sorte, {a} / Volta logo / Mochila nas costas / Alguém teve coragem / O mapa e a sorte
ferido 3 10 brasa aviso - | curativo pulso cruz rostoluz | {a} se feriu / Traz o curativo / Cuidado! / Abre espaço / Doeu / Água e pano limpo / Devagar com {a} / Não foi leve
doenca 2 30 lima aviso - | termometro cruz pulso cama | Febre / {a} de cama / O termômetro subiu / Lavem as mãos / Cobertor para {a} / Não está bem / Tem remédio? / Repouso
aniversario 3 0 festa palmas - | bolovelas presente balao confete | Parabéns, {b}! / Hoje tem bolo? / É dia de {b} / Mais um ano / Faz um pedido / Uma vela no que tiver / Cantem! / Que dia é hoje?
sonho 3 0 tarde vence - | estrelasobe balao trofeu janelas | Sonho realizado / {a} conseguiu / Quem diria, {a} / Valeu esperar / Enfim / Era isto / Da gaveta para a vida / Anos esperando por hoje
marco 2 20 azul lider - | livro calendario escada portasai | Vida nova / {a} virou a página / Outro capítulo / Começa agora / Quem te viu, {a} / Um passo grande / Mudou tudo / Daqui para a frente
mudanca 3 0 tarde campainha - | caixamudanca chave portasai caminhao | Malas na porta / {a} foi viver / Um quarto vazio / Chave nova / Tchau, {a} / Liga quando chegar / Saiu do ninho / A casa ficou maior
chegada 3 0 lima campainha - | portaentra campainha mala capacho | Chegou gente / Mais um prato / Porta aberta / Quem é? / Cara nova / Abram espaço / Tem gente nova / Batem à porta
bicho 3 0 mato acerto - | patas pote coleira portaentra | Quatro patas / Posso ficar? / Olhem esses olhos / Veio sem coleira / Chegou com fome / Já tem nome / Família maior / Ninguém resistiu
missao 3 0 roxo suspense - | envelope olho mascara maquina | Missão secreta / Psiu / Só você sabe / Ordem lacrada / Olhos abertos / Segredo entregue / Ninguém desconfia / Envelope fechado
prova 3 0 azul prova - | cronometro apito trofeu largada alvo | Valendo! / Hora da prova / Preparem-se / Em suas marcas / Cronômetro zerado / Quem aguenta? / Começa a prova / Sem choro
divisao 3 0 cobre lider - | camas balanca pratos duasportas | A casa se divide / Quem fica bem? / Dois lados / Colchão bom, colchão ruim / Escolha ingrata / Cada um no seu lado / Nem todos / Metade sorri
discordia 3 0 brasa voto - | placas dedos microfone estilhaco | Discórdia / Falem na cara / Hora da verdade / Nome e sobrenome / Ninguém escapa / Placas na mão / Sem rodeio / Vai doer
indica 3 0 roxo voto - | urna dedos cedula holofotes | Berlinda / Quem vai? / Alguém em risco / Votos na urna / Diga um nome / Silêncio na sala / Escolha difícil / A cadeira quente
conselho 3 0 brasa voto - | tocha urna fogueira cedula | Conselho / O grupo decide / Um voto de cada / Sentem em roda / Hoje alguém sai / A palavra é do grupo / Escreva o nome / Todos na mesma roda
eliminacao 3 0 vinho suspense - | portaabre mala holofotes velaapaga relogiocorre | Noite de eliminação / Alguém sai hoje / Malas prontas / Últimos minutos / Coração na boca / A porta vai abrir / Quem fica? / Respirem fundo
corte 3 0 aco suspense - | tesoura tabela linha alvo | Corte / Os últimos saem / Somem os pontos / A linha é aqui / Faltou ponto / Quem ficou atrás? / Tabela fechada / Sem segunda chance
mesa 3 0 vinho suspense - | dedos mascara olho velas | Alguém mente / Mesa de acusação / Apontem / Olha o suor / Quem é? / Dedo em riste / Ninguém pisca / Falsidade à mesa
dilema 3 0 lima suspense - | duasportas moeda balanca mascara | Dividir ou trair / Confia? / Duas portas / Olho no olho / Promessa é dívida / Escolha às cegas / E se for mentira? / Um segundo para pensar
fone 3 0 tarde telefone - | telefone campainha relogiocorre megafone | Triiim! / Atende! / Quem corre? / O telefone / Prêmio ou problema / Alguém pega? / Está tocando / Três toques
festa 3 0 festa festa - | globo vinil confete microfone | Festa! / Aumenta o som / Hoje pode / Luz colorida / Pista aberta / Tirem os sapatos / Cuidado com o que dizem / Dancem
casais 3 0 vinho coracao - | coracaoune flecha maosdadas pecas | Formem pares / Quem com quem? / Escolha alguém / Dois a dois / Coração na mão / Quem olhou primeiro? / Quem sobra? / Par perfeito?
papeis 3 0 aco suspense - | chapeu chave correntequebra cartas | Quem manda? / Sorteio de papéis / De que lado? / A sorte veste / Farda ou número / Dois lados da porta / Um manda, outro obedece / Tirem um papel
ordens 3 0 aco aviso - | megafone chapeu carimbo martelo | Ordem do dia / Cumpra-se / Quem manda falou / Sem discutir / Hoje vai ser assim / Escutem bem / Nova regra / Ao trabalho
troca 3 0 roxo lider - | setas chapeu moeda pecas | Troca! / O jogo virou / Quem mandava obedece / Tudo ao contrário / Agora é a sua vez / Cadeiras trocadas / Do outro lado / Giro completo
volta 3 0 lima campainha - | portaentra caixabrilha mascara setas | De volta! / Adivinhem quem / Não acabou / Achou que era o fim? / Surpresa / Segunda chance / Abre essa porta / Olha quem é
repescagem 3 0 mar prova - | boia cronometro escada moeda | Última chance / Quem volta? / Nada está perdido / Mais uma vida / Uma fresta na porta / Tudo ou nada / Repescagem / Ainda dá
final 3 0 tarde lider - | trofeu cortina holofotes fogos podio | Grande final / É agora / Só um nome / Chegou o dia / A última noite / Tudo por isto / Fim do caminho / Quem leva?
balanco 3 0 azul palmas - | cortina claquete fogos calendario | Acabou / Fim da temporada / Abram as portas / Foi isto / Luzes acesas / Última foto / Contem tudo / Até aqui
saiu 3 0 vinho eliminado - | tvdesliga fotoqueima malaanda luzapaga quadrocai portasai | {a} / Tchau, {a} / {a} sai / A porta é para {a} / {a}, sua mala / Fim para {a} / Um lugar a menos / Adeus, {a}
vence 3 0 tarde vence - | trofeu coroa fogos confete podio | {a} venceu! / Deu {a} / É {a}! / Vitória de {a} / O prêmio é de {a} / Ninguém segurou {a} / Papel picado para {a} / O último nome: {a}
ganhou 3 0 azul vence - | trofeu medalha podio rostoluz confete | {a} venceu / Deu {a} / Ponto para {a} / {a} levou / Que prova! / Na frente: {a} / Palmas para {a} / Ninguém alcançou {a}
`.trim().split('\n').forEach(l => { const p = l.split('|').map(x => x.trim()), c = p[0].split(' '); L[c[0]] = { p: +c[1], descanso: +c[2] * 60, tinta: c[3], som: c[4], urgente: c[5].indexOf('u') >= 0, sobrio: c[5].indexOf('s') >= 0, desenhos: p[1].split(' '), tit: p[2].split(' / ') }; });

const SINAIS = [
  ['tremor', /^O chão tremeu/], ['apagao', /^Acabou a luz/], ['luz', /^A luz voltou|conseguiu religar a luz/], ['temporal', /^Caiu um temporal/], ['nevasca', /^Uma nevasca/], ['agua', /deu para juntar água|vasilhas na chuva encheram/], ['comida', /^Chegou a comida do dia|conseguiram entregar água e comida|cesta de mantimentos/], ['mantimentos', / voltou com (água|comida) para /], ['ratos', /atraiu ratos/], ['achado', /achou uma caixa de comida e avisou/], ['fogo', /^Uma faísca pegou/], ['fogueira', /conseguiu acender uma fogueira|conseguiu fazer fogo|montou um fogareiro/],
  ['contato', /equipes de resgate na região/], ['resgate', /^O resgate chegou|^Uma equipe encontrou/], ['parto', /entrou em trabalho de parto/], ['gravidez', /está esperando um bebê/], ['nascimento', /^Nasceu (?!uma amizade)/], ['morte', /não resistiu [^.]*\.$|^\S+ não voltou\.$/], ['despedida', /^O grupo se reuniu para se despedir/], ['casamento', / se casaram\.$/], ['pedido', / em casamento, e .* ainda não quer/], ['namoro', / começaram a namorar/], ['fim', / terminaram o namoro| se separaram\.$| terminou com /],
  ['traicao', / traiu .* e levou tudo/], ['briga', / começaram a brigar por causa/], ['pazes', / fizeram as pazes/], ['alianca', / fecharam uma aliança/], ['segredo', / espalhou o seu segredo/], ['flagra', /^(?!Ninguém).* vi(?:u|ram) (?!.*fingiu que não viu).*(?:comida|despensa)/], ['motim', / se recusou a obedecer/], ['lider', /^O grupo (?:começa a seguir|passou a ouvir mais)/], ['decisao', /^O grupo decidiu/], ['impasse', /^O grupo não chegou a um acordo/], ['expedicao', / saiu para procurar mantimentos/], ['ferido', / voltou com ferimentos| se machucou na prova/], ['doenca', / está com febre/],
  ['aniversario', / lembrou primeiro: é aniversário de /], ['sonho', / realizou um sonho antigo/], ['mudanca', / saiu de casa para viver a própria vida/], ['marco', / se aposentou\.$| chegou à vida adulta| terminou os estudos| largou tudo e recomeçou/], ['chegada', / entrou no jogo\.$| para morar junto\.$| adotaram /], ['bicho', / apareceu na porta, e .* Vai se chamar /], ['ganhou', /^(?!O time ).* venceu a prova /],
];
J.lanceDe = txt => { for (const s of SINAIS) if (s[1].test(txt)) return s[0]; return ''; };
J.LANCE_DO_QUADRO = { prova: 'prova', vip: 'divisao', discordia: 'discordia', indica: 'indica', conselho: 'conselho', eliminacao: 'eliminacao', falso: 'eliminacao', corte: 'corte', mesa: 'mesa', dilema: 'dilema', fone: 'fone', festa: 'festa', casais: 'casais', papeis: 'papeis', ordens: 'ordens', troca: 'troca', volta: 'volta', repescagem: 'repescagem', chegada: 'chegada', final: 'final', balanco: 'balanco' };
})(MLS);
