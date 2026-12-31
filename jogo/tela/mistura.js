(function (J) {
'use strict';
const lim = J.lim, X = J.Mistura = {};
const LACO = X.LACO = {
  chuva: 11, telhado: 16, vento: 14, mar: 15, rio: 14, queda: 6, ducha: 8, torneira: 10, remanso: 20, borbulha: 18, fogo: 25, fritura: 18, 
  cafeteira: 17, geladeira: 9, ar: 12, ventilador: 14, lavadora: 13, motor: 11, servidor: 9, nave: 12, trilho: 22, relogio: 34, monitor: 19, gente: 19, 
  plateia: 17, tv: 20, ronco: 23, grilos: 13, cigarra: 11, abelha: 12, cidade: 15, folhas: 11, quieto: 14, gotejo: 26, caverna: 23, salaGrande: 14, 
  criancas: 17, orgao: 14, cassino: 18, louca: 19, teclado: 28, submarino: 14, cabine: 11, gelo: 20, eletrico: 12, maquina: 13, batida: 20, mata: 12, 
  areal: 13, neon: 7, bolhas: 20, secador: 10, marola: 17, casco: 15 };
const TOQUE = X.TOQUE = {
  madeira: 18, ladrilho: 16, pedra: 17, chaoDeTerra: 18, areia: 13, grama: 12, neve: 12, tapete: 17, metal: 18, molhado: 14, bengala: 17, martelo: 20, 
  catraca: 17, enxada: 16, vassoura: 9, esfrega: 11, saco: 11, pano: 12, pagina: 11, carta: 14, giz: 13, escova: 11, tecla: 17, armario: 19, ferro: 14, 
  agulha: 17, pincel: 11, tesoura: 15, molinete: 16, talher: 13, prato: 12, copo: 10, gole: 13, mordida: 15, colher: 17, lata: 14, faca: 18, gota: 14, 
  bolha: 14, mergulho: 10, balde: 9, descarga: 9, porta: 16, tranca: 17, tombo: 17, vidro: 10, campainha: 9, telefone: 10, vibra: 13, ping: 8, 
  apito: 7, bola: 16, bilhar: 17, pingue: 15, peca: 18, soco: 17, dardo: 18, moeda: 8, rangido: 9, palma: 16, tambor: 12, bumbo: 13, caixa: 14, 
  chimbal: 13, pratoGrande: 7, gongo: 11, sino: 10, coracao: 16, latido: 15, miado: 11, pio: 9, passaro: 8, coruja: 8, gaivota: 10, galo: 8, 
  galinha: 9, vaca: 12, ovelha: 10, porco: 13, cavalo: 10, pato: 11, sapo: 10, assobio: 7, guincho: 9, bufo: 14, papagaio: 8, ganso: 11, cabra: 10, 
  sibilo: 8, tosse: 15, soluco: 11, bocejo: 9, estalo: 17, bip: 11, anuncio: 8, sonar: 5, registradora: 9, carro: 10, buzina: 11, trem: 10, racha: 13, 
  macaco: 9, elefante: 9, alarmeLonge: 8, sininho: 7, chapa: 14, folha: 8, cortinaVento: 10, passoLonge: 17, grito: 9, jato: 9, grilo: 8, corvo: 13, 
  arara: 11, impressora: 11 };
const ganho = (t, k, ref) => t[k] == null ? 1 : Math.min(4, Math.pow(10, (t[k] - ref) / 20)), gL = {}, gT = {};
for (const k in LACO) gL[k] = ganho(LACO, k, 12); for (const k in TOQUE) gT[k] = ganho(TOQUE, k, 14);
X.laco = k => gL[k] || 1; X.toque = k => gT[k] || 1;

X.ceuNoQuadro = (M, cam, w, h) => {
  let a = 0, n = 0; for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) { const u = i / 3 - 1, v = j / 2 - 1, p = 1.25 - .5 * Math.max(Math.abs(u), Math.abs(v)), x = Math.floor(cam.x + u * .92 * w / 2 / cam.z), y = Math.floor(cam.y + v * .92 * h / 2 / cam.z); n += p; if (x < 0 || y < 0 || x >= M.W || y >= M.H) { a += p * .5; continue; } const s = M.salas[M.salaDe[y * M.W + x]], B = s && J.BLOCOS[s.tipo]; if (!B) a += p * .5; else if (B.ar || B.natural) a += p; }
  return a / n;
};
X.alcance = zc => lim((zc + 6) / 42, .4, 1);
X.tempo = (c, v, a, l) => ({ chuva: c * .17 * a * l, telhado: c * .05 * (1 - a) * (.5 + l * .5), vento: v * .11 * a * l + Math.max(0, v - .5) * .02 * (1 - a), ceu: a * l });
X.teto = (l, max) => { let e = 0; for (const v of l) e += v * v; e = Math.sqrt(e); return e > max ? max / e : 1; };
X.abre = (cena, le) => 1 - lim(cena * .5, 0, .5) * (le ? .6 : 1) - (le ? .3 : 0);
})(MLS);
