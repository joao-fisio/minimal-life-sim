(function (J) {
'use strict';
const P = J.PELAGENS, NOMES = {
  cao: 'Caramelo,Caramelo claro,Preto e castanho,Branco com marrom,Marrom de botas claras,Cinza mascarado,Branco,Preto com branco', gato: 'Laranja rajado,Preto de botas,Siamês,Cinza rajado,Branco com laranja,Preto,Branco,Cinza azulado',
  coelho: 'Branco,Castanho,Cinza de botas,Branco com cinza', porquinho: 'Caramelo e branco,Branco e marrom,Preto e laranja,Creme', hamster: 'Dourado,Cinza,Creme', furao: 'Zibelina,Chocolate,Claro', ourico: 'Sal e pimenta,Cinza claro', papagaio: 'Verde e amarelo,Azul e amarelo,Vermelho e azul,Verde e azul', calopsita: 'Cinza,Lutina,Branca',
  canario: 'Amarelo,Laranja,Branco', galinha: 'Branca,Vermelha,Preta,Carijó dourada', pato: 'Branco,Marrom de cabeça verde,Cinza', ganso: 'Branco,Cinza', porco: 'Rosa,Preto com rosa,Rosa com preto', cabra: 'Branca,Marrom com branco,Preta de botas', ovelha: 'Branca de cara preta,Creme,Marrom', tartaruga: 'Verde,Marrom', iguana: 'Verde,Azulada,Dourada', cobra: 'Areia,Oliva,Dourada', peixe: 'Laranja,Azul,Vermelho,Roxo',
};
for (const k in NOMES) NOMES[k].split(',').forEach((n, i) => { if (P[k][i]) P[k][i][4] = n; });
const MAIS = `
cao Dourado|#d9a14e|#b07a2e|#f5dca8|liso
cao Creme|#eed9b2|#cdb283|#fbf1dc|liso
cao Chocolate|#5f3b28|#41261a|#7b5038|liso
cao Preto|#2c2830|#1b181f|#3a3540|liso
cao Capa preta|#bf8547|#332a2c|#e2b67c|capa
cao Tricolor|#b8743c|#8d5426|#f6f0e4|tricolor|#2e2830
cao Dálmata|#f4f1ea|#d0cac0|#2c2830|pintas
cao Dálmata chocolate|#f4f1ea|#d0cac0|#6a4028|pintas
cao Merle azul|#8e98a8|#69727f|#f1ede4|merle|#3a3c48
cao Merle vermelho|#c99a72|#a1734c|#f4ead9|merle|#7c4426
cao Tigrado|#8b6038|#4b3324|#c79a66|tigre
cao Caramelo de botas|#cf9049|#a56c2e|#fbf3e4|bicolor
cao Cinza de olhos claros|#7b818e|#575d69|#f3f1ed|capaClara
cao Ruivo de olhos claros|#b9683a|#8c4823|#f6eee2|capaClara
cao Preto e branco|#2c2830|#1b181f|#f6f3ec|bicolor
cao Cinza azulado|#7c8798|#5a6473|#a6b0be|liso
cao Vermelho|#a34d2a|#7a3519|#c97a50|liso
gato Cálico|#f8f4ec|#d8cfc0|#e08a35|calico|#2f2a33
gato Cálico claro|#f8f4ec|#d8cfc0|#ecc48e|calico|#8f95a5
gato Escaminha|#352c31|#231d22|#c87430|escama
gato Escaminha clara|#8b90a0|#6b7080|#e2bd92|escama
gato Frajola|#2f2a33|#1f1b24|#f8f5ee|frajola
gato Frajola cinza|#7f8796|#5d6472|#f6f3ee|frajola
gato Frajola laranja|#e0903f|#b56a24|#fcf3e2|frajola
gato Tigrado marrom|#9b7a58|#5a4030|#e4cfae|tigre
gato Tigrado e branco|#9a938e|#5d5753|#f8f5ef|tigreBranco
gato Pintado|#d9a866|#7a4c28|#f4deb6|pintado
gato Creme|#f0d8b0|#cdb081|#fbf2e0|rajado
gato Chocolate|#6a4433|#4a2d20|#8d6450|liso
gato Siamês azul|#ece9e4|#c9c5bf|#78839a|siames
gato Fumaça|#575560|#3b3943|#b9b6bd|bicolorSuave
gato Lilás|#c9b8b6|#a39290|#e6dad6|liso
gato Branco de rabo escuro|#f7f3ea|#d8cfc0|#3b3440|van
coelho Preto|#35303a|#231f28|#4b4552|liso
coelho Holandês preto|#35303a|#231f28|#f8f4ec|faixa
coelho Holandês castanho|#a7794f|#7d5634|#f8f4ec|faixa
coelho Californiano|#f8f4ec|#d8cfc0|#443a44|siames
coelho Canela|#c9814b|#9c5c2d|#f2d3b0|liso
coelho Tricolor|#f8f4ec|#d8cfc0|#dc8f42|calico|#352f38
coelho Azul|#8a93a5|#687083|#c1c8d3|liso
porquinho Preto|#332c33|#221c22|#4a424b|liso
porquinho Tricolor|#f8f4ec|#d8cfc0|#d98a3d|calico|#3a3036
porquinho Ruivo|#b8602f|#8d431c|#dc9160|liso
porquinho Cinza e branco|#8b8d98|#696b76|#f8f4ec|faixa
porquinho Chocolate|#66412e|#48291b|#8b6048|liso
hamster Branco|#fbf8f2|#d9d3c8|#ffffff|liso
hamster Preto|#3b3540|#28232c|#5d5563|liso
hamster Malhado|#f8f4ec|#d8cfc0|#d99a4e|mancha
hamster Canela|#d98d4c|#b06a2d|#fbe9d2|liso
hamster Cálico|#f8f4ec|#d8cfc0|#d98a3d|calico|#4a424b
furao Canela|#c98a56|#94582f|#f8ead6|mascara
furao Preto|#443b40|#2a2428|#d9cec6|mascara
furao Panda|#efe8da|#6a5a52|#fbf7ef|mascara
ourico Canela|#b98253|#87582f|#f8e6cc|liso
ourico Chocolate|#6b4a38|#432c20|#ecd3b4|liso
ourico Branco|#efe8da|#cabfac|#fbf4e8|liso
papagaio Cinza de rabo vermelho|#9b9ea8|#73767f|#d3d5da|cauda|#d0392f
papagaio Branco|#f8f5ee|#d6d0c4|#ffe06a|liso
papagaio Verde de asa vermelha|#4faa52|#c93d33|#8fd06a|liso
papagaio Lilás|#a98ad6|#7d5fae|#ffd98a|liso
calopsita Pérola|#d9cfae|#8f8874|#ffe06a|pintado
calopsita Canela|#b99a7c|#927459|#ffe08a|liso
calopsita Arlequim|#fbf3cf|#8d8a87|#ffd23f|mancha
canario Verde|#a9c24a|#7d9630|#e2ec9c|liso
canario Vermelho|#e0503a|#b03424|#ffa88c|liso
canario Malhado|#ffd84a|#8a7a4a|#6d6a55|mancha
canario Cobre|#c47a45|#965428|#f0b98c|rajado
galinha Carijó|#d9d6d0|#55505a|#e0453a|tigre
galinha Dourada|#d99a3a|#a56c1c|#e0453a|liso
galinha Cinza|#9aa0ad|#727885|#e0453a|liso
galinha De pescoço ruivo|#3b3540|#28232c|#e0453a|frente|#c4702e
pato Preto|#37323c|#25212a|#c9433a|liso
pato Malhado|#f7f3ea|#d3cbbb|#5b5058|mancha
pato Mandarim|#b8743c|#3c6a8a|#8a3d6a|liso
pato Azulado|#8b98ab|#67748a|#dfe4ea|liso
ganso Marrom|#8f7356|#694f37|#d9c6aa|liso
ganso Malhado|#fbf8f0|#8f8a86|#8f8a86|liso
porco Pintado|#e9b9ac|#c78f84|#453b41|pintas
porco Ruivo|#b5653a|#86431f|#d98f62|liso
porco Preto|#3d353b|#292227|#5b5058|liso
porco Com faixa branca|#40373d|#292227|#f6d2ca|faixa
cabra Preta|#38313a|#25202a|#5d5563|liso
cabra Ruiva|#b5683a|#87451e|#e3a877|liso
cabra Cinza|#8f939c|#6b6f78|#dfe0e2|bicolor
cabra Tricolor|#f8f4ec|#d8cfc0|#b8743c|calico|#3a3238
cabra De cabeça ruiva|#f6f0e4|#d2c8b6|#fbf6ea|frente|#a5552c
ovelha Preta|#3b343b|#28222a|#1f1a20|liso
ovelha Cinza|#a5a3a8|#7f7d84|#3b3440|liso
ovelha Branca de cara branca|#f8f4ea|#d6cdbb|#e9dcc9|liso
ovelha Malhada|#f6f1e6|#d6cdbb|#6b4c38|manchaLa
tartaruga Amarela|#8f8a3a|#4d4a22|#e6cf52|liso
tartaruga Preta|#4f4a48|#2f2b2c|#c98a4a|liso
tartaruga Vermelha|#7d5238|#4f3022|#d9553a|liso
iguana Vermelha|#c4583a|#8f3820|#eda27c|rajado
iguana Cinza|#8d938f|#656b67|#ccd2cb|rajado
iguana Verde-limão|#a4d04a|#74a02c|#e2f4a4|rajado
cobra Branca|#f6efe2|#dcc18a|#fffaf0|mancha
cobra Coral|#d9493a|#2b2326|#f8efe2|tigre
cobra Preta|#3a3640|#24212a|#5f5a69|mancha
cobra Verde|#5faa52|#3a7a38|#c7e6a4|mancha
peixe Amarelo|#ffd03a|#e0a31c|#fff3c4|liso
peixe Preto|#3b3746|#25222e|#6b6580|liso
peixe Branco e laranja|#fbf6ec|#dccfbe|#ff8a3d|calico|#ff8a3d
peixe Palhaço|#ff8a3d|#ffffff|#ffffff|tigre
peixe Verde|#4fc0a0|#2c8f74|#c4f4e4|liso
peixe Rosa|#f08ab8|#c95f90|#ffd8ea|liso`;
for (const x of MAIS.trim().split('\n')) { const i = x.indexOf(' '), [n, a, b, c, d, e] = x.slice(i + 1).split('|'); P[x.slice(0, i)].push([a, b, c, d, n, e || '']); }
J.nomeDoPelo = b => (P[b.esp][b.pelo % P[b.esp].length] || [])[4] || '';

const onda = (x, y) => Math.sin(x * .82 + 1.3) + Math.sin(y * .95 + x * .38 + .4), grao = (x, y) => { const v = Math.sin(x * 12.99 + y * 78.23) * 43758.5; return v - Math.floor(v); };
J.PADROES = {
  liso: () => '', botas: () => '', mascara: () => '',
  rajado: (z, x, y) => z === 'a' && y > 0 && (x * 3 + y) % 7 === 0 ? 'b' : '',
  tigre: (z, x, y) => (z === 'a' || z === 't') && y > 0 && (x * 2 + y) % 5 === 0 ? 'b' : '',
  tigreBranco: (z, x, y, w, h) => z === 'b' || z === 'a' && y > h * .66 ? 'c' : z === 'a' && (x * 2 + y) % 5 === 0 ? 'b' : '',
  pintado: (z, x, y) => z === 'a' && (x * 5 + y * 3) % 7 < 2 && (x + y) % 2 === 0 ? 'b' : '',
  pintas: (z, x, y) => (z === 'a' || z === 'b') && (x * 5 + y * 7) % 11 < 2 ? 'c' : '',
  mancha: (z, x, y, w, h) => z === 'a' && (x > 3 && x < 8 && y > h * .4 && y < h * .75 || y < 3 && x > w * .7) ? 'c' : '',
  manchaLa: (z, x, y) => z === 'a' && onda(x, y) > 1 ? 'c' : '',
  siames: (z, x, y, w, h) => z === 't' || z === 'a' && y < h * .45 && x > w * .72 ? 'c' : '',
  calico: (z, x, y) => { if (z === 't') return 'd'; if (z === 'c') return 'a'; if (z !== 'a' && z !== 'b' && z !== 'e') return ''; const v = onda(x, y); return v > .55 ? 'c' : v < -.35 ? 'd' : ''; },
  escama: (z, x, y) => (z === 'a' || z === 't' || z === 'b' || z === 'c') && (grao(x, y) < .34 || onda(x * 1.7, y) > 1.25) ? 'c' : z === 'c' ? 'a' : '',
  frajola: (z, x, y, w, h) => z === 'b' || z === 'a' && y > h * .7 ? 'c' : '',
  bicolor: (z, x, y, w, h) => z === 'b' || z === 'a' && y > h * .74 ? 'c' : '',
  bicolorSuave: (z, x, y, w, h) => z === 'b' && x % 2 === 0 ? 'c' : '',
  capa: (z, x, y, w, h, f) => z === 'e' || z === 't' ? 'b' : z === 'b' ? 'a' : z === 'a' && !f && y < h * .74 && x < w * .62 ? 'b' : '',
  capaClara: (z, x, y, w, h, f) => z === 'b' || z === 'a' && (f ? x > w * .72 && y > h * .22 : y > h * .72) ? 'c' : '',
  tricolor: (z, x, y, w, h, f) => z === 'b' ? 'c' : z === 'a' && !f ? (y < h * .68 && x < w * .6 ? 'd' : y > h * .7 ? 'c' : '') : '',
  merle: (z, x, y) => z === 'a' && (grao(x >> 1, y >> 1) < .3) ? 'd' : '',
  faixa: (z, x, y, w) => (z === 'a' || z === 'b') && x > w * .42 && x < w * .68 ? 'c' : '',
  van: (z, x, y, w, h, f) => z === 't' || z === 'e' ? 'c' : z === 'a' && f && y < h * .2 ? 'c' : '',
  frente: (z, x, y, w, h, f) => z === 'a' && f ? 'd' : '',
  cauda: z => z === 't' ? 'd' : '',
};
J.PATAS = { botas: 'c', frajola: 'c', bicolor: 'c', tricolor: 'c', tigreBranco: 'c', capaClara: 'c', siames: 'c', faixa: 'c' };
})(MLS);
