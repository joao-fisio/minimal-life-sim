var MLS = {};
(function (J) {
'use strict';

J.ESFERAS = { biologica: 'Corpo', seguranca: 'Segurança', psicologica: 'Mente', social: 'Laços', existencial: 'Sentido' };

J.NEC = {
  fome: { nome: 'Fome', esfera: 'biologica', maxNeef: 'subsistência', queda: .165, dormindo: .35, limite: 38, peso: 1.3, falta: 'fome', palavras: ['sem fome', 'dá para esperar', 'com fome', 'com muita fome'] },
  sede: { nome: 'Sede', esfera: 'biologica', maxNeef: 'subsistência', queda: .21, dormindo: .25, limite: 40, peso: 1.35, falta: 'sede', palavras: ['sem sede', 'boca seca', 'com sede', 'com muita sede'] },
  energia: { nome: 'Sono', esfera: 'biologica', maxNeef: 'subsistência', queda: 0, dormindo: 0, limite: 30, peso: 1.2, falta: 'cansaço', palavras: ['com disposição', 'algum cansaço', 'com sono', 'caindo de sono'] },
  banheiro: { nome: 'Banheiro', esfera: 'biologica', maxNeef: 'subsistência', queda: .16, dormindo: .2, limite: 36, peso: 1.5, falta: 'vontade de ir ao banheiro', palavras: ['sem vontade', 'dá para esperar', 'precisa ir', 'não aguenta mais'] },
  higiene: { nome: 'Higiene', esfera: 'biologica', maxNeef: 'subsistência', queda: .065, dormindo: .5, limite: 36, peso: 1, falta: 'vontade de tomar banho', palavras: ['banho tomado', 'aceitável', 'precisa de banho', 'cheirando mal'] },
  sossego: { nome: 'Sossego', esfera: 'seguranca', maxNeef: 'proteção', queda: 0, dormindo: 0, limite: 32, peso: 1, falta: 'falta de sossego', palavras: ['em paz', 'alguma tensão', 'sob tensão', 'no limite'] },
  limpeza: { nome: 'Ambiente', esfera: 'seguranca', maxNeef: 'proteção', queda: 0, dormindo: 0, limite: 35, peso: .8, falta: 'incômodo com a sujeira', palavras: ['tudo limpo', 'aceitável', 'incomoda', 'um nojo'] },
  lazer: { nome: 'Lazer', esfera: 'psicologica', maxNeef: 'ócio', queda: .15, dormindo: 0, limite: 30, peso: .85, falta: 'tédio', palavras: ['se divertindo', 'meio à toa', 'com tédio', 'morrendo de tédio'] },
  social: { nome: 'Companhia', esfera: 'social', maxNeef: 'participação', queda: .11, dormindo: 0, limite: 32, peso: 1, falta: 'falta de companhia', palavras: ['bem de companhia', 'quer conversar', 'sente solidão', 'isolamento total'] },
  afeto: { nome: 'Afeto', esfera: 'social', maxNeef: 'afeto', queda: .036, dormindo: 0, limite: 30, peso: .9, falta: 'falta de carinho', palavras: ['sente carinho', 'faz falta', 'sente carência', 'sente abandono'] },
  proposito: { nome: 'Propósito', esfera: 'existencial', maxNeef: 'criação e identidade', queda: .07, dormindo: 0, limite: 28, peso: .8, falta: 'vontade de ser útil', palavras: ['sente que ajuda', 'quer fazer algo', 'sente que não ajuda', 'sente um vazio'] },
};
J.palavra = (n, v) => J.NEC[n].palavras[v > 70 ? 0 : v > 42 ? 1 : v > 18 ? 2 : 3];

J.EMOCOES = {
  alegria: { nome: 'alegria', meia: 2.5, emoji: '😄' }, raiva: { nome: 'raiva', meia: 3.5, emoji: '😠' }, medo: { nome: 'medo', meia: 4, emoji: '😨' },
  tristeza: { nome: 'tristeza', meia: 11, emoji: '😢' }, vergonha: { nome: 'vergonha', meia: 3, emoji: '😳' }, culpa: { nome: 'culpa', meia: 9, emoji: '😔' },
};

J.TRACOS = {
  ext: { nome: 'Sociável', baixo: 'reservada', alto: 'expansiva' },
  gen: { nome: 'Generosa', baixo: 'egoísta', alto: 'generosa' },
  org: { nome: 'Organizada', baixo: 'bagunceira', alto: 'organizada' },
  cor: { nome: 'Corajosa', baixo: 'cautelosa', alto: 'corajosa' },
  est: { nome: 'Calma', baixo: 'à flor da pele', alto: 'calma' },
};
})(MLS);
