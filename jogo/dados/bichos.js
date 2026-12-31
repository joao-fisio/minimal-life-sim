(function (J) {
'use strict';
J.ESPECIES = {
  cao: { nome: ['cachorro', 'cachorra'], emoji: '🐶', fam: 'pata', comum: 9, tam: 1, vida: 13, adulto: 1.2, treina: .85, come: 1, anda: 3, sono: .5, som: ['latiu', 'latindo'], voz: 'latido', rua: 1, xixi: 1, banho: 1, suja: .032, pelo: 1, cheiro: .4, graca: 1, arrepio: .12, caca: .35, cria: 63, ninhada: 4, medo: 'barulho', leva: 'no colo', guarda: 'a coleira',
    mimo: 'fazendo carinho em', joga: 'jogando bola para', truques: ['a sentar', 'a dar a pata', 'a rolar', 'a buscar o chinelo', 'a fingir de morto', 'a esperar antes de comer'], q: { seguir: 1.5, carinho: 1.2, brincar: 1.2, consolar: 1.3, vigiar: 1, roer: .6, cavar: .5, cheirar: 1, correr: .6, sofa: .6, pedinchar: 1.2, catar: .5, furtar: .35, estranhar: .5, nadar: .3, ciume: 1 } },
  gato: { nome: ['gato', 'gata'], emoji: '🐱', fam: 'pata', comum: 8, tam: .5, vida: 16, adulto: 1, treina: .35, limpo: .9, come: .6, anda: 3, sono: .65, som: ['miou', 'miando'], voz: 'miado', sobe: 1, xixi: 1, caixa: 1, suja: .006, pelo: 1, cheiro: .15, graca: 1, arrepio: .05, caca: 1, cria: 64, ninhada: 3, medo: 'gente', leva: 'no colo', guarda: 'a almofada',
    mimo: 'fazendo carinho em', joga: 'balançando uma varinha para', truques: ['a vir quando chamam', 'a abrir a porta', 'a dar um toquinho com a pata', 'a entrar na caixa sozinho'], q: { seguir: .4, carinho: .8, brincar: .8, consolar: .7, sofa: 1.7, janela: 1.4, cacar: 1.1, derrubar: .6, corujar: .9, cheirar: .6, pedinchar: .7, pousar: .8, ciume: .8 } },
  coelho: { nome: ['coelho', 'coelha'], emoji: '🐰', fam: 'pata', comum: 3, tam: .3, vida: 9, adulto: .6, treina: .45, limpo: .5, come: .5, anda: 2, sono: .5, som: ['bateu a pata', 'batendo a pata'], xixi: 1, caixa: 1, bolinha: 1, suja: .01, pelo: .7, cheiro: .2, graca: 1, arrepio: 0, pasta: .8, cria: 31, ninhada: 4, medo: 'barulho', leva: 'no colo', guarda: 'a tigelinha',
    mimo: 'fazendo carinho em', joga: 'rolando uma bolinha para', truques: ['a pular um obstáculo', 'a vir pela cenoura', 'a dar uma volta no lugar'], q: { seguir: .3, carinho: .7, brincar: .5, roer: 1.2, correr: .7, cheirar: 1.1, consolar: .3, saltar: 1.2, cavar: .5 } },
  porquinho: { nome: ['porquinho-da-índia', 'porquinha-da-índia'], emoji: '🐹', fam: 'pata', comum: 2.4, tam: .18, vida: 6, adulto: .4, treina: .3, come: .3, anda: 1, sono: .4, som: ['assobiou', 'assobiando'], voz: 'assobio', bolinha: 1, xixi: 1, suja: .012, pelo: .5, cheiro: .25, graca: 1, arrepio: 0, pasta: .6, cria: 65, ninhada: 3, bando: 1.6, medo: 'barulho', leva: 'numa caixinha forrada', guarda: 'a casinha',
    mimo: 'segurando no colo', joga: 'montando um túnel para', truques: ['a assobiar quando ouve a geladeira', 'a passar pelo túnel'], q: { seguir: .2, carinho: .8, cheirar: 1.2, roer: .7, saltar: .8, pedinchar: 1.3, consolar: .4 } },
  hamster: { nome: ['hamster', 'hamster'], epi: 'um', emoji: '🐹', fam: 'pata', comum: 2.4, tam: .08, vida: 2.6, adulto: .2, treina: .2, come: .12, anda: 2, sono: .7, som: ['guinchou', 'guinchando'], voz: 'guincho', bolinha: 1, suja: .006, pelo: .2, cheiro: .15, graca: .9, arrepio: .08, coruja: 1, cria: 17, ninhada: 5, bando: -1, medo: 'gente', leva: 'no bolso', guarda: 'a rodinha',
    mimo: 'segurando na palma da mão', joga: 'montando um labirinto para', truques: ['a sair do labirinto', 'a ficar em pé pela semente'], q: { roda: 1.8, correr: .7, cheirar: 1, guardar: 1.6, roer: .9, carinho: .3 } },
  furao: { nome: ['furão', 'furoa'], emoji: '🐾', fam: 'pata', comum: 1.6, tam: .3, vida: 8, adulto: .7, treina: .5, limpo: .5, come: .5, anda: 4, sono: .75, som: ['cacarejou de alegria', 'dando gritinhos'], voz: 'guincho', xixi: 1, caixa: 1, suja: .014, pelo: .5, cheiro: .7, graca: .9, arrepio: .15, caca: .8, cria: 42, ninhada: 4, medo: 'nada', leva: 'dentro da blusa', guarda: 'o túnel de pano',
    mimo: 'fazendo cócegas em', joga: 'brincando de esconder com', truques: ['a entrar na manga da blusa', 'a rolar', 'a devolver o que pegou'], q: { furtar: 2, brincar: 1.5, correr: 1.2, cheirar: 1.3, carinho: .6, derrubar: .5, saltar: .9, cacar: .8, seguir: .6 } },
  ourico: { nome: ['ouriço', 'ouriça'], emoji: '🐾', fam: 'pata', comum: 1.2, tam: .15, vida: 6, adulto: .5, treina: .15, come: .2, anda: 1, sono: .7, som: ['bufou', 'bufando'], voz: 'bufo', suja: .01, pelo: 0, cheiro: .2, graca: .8, arrepio: .1, coruja: 1, enrola: 1, medo: 'gente', leva: 'embrulhado numa toalha', guarda: 'a toquinha',
    mimo: 'deixando cheirar a mão', joga: 'escondendo besouros de borracha para', truques: ['a não se enrolar no colo'], q: { cheirar: 1.5, cacar: 1, correr: .4, roda: .8, carinho: .25 } },
  papagaio: { nome: ['papagaio', 'papagaia'], emoji: '🦜', fam: 'pena', comum: 2, tam: .25, vida: 45, adulto: 3, treina: .8, come: .3, anda: 2, sono: .45, som: ['gritou', 'gritando'], voz: 'papagaio', sobe: 1, voa: 1, pinga: 1, suja: .01, pelo: 0, pena: .5, cheiro: .15, graca: .9, arrepio: .05, medo: 'nada', leva: 'no ombro', guarda: 'o poleiro',
    mimo: 'coçando a cabeça de', joga: 'ensinando uma música para', truques: ['a dizer bom dia', 'a cantar o hino do time', 'a imitar o telefone', 'a subir no ombro', 'a dançar'], q: { seguir: .9, carinho: .6, repetir: 1.8, vigiar: .7, sofa: .5, janela: .8, consolar: .4, voar: .9, pousar: 1.3, cantar: .7, pedinchar: .9, roer: .6, ciume: 1.3, furtar: .3 } },
  calopsita: { nome: ['calopsita', 'calopsita'], epi: 'uma', emoji: '🐦', fam: 'pena', comum: 3, tam: .12, vida: 18, adulto: .9, treina: .6, come: .15, anda: 2, sono: .45, som: ['assobiou', 'assobiando'], voz: 'assobio', sobe: 1, voa: 1, pinga: 1, suja: .008, pena: .5, cheiro: .1, graca: 1, arrepio: 0, bando: .8, ovos: .03, choca: 19, medo: 'barulho', leva: 'no ombro', guarda: 'o espelhinho',
    mimo: 'coçando a crista de', joga: 'assobiando para', truques: ['a assobiar uma marchinha', 'a subir no dedo', 'a empurrar um carrinho'], q: { seguir: 1, carinho: 1, cantar: 1.6, voar: 1.1, pousar: 1.4, janela: .9, consolar: .7, brincar: .5, ciume: .7 } },
  canario: { nome: ['canário', 'canária'], emoji: '🐤', fam: 'pena', comum: 2, tam: .06, vida: 10, adulto: .7, treina: .15, come: .08, anda: 2, sono: .45, som: ['cantou', 'cantando'], voz: 'passaro', sobe: 1, voa: 1.3, pinga: 1, suja: .005, pena: .3, cheiro: .08, graca: .9, arrepio: 0, bando: .5, ovos: .04, choca: 14, medo: 'gente', leva: 'numa gaiolinha aberta', guarda: 'o poleiro',
    mimo: 'ouvindo', joga: 'assobiando para', truques: ['a responder ao assobio'], q: { cantar: 2.2, voar: 1.5, pousar: 1.7, janela: 1, sol: .5 } },
  galinha: { nome: ['galo', 'galinha'], emoji: '🐔', fam: 'pena', comum: 3, tam: .35, vida: 8, adulto: .5, treina: .12, come: .4, anda: 2, sono: .45, som: ['cacarejou', 'cacarejando'], voz: 'galinha', pinga: 1, suja: .02, pena: .8, cheiro: .45, graca: .5, arrepio: .06, pasta: .7, ovos: .8, choca: 21, bando: 1.2, medo: 'gente', leva: 'debaixo do braço', guarda: 'uma pena',
    mimo: 'alisando as penas de', joga: 'jogando milho para', truques: ['a vir quando ouve o milho'], q: { ciscar: 1.8, seguir: .3, vigiar: .4, cheirar: .8, carinho: .2, cantar: .3, pousar: .4, bicar: .5 } },
  pato: { nome: ['pato', 'pata'], emoji: '🦆', fam: 'pena', comum: 2, tam: .35, vida: 11, adulto: .5, treina: .2, come: .4, anda: 2, sono: .45, som: ['grasnou', 'grasnando'], voz: 'pato', pinga: 1, suja: .024, pena: .6, cheiro: .5, graca: .9, arrepio: .03, pasta: .7, nada: 1, voa: .3, ovos: .5, choca: 28, bando: 1.3, medo: 'gente', leva: 'debaixo do braço', guarda: 'uma pena',
    mimo: 'alisando as penas de', joga: 'jogando pão para', truques: ['a andar em fila', 'a vir pela bacia'], q: { nadar: 2.2, ciscar: .9, seguir: .8, cheirar: .6, brincar: .4, sol: .4, pedinchar: .6 } },
  ganso: { nome: ['ganso', 'gansa'], emoji: '🐥', fam: 'pena', comum: 1, tam: .6, vida: 20, adulto: 1, treina: .2, come: .6, anda: 2, sono: .4, som: ['grasnou', 'grasnando'], voz: 'ganso', pinga: 1, suja: .022, pena: .6, cheiro: .5, graca: .4, arrepio: .4, pasta: .9, nada: .8, ovos: .15, choca: 30, bando: 1.1, medo: 'nada', leva: 'debaixo do braço', guarda: 'uma pena',
    mimo: 'arriscando um carinho em', joga: 'correndo na frente de', truques: ['a não correr atrás das visitas'], q: { vigiar: 1.8, estranhar: 2, nadar: 1.3, ciscar: .8, seguir: .7, carinho: .15, ciume: .8 } },
  porco: { nome: ['porquinho', 'porquinha'], emoji: '🐷', fam: 'curral', comum: 1.6, tam: .9, vida: 14, adulto: 1.5, treina: .75, come: 1.3, anda: 2, sono: .55, som: ['roncou', 'roncando'], voz: 'porco', rua: .6, xixi: 1, banho: 1, suja: .06, pelo: .1, cheiro: .9, graca: .9, arrepio: .04, pasta: .5, cria: 114, ninhada: 5, bando: .6, medo: 'barulho', leva: 'numa coleirinha', guarda: 'a coleira',
    mimo: 'coçando a barriga de', joga: 'escondendo milho para', truques: ['a sentar', 'a abrir a geladeira', 'a atender pelo nome', 'a girar'], q: { catar: 2.2, chafurdar: 1.8, seguir: .9, carinho: 1.1, pedinchar: 1.8, cheirar: 1.3, cavar: .8, consolar: .5, sofa: .4 } },
  cabra: { nome: ['bode', 'cabra'], emoji: '🐐', fam: 'curral', comum: 1.4, tam: 1.1, vida: 15, adulto: 1.2, treina: .4, come: .9, anda: 3, sono: .4, som: ['berrou', 'berrando'], voz: 'cabra', xixi: 1, bolinha: 1, suja: .02, pelo: .2, cheiro: .7, graca: .6, arrepio: .1, pasta: 1.4, leite: 1, cria: 150, ninhada: 2, bando: .9, medo: 'nada', leva: 'pela corda', guarda: 'o sininho',
    mimo: 'coçando o queixo de', joga: 'apostando corrida com', truques: ['a subir no banco', 'a vir pelo sininho'], q: { roer: 2, topetar: 1.5, pousar: 1.2, saltar: 1, catar: 1, cheirar: .9, seguir: .5, derrubar: .5, furtar: .3 } },
  ovelha: { nome: ['carneiro', 'ovelha'], emoji: '🐑', fam: 'curral', comum: 1.2, tam: 1.1, vida: 12, adulto: 1.2, treina: .25, come: .9, anda: 2, sono: .5, som: ['baliu', 'balindo'], voz: 'ovelha', xixi: 1, bolinha: 1, suja: .03, pelo: .9, cheiro: .6, graca: .8, arrepio: .02, pasta: 1.5, leite: .5, cria: 147, ninhada: 1, bando: 2, medo: 'barulho', leva: 'pela corda', guarda: 'um tufo de lã',
    mimo: 'afundando a mão na lã de', joga: 'correndo com', truques: ['a seguir a fila'], q: { seguir: 1.3, carinho: .7, topetar: .5, cheirar: .5, consolar: .6, sol: .5 } },
  tartaruga: { nome: ['jabuti', 'jabota'], emoji: '🐢', fam: 'frio', comum: 2, tam: .3, vida: 70, adulto: 6, treina: .1, come: .3, anda: 1, sono: .6, som: ['bufou', 'bufando'], voz: 'bufo', suja: .008, cheiro: .1, graca: .7, arrepio: 0, pasta: .9, frio: 1, casco: 1, medo: 'nada', leva: 'nos braços', guarda: 'a pedra preferida',
    mimo: 'alisando o casco de', joga: 'pondo folhas no caminho de', truques: ['a vir pela banana'], q: { seguir: .3, carinho: .3, cheirar: 1.4, sol: 1.3, consolar: .2 } },
  iguana: { nome: ['iguana', 'iguana'], epi: 'uma', emoji: '🦎', fam: 'frio', comum: 1, tam: .5, vida: 18, adulto: 3, treina: .2, come: .3, anda: 2, sono: .5, som: ['balançou o papo', 'balançando o papo'], suja: .008, cheiro: .15, graca: .4, arrepio: .55, sobe: 1, pasta: .5, frio: 1, troca: 1, ovos: .01, medo: 'nada', leva: 'agarrado no ombro', guarda: 'o galho',
    mimo: 'passando a mão nas costas de', joga: 'oferecendo folhas para', truques: ['a comer na mão', 'a subir no braço'], q: { sol: 2, pousar: 1.8, janela: 1.2, cheirar: .5, carinho: .3, nadar: .4 } },
  cobra: { nome: ['jiboia', 'jiboia'], epi: 'uma', emoji: '🐍', fam: 'frio', comum: .7, tam: .5, vida: 25, adulto: 3, treina: .05, come: .1, anda: 1, sono: .8, som: ['sibilou', 'sibilando'], voz: 'sibilo', suja: .003, cheiro: .05, graca: .2, arrepio: 1, sobe: .5, frio: 1, troca: 1, caca: .9, some: 1, medo: 'nada', leva: 'numa fronha', guarda: 'a pele antiga',
    mimo: 'segurando', joga: 'deixando passear pelos braços', truques: ['a ficar calma no colo'], q: { sol: 1.6, esconder: 1.6, cheirar: .6, carinho: .25 } },
  peixe: { nome: ['peixe', 'peixe'], epi: 'um', emoji: '🐠', fam: 'peixe', comum: 2.4, tam: .03, vida: 6, adulto: .4, treina: 0, come: .05, anda: 0, sono: .3, som: ['bateu no vidro', 'batendo no vidro'], fixo: 1, suja: .02, cheiro: 0, graca: .6, arrepio: 0, medo: 'nada', leva: 'num pote com água', guarda: 'o castelinho do aquário',
    mimo: 'olhando', joga: 'passando o dedo no vidro para', truques: [], q: {} },
};
J.PELAGENS = {
  cao: [['#d2954f', '#a86f33', '#f3dcb4', 'liso'], ['#d2954f', '#a86f33', '#f3dcb4', 'liso'], ['#4a3a38', '#2f2526', '#d9a066', 'botas'], ['#efe7d8', '#c9bba2', '#8a5a36', 'mancha'], ['#8a5a36', '#633d22', '#e8cfa4', 'botas'], ['#9a9aa2', '#6f6f7a', '#e6e6ea', 'mascara'], ['#f3eee4', '#d3c9b8', '#f3eee4', 'liso'], ['#2f2a33', '#1f1b24', '#f1ece0', 'mancha']],
  gato: [['#e39a4a', '#b86f28', '#fbe6c4', 'rajado'], ['#3b3440', '#262029', '#f1ece0', 'botas'], ['#e9dcc3', '#c8b48f', '#5a4236', 'siames'], ['#8f8b92', '#67636c', '#efeaf0', 'rajado'], ['#f3eee4', '#cfc6b6', '#e39a4a', 'mancha'], ['#2f2a33', '#1f1b24', '#2f2a33', 'liso'], ['#f7f3ea', '#d8cfc0', '#f7f3ea', 'liso'], ['#7d8aa0', '#5b667a', '#dfe5ee', 'liso']],
  coelho: [['#efe9df', '#cbbfae', '#f4b9c0', 'liso'], ['#a98a6b', '#80654b', '#f3e8d8', 'liso'], ['#6b6470', '#4c4652', '#efe9df', 'botas'], ['#f3eee4', '#cfc6b6', '#4a4450', 'mancha']],
  porquinho: [['#c98350', '#9d6236', '#f3eee4', 'mancha'], ['#f3eee4', '#cfc6b6', '#8a5a36', 'mancha'], ['#4a3a38', '#2f2526', '#e39a4a', 'mancha'], ['#e8cfa4', '#c4a676', '#fbf3e2', 'liso']],
  hamster: [['#e6b06a', '#bf8743', '#fbf3e2', 'liso'], ['#b9b3ad', '#8f8984', '#f5f1ea', 'liso'], ['#f3e6cf', '#d3c0a0', '#ffffff', 'liso']],
  furao: [['#cdb394', '#7a5a42', '#f6ecdc', 'mascara'], ['#8a7566', '#4c3a30', '#eadfce', 'mascara'], ['#f1ead9', '#cfc3aa', '#fffaf0', 'liso']],
  ourico: [['#8a6f58', '#5b4535', '#f0dcc0', 'liso'], ['#a9a29a', '#77716b', '#f5ece0', 'liso']],
  papagaio: [['#4faa52', '#2f7d3a', '#ffd23f', 'liso'], ['#3f8fd0', '#28629a', '#ffd23f', 'liso'], ['#d9453a', '#9d2b26', '#3f8fd0', 'liso'], ['#4faa52', '#2f7d3a', '#5fb7e6', 'liso']],
  calopsita: [['#b9b6b2', '#8d8a87', '#ffe06a', 'liso'], ['#fff3b8', '#e3cf82', '#ffd23f', 'liso'], ['#fbf7ee', '#d8d0c0', '#ffe06a', 'liso']],
  canario: [['#ffd84a', '#dfab25', '#fff0a8', 'liso'], ['#ff9b45', '#d97324', '#ffd2a0', 'liso'], ['#fbf7ee', '#d8d0c0', '#ffffff', 'liso']],
  galinha: [['#f3eee4', '#cfc6b6', '#e0453a', 'liso'], ['#b5653a', '#85441f', '#e0453a', 'liso'], ['#4a4450', '#322d38', '#e0453a', 'liso'], ['#d8a25a', '#a87432', '#e0453a', 'rajado']],
  pato: [['#f7f3ea', '#d3cbbb', '#f7f3ea', 'liso'], ['#a58a6b', '#77604a', '#2f7d5a', 'liso'], ['#6b6470', '#4c4652', '#e6e6ea', 'liso']],
  ganso: [['#fbf8f0', '#d6d0c2', '#fbf8f0', 'liso'], ['#a9a099', '#7b736d', '#e9e4dc', 'liso']],
  porco: [['#f2b0a8', '#d58a84', '#f7c9c2', 'liso'], ['#4a4048', '#2f282e', '#f2b0a8', 'mancha'], ['#f2b0a8', '#d58a84', '#4a4048', 'mancha']],
  cabra: [['#efe7d8', '#c9bba2', '#fbf6ea', 'liso'], ['#8a5a36', '#633d22', '#efe7d8', 'mancha'], ['#4a4048', '#2f282e', '#d9cdb8', 'botas']],
  ovelha: [['#f6f1e6', '#d6cdbb', '#3b3440', 'liso'], ['#d9c9ae', '#b7a37f', '#5a4236', 'liso'], ['#5b5058', '#3f363c', '#2a2329', 'liso']],
  tartaruga: [['#7a8a4a', '#55642f', '#c9a85a', 'liso'], ['#8a6f45', '#5f4a2a', '#d8b56a', 'liso']],
  iguana: [['#6fae4a', '#467a2e', '#b9d87a', 'rajado'], ['#4f9a86', '#2f6a5c', '#a6dcc8', 'rajado'], ['#b08a4a', '#7d5f2c', '#e0c48a', 'rajado']],
  cobra: [['#b98a52', '#6f4a28', '#ecd2a0', 'mancha'], ['#8f9a6a', '#4f5a35', '#dfe3b8', 'mancha'], ['#e6c86a', '#b58f34', '#fff3c4', 'mancha']],
  peixe: [['#ff8a3d', '#e0601c', '#fff3dc', 'liso'], ['#4a8fe0', '#2a62ac', '#ffd23f', 'liso'], ['#e0453a', '#a82a24', '#ffb0a0', 'liso'], ['#8a5ad0', '#5f36a0', '#f0a8e0', 'liso']],
};
const N = s => s.trim().split(/\s*,\s*/);
J.NOMES_BICHO = {
  tanto: N('Pipoca, Farofa, Paçoca, Tapioca, Feijão, Bolota, Caju, Jiló, Biscoito, Sushi, Cuscuz, Fumaça, Cacau, Mingau, Rapadura, Quiabo, Sardinha, Doce, Nescau, Jabuticaba, Panqueca, Soneca, Pamonha, Canjica, Cocada, Brigadeiro, Beijinho, Goiabada, Pudim, Quindim, Bombom, Chocolate, Café, Canela, Açúcar, Pimenta, Azeitona, Batata, Mandioca, Inhame, Abóbora, Chuchu, Pepino, Tomate, Alho, Milho, Amendoim, Castanha, Avelã, Pistache, Gergelim, Granola, Aveia, Torrada, Bolacha, Rosquinha, Pastel, Coxinha, Empada, Esfirra, Polenta, Nhoque, Lasanha, Ravioli, Macarrão, Sopa, Tofu, Shoyu, Wasabi, Kiwi, Açaí, Cajá, Umbu, Siriguela, Graviola, Cupuaçu, Guaraná, Mate, Chimarrão, Neblina, Garoa, Trovoada, Relâmpago, Sereno, Vento, Brisa, Poeira, Faísca, Brasa, Cometa, Estrela, Lua, Eclipse, Satélite, Pluma, Algodão, Novelo, Retalho, Botão, Fivela, Chinelo, Pantufa, Sabugo, Palito, Tampinha, Parafuso, Pixel, Bit, Turbo, Zigue, Zum, Tchuco, Xodó, Dengo, Chamego, Cafuné, Cheirinho, Sossego, Preguiça, Ligeiro, Bagunça, Sapeca, Travesso, Cisco, Risco, Rabisco, Pingado, Malhado, Fubá, Grão, Migalha, Farelo, Petisco, Sagu, Cambuci, Buriti, Jatobá, Ipê, Bambu, Musgo, Orvalho, Pedrinha, Seixo, Coral, Marisco, Siri, Lambari, Tambaqui, Fusca, Kombi, Bingo, Dominó, Truco, Samba, Forró, Baião, Xote, Pagode, Bossa, Choro, Frevo, Maracatu, Berimbau, Cavaquinho, Pandeiro, Zabumba'),
  dela: N('Amora, Mel, Nina, Luna, Frida, Pitanga, Lola, Maria-Mole, Jade, Zuzu, Lili, Lulu, Fifi, Bibi, Mimi, Kika, Tuca, Teca, Dondoca, Madame, Duquesa, Princesa, Rainha, Baronesa, Marquesa, Cleópatra, Carmem, Elis, Gal, Rita, Clarice, Cecília, Tarsila, Dandara, Iracema, Capitu, Gabriela, Tieta, Dalva, Aurora, Ísis, Atena, Hera, Pandora, Ártemis, Gaia, Íris, Perséfone, Sherazade, Julieta, Desdêmona, Ofélia, Matilda, Olívia, Penélope, Charlotte, Agatha, Marie, Ada, Valentina, Dolores, Soraia, Filó, Filomena, Genoveva, Gertrudes, Josefina, Jurema, Zefinha, Chiquinha, Margarida, Violeta, Dália, Magnólia, Hortênsia, Jasmim, Flor, Florinda, Serena, Estrelinha, Bolinha, Fofura, Fadinha, Bruxinha, Joaninha, Vespa, Pantera, Onça, Loba'),
  dele: N('Thor, Bento, Chico, Zeca, Pingo, Banzé, Capitão, Tufão, Trovão, Zé, Tonico, Tião, Juca, Joca, Nico, Neco, Tuca-Tuca, Beto, Dudu, Guto, Téo, Tito, Romeu, Otelo, Hamlet, Sancho, Quixote, Dom, Barão, Duque, Conde, Príncipe, Rei, Sultão, Faraó, César, Nero, Brutus, Sócrates, Platão, Aristóteles, Freud, Einstein, Newton, Galileu, Darwin, Tesla, Picasso, Dalí, Mozart, Bach, Beethoven, Chopin, Cartola, Pixinguinha, Noel, Adoniran, Raul, Cazuza, Djavan, Belchior, Garrincha, Pelé, Zico, Rivelino, Sansão, Golias, Hércules, Apolo, Zeus, Hades, Loki, Odin, Fênix, Merlin, Arthur, Lancelote, Sherlock, Watson, Marlowe, Corisco, Lampião, Virgulino, Curumim, Saci, Curupira, Boitatá, Matuto, Caipira, Marujo, Pirata, Almirante, Sargento, Major, Coronel, Delegado, Doutor, Professor, Vovô, Bigode, Barbicha, Topete, Alemão, Russo, Gringo, Fiel, Rex, Totó, Bidu, Xerife, Rambo, Rocky, Simba, Tarzan'),
};
MLS.TEXTOS.falas.push(`
# pet.fala.pata
isso. aí mesmo, né? atrás da orelha.
{bicho}, você ronca mais que gente, sabia?
essas patinhas andaram por onde, {bicho}?
vira de barriga, vai. todo mundo tá vendo que você quer.
{bicho}, me empresta esse sono. só hoje.
ai, tá bom, tá bom. uma lambida só.
de quem é esse focinho? de quem é?
{bicho}, tem pelo seu até no meu café.
# pet.fala.pena
fala comigo, {bicho}. canta alguma coisa.
{bicho}, que pose é essa? parece dono da casa.
não vem com esse bico pra cima de mim.
olha essas penas. hoje você tá de festa, {bicho}.
você acorda todo mundo e fica aí com essa cara de inocente, {bicho}.
{bicho}, se eu tivesse asa eu também não ficava quiet[o/a].
# pet.fala.frio
{bicho}, você tá aí há duas horas. eu invejo.
tá quentinho aí no sol, né, {bicho}?
ninguém entende você, {bicho}. eu entendo. acho.
sem pressa, {bicho}. aqui ninguém corre.
{bicho} me olha como se soubesse o fim da história.
# pet.fala.curral
{bicho}, isso no seu queixo é a minha meia?
você come tudo que vê, {bicho}. tudo.
calma, {bicho}, tem pra todo mundo.
{bicho}, sai da lama um minuto e vem cá.
eu cresci achando que você ia morar no quintal, {bicho}.
# pet.fala.peixe
{bicho}, como vai a vida aí dentro?
você dá a volta e me encontra de novo. todo dia é novidade, né, {bicho}?
eu fico olhando pra você e esqueço o que ia fazer, {bicho}.
aí dentro ninguém discute, né, {bicho}?
# pet.adeus.pata
eu ainda vou ouvir as patinhas de {bicho} por muito tempo.
o canto de {bicho} no sofá vai ficar vazio.
# pet.adeus.pena
a casa amanheceu muda sem {bicho}.
ninguém mais vai cantar às cinco da manhã. eu queria que cantasse.
# pet.ensina
vamos lá, {bicho}. de novo. você consegue.
olha pra mim. isso. não, isso não, {bicho}.
quase! foi quase, {bicho}. mais uma vez.
se você aprender, eu conto pra todo mundo.
quem tá ensinando quem aqui, hein, {bicho}?
# pet.aprendeu
gente! vocês viram isso? {bicho} fez certinho!
eu sabia! eu sabia que você conseguia, {bicho}!
ninguém acreditava em você, {bicho}. eu acreditava.
# pet.medo
tira {bicho} daqui. por favor. agora.
eu não chego perto. não adianta insistir.
{bicho} tá solto e ninguém me avisa?
eu respeito. de longe. bem de longe.
# pet.pisou
não. não. eu pisei. eu pisei mesmo.
quem foi? {bicho}, foi você, não foi?
meu pé. alguém me traz um pano, pelo amor de deus.
era pra ser um dia bom.
# pet.furto
{bicho}, devolve. isso não é brinquedo.
então era você esse tempo todo, {bicho}!
eu revirei a casa inteira atrás disso, {bicho}.
# pet.cheiro
gente, que cheiro é esse? é {bicho}, né?
eu gosto de {bicho}, mas assim não dá.
ou {bicho} toma banho ou eu durmo na sala.
`);
})(MLS);
