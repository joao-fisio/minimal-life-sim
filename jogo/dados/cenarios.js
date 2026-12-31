(function (J) {
'use strict';

J.CENARIOS = {
  mercado: {
    nome: 'Mercado após o desastre', texto: 'Um tremor fechou as ruas. Quem estava fazendo compras ficou preso lá dentro, sem saber até quando.',
    dinamica: 'sobrevivencia', pessoas: 8, conhecem: 0,
    planta: {
      cols: 3, lins: 4, blocos: ['almoxarifado', 'escritorio', 'banheiro', 'mercado', 'mercado', 'corredor', 'mercado', 'mercado', 'praca', 'caixas', 'caixas', 'praca'],
      lados: { 'd0,0': 'porta', 'b0,0': 'porta', 'b1,0': 'porta', 'b2,0': 'porta', 'd0,1': 'aberto', 'd1,1': 'porta', 'b0,1': 'aberto', 'b1,1': 'aberto', 'b2,1': 'aberto', 'd0,2': 'aberto', 'd1,2': 'aberto', 'b0,2': 'aberto', 'b1,2': 'aberto', 'b2,2': 'aberto', 'd0,3': 'aberto', 'd1,3': 'aberto', 'b0,3': 'saida' },
    },
  },
  republica: {
    nome: 'República', texto: 'Seis pessoas dividem a mesma casa. Cada uma tem seu horário, sua bagunça e seu jeito.',
    dinamica: 'rotina', pessoas: 6, conhecem: 1,
    planta: {
      cols: 3, lins: 3, blocos: ['quarto', 'corredor', 'quarto', 'banheiro', 'corredor', 'sala', null, 'cozinha', 'patio'],
      lados: { 'd0,0': 'porta', 'd1,0': 'porta', 'b1,0': 'aberto', 'd0,1': 'porta', 'd1,1': 'aberto', 'b1,1': 'porta', 'd1,2': 'porta', 'b2,1': 'porta', 'b1,-1': 'saida' },
    },
  },
  escritorio: {
    nome: 'Escritório ilhado', texto: 'A água subiu durante o expediente. Tem uma copa, dois sofás e colegas que mal se falavam.',
    dinamica: 'enchente', pessoas: 7, conhecem: 1,
    planta: {
      cols: 2, lins: 3, blocos: ['escritorio', 'escritorio', 'banheiro', 'corredor', 'cozinha', 'sala'],
      lados: { 'd0,0': 'aberto', 'b1,0': 'porta', 'd0,1': 'porta', 'b1,1': 'aberto', 'd0,2': 'porta', 'd1,1': 'saida' },
    },
  },
  ilha: {
    nome: 'Ilha deserta', texto: 'O barco afundou e a corrente trouxe todo mundo para cá. Tem mar, mata e muito tempo.',
    dinamica: 'natureza', pessoas: 7, conhecem: 0,
    planta: {
      cols: 4, lins: 4, blocos: ['praia', 'praia', 'praia', 'praia', 'coqueiral', 'areia', 'areia', 'coqueiral', 'mata', 'nascente', 'clareira', 'mata', 'mata', 'clareira', 'mata', 'encosta'], tudo: 'aberto',
    },
  },
  fazenda: {
    nome: 'Fazenda isolada', texto: 'A ponte caiu. Tem terra, poço, galinhas e gente que nunca plantou nada.',
    dinamica: 'natureza', pessoas: 7, conhecem: 1,
    planta: { cols: 4, lins: 3, blocos: ['quarto', 'cozinha', 'celeiro', 'pasto', 'banheiro', 'varanda', 'fazenda', 'campo', null, 'pomar', 'fazenda', 'mata'], lados: { 'd0,0': 'porta', 'b0,0': 'porta', 'b1,0': 'porta', 'b2,0': 'aberto', 'd1,1': 'aberto', 'b1,1': 'aberto', 'b2,1': 'aberto', 'd1,2': 'aberto', 'd0,1': 'porta', 'd2,1': 'aberto', 'b3,0': 'aberto', 'b3,1': 'aberto', 'd2,2': 'aberto' } },
  },
  escola: {
    nome: 'Escola na enchente', texto: 'A chuva não parou e ninguém conseguiu ir para casa. A noite vai ser aqui.',
    dinamica: 'enchente', pessoas: 9, conhecem: 1, idades: [38, 45, 7, 8, 11, 12, 14, 15, 52],
    planta: { cols: 3, lins: 3, blocos: ['salaAula', 'biblioteca', 'banheiro', 'salaAula', 'corredor', 'praca', 'parquinho', 'academia', 'laboratorio'], lados: { 'd0,0': 'porta', 'b0,0': 'porta', 'b1,0': 'porta', 'b2,0': 'porta', 'd0,1': 'porta', 'd1,1': 'aberto', 'b1,1': 'porta', 'd0,2': 'porta', 'd1,2': 'porta', 'b1,2': 'saida' } },
  },
  bairro: {
    nome: 'Bairro pequeno', texto: 'Uma rua, uma praça, um bar e vizinhos que se conhecem de vista.',
    dinamica: 'rotina', pessoas: 9, conhecem: 1,
    planta: { cols: 4, lins: 3, blocos: ['quarto', 'sala', 'quarto', 'cozinha', 'bar', 'rua', 'rua', 'banheiro', 'quartoCrianca', 'parque', 'parquinho', 'lavanderia'], lados: { 'd0,0': 'porta', 'd1,0': 'porta', 'd2,0': 'porta', 'b1,0': 'porta', 'b2,0': 'porta', 'b3,0': 'porta', 'd0,1': 'porta', 'd1,1': 'aberto', 'd2,1': 'porta', 'b0,1': 'porta', 'b1,1': 'aberto', 'b2,1': 'aberto', 'd1,2': 'aberto', 'd0,2': 'porta', 'd2,2': 'porta', 'd3,1': 'saida' } },
  },
  navio: {
    nome: 'Navio à deriva', texto: 'O motor parou no meio do mar. O rádio chia, e ninguém sabe a que distância está a terra.',
    dinamica: 'enchente', pessoas: 7, conhecem: 0,
    planta: { cols: 3, lins: 2, blocos: ['conves', 'conves', 'porao', 'quarto', 'cozinha', 'banheiro'], lados: { 'd0,0': 'aberto', 'd1,0': 'porta', 'b0,0': 'porta', 'b1,0': 'porta', 'd0,1': 'porta', 'd1,1': 'porta' } },
  },
  floresta: {
    nome: 'Perdidos na floresta', texto: 'O grupo saiu da trilha ao anoitecer. Tem rio, caverna, árvore por todo lado e nenhum sinal no celular.',
    dinamica: 'natureza', pessoas: 6, conhecem: 1,
    planta: { cols: 4, lins: 4, blocos: ['encosta', 'caverna', 'mata', 'encosta', 'mata', 'clareira', 'mata', 'mata', 'mata', 'mata', 'clareira', 'nascente', 'rio', 'rio', 'rio', 'rio'], tudo: 'aberto' },
  },
  hospital: {
    nome: 'Hospital de plantão', texto: 'Quem cuida, quem espera e quem precisa de cuidado, todos no mesmo corredor.',
    dinamica: 'enchente', pessoas: 9, conhecem: 0,
    planta: { cols: 3, lins: 4, blocos: ['centroCirurgico', 'enfermaria', 'dormitorio', 'farmacia', 'corredor', 'ambulatorio', 'banheiroPublico', 'corredor', 'cafeteria', 'jardim', 'recepcao', 'salaEspera'], lados: { 'd0,0': 'porta', 'd1,0': 'porta', 'b1,0': 'porta', 'd0,1': 'porta', 'd1,1': 'porta', 'b1,1': 'aberto', 'd0,2': 'porta', 'd1,2': 'porta', 'b1,2': 'porta', 'd1,3': 'aberto', 'd0,3': 'porta', 'b1,3': 'saida' } },
  },
  condominio: {
    nome: 'Prédio e vizinhança', texto: 'Apartamentos pequenos, uma academia, a padaria da esquina e a praça em frente.',
    dinamica: 'rotina', pessoas: 10, conhecem: 1,
    planta: { cols: 4, lins: 4, blocos: ['apartamento', 'apartamento', 'apartamento', 'apartamento', 'vestiarioAcademia', 'corredor', 'corredor', 'lavanderia', 'salaMusculacao', 'piscina', 'saguao', 'padaria', 'jardim', 'parque', 'rua', 'pontoOnibus'], lados: { 'b0,0': 'porta', 'b1,0': 'porta', 'b2,0': 'porta', 'b3,0': 'porta', 'd0,1': 'porta', 'd1,1': 'aberto', 'd2,1': 'porta', 'b0,1': 'porta', 'b1,1': 'porta', 'b2,1': 'porta', 'd0,2': 'porta', 'd1,2': 'porta', 'b2,2': 'porta', 'b3,2': 'porta', 'b1,2': 'porta', 'd0,3': 'aberto', 'd1,3': 'aberto', 'd2,3': 'aberto', 'd3,3': 'saida' } },
  },
  casa: {
    nome: 'Casa vigiada', texto: 'Desconhecidos trancados numa casa confortável. A comida chega todo dia; a paciência, não.',
    dinamica: 'confinamento', pessoas: 8, conhecem: 0,
    planta: {
      cols: 2, lins: 3, blocos: ['quarto', 'quarto', 'banheiro', 'sala', 'cozinha', 'patio'],
      lados: { 'd0,0': 'porta', 'b1,0': 'porta', 'd0,1': 'porta', 'b1,1': 'porta', 'd0,2': 'porta', 'b1,2': 'saida' },
    },
  },
};

for (const n in J.CENARIOS) { const p = J.CENARIOS[n].planta; if (!p.tudo) continue; p.lados = p.lados || {}; for (let l = 0; l < p.lins; l++) for (let c = 0; c < p.cols; c++) { const a = p.blocos[l * p.cols + c]; if (a && c < p.cols - 1 && p.blocos[l * p.cols + c + 1]) p.lados['d' + c + ',' + l] = p.tudo; if (a && l < p.lins - 1 && p.blocos[(l + 1) * p.cols + c]) p.lados['b' + c + ',' + l] = p.tudo; } delete p.tudo; }

J.AJUSTES = {
  saida: { nome: 'Portas da rua', opcoes: [['livre', 'Livres'], ['arriscada', 'Arriscadas'], ['trancada', 'Trancadas']] },
  dias: { nome: 'Mantimentos no começo', opcoes: [[3, 'Poucos'], [6, 'Médio'], [12, 'Muitos']] },
  chega: { nome: 'Chegam mantimentos', opcoes: [[0, 'Não'], [1, 'Todo dia']] },
  agua: { nome: 'Água', opcoes: [[0, 'Encanada'], [1, 'Contada']] },
  tensao: { nome: 'Tensão', opcoes: [[.5, 'Baixa'], [1, 'Média'], [1.8, 'Alta']] },
  imprevistos: { nome: 'Imprevistos', opcoes: [[0, 'Nenhum'], [1, 'Às vezes'], [2.5, 'Muitos']] },
  resgate: { nome: 'Final', opcoes: [[0, 'Sem fim'], [1, 'Resgate incerto']] },
  mortes: { nome: 'Alguém pode morrer', opcoes: [[0, 'Não'], [1, 'Sim']] },
  vida: { nome: 'Passagem da vida em cada dia', opcoes: [[1, '1 dia'], [7, '1 semana'], [30, '1 mês'], [365, '1 ano']] },
};

J.DINAMICAS = {
  rotina: { nome: 'Rotina', texto: 'Vida comum: trabalho, compras, descanso e convivência.', saida: 'livre', dias: 3, chega: 0, agua: 0, tensao: 1, imprevistos: 1, resgate: 0, mortes: 0, vida: 7 },
  confinamento: { nome: 'Confinamento', texto: 'Ninguém sai. A comida chega todo dia, na medida.', saida: 'trancada', dias: 3, chega: 1, agua: 0, tensao: 1.8, imprevistos: 1, resgate: 0, mortes: 0, vida: 1 },
  sobrevivencia: { nome: 'Sobrevivência', texto: 'Água e comida acabam, sair é perigoso e o resgate pode demorar.', saida: 'arriscada', dias: 6, chega: 0, agua: 1, tensao: 1, imprevistos: 1, resgate: 1, mortes: 1, vida: 1 },
  natureza: { nome: 'Longe de tudo', texto: 'Quase nada nas malas. Comida, água, fogo e abrigo dependem do que descobrirem.', saida: 'trancada', dias: 3, chega: 0, agua: 1, tensao: 1, imprevistos: 1, resgate: 1, mortes: 1, vida: 1 },
  enchente: { nome: 'Ilhados', texto: 'Pouca água, pouca comida e nenhuma saída até alguém chegar.', saida: 'trancada', dias: 3, chega: 0, agua: 1, tensao: 1, imprevistos: 1, resgate: 1, mortes: 0, vida: 1 },
};
})(MLS);
