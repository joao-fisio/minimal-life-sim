(function (J) {
'use strict';

J.OBJ = {
  cama: { nome: 'cama', em: 1, classes: ['cama'], sono: 1 },
  pe: { nome: 'pé da cama', classes: [] },
  palete: { nome: 'palete', em: 1, classes: ['palete'], sono: .82 },
  sofa: { nome: 'sofá', em: 1, classes: ['assento', 'sofa'], sono: .8 },
  cadeira: { nome: 'cadeira', em: 1, classes: ['assento'] },
  mesa: { nome: 'mesa', classes: [] },
  computador: { nome: 'computador', classes: [] },
  tv: { nome: 'TV', classes: [] },
  estante: { nome: 'estante', classes: ['estante'] },
  violao: { nome: 'violão', classes: ['violao'] },
  radio: { nome: 'rádio', classes: ['radio'] },
  geladeira: { nome: 'geladeira', classes: ['despensa'] },
  gondola: { nome: 'prateleira', classes: ['despensa'] },
  caixote: { nome: 'caixote', classes: ['despensa'] },
  fogao: { nome: 'fogão', classes: ['fogao'] },
  pia: { nome: 'pia', classes: ['pia'] },
  vaso: { nome: 'vaso sanitário', em: 1, classes: ['vaso'] },
  chuveiro: { nome: 'chuveiro', em: 1, classes: ['chuveiro'] },
  kit: { nome: 'primeiros socorros', classes: ['kit'] },
  registradora: { nome: 'caixa', classes: [] },
  balcao: { nome: 'balcão', classes: [] },
  planta: { nome: 'planta', classes: ['planta'] },
  canteiro: { nome: 'canteiro', classes: ['canteiro'] },
  divisoria: { nome: 'divisória', classes: [] },
  arvore: { nome: 'árvore', classes: [] }, pedra: { nome: 'pedra', classes: [] },
  coqueiro: { nome: 'coqueiro', classes: ['colheita'] }, arbusto: { nome: 'pé de fruta', classes: ['colheita'] },
  tronco: { nome: 'tronco caído', em: 1, classes: ['assento'] },
  nascente: { nome: 'nascente', classes: ['nascente', 'pia'] }, mar: { nome: 'mar', classes: ['mar'] },
  saida: { nome: 'porta da rua', em: 1, classes: ['saida'], varios: 1 },
};

J.LETRA = {
  B: 'cama', b: 'pe', P: 'palete', S: 'sofa', c: 'cadeira', M: 'mesa', K: 'computador', T: 'tv', E: 'estante', Y: 'violao', Z: 'radio',
  G: 'geladeira', H: 'gondola', X: 'caixote', F: 'fogao', W: 'pia', V: 'vaso', D: 'chuveiro', A: 'kit', O: 'registradora', N: 'balcao', L: 'planta', U: 'canteiro',
  D2: '', '%': 'divisoria', a: 'arvore', r: 'pedra', q: 'coqueiro', f: 'arbusto', t: 'tronco', n: 'nascente', m: 'mar',
};
delete J.LETRA.D2; J.LETRA_DE = {}; for (const k in J.LETRA) J.LETRA_DE[J.LETRA[k]] = k;

J.BLOCOS = {
  quarto: { nome: 'Quarto', no: 'no quarto', dormir: 6, linhas: ['B.B.B.B', 'b.b.b.b', '.......', '.......', '.......', 'E.....S', 'L.....Y'] },
  sala: { nome: 'Sala', no: 'na sala', dormir: 3, linhas: ['T.S.E.L', 'T.S....', '..S....', '.......', '.c...c.', '.M...M.', '.c...cZ'] },
  cozinha: { nome: 'Cozinha', no: 'na cozinha', dormir: -2, leg: { N: 'armarioCozinha', O: 'microondas' }, linhas: ['GWF.NOG', '.......', '.......', '.......', '.cM.Mc.', '.cM.Mc.', '......L'] },
  banheiro: { nome: 'Banheiro', no: 'no banheiro', dormir: -20, linhas: ['V.V.V.V', '.......', '.......', '.......', '.......', '.......', 'WW...DD'] },
  praca: { nome: 'Praça de alimentação', no: 'na praça de alimentação', dormir: 0, leg: { N: 'armarioCozinha', O: 'microondas' }, linhas: ['FNG.GOW', '.......', 'cMc.cMc', '.......', 'cMc.cMc', '.......', 'cMc.cMc'] },
  mercado: { nome: 'Mercado', no: 'no mercado', dormir: 1, linhas: ['HHH.HHH', '.......', 'HHH.HHH', '.......', 'HHH.HHH', '.......', 'HHH.HHH'] },
  caixas: { nome: 'Caixas', no: 'nos caixas', dormir: 1, linhas: ['.......', 'O.O.O.O', '.......', '.......', '.......', 'S.....S', 'S.L.Z.S'] },
  almoxarifado: { nome: 'Almoxarifado', no: 'no almoxarifado', dormir: 5, linhas: ['XXX.XXX', '.......', 'X.....X', '.......', 'P.....P', '.......', 'PPP.PPA'] },
  escritorio: { nome: 'Escritório', no: 'no escritório', dormir: 4, linhas: ['K.K.K.K', 'c.c.c.c', '.......', '.......', 'K.K.K.K', 'c.c.c.c', 'E.....L'] },
  enfermaria: { nome: 'Enfermaria', no: 'na enfermaria', dormir: 3, linhas: ['B.B.B.B', 'b.b.b.b', '.......', '.......', '.......', '.......', 'A.W.c.c'] },
  patio: { nome: 'Pátio', no: 'no pátio', dormir: -4, linhas: ['L.S.S.L', '.......', '.......', '.......', 'UUU.UUU', '.......', 'L.....L'] },
  praia: { nome: 'Praia', no: 'na praia', dormir: 1, natural: 1, linhas: ['mmm.mmm', 'mm...mm', '.......', '.......', 'q.t.t.q', '.......', 'r.X...q'] },
  mata: { nome: 'Mata', no: 'na mata', dormir: 3, natural: 1, linhas: ['aqa.afa', 'f.....a', 'a.....q', '.......', 'q.....a', 'a.....f', 'afa.aqa'] },
  nascente: { nome: 'Nascente', no: 'na nascente', dormir: 2, natural: 1, linhas: ['ara.fra', 'f.....a', 'r.n.n..', '.......', 'a.t.t.r', 'q.....f', 'afa.ara'] },
  corredor: { nome: 'Corredor', no: 'no corredor', dormir: -6, corredor: 1, linhas: ['.......', '.......', '.......', '.......', '.......', '.......', '.......'] },
};
})(MLS);
