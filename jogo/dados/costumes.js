(function (J) {
'use strict';
J.FUNCOES = {
  dormir: { fala: -.6, junto: -.2, depois: 'noite', abriga: .35, vira: 'o dormitório', faz: 'dormir' }, comer: { fala: .5, junto: .6, vira: 'o refeitório', faz: 'comer' }, estar: { fala: .4, junto: .5, vira: 'o ponto de encontro', faz: 'ficar' },
  lavar: { fala: -.2, junto: -.6, vira: 'o banheiro', faz: 'se lavar' }, treinar: { fala: 0, junto: .2, antes: 8, vira: 'a academia', faz: 'treinar' }, ler: { fala: -.8, junto: -.2, depois: 'tarde', vira: 'o canto de leitura', faz: 'ler e estudar' },
  rezar: { fala: -.8, junto: .3, antes: 25, vira: 'o lugar de oração', faz: 'rezar' }, trabalhar: { fala: -.3, junto: 0, antes: 20, vira: 'a sala de trabalho', faz: 'trabalhar' }, curar: { fala: -.5, junto: -.3, antes: 40, vira: 'a enfermaria', faz: 'cuidar de quem está mal' },
  plantar: { fala: 0, junto: .1, depois: 'manha', vira: 'a horta', faz: 'plantar' }, servir: { fala: 0, junto: 0, vira: 'a oficina', faz: 'consertar coisas' }, guardar: { fala: 0, junto: -.1, abriga: .3, vira: 'o depósito', faz: 'guardar coisas' },
  brincar: { fala: .8, junto: .7, depois: 'tarde', vira: 'o lugar de brincar', faz: 'brincar' }, festa: { fala: .9, junto: 1, depois: 'noite', antes: 45, vira: 'o salão de festa', faz: 'se divertir' }, ver: { fala: -.6, junto: .5, depois: 'noite', antes: 30, vira: 'a sala de cinema', faz: 'assistir' },
  agua: { fala: .5, junto: .6, depois: 'tarde', antes: 8, vira: 'o lugar do banho', faz: 'entrar na água' }, criar: { fala: -.1, junto: 0, vira: 'o ateliê', faz: 'criar' }, comprar: { fala: .1, junto: 0, antes: 10, vira: 'a despensa', faz: 'pegar mantimentos' },
  passar: { fala: .2, junto: 0, vira: 'a passagem', faz: 'passar' }, natureza: { fala: .2, junto: .3, depois: 'tarde', vira: 'o acampamento', faz: 'andar' }, aquecer: { fala: .4, junto: .8, vira: 'a sala quente', faz: 'se esquentar' },
};
const T = `quarto dormir fala=-.4
sala estar fala=.6 depois=refeicao
cozinha comer fala=.6 abriga=.3
banheiro lavar junto=-1 depois=esforco
praca comer fala=.7 junto=.8
mercado comprar
caixas passar fala=.1
almoxarifado guardar
escritorio trabalhar
enfermaria curar
patio estar depois=refeicao
praia agua junto=.8 depois=manha
mata natureza fala=-.1
nascente agua fala=.1 junto=0 depois=manha
corredor passar fala=-.1
quartoCrianca dormir fala=.1 junto=.2
salaAula ler fala=-.5 antes=15
biblioteca ler fala=-.9 junto=-.4
rua passar fala=.4
parque natureza fala=.4 junto=.5 depois=manha
parquinho brincar
academia treinar fala=-.1 depois=trabalho
bar festa fala=.9 depois=trabalho antes=20
templo rezar fala=-.9 junto=.5 antes=35
celeiro guardar fala=.1
fazenda plantar
pomar plantar fala=.2 junto=.3
acampamento natureza fala=.6 junto=.8 depois=noite
oficina servir
loja comprar fala=.2
salaoJogos brincar depois=trabalho
cinema ver fala=-.9
piscina agua junto=.8 depois=esforco
lavanderia servir fala=.3 depois=manha abriga=.2
garagem servir fala=.1 depois=manha
estacao passar fala=.1 antes=20
hospital curar fala=-.7 antes=50
laboratorio trabalhar fala=-.4
atelie criar fala=-.2
porao guardar fala=-.2 abriga=.6
conves natureza fala=.4 junto=.5
deserto natureza fala=-.2
neve natureza fala=.1
cela dormir fala=-.2 junto=0
varanda estar fala=.3 junto=.2 depois=refeicao
museu ver fala=-.8 depois=tarde antes=30
vazio passar fala=0
terreno passar fala=.2
acougue comprar fala=.3
adega guardar fala=-.1 abriga=.4 depois=noite
banco trabalhar fala=-.5 antes=25
alfaiataria criar fala=.1 antes=15
alojamento dormir fala=-.2 junto=.2
ambulatorio curar antes=35
apartamento estar fala=.3
arquibancada ver fala=.9 junto=1 depois=tarde antes=15
arquivo ler fala=-.6 junto=-.4 abriga=.2
atelieArtes criar fala=-.3
auditorio ver fala=-.8 antes=35
banheiroPublico lavar fala=-.6 junto=-1
barbearia estar fala=.7 antes=10
bilheteria passar fala=.1
boate festa fala=.4 antes=70
boliche brincar fala=.8 junto=.9 depois=noite
brinquedoteca brincar fala=.6
cafeteria comer fala=.3 junto=.2 depois=manha antes=10
camarim lavar fala=.3 junto=.2 depois=noite
campoFutebol treinar fala=.7 junto=1 depois=tarde
capela rezar fala=-1 junto=.1
centralMonitoramento trabalhar fala=-.4
centroCirurgico curar fala=-.9 junto=-.6
salaCirurgia curar fala=-.9 junto=-.7
churrasco comer fala=.9 junto=1 depois=tarde antes=20
clinica curar fala=-.6 antes=45
consultorioDentista curar fala=-.4 antes=40
cozinhaIndustrial servir fala=.2 junto=.3 abriga=.4
deposito guardar fala=0
dormitorio dormir fala=-.5 junto=.1
elevador passar fala=-.6 junto=-.3
escadaria passar fala=0 depois=trabalho
estacionamento passar fala=0
estudioDanca treinar fala=.1 junto=.6
estudioFoto criar fala=.3 antes=40
estudioMusical criar fala=-.4 junto=.5 depois=noite
estufa plantar fala=-.1 abriga=.5
farmacia comprar fala=-.1
conveniencia comprar fala=.3 depois=noite
salaEspera estar fala=-.6 junto=-.4 antes=20
salaReuniao trabalhar fala=0 junto=.4 antes=25
salaControle trabalhar fala=-.3
salaJantar comer fala=.6 junto=.8 depois=noite
salaMaquinas servir fala=-.1 abriga=.7
salaMusculacao treinar fala=-.2 depois=trabalho
salaServidores trabalhar fala=-.5 abriga=.5
salaTerapia curar fala=.2 junto=-.8 antes=20
salaoBeleza estar fala=.8 junto=.3 antes=10
salaoFestas festa antes=80
sauna lavar fala=-.3 junto=.6 depois=esforco toalha=1 abriga=.95
solario agua fala=.1 junto=.2 depois=manha
teatro ver fala=-1 antes=60
vestiarioAcademia lavar fala=.4 junto=.4 depois=esforco toalha=.9
vestiarioLoja lavar fala=0 junto=-.5
vestiarioEsportivo lavar fala=.6 junto=.7 depois=esforco toalha=.9
mecanica servir fala=.2
padaria comprar fala=.3 depois=manha
metro passar fala=-.3 antes=10
quartoHotel dormir fala=-.4 junto=-.1
recepcao passar fala=.2 junto=0
restaurante comer fala=.2 junto=.7 depois=noite antes=45
ringue treinar fala=.3 junto=.6
saguao passar fala=.2 junto=.2
exposicao ver fala=-.7 junto=.2 depois=tarde antes=30
interrogatorio trabalhar fala=-.6 junto=-.6
revelacao criar fala=-.5 junto=-.6
trofeus ver fala=-.2 junto=0 depois=tarde
velorioSala rezar fala=-.9 junto=.7 antes=45
quadra treinar fala=.6 junto=.9 depois=tarde
tunel passar fala=-.2 abriga=.3
viveiro plantar fala=.1
jardim estar fala=.1 junto=.1 depois=manha
pasto plantar fala=.1
pontoOnibus passar fala=0 antes=10
observatorio ver fala=-.5 junto=.2 depois=noite antes=10
areia agua fala=.5 depois=tarde
coqueiral natureza fala=.4 junto=.4
clareira natureza fala=.5 junto=.7 depois=noite
campo natureza fala=.3
rio agua fala=.3 depois=tarde
encosta natureza fala=0 junto=.1
caverna natureza fala=0 junto=.6 abriga=.5
termas agua fala=-.1 junto=.6 depois=esforco toalha=.3 abriga=.6
ponteComando trabalhar fala=-.2 junto=.2
dormitorioNave dormir fala=-.5
estufaNave plantar fala=-.1 depois=trabalho abriga=.3
suporteVida servir fala=-.2
refeitorioNave comer fala=.7 junto=.9
salaTorpedos servir fala=-.4
vagaoPassageiros estar fala=-.2 junto=0 antes=15
vagaoLeito dormir fala=-.8
vagaoRestaurante comer fala=.3 depois=noite antes=20
embarque passar fala=0 antes=30
picadeiro ver fala=.6 junto=.9 antes=20
arena ver fala=.9 junto=1 antes=20
confessionarioSala rezar fala=-.4 junto=-1 antes=12
salaVotacao trabalhar fala=-.6 junto=.4 antes=30
quartoLider dormir fala=.2 junto=.4
mina servir fala=-.1 abriga=.4
cais natureza fala=.2 junto=.2 depois=manha
salaoNobre festa fala=.1 junto=.8 antes=80
galeriaSegredos ver fala=-.5 junto=-.2
feira comprar fala=.8 junto=.4 depois=manha
aldeia estar fala=.6 junto=.8
geleira natureza fala=-.1
baseGelo servir fala=.2 junto=.5 abriga=.4
laje estar fala=.8 junto=.8 depois=tarde
farol trabalhar fala=-.3 junto=-.4 abriga=.4
casaArvore brincar fala=.6 junto=.5
estudioTV trabalhar fala=.2 junto=.4 antes=40
redacao trabalhar fala=.3 junto=.2
cassino festa fala=.5 junto=.5 antes=40
parqueDiversoes brincar fala=.8 junto=1 antes=20
zoologico natureza fala=.4 junto=.7
cabineAviao estar fala=-.4 junto=0 antes=20
ruinas natureza fala=-.2 junto=.3
quartelBombeiros trabalhar fala=.3 junto=.6
lanHouse brincar fala=.2 junto=.5 depois=tarde`;
J.COSTUMES = {};
J.somarCostumes = txt => { for (const l of txt.trim().split('\n')) { const x = l.trim().split(' '), o = J.COSTUMES[x[0]] = Object.assign({ fala: 0, junto: 0, depois: '', antes: 0, toalha: 0, abriga: 0 }, J.FUNCOES[x[1]], { f: x[1] }); delete o.vira; delete o.faz; for (const y of x.slice(2)) { const i = y.indexOf('='), v = y.slice(i + 1); o[y.slice(0, i)] = isNaN(+v) ? v : +v; } } };
J.somarCostumes(T);
J.FAZ_DE = {}; const faz = (f, l) => { for (const id of l.split(' ')) J.FAZ_DE[id] = f; };
faz('dormir', 'dormir cochilar montarCama'); faz('comer', 'comer lanchar cozinhar cafe comerGuardado lavarLouca'); faz('estar', 'conversar desabafar cartas radio descansar celular ouvirMusica gesto carinho'); faz('lavar', 'banho lavarSe arrumarSe'); faz('treinar', 'exercitar jogarJunto'); faz('ler', 'ler estudar'); faz('rezar', 'rezar velar'); faz('trabalhar', 'trabalhar jogar'); faz('curar', 'tratar'); faz('plantar', 'horta regar adubar'); faz('servir', 'consertar desmontar lavarRoupa cuidarRoupa montarFogo montarBacia'); faz('brincar', 'brincar brincarNo brincarCom petBrincar'); faz('ver', 'verTV assistir apreciar'); faz('agua', 'nadar'); faz('criar', 'criar tocar'); faz('aquecer', 'esquentar');
J.CARGOS = {
  cozinha: { a: 'cozinheira', b: 'cozinheiro', t: 'cozinha', acoes: 'cozinhar', cedo: 30, precisa: ['horta', 'busca'], cuida: 'da cozinha' },
  horta: { a: 'jardineira', b: 'jardineiro', t: 'horta', acoes: 'horta regar adubar colher pescar', cedo: 20, precisa: ['busca'], cuida: 'das plantas' },
  limpeza: { t: 'limpeza', acoes: 'limpar lavarLouca levarLixo lavarRoupa cuidarRoupa esvaziarBalde', cedo: 10, precisa: ['busca'], cuida: 'da limpeza' },
  conserto: { t: 'consertos', acoes: 'consertar desmontar montarFogo montarBacia montarCama montarLatrina', ops: 'fazer armar erguer', cedo: 0, precisa: ['busca'], cuida: 'dos consertos' },
  busca: { t: 'busca', acoes: 'explorar sairCompras buscarAgua', cedo: 15, precisa: ['cozinha', 'saude'], cuida: 'das buscas' },
  criancas: { t: 'crianças', acoes: 'alimentar trocar darBanho ninar vestir', ops: 'banhar fralda deitarQuem passarOlho', cedo: 0, precisa: ['cozinha'], cuida: 'dos pequenos' },
  saude: { t: 'saúde', acoes: 'tratar', ops: 'curarBicho', cedo: 0, precisa: ['busca'], cuida: 'de quem adoece' },
  guarda: { t: 'vigia', acoes: 'vigiar vigiarComida', cedo: 10, precisa: ['busca'], cuida: 'da entrada' },
  bichos: { t: 'bichos', acoes: 'petAlimentar petLimpar petPassear cuidarBicho colherOvos tirarLeite petAquario', ops: 'servirBicho banharBicho encherVasilha limparCaixa', cedo: 0, precisa: ['limpeza'], cuida: 'dos bichos' },
};
J.TEXTOS_COSTUME = {
  cargo: ['De tanto repetir, {p} ficou responsável por cuidar {c}.', 'Ninguém combinou nada, mas todo mundo já sabe: quem cuida {c} é {p}.', '{p} virou a referência da casa quando o assunto é cuidar {c}.', 'Já não se discute: cuidar {c} é com {p}.', 'Aos poucos, {p} tomou para si cuidar {c}.', 'Quando falta alguém para cuidar {c}, todos olham para {p}.'],
  larga: ['{p} já não é mais quem cuida {c}.', 'Outra pessoa assumiu cuidar {c}, no lugar de {p}.', '{p} deixou de cuidar {c}, e quase ninguém comentou.'],
  passa: ['Quem cuidava {c} era {q}. Agora é {p}.', '{p} tomou o lugar de {q} para cuidar {c}.', 'Cuidar {c} mudou de mãos: saiu {q}, entrou {p}.'],
  parceria: ['{p} e {q} se acertaram: {p} cuida {c} e {q} cuida {d}.', 'Para dar conta, {p} pediu parceria: {q} assume cuidar {d}.', '{q} topou dividir o peso com {p} e vai cuidar {d}.', 'Trato feito: {p} fica com a parte {c}, {q} com a parte {d}.'],
  recusa: ['{p} pediu ajuda para cuidar {d}, mas {q} não quis.', '{q} preferiu não assumir cuidar {d}. {p} segue sem parceria.'],
  virou: ['{l} já não é o que era: virou {v}.', 'De tanto usarem para {f}, {l} virou {v}.', 'Ninguém decidiu, mas {l} agora é {v}.', 'O nome continua o mesmo, só que {l} virou {v}.'],
  cai: ['As boas maneiras ficaram para trás. Cada um se vira como pode.', 'Ninguém mais repara em como o outro está vestido. A preocupação é outra.', 'O que era feio de fazer deixou de ser. A situação manda mais que o costume.'],
  velhos: ['Na idade de {p}, vergonha de vestiário já é coisa do passado.', '{p} já passou da fase de ter cerimônia em vestiário.', '{p} não faz questão nenhuma de cerimônia ali dentro.'],
  consulta: ['{p} marcou uma consulta para {d}, às {h}.', 'Ficou marcado: {p} vai ao médico {d}, às {h}.', '{p} conseguiu horário no médico: {d}, às {h}.'],
  voltou: ['{p} voltou da consulta com tudo em dia.', '{p} saiu do consultório de alma leve: está tudo bem.', 'A consulta de {p} terminou bem, com recomendação de descanso.'],
  socorro: ['{p} saiu às pressas para o pronto-socorro, do jeito que estava.', 'Não deu tempo de nada: {p} foi direto para o pronto-socorro.', '{p} correu para o pronto-socorro sem nem trocar de roupa.'],
};
J.PEDE_ROUPA.acao.sairConsulta = { fino: .35 };
Object.assign(J.FALTAS, { vapor: { vale: 30, diz: 'ali dentro se fica de toalha' } }); J.TRAJES.toalha.cobre = { vapor: 1 };
J.PEDE.sairConsulta = { visto: 1 }; J.PEDE.sairSocorro = {};
})(MLS);
