(function (J) {
'use strict';
J.PAPEIS = {
  enfermagem: { nome: 'Enfermagem', jeito: 'cura', turno: [7, 13], gostos: { tratar: 1.6 } },
  cozinha: { nome: 'Cozinha', jeito: 'cozinha', turno: [17, 23], gostos: { cozinhar: 1.7 } },
  seguranca: { nome: 'Segurança', jeito: 'vigia', turno: [18, 24], gostos: { vigiar: 1.8, explorar: 1.3 } },
  ensino: { nome: 'Ensino', jeito: 'mediacao', turno: [8, 12], gostos: { ler: 1.4, consolar: 1.4 } },
  eletrica: { nome: 'Elétrica', jeito: 'conserto', turno: [8, 17], gostos: { consertar: 2 } },
  estudante: { nome: 'Estudos', turno: [13, 18], gostos: { jogar: 1.4, trabalhar: 1.2 } },
  musica: { nome: 'Música', turno: null, gostos: { tocar: 1.9 } },
  comercio: { nome: 'Comércio', turno: [9, 18], gostos: { limpar: 1.2, conversar: 1.2 } },
  aposentadoria: { nome: 'Aposentadoria', turno: null, gostos: { regar: 1.7, cartas: 1.5, radio: 1.5 } },
  entregas: { nome: 'Entregas', turno: [10, 16], gostos: { explorar: 1.4, caminhar: 1.4 } },
  obras: { nome: 'Construção', jeito: 'conserto', turno: [7, 16], gostos: { consertar: 1.7, explorar: 1.15 } },
  tecnologia: { nome: 'Tecnologia', jeito: 'conserto', turno: [9, 18], gostos: { trabalhar: 1.4, jogar: 1.4, celular: 1.3, consertar: 1.2 } },
  salao: { nome: 'Salão de beleza', turno: [9, 18], gostos: { conversar: 1.35, consolar: 1.2 } },
  roca: { nome: 'Agricultura', turno: [6, 14], gostos: { horta: 2, regar: 1.7, explorar: 1.15 } },
  transporte: { nome: 'Transporte', turno: [6, 15], gostos: { explorar: 1.4, caminhar: 1.2, radio: 1.4 } },
  limpeza: { nome: 'Limpeza', turno: [6, 14], gostos: { limpar: 1.5, lavarLouca: 1.4 } },
  psicologia: { nome: 'Psicologia', jeito: 'mediacao', turno: [10, 17], gostos: { consolar: 1.7, pazes: 1.3 } },
  resgate: { nome: 'Resgate', jeito: 'vigia', turno: [7, 19], gostos: { explorar: 1.6, tratar: 1.4, vigiar: 1.3 } },
  artes: { nome: 'Artes', turno: null, gostos: { tocar: 1.3, ler: 1.3, pensar: 1.4 } },
  criancas: { nome: 'Cuidado infantil', jeito: 'mediacao', turno: [8, 17], gostos: { consolar: 1.4, cozinhar: 1.15, cartas: 1.2 } },
  pesquisa: { nome: 'Pesquisa', turno: [9, 17], gostos: { ler: 1.6, trabalhar: 1.3, pensar: 1.2 } },
  procura: { nome: 'Procurando trabalho', turno: null, gostos: { celular: 1.2, trabalhar: 1.2, andarNervoso: 1.2 } },
  medicina: { nome: 'Medicina', jeito: 'cura', turno: [7, 19], gostos: { tratar: 1.8, ler: 1.2 } },
  direito: { nome: 'Direito', jeito: 'mediacao', turno: [9, 18], gostos: { ler: 1.3, conversar: 1.2, pazes: 1.2 } },
  jornalismo: { nome: 'Jornalismo', turno: [10, 18], gostos: { conversar: 1.3, radio: 1.5, ler: 1.3 } },
  pesca: { nome: 'Pesca', turno: [4, 11], gostos: { pescar: 2.2, nadar: 1.4, ficarSo: 1.2 } },
  padaria: { nome: 'Padaria', jeito: 'cozinha', turno: [4, 11], gostos: { cozinhar: 1.7, cafe: 1.3 } },
  costura: { nome: 'Costura', jeito: 'conserto', turno: [8, 17], gostos: { criar: 1.6, cuidarRoupa: 1.8, radio: 1.3 } },
  marcenaria: { nome: 'Marcenaria', jeito: 'conserto', turno: [8, 17], gostos: { consertar: 1.8, criar: 1.5, improvisar: 1.4 } },
  mecanica: { nome: 'Mecânica', jeito: 'conserto', turno: [8, 18], gostos: { consertar: 1.9, radio: 1.2 } },
  veterinaria: { nome: 'Veterinária', jeito: 'cura', turno: [8, 17], gostos: { tratar: 1.5, petCarinho: 1.8, petAlimentar: 1.5, cuidarBicho: 1.8 } },
  treino: { nome: 'Educação física', turno: [6, 14], gostos: { exercitar: 2, nadar: 1.4, jogarJunto: 1.3 } },
  fotografia: { nome: 'Fotografia', turno: null, gostos: { apreciar: 1.7, explorar: 1.3, criar: 1.4 } },
  fe: { nome: 'Liderança religiosa', jeito: 'mediacao', turno: [8, 12], gostos: { rezar: 2.4, consolar: 1.7, pazes: 1.5 } },
  atuacao: { nome: 'Teatro', turno: null, gostos: { criar: 1.4, conversar: 1.2, ouvirMusica: 1.3 } },
  internet: { nome: 'Criação de conteúdo', turno: null, gostos: { celular: 2, conversar: 1.2, criar: 1.3 } },
  jardinagem: { nome: 'Jardinagem', turno: [7, 15], gostos: { regar: 2, horta: 1.9, apreciar: 1.4 } },
  turismo: { nome: 'Turismo', jeito: 'mediacao', turno: [9, 17], gostos: { explorar: 1.6, conversar: 1.3, caminhar: 1.4 } },
  contabilidade: { nome: 'Contabilidade', turno: [9, 18], gostos: { trabalhar: 1.5, ler: 1.1 } },
  engenharia: { nome: 'Engenharia', jeito: 'conserto', turno: [8, 17], gostos: { consertar: 1.5, trabalhar: 1.3, improvisar: 1.3 } },
  bebe: { nome: 'Bebê', turno: null, gostos: {} }, infantil: { nome: 'Educação infantil', turno: [8, 12], gostos: { brincar: 1.4 } }, fundamental: { nome: 'Ensino fundamental', turno: [7, 12], gostos: { brincar: 1.15, estudar: 1.1 } }, medio: { nome: 'Ensino médio', turno: [7, 13], gostos: { estudar: 1.2, celular: 1.4, jogar: 1.3 } },
};

J.HABITOS = {
  doisBanhos: { nome: 'toma dois banhos por dia', queda: { higiene: 1.9 }, contra: 'foge' }, foge: { nome: 'foge do banho', peso: { higiene: .4 }, contra: 'doisBanhos' },
  poucaAgua: { nome: 'esquece de beber água', peso: { sede: .5 }, contra: 'garrafa' }, garrafa: { nome: 'vive com uma garrafa de água', peso: { sede: 1.4 }, contra: 'poucaAgua' },
  largaLouca: { nome: 'larga a louça suja', gostos: { lavarLouca: .3 }, contra: 'limpaTudo' }, limpaTudo: { nome: 'não aguenta ver sujeira', peso: { limpeza: 1.9 }, gostos: { limpar: 1.4, lavarLouca: 1.4 }, contra: 'largaLouca' },
  ronca: { nome: 'ronca alto' }, falaAlto: { nome: 'fala alto' }, canta: { nome: 'canta no banho' },
  belisca: { nome: 'belisca o dia todo', queda: { fome: 1.3 }, gostos: { lanchar: 1.4 }, contra: 'pula' }, pula: { nome: 'pula refeições', peso: { fome: .6 }, contra: 'belisca' },
  cafe: { nome: 'não funciona sem café', gostos: { cafe: 2 } },
  coruja: { nome: 'dorme tarde', sono: 1.6, contra: 'madruga' }, madruga: { nome: 'acorda cedo', sono: -1.6, contra: 'coruja' },
  fofoca: { nome: 'adora uma fofoca', gostos: { conversar: 1.15 }, contra: 'guarda' }, guarda: { nome: 'guarda tudo para si', gostos: { desabafar: .15 }, contra: 'fofoca' },
  abraca: { nome: 'gosta de abraçar', queda: { afeto: 1.5 }, gostos: { abracar: 1.6 } }, reza: { nome: 'reza todo dia', gostos: { rezar: 2.4 } },
  adia: { nome: 'deixa tudo para depois', gostos: { limpar: .4, lavarLouca: .5, trabalhar: .6 }, contra: 'serao' }, serao: { nome: 'leva trabalho para casa', gostos: { trabalhar: 1.6 }, contra: 'adia' },
  cochila: { nome: 'cochila depois do almoço', gostos: { cochilar: 2 } }, ansioso: { nome: 'cozinha para acalmar a cabeça', gostos: { cozinhar: 1.5 } },
  leitura: { nome: 'lê antes de dormir', gostos: { ler: 1.7 } }, tela: { nome: 'não larga o celular', gostos: { celular: 1.9 } }, caminha: { nome: 'caminha todo dia', gostos: { caminhar: 1.8 } },
  aSos: { nome: 'precisa de um tempo a sós', gostos: { ficarSo: 1.9, pensar: 1.3 }, queda: { sossego: 1.25 } }, plantas: { nome: 'conversa com as plantas', gostos: { regar: 2, horta: 1.4 } },
  noticias: { nome: 'acompanha as notícias no rádio', gostos: { radio: 1.8 } }, cama: { nome: 'arruma a cama assim que levanta', peso: { limpeza: 1.25 } },
  queixa: { nome: 'reclama de quase tudo', gostos: { reclamar: 1.5 } }, naoDizNao: { nome: 'não consegue dizer não', gostos: { lavarLouca: 1.4, consolar: 1.3, reclamar: .5 } }, baralho: { nome: 'leva baralho a sério', gostos: { cartas: 1.9 } },
  guardaTudo: { nome: 'guarda tudo que um dia pode servir', gostos: { improvisar: 1.5 }, contra: 'jogaFora' },
  jogaFora: { nome: 'joga fora até o que ainda presta', gostos: { levarLixo: 1.6, limpar: 1.15 }, contra: 'guardaTudo' },
  atrasa: { nome: 'chega em cima da hora em tudo', contra: 'antecipa' },
  antecipa: { nome: 'chega sempre meia hora antes', contra: 'atrasa' },
  planeja: { nome: 'faz lista para tudo', gostos: { trabalhar: 1.15 }, contra: 'impulso' },
  impulso: { nome: 'decide na hora e pensa depois', gostos: { explorar: 1.2 }, contra: 'planeja' },
  empresta: { nome: 'pega emprestado e esquece de devolver' },
  corrige: { nome: 'corrige o português dos outros', gostos: { ler: 1.2 } },
  interrompe: { nome: 'interrompe todo mundo', gostos: { conversar: 1.1 }, contra: 'escutaMais' },
  escutaMais: { nome: 'escuta mais do que fala', gostos: { consolar: 1.3 }, contra: 'interrompe' },
  frio: { nome: 'está sempre com frio', gostos: { mexerJanela: 1.2 }, contra: 'calor' },
  calor: { nome: 'está sempre com calor', gostos: { nadar: 1.2 }, contra: 'frio' },
  banhoLongo: { nome: 'toma banho de meia hora', queda: { higiene: 1.1 } },
  sonecas: { nome: 'coloca cinco despertadores', sono: .6 },
  novelas: { nome: 'não perde um capítulo', gostos: { assistir: 1.6, verTV: 1.5 } },
  receitas: { nome: 'inventa receita com o que tiver', gostos: { cozinhar: 1.6 } },
  treina: { nome: 'treina antes de qualquer coisa', gostos: { exercitar: 2 } },
  chama: { nome: 'chama todo mundo para a mesa', gostos: { comer: 1.05, conversar: 1.15 } },
  economiza: { nome: 'apaga a luz de todo cômodo vazio' },
  presenteia: { nome: 'dá presente fora de hora', gostos: { dividir: 1.5 } },
  observa: { nome: 'fica olhando a vida pela janela', gostos: { olharJanela: 2, apreciar: 1.3 } },
  colecionaHistoria: { nome: 'conta a mesma história toda semana', gostos: { conversar: 1.15 } },
  resmunga: { nome: 'resmunga baixinho o dia inteiro', gostos: { falarSozinho: 1.8 } },
  silencio: { nome: 'precisa de silêncio para comer', queda: { sossego: 1.15 } },
  chinelo: { nome: 'arrasta o chinelo pela casa' },
  adota: { nome: 'fala com qualquer bicho que encontra', gostos: { petCarinho: 1.8, cuidarBicho: 1.7 } },
  perguntas: { nome: 'pergunta o porquê de tudo', gostos: { conversar: 1.3 } }, luzAcesa: { nome: 'só dorme com a luz acesa' }, separaPrato: { nome: 'separa a comida no prato' }, boca: { nome: 'põe tudo na boca' }, acordaNoite: { nome: 'acorda de madrugada', queda: { energia: .8 } }, paninho: { nome: 'dorme com um paninho' }, gargalha: { nome: 'gargalha por qualquer coisa', sente: { alegria: 1.3 } }, balbucia: { nome: 'conversa numa língua só sua' },
};
J.MANIAS = {
  assobia: { nome: 'assobia enquanto faz as coisas', gesto: 'nota' }, coleciona: { nome: 'coleciona tampinhas' }, passos: { nome: 'conta os passos', gostos: { caminhar: 1.15 } }, fila: { nome: 'põe tudo em fileira', peso: { limpeza: 1.1 } },
  risada: { nome: 'ri nas horas erradas', gesto: 'riso' }, dedos: { nome: 'estala os dedos', gesto: 'agir' }, caderno: { nome: 'anota tudo num caderno', gesto: 'agir' }, apelido: { nome: 'põe apelido em todo mundo', gostos: { conversar: 1.08 } },
  porta: { nome: 'confere a porta três vezes', gostos: { vigiar: 1.25 } }, cantarola: { nome: 'cantarola sem perceber', gesto: 'nota' }, cabelo: { nome: 'mexe no cabelo quando pensa', gesto: 'pensar' }, proverbios: { nome: 'tem um provérbio para tudo' },
  bateria: { nome: 'batuca em qualquer mesa', gesto: 'nota' }, sozinho: { nome: 'fala sem ninguém por perto', gesto: 'falar' }, horoscopo: { nome: 'lê o horóscopo de todo mundo' }, numeros: { nome: 'soma as placas dos carros' },
  danca: { nome: 'dança quando acha que ninguém vê', gesto: 'dancar' }, unhas: { nome: 'rói as unhas', gesto: 'pensar' }, sorte: { nome: 'não sai sem o amuleto', ini: { esperanca: 4 } }, relogio: { nome: 'olha as horas sem parar', gesto: 'agir' },
  desenha: { nome: 'rabisca em qualquer papel', gesto: 'agir' }, cheira: { nome: 'cheira tudo antes de comer' }, imita: { nome: 'imita os outros', gesto: 'festa' }, alonga: { nome: 'se alonga no meio da conversa', gesto: 'festa' }, chupaDedo: { nome: 'chupa o dedo' }, colher: { nome: 'joga a colher no chão' }, puxaCabelo: { nome: 'puxa o cabelo de quem chega perto' },
};
J.MEDOS = {
  nenhum: { nome: 'diz que não tem medo de nada', sente: { medo: .8 } }, escuro: { nome: 'tem medo do escuro' }, fechado: { nome: 'não suporta lugar fechado', queda: { sossego: 1.1 } }, sangue: { nome: 'passa mal quando vê sangue', gostos: { tratar: .4 } }, doenca: { nome: 'tem pavor de adoecer', peso: { higiene: 1.25 } },
  solidao: { nome: 'tem medo de ficar sem ninguém', queda: { social: 1.2 }, gostos: { ficarSo: .4 } }, conflito: { nome: 'foge de discussão', gostos: { reclamar: .5, pazes: 1.3 } }, faltar: { nome: 'tem medo de que falte comida', gostos: { esconder: 1.5, vigiarComida: 1.4 } }, bichos: { nome: 'tem horror a bicho', gostos: { limpar: 1.15 } },
  multidao: { nome: 'se sente mal no meio de muita gente', queda: { sossego: 1.2 } }, perder: { nome: 'tem medo de perder quem ama', gostos: { abracar: 1.2, tratar: 1.2 } }, fracasso: { nome: 'tem medo de falhar', sente: { vergonha: 1.3, culpa: 1.15 } }, trovao: { nome: 'se assusta com trovão' },
  monstro: { nome: 'acha que tem um monstro embaixo da cama' }, estranhos: { nome: 'estranha quem não conhece' }, barulho: { nome: 'se assusta com barulho' },
};
J.HISTORIAS = {
  perdeu: { nome: 'perdeu alguém muito próximo', gostos: { consolar: 1.25 }, sente: { tristeza: 1.12 } }, migrou: { nome: 'mudou de estado sem conhecer ninguém', gostos: { conversar: 1.08, explorar: 1.1 } }, irmaos: { nome: 'ajudou a criar os irmãos', gostos: { cozinhar: 1.2, dividir: 1.3 } },
  fome: { nome: 'já passou fome', gostos: { esconder: 1.35, dividir: 1.35, vigiarComida: 1.3 }, peso: { fome: 1.12 } }, voluntario: { nome: 'já ajudou desabrigados de uma enchente', gostos: { tratar: 1.35, explorar: 1.2, dividir: 1.3 }, ini: { esperanca: 5 } }, doenca: { nome: 'venceu uma doença grave', ini: { esperanca: 8 }, peso: { higiene: 1.1 } },
  acidente: { nome: 'sobreviveu a um acidente', sente: { medo: 1.12 }, gostos: { explorar: .85 } }, falencia: { nome: 'perdeu tudo num negócio', gostos: { vigiarComida: 1.2 }, ini: { estresse: 4 } }, premio: { nome: 'já ganhou um prêmio pelo que faz', sente: { alegria: 1.08 } }, estrada: { nome: 'viveu um ano na estrada', gostos: { explorar: 1.35, caminhar: 1.2 } },
  quartel: { nome: 'serviu no quartel', gostos: { vigiar: 1.4, limpar: 1.15 }, sente: { medo: .85 }, sono: -.5 }, separacao: { nome: 'passou por uma separação difícil', gostos: { desabafar: 1.2, paquerar: .8 } }, golpe: { nome: 'levou um golpe de alguém de confiança', gostos: { vigiarComida: 1.3 }, desconfia: 1 }, palco: { nome: 'já cantou para muita gente', gostos: { tocar: 1.6 } },
  recomeco: { nome: 'recomeçou do zero depois dos quarenta', ini: { esperanca: 6 } }, salvou: { nome: 'já salvou a vida de alguém', gostos: { tratar: 1.4 }, sente: { medo: .88 } }, segredo: { nome: 'guarda um segredo há anos', gostos: { desabafar: .7, pensar: 1.3 } }, afastou: { nome: 'não fala com a própria família', gostos: { pazes: .8, ficarSo: 1.2 }, desconfia: .6 },
  festa: { nome: 'sempre foi a alma das festas', gostos: { conversar: 1.12, tocar: 1.2, cartas: 1.2 }, sente: { alegria: 1.1 } }, mar: { nome: 'passou meses no mar', gostos: { ficarSo: 1.2 }, sente: { medo: .92 } }, pacato: { nome: 'teve uma vida tranquila até aqui', ini: { estresse: -4 } }, bolsa: { nome: 'estudou com bolsa a vida inteira', gostos: { ler: 1.3 } },
  abrigo: { nome: 'já morou num abrigo', gostos: { dividir: 1.4 }, sente: { medo: .95 } }, invento: { nome: 'já criou uma invenção que funcionou', gostos: { consertar: 1.5 } },
  paisSeparados: { nome: 'viu a família se separar', sente: { tristeza: 1.1 } }, escolaNova: { nome: 'acabou de mudar de escola', gostos: { conversar: 1.1 } }, campeonato: { nome: 'ganhou um campeonato na escola', sente: { alegria: 1.1 } }, dente: { nome: 'acabou de perder um dente' }, imaginario: { nome: 'tem uma amizade que só ela vê', gostos: { brincar: 1.2 } }, cedoDemais: { nome: 'nasceu antes da hora', ini: { saude: -4 } }, passos: { nome: 'está aprendendo a andar', gostos: { caminhar: 1.6 } }, sorrisos: { nome: 'sorri para todo mundo', sente: { alegria: 1.15 } },
};
J.FORCAS = {
  escuta: { nome: 'saber escutar', gostos: { consolar: 1.3 } }, humor: { nome: 'bom humor', sente: { alegria: 1.12, tristeza: .92 } }, paciencia: { nome: 'paciência', sente: { raiva: .8 } }, maos: { nome: 'mãos habilidosas', gostos: { consertar: 1.4, cozinhar: 1.1 } }, memoria: { nome: 'memória', gostos: { cartas: 1.2 } }, lideranca: { nome: 'puxar o grupo', lidera: 1 },
  calma: { nome: 'sangue-frio', sente: { medo: .78, raiva: .9 } }, improviso: { nome: 'improvisar', gostos: { consertar: 1.2, explorar: 1.15 } }, persuasao: { nome: 'convencer os outros', lidera: .6 }, carinho: { nome: 'cuidar de quem está perto', gostos: { abracar: 1.2, tratar: 1.2, dividir: 1.2 } }, disciplina: { nome: 'disciplina', gostos: { limpar: 1.15, trabalhar: 1.15 } }, faro: { nome: 'perceber quando algo está errado', gostos: { vigiar: 1.25 } }, fofura: { nome: 'derreter qualquer um' },
};
J.VALORES = {
  familia: { nome: 'a família', gostos: { abracar: 1.1 } }, justica: { nome: 'a justiça', gostos: { reclamar: 1.25, dividir: 1.2 } }, liberdade: { nome: 'a liberdade', gostos: { caminhar: 1.15, explorar: 1.15 }, preso: 1 }, fe: { nome: 'a fé', gostos: { rezar: 1.7 }, ini: { esperanca: 6 } }, lealdade: { nome: 'a lealdade', gostos: { consolar: 1.15 } }, conforto: { nome: 'o conforto', gostos: { descansar: 1.25, limpar: .9 } },
  saber: { nome: 'o conhecimento', gostos: { ler: 1.3 } }, reconhecimento: { nome: 'o reconhecimento', sente: { vergonha: 1.2 } }, paz: { nome: 'a paz', gostos: { pazes: 1.4, reclamar: .7 } }, trabalho: { nome: 'o trabalho', gostos: { trabalhar: 1.3, limpar: 1.1 } }, amizade: { nome: 'a amizade', gostos: { conversar: 1.1, dividir: 1.2 } }, brincar: { nome: 'brincar', gostos: { brincar: 1.3 } }, colo: { nome: 'colo' },
};
J.BRIGAS = { explode: { nome: 'explode e logo passa', sente: { raiva: 1.3 }, gostos: { reclamar: 1.3, pazes: 1.4 } }, guarda: { nome: 'guarda mágoa', gostos: { pazes: .55, reclamar: .8 } }, evita: { nome: 'finge que não foi nada', gostos: { reclamar: .45 } }, conversa: { nome: 'chama para conversar', sente: { raiva: .9 }, gostos: { pazes: 1.4 } }, piada: { nome: 'desarma com piada', sente: { raiva: .85 } }, birra: { nome: 'faz birra', sente: { raiva: 1.25 }, gostos: { pazes: 1.5 } }, choro: { nome: 'chora', sente: { tristeza: 1.2 } } };
J.CONDICOES = { nenhuma: { nome: '' }, costas: { nome: 'dor nas costas', gostos: { limpar: .75, horta: .7 } }, alergia: { nome: 'alergia', peso: { limpeza: 1.2 } }, pressao: { nome: 'pressão alta', ini: { saude: -4, estresse: 3 } }, asma: { nome: 'asma', gostos: { explorar: .75, limpar: .8 }, ini: { saude: -4 } }, enxaqueca: { nome: 'enxaqueca', queda: { sossego: 1.2 } }, joelho: { nome: 'joelho ruim', gostos: { caminhar: .6, explorar: .7 } }, insonia: { nome: 'insônia', sono: 1, queda: { energia: 1.06 } }, diabetes: { nome: 'diabetes', queda: { fome: 1.1, sede: 1.15 }, ini: { saude: -4 } }, miopia: { nome: 'miopia' } };
J.CORACOES = { procura: { nome: 'quer encontrar alguém', gostos: { paquerar: 1.4 } }, tranquilo: { nome: 'não tem pressa no amor' }, saudade: { nome: 'sente falta de um antigo amor', gostos: { paquerar: .7, pensar: 1.2 } }, viuvez: { nome: 'sente falta de quem perdeu', gostos: { paquerar: .5, pensar: 1.2 }, sente: { tristeza: 1.08 } }, fechado: { nome: 'prefere não se envolver', gostos: { paquerar: .35 } }, recem: { nome: 'está se refazendo de um relacionamento', gostos: { paquerar: .8, desabafar: 1.3 } } };
J.CRIACOES = { capital: 'cresceu numa cidade grande', interior: 'cresceu no interior', litoral: 'cresceu perto do mar', sitio: 'cresceu num sítio', estrangeiro: 'nasceu em outro país' };
J.LARES = { irmaos: 'dividiu o quarto com irmãos', unico: 'não teve irmãos', avos: 'foi criação dos avós', cheia: 'cresceu com a casa sempre cheia', mudancas: 'mudou de casa muitas vezes', cedo: 'começou a trabalhar cedo' };
J.SONHOS = { negocio: 'abrir o próprio negócio', viajar: 'dar a volta ao mundo', casa: 'ter casa própria', estudar: 'voltar a estudar', pazes: 'fazer as pazes com a família', musica: 'gravar um disco', netos: 'ver os netos crescerem', livro: 'escrever um livro', sitio: 'morar num sítio', mar: 'viver perto do mar', restaurante: 'ter um restaurante', danca: 'aprender a dançar', familia: 'formar uma família', abrir: 'abrir um projeto social', dinheiro: 'nunca mais se preocupar com dinheiro', reencontro: 'reencontrar alguém do passado', maratona: 'correr uma maratona', horta: 'viver do que planta', espaco: 'viajar para o espaço', jogar: 'jogar futebol num time grande', canal: 'ter um canal famoso', faculdade: 'entrar na faculdade', dinossauro: 'ver um dinossauro de verdade', filhote: 'ganhar um cachorro', brinquedo: 'alcançar aquele brinquedo' };
J.PETS = { cachorro: 'um cachorro', gato: 'um gato', passarinho: 'um passarinho', peixe: 'um peixe', tartaruga: 'uma tartaruga' };
J.COMIDAS = { feijoada: 'feijoada', lasanha: 'lasanha', sushi: 'sushi', pizza: 'pizza', moqueca: 'moqueca', churrasco: 'churrasco', paodequeijo: 'pão de queijo', acai: 'açaí', coxinha: 'coxinha', sopa: 'sopa', macarrao: 'macarrão', tapioca: 'tapioca', bolo: 'bolo de cenoura', strogonoff: 'strogonoff', cuscuz: 'cuscuz', salada: 'salada', hamburguer: 'hambúrguer', peixe: 'peixe frito', pamonha: 'pamonha', brigadeiro: 'brigadeiro', leite: 'leite', papinha: 'papinha' };
J.TEMAS = {
  musica: ['🎵', 'música'], comida: ['🍕', 'comida'], futebol: ['⚽', 'futebol'], livros: ['📖', 'livros'], jogos: ['🎮', 'jogos'], familia: ['👪', 'família'], trabalho: ['💼', 'trabalho'], cinema: ['🎬', 'filmes'], natureza: ['🌱', 'plantas'], viagem: ['🌍', 'viagens'],
  danca: ['💃', 'dança'], ciencia: ['🔭', 'ciência'], historia: ['🏰', 'história'], moda: ['👗', 'moda'], carros: ['🚗', 'carros'], novela: ['📺', 'novela'], bichos: ['🐶', 'bichos'], pesca: ['🎣', 'pescaria'], corrida: ['🏃', 'corrida'], arte: ['🎨', 'arte'], brinquedos: ['🎈', 'brinquedos'], escola: ['🎒', 'a escola'],
};

const N = v => +v, entre01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
J.etapa = i => i < 3 ? 0 : i < 13 ? 1 : i < 18 ? 2 : i < 65 ? 3 : 4;
const LACOS = { filho: ['filha', 'filho'], neto: ['neta', 'neto'], irmao: ['irmã mais nova', 'irmão mais novo'], sobrinho: ['sobrinha', 'sobrinho'] };
J.laco = (p, r) => { const i = { a: 0, b: 1 }[p.e.apres], l = LACOS[p.laco]; return l && i != null ? 'É ' + l[i] + ' de ' + r.nome + '.' : p.laco === 'criacao' ? 'Vive com ' + r.nome + ', que cuida da criação.' : 'É da família de ' + r.nome + '.'; };
function escolherResp(sorte, idade, elenco) {
  const l = elenco.filter(q => q.idade >= 18).map(q => { const d = q.idade - idade; return { q, d, w: d < 14 ? .25 : d < 18 ? .4 : d <= 42 ? 3 + (q.filhos ? 3 : 0) : d <= 75 ? 1.1 : .3 }; }); if (!l.length) return null;
  let s = 0; for (const x of l) s += x.w; let k = sorte() * s; for (const x of l) if ((k -= x.w) <= 0) return x; return l[0];
}
const laco = (sorte, d) => sorte() < .08 ? 'criacao' : d < 17 ? (sorte() < .7 ? 'irmao' : 'sobrinho') : d <= 44 ? (sorte() < .86 ? 'filho' : 'sobrinho') : 'neto';
J.vincular = (elenco, sorte) => {
  let ok = true; const ve = id => elenco.find(q => q.uid === id && q.idade >= 18);
  for (const p of elenco) { if (p.idade >= 18) { p.resp = 0; p.laco = ''; continue; } if (ve(p.resp)) continue; const x = escolherResp(sorte || Math.random, p.idade, elenco); if (!x) { p.resp = 0; ok = false; continue; } p.resp = x.q.uid; p.laco = laco(sorte || Math.random, x.d); }
  for (const q of elenco) { const n = elenco.filter(p => p.resp === q.uid && p.laco === 'filho').length; if (n > q.filhos) { q.filhos = n; q.e.filhos = String(Math.min(3, n)); } } return ok;
};
J.montarPessoa = e => ({
  e, uid: e.uid || (e.uid = 1 + (Math.random() * 1e9 | 0)), resp: e.resp || 0, laco: e.laco || '', nome: e.nome, sobrenome: e.sobrenome, idade: e.idade, papel: e.papel, cor: e.cor0 || J.corDaRoupa(e), tr: { ext: e.ext, gen: e.gen, org: e.org, cor: e.cor, est: e.est },
  temas: [e.tema1, e.tema2, e.tema3], habitos: [e.habito1, e.habito2, e.habito3].filter(Boolean), manias: [e.mania1, e.mania2], medo: e.medo, historia: e.historia, forca: e.forca, valor: e.valor, brigar: e.brigar, condicao: e.condicao, coracao: e.coracao,
  criacao: e.criacao, lar: e.lar, sonho: e.sonho, pet: e.pet, comida: e.comida, filhos: N(e.filhos), saude: e.saude, crono: e.crono, curio: e.curio, vis: J.visualDe(e),
});
J.novaPessoa = (sorte, usados, fixo) => {
  const nomes = usados.map(u => u.nome), menores = usados.filter(u => u.idade < 18).length, adultos = usados.length - menores; fixo = fixo || {};
  let e = J.amostrar(sorte, fixo, nomes, fixo.fase == null && menores >= adultos);
  if (e.idade < 18) {
    const x = escolherResp(sorte, e.idade, usados); if (x) {
      const l = laco(sorte, x.d), g = x.q.e, perto = (v, d) => Math.round(entre01(v + (sorte() + sorte() - 1) * d) * 1000) / 1000, h = { idade: e.idade }; for (const k in fixo) h[k] = fixo[k];
      if (l !== 'criacao' && g) { const herda = (k, v) => { if (h[k] == null) h[k] = v; }; herda('pele', perto(g.pele, .2)); herda('subtom', perto(g.subtom, .2)); herda('corCab', perto(g.corCab, .16)); if (sorte() < .6) herda('textura', g.textura); if (sorte() < .5 && g.ruivo === 'sim') herda('ruivo', 'sim'); if (sorte() < .45) herda('nariz', g.nariz); if (sorte() < .9) herda('sobrenome', g.sobrenome); herda('criacao', g.criacao === 'estrangeiro' && sorte() < .5 ? 'capital' : g.criacao); }
      e = J.amostrar(sorte, h, nomes); e.resp = x.q.uid; e.laco = l; if (l === 'filho') { const n = usados.filter(u => u.resp === x.q.uid && u.laco === 'filho').length + 1; if (x.q.filhos < n) { x.q.filhos = n; if (g) g.filhos = String(Math.min(3, n)); } }
    }
  }
  e.uid = 1 + (sorte() * 1e9 | 0);
  if (fixo.matiz == null) {
    const outros = usados.map(u => u.e ? u.e.matiz : 0); let b = e.matiz, bd = -1; for (let i = 0; i < 10; i++) { const h = i ? sorte() : e.matiz; let d = 1; for (const o of outros) { const x = Math.abs(h - o); d = Math.min(d, x, 1 - x); } if (d > bd) { bd = d; b = h; } } e.matiz = Math.round(b * 1000) / 1000;
  }
  return J.montarPessoa(e);
};
J.cabeHabito = (lista, h) => lista.indexOf(h) < 0 && !lista.some(x => J.HABITOS[x].contra === h || J.HABITOS[h].contra === x);
J.efeitos = p => [].concat(p.habitos.map(x => J.HABITOS[x]), (p.manias || []).map(x => J.MANIAS[x]), [J.MEDOS[p.medo], J.HISTORIAS[p.historia], J.FORCAS[p.forca], J.VALORES[p.valor], J.BRIGAS[p.brigar], J.CONDICOES[p.condicao], J.CORACOES[p.coracao]]).filter(Boolean);

J.descrever = tr => Object.keys(J.TRACOS).map(k => ({ k, f: Math.abs(tr[k] - .5) })).filter(x => x.f > .11).sort((a, b) => b.f - a.f).slice(0, 2)
  .map(x => J.TRACOS[x.k][tr[x.k] > .5 ? 'alto' : 'baixo']).join(' e ') || 'equilibrada';
const VIVE = { capital: 'vive numa cidade grande', interior: 'vive no interior', litoral: 'vive perto do mar', sitio: 'vive num sítio', estrangeiro: 'nasceu em outro país' }, CASA = { irmaos: 'divide o quarto com irmãos', unico: 'não tem irmãos', avos: 'passa muito tempo com os avós', cheia: 'mora numa casa sempre cheia', mudancas: 'já mudou de casa muitas vezes' };
J.contarVida = (p, resp) => {
  if (p.idade < 18 && p.historia) { const C = t => t.charAt(0).toUpperCase() + t.slice(1), l = resp ? [J.laco(p, resp)] : []; if (p.idade > 2) l.push(C(VIVE[p.criacao]) + ' e ' + CASA[p.lar] + '.');
    l.push(C(J.HISTORIAS[p.historia].nome) + '.', C(J.MEDOS[p.medo].nome) + '. Quando contrariam, ' + J.BRIGAS[p.brigar].nome + '.', 'O que mais importa é ' + J.VALORES[p.valor].nome + '. O ponto forte é ' + J.FORCAS[p.forca].nome + '.'); if (p.pet) l.push('Em casa espera ' + J.PETS[p.pet] + '.'); if (p.condicao !== 'nenhuma') l.push('Convive com ' + J.CONDICOES[p.condicao].nome + '.'); l.push((p.idade > 2 ? 'Sonha em ' : 'Só pensa em ') + J.SONHOS[p.sonho] + '. O prato preferido é ' + J.COMIDAS[p.comida] + '.'); return l; }
  if (!p.historia) return []; const C = t => t.charAt(0).toUpperCase() + t.slice(1), l = [C(J.CRIACOES[p.criacao]) + ' e ' + J.LARES[p.lar] + '.', C(J.HISTORIAS[p.historia].nome) + '.'];
  l.push('Hoje ' + J.CORACOES[p.coracao].nome + (p.filhos ? ' e tem ' + (p.filhos === 1 ? 'um filho' : p.filhos + ' filhos') : '') + (p.pet ? '. Em casa espera ' + J.PETS[p.pet] : '') + '.');
  l.push('O que mais importa é ' + J.VALORES[p.valor].nome + '. O ponto forte é ' + J.FORCAS[p.forca].nome + '.'); l.push(C(J.MEDOS[p.medo].nome) + '. Quando briga, ' + J.BRIGAS[p.brigar].nome + '.');
  if (p.condicao !== 'nenhuma') l.push('Convive com ' + J.CONDICOES[p.condicao].nome + '.'); l.push('Sonha em ' + J.SONHOS[p.sonho] + '. O prato preferido é ' + J.COMIDAS[p.comida] + '.'); return l;
};
})(MLS);
