(function lugares(J) {
'use strict';
J.Timbres.codigo.push(lugares.toString()); const T = J.Timbres, S = Math.sin, f = T.Feito, L = J.SONS_DO_LUGAR = {};

const tons = (d, l, dec, v) => { for (const q of l) { const i0 = q[0] * T.TX | 0, m = dec * T.TX * 5 | 0; for (let i = 0; i < m; i++) d[(i0 + i) % d.length] += S(6.2832 * q[1] * i / T.TX) * v * (q[2] || 1) * Math.exp(-i / (dec * T.TX)) * Math.min(1, i / 60); } };
Object.assign(T.LACOS, {
  quieto: [5, (d, R) => f.sopro(d, R, 380, 60, .5, (t, k) => .8 + .2 * S(6.2832 * k * 2))], gotejo: [7, (d, R) => { f.sopro(d, R, 300, 60, .04); tons(d, [[.4, 1180], [2.3, 1420, .7], [2.42, 1700, .3], [4.9, 1090, .9], [6.1, 1300, .5]], .03, .8); }],
  caverna: [8, (d, R) => { f.sopro(d, R, 240, 40, .5, (t, k) => .6 + .4 * S(6.2832 * k)); tons(d, [[1.1, 620], [1.35, 620, .4], [1.6, 620, .16], [5.2, 740, .8], [5.45, 740, .32], [5.7, 740, .12]], .07, .5); }], salaGrande: [6, (d, R) => { f.sopro(d, R, 520, 70, .5, (t, k) => .7 + .3 * S(6.2832 * k)); f.zumbe(d, [[74, .05], [111, .03]]); }],
  criancas: [6, (d, R) => { const n = new Float32Array(d.length * 2); f.vozerio(n, R, 5, 4200); for (let i = 0; i < d.length; i++) d[i] += n[i * 1.9 % n.length | 0]; f.sopro(d, R, 1400, 300, .03); }], orgao: [8, (d, R) => { const l = [[130.8, .3], [196, .22], [261.6, .16], [329.6, .1], [392, .06]]; f.zumbe(d, l); for (let i = 0; i < d.length; i++) d[i] *= .55 + .45 * S(6.2832 * i / d.length * 2); }],
  cassino: [5, (d, R) => { const e = [523, 659, 784, 988, 1047, 1319]; const l = []; for (let i = 0; i < 26; i++) l.push([R() * 5, e[R() * 6 | 0], .3 + R() * .7]); tons(d, l, .06, .3); f.sopro(d, R, 900, 200, .05); }], louca: [6, (d, R) => { const l = []; for (let i = 0; i < 9; i++) l.push([R() * 6, 2100 + R() * 2600, .2 + R() * .8]); tons(d, l, .05, .3); f.sopro(d, R, 700, 120, .06); }],
  teclado: [5, (d, R) => { f.sopro(d, R, 700, 80, .12); f.estalos(d, R, 46, .9, 3800); }], submarino: [9, (d, R) => { f.zumbe(d, [[48, .4], [96, .2], [144, .06]]); f.sopro(d, R, 340, 50, .2); tons(d, [[1.5, 1240, 1], [2, 1240, .3], [2.5, 1240, .1]], .32, .3); }], cabine: [4, (d, R) => { f.sopro(d, R, 1700, 120, .6); f.zumbe(d, [[88, .14], [176, .06]]); }],
  gelo: [8, (d, R) => { f.sopro(d, R, 1100, 180, .5, (t, k) => .5 + .5 * S(6.2832 * k * 2)); tons(d, [[2.2, 92, 1], [2.26, 140, .5], [6.4, 78, .8]], .12, .7); }], eletrico: [2, (d, R) => { f.zumbe(d, [[120, .4], [240, .24], [360, .12], [480, .06]]); f.estalos(d, R, 9, .5, 6000); }], maquina: [2.4, (d, R) => { f.sopro(d, R, 700, 70, .5, (t, k) => .3 + .7 * Math.pow(Math.abs(S(3.1416 * k * 4)), 3)); f.zumbe(d, [[60, .24], [90, .1]]); }],
  batida: [3.87, (d, R) => { for (let b = 0; b < 8; b++) for (let i = 0; i < 5000; i++) { const p = b * d.length / 8 + i | 0; if (p < d.length) d[p] += S(6.2832 * (52 + 60 * Math.exp(-i / 500)) * i / T.TX) * Math.exp(-i / 1500) * .9; } f.sopro(d, R, 240, 60, .06); }], mata: [6, (d, R) => { f.sopro(d, R, 5200, 1500, .22, (t, k) => .5 + .5 * S(6.2832 * k * 2) * S(6.2832 * k)); tons(d, [[.6, 3100, .5], [.72, 3500, .5], [3.4, 2700, .6], [3.5, 3000, .4], [3.6, 2600, .4]], .03, .22); }],
  areal: [7, (d, R) => { f.sopro(d, R, 3400, 900, .4, (t, k) => Math.pow(.5 + .5 * S(6.2832 * k * 2 + 1), 2)); f.sopro(d, R, 420, 80, .4, (t, k) => .6 + .4 * S(6.2832 * k)); }], neon: [2, (d, R) => { f.zumbe(d, [[100, .3], [200, .3], [400, .1], [800, .04]]); }], bolhas: [4, (d, R) => { f.pingos(d, R, 34, 300, 900, .02, .5); f.sopro(d, R, 600, 90, .1); }],
  secador: [3, (d, R) => { f.sopro(d, R, 4200, 700, .5, (t, k) => .7 + .3 * S(6.2832 * k * 3)); f.zumbe(d, [[210, .08], [420, .05]]); }], marola: [6, (d, R) => { f.sopro(d, R, 900, 90, .5, (t, k) => Math.pow(.5 + .5 * S(6.2832 * k * 2), 2)); f.pingos(d, R, 24, 320, 760, .02, .2); }], casco: [7, (d, R) => { f.sopro(d, R, 520, 60, .5, (t, k) => .4 + .6 * Math.pow(S(3.1416 * k * 2), 2)); tons(d, [[1.8, 210, .6], [1.95, 190, .5], [5.1, 230, .5]], .1, .24); }],
});
Object.assign(T.TOQUES, {
  estalo: { d: .3, m: [[180, .7, .03], [420, .3, .018, .03]], r: [[.4, .01, 1800, 150]] }, bip: { d: .16, m: [[1480, .5, .05]] }, anuncio: { d: 1.6, m: [[659, .5, .4], [523, .5, .5, .45]] }, sonar: { d: 1.8, m: [[1240, .6, .5], [1240, .2, .4, .6]] }, registradora: { d: .7, m: [[2100, .4, .12, .1], [2800, .3, .16, .1], [3600, .2, .12, .14]], r: [[.5, .02, 4000, 500]] }, carro: { d: 2.4, r: [[.7, .6, 900, 80, 0, .8]], m: [[74, .2, .5, .3, 60, 's']] },
  buzina: { d: .5, m: [[390, .4, .3, 0, 390, 's'], [490, .3, .3, 0, 490, 's']] }, trem: { d: 2.4, m: [[311, .3, .9, 0, 308, 's'], [370, .3, .9, 0, 367, 's'], [466, .2, .9, 0, 462, 's']] }, racha: { d: .9, m: [[88, .9, .12, 0, 60], [190, .3, .06, .05]], r: [[.6, .05, 1600, 90], [.3, .1, 3000, 400, .06]] }, macaco: { d: .9, m: [0, 1, 2, 3, 4].map(i => [520 + i * 70, .5, .05, i * .16, 820 + i * 60, 's']) }, elefante: { d: 1.4, m: [[330, .5, .4, .05, 620, 's'], [660, .2, .3, .1, 1000, 's']], r: [[.2, .3, 2600, 500, .05, .2]] },
  alarmeLonge: { d: 1.8, m: [[620, .3, .3], [780, .3, .3, .5], [620, .3, .3, 1], [780, .2, .2, 1.5]] }, sininho: { d: 1, m: [[2093, .4, .3], [3136, .2, .24], [4186, .12, .2]] }, chapa: { d: .7, m: [[160, .5, .2], [377, .3, .16], [811, .16, .12]], r: [[.4, .02, 2600, 200]] }, folha: { d: .5, r: [[.4, .12, 5200, 1400, 0, .1]] }, cortinaVento: { d: .8, r: [[.4, .24, 1500, 200, 0, .25]] }, passoLonge: { d: .5, m: [[105, .7, .03], [100, .5, .03, .32]], r: [[.3, .01, 900, 80], [.2, .01, 900, 80, .32]] }, grito: { d: .7, m: [[880, .3, .18, 0, 1180, 's'], [900, .2, .12, .2, 700, 's']] },
  jato: { d: 2.6, r: [[.7, .8, 1400, 90, 0, 1.1]] }, grilo: { d: .5, m: [0, 1, 2].map(i => [4300, .4, .03, i * .11]) }, corvo: { d: .7, m: [[520, .5, .1, 0, 430, 's'], [510, .5, .1, .3, 420, 's']], r: [[.3, .1, 2600, 600], [.3, .1, 2600, 600, .3]] }, arara: { d: .6, m: [[1100, .5, .1, 0, 1500, 's'], [1250, .4, .1, .22, 900, 's']], r: [[.2, .08, 4000, 1200]] }, impressora: { d: 1.2, r: [0, 1, 2, 3, 4, 5].map(i => [.5, .06, 4200, 900, i * .19, .03]), m: [[240, .1, .8]] },
});

`
quarto | quieto:.05 | estalo:26:.05 cortinaVento:31:.04 -passoLonge:40:.03
sala | quieto:.05 | estalo:24:.05 +carro:38:.03 folha:34:.03
cozinha | quieto:.04 louca:.018 | gota:13:.05 armario:36:.03 estalo:30:.03
banheiro | gotejo:.05 quieto:.03 | gota:8:.06 estalo:40:.02
praca | mata:.05 !cidade:.05 | +passaro:9:.05 +latido:40:.03 !+buzina:44:.02 -grilo:10:.04
mercado | *ar:.05 !gente:.025 | *!bip:4:.035 *!anuncio:55:.04 saco:17:.04
caixas | *ar:.04 !gente:.03 | *!bip:2.6:.045 !registradora:14:.05 !saco:9:.04
almoxarifado | salaGrande:.05 | saco:26:.04 estalo:18:.05 chapa:44:.03
escritorio | *ar:.04 *!teclado:.045 | *!telefone:50:.025 *impressora:34:.04 pagina:19:.04
enfermaria | *ar:.045 *monitor:.02 | *bip:9:.03 passoLonge:21:.04 cortinaVento:33:.04
patio | mata:.045 | +passaro:8:.05 +pio:14:.04 folha:10:.05 -grilo:9:.05
praia | marola:.08 | +gaivota:14:.05 folha:26:.03
mata | mata:.09 folhas:.04 | +passaro:6:.06 +arara:33:.04 folha:8:.05 -coruja:21:.05 -sapo:16:.04 -grilo:7:.05
nascente | mata:.05 marola:.04 | +passaro:9:.05 bolha:6:.05 -sapo:9:.05
corredor | salaGrande:.05 | passoLonge:16:.05 porta:44:.025
quartoCrianca | quieto:.04 | sininho:24:.03 estalo:33:.03 rangido:29:.03
salaAula | quieto:.04 !+criancas:.025 | giz:11:.04 pagina:14:.04 !+rangido:21:.04
biblioteca | quieto:.05 *ar:.015 | pagina:8:.05 estalo:27:.04 passoLonge:29:.03 rangido:38:.02
rua | cidade:.08 | +carro:11:.06 !+buzina:29:.03 latido:36:.03 passoLonge:13:.04 -grilo:24:.02
parque | mata:.07 | +passaro:6:.06 !+grito:40:.02 folha:9:.05 +latido:30:.03 -grilo:8:.05
parquinho | mata:.04 !+criancas:.045 | rangido:6:.06 +passaro:13:.04 -grilo:12:.04
academia | *ar:.03 *batida:.02 | ferro:6:.05 chapa:23:.03 bola:27:.02
bar | *neon:.012 !-gente:.05 louca:.03 | copo:8:.05 gole:19:.03 bilhar:24:.03
templo | salaGrande:.05 orgao:.02 | sino:80:.03 estalo:19:.05 passoLonge:26:.04
celeiro | areal:.025 quieto:.03 | galinha:19:.04 rangido:15:.05 cavalo:48:.03 folha:12:.04
fazenda | mata:.05 | +galinha:13:.05 vaca:33:.04 +galo:60:.04 porco:41:.03 -grilo:8:.05
pomar | mata:.07 abelha:.015 | +passaro:7:.06 folha:7:.06 estalo:23:.03 -grilo:8:.05
acampamento | mata:.05 | -coruja:18:.05 -grilo:6:.06 estalo:12:.05 +passaro:10:.05 cortinaVento:18:.05
oficina | *eletrico:.012 salaGrande:.03 | catraca:15:.05 martelo:28:.03 chapa:20:.04 metal:13:.04
loja | *ar:.04 | *!sininho:28:.04 pano:12:.04 !registradora:34:.03
salaoJogos | *cassino:.022 quieto:.03 | bilhar:9:.05 pingue:7:.04 *ping:15:.03 moeda:21:.04
cinema | *ar:.05 | mordida:14:.03 rangido:22:.03 tosse:55:.02
piscina | marola:.05 | mergulho:28:.03 bolha:6:.05 gota:9:.04 +passaro:24:.03
lavanderia | *lavadora:.05 | gota:12:.04 pano:15:.04 chapa:37:.02
garagem | salaGrande:.05 | chapa:21:.04 gota:16:.04 +carro:26:.04 catraca:36:.03
estacao | trilho:.03 salaGrande:.04 | *!anuncio:38:.05 trem:52:.04 passoLonge:12:.05 apito:60:.02
hospital | *ar:.05 | *anuncio:60:.03 passoLonge:10:.05 *bip:12:.03 rangido:25:.03
laboratorio | *ar:.04 bolhas:.03 | *bip:13:.03 copo:17:.03 gota:9:.04
atelie | quieto:.05 | pincel:9:.05 tesoura:18:.04 rangido:27:.03 pano:22:.03
porao | caverna:.05 | gota:7:.06 estalo:14:.06 rangido:23:.05 metal:34:.03
conves | mar:.06 casco:.05 vento:.04 | gaivota:16:.05 rangido:9:.06 cortinaVento:13:.06 sino:70:.02
deserto | areal:.09 | corvo:46:.03 -grilo:19:.03 folha:24:.03
neve | gelo:.06 vento:.05 | racha:38:.04 -coruja:44:.02
cela | caverna:.03 quieto:.03 | gota:9:.06 metal:19:.05 passoLonge:15:.05 tranca:40:.04
varanda | mata:.04 cidade:.025 | +passaro:11:.05 sininho:21:.04 cortinaVento:14:.04 -grilo:9:.05
museu | salaGrande:.055 *ar:.02 | passoLonge:12:.05 estalo:27:.03 tosse:60:.015
vazio | salaGrande:.04 | estalo:30:.04 gota:36:.03
terreno | areal:.03 mata:.03 | +passaro:14:.04 folha:13:.04 -grilo:7:.05 latido:46:.02
acougue | *geladeira:.05 | faca:12:.05 chapa:30:.03 gota:19:.03
adega | caverna:.045 | copo:22:.03 gota:12:.05 estalo:17:.05
banco | *ar:.05 !gente:.015 | *!bip:16:.03 moeda:18:.04 carta:12:.04 passoLonge:20:.04
alfaiataria | quieto:.05 | tesoura:12:.05 agulha:6:.03 pano:10:.05 molinete:26:.03
alojamento | quieto:.045 | rangido:17:.05 passoLonge:24:.04 -tosse:50:.02 chapa:46:.02
ambulatorio | *ar:.05 | cortinaVento:20:.04 *bip:18:.03 tesoura:36:.02 gota:23:.03
apartamento | quieto:.045 cidade:.02 | +carro:20:.03 passoLonge:28:.04 estalo:31:.03
arquibancada | !plateia:.05 areal:.03 | !palma:11:.04 !+apito:42:.02 passoLonge:17:.04
arquivo | *neon:.012 quieto:.05 | pagina:11:.05 armario:19:.05 estalo:29:.03
atelieArtes | quieto:.045 | pincel:6:.06 giz:15:.04 copo:29:.03 folha:26:.03
auditorio | salaGrande:.055 | rangido:16:.04 tosse:48:.02 *vibra:70:.015
banheiroPublico | gotejo:.06 *neon:.01 | descarga:38:.03 gota:6:.06 porta:33:.03
barbearia | *secador:.02 quieto:.03 | tesoura:7:.06 !sininho:40:.03 pano:24:.03
bilheteria | !gente:.03 *neon:.012 | carta:9:.05 moeda:12:.05 !registradora:24:.04
boate | *batida:.07 !-plateia:.03 | copo:19:.03 !-grito:36:.015
boliche | salaGrande:.04 *!gente:.02 | bilhar:11:.05 soco:14:.05 tombo:23:.04 *ping:27:.02
brinquedoteca | quieto:.035 !+criancas:.03 | sininho:14:.04 peca:9:.04 rangido:22:.03
cafeteria | *cafeteira:.025 !+gente:.035 louca:.03 | copo:11:.04 colher:9:.04 !sininho:36:.03
camarim | *neon:.014 quieto:.03 | pano:9:.05 escova:13:.04 palma:44:.015
campoFutebol | mata:.03 areal:.03 | bola:9:.05 +apito:33:.025 +passaro:18:.04 -grilo:9:.04
capela | orgao:.024 quieto:.04 | sininho:42:.03 estalo:18:.05 passoLonge:34:.03
centralMonitoramento | *servidor:.05 *neon:.012 | *bip:7:.035 *tecla:9:.03 *vibra:48:.02
centroCirurgico | *monitor:.035 *ar:.05 | *bip:6:.03 tesoura:16:.03 metal:27:.03
salaCirurgia | *monitor:.04 *ar:.045 | metal:14:.035 tesoura:21:.03 *bip:11:.03 pano:26:.03
churrasco | mata:.035 | estalo:7:.05 faca:17:.04 +passaro:15:.04 copo:23:.03 -grilo:10:.04
clinica | *ar:.045 | *telefone:55:.02 pagina:16:.04 passoLonge:18:.04
consultorioDentista | *ar:.03 *secador:.012 | gota:9:.05 metal:15:.03 *bip:26:.02
cozinhaIndustrial | *ar:.045 louca:.045 | chapa:12:.05 faca:9:.05 prato:11:.05 gota:18:.03
deposito | salaGrande:.055 | saco:20:.04 chapa:27:.04 estalo:14:.05 passoLonge:34:.03
dormitorio | quieto:.05 | rangido:19:.05 -passoLonge:26:.04 pano:23:.04
elevador | *maquina:.04 *neon:.012 | *anuncio:34:.03 chapa:19:.04 *bip:15:.03
escadaria | salaGrande:.06 | passoLonge:8:.06 porta:31:.03 tombo:70:.012
estacionamento | cidade:.05 | +carro:12:.06 porta:23:.04 alarmeLonge:80:.015 passoLonge:17:.04
estudioDanca | *batida:.022 salaGrande:.04 | madeira:7:.05 palma:21:.03 rangido:28:.03
estudioFoto | *neon:.015 quieto:.035 | tecla:8:.05 armario:33:.02 *vibra:52:.015
estudioMusical | quieto:.05 *neon:.008 | tambor:18:.03 chimbal:12:.03 agulha:20:.02
estufa | bolhas:.02 folhas:.03 | gota:6:.05 folha:9:.05 +pio:22:.03
farmacia | *ar:.04 *geladeira:.015 | !sininho:26:.04 saco:14:.04 *!bip:17:.03
conveniencia | *geladeira:.045 *neon:.012 | !sininho:19:.05 lata:21:.03 *!bip:15:.03
salaEspera | *ar:.045 !gente:.012 | pagina:11:.04 tosse:33:.02 *!anuncio:46:.03 rangido:19:.03
salaReuniao | *ar:.04 | pagina:13:.04 colher:26:.03 giz:29:.02 *vibra:44:.015
salaControle | *servidor:.045 *eletrico:.01 | *bip:6:.035 *alarmeLonge:95:.012 *tecla:11:.03
salaJantar | louca:.035 quieto:.04 | talher:10:.05 copo:16:.04 estalo:33:.02
salaMaquinas | *maquina:.075 *motor:.03 | metal:9:.05 chapa:15:.05 bolha:22:.03
salaMusculacao | *batida:.018 *ar:.03 | ferro:4:.06 chapa:17:.04 tombo:26:.03
salaServidores | *servidor:.075 *ar:.04 | *bip:12:.03 *tecla:31:.02
salaTerapia | quieto:.05 | *sininho:36:.03 pagina:21:.03 folha:28:.03
salaoBeleza | *secador:.035 | tesoura:8:.05 escova:11:.05 gota:21:.03
salaoFestas | salaGrande:.045 !-plateia:.03 | copo:12:.04 prato:23:.03 palma:28:.02
sauna | bolhas:.03 quieto:.05 | balde:36:.03 gota:7:.06 estalo:11:.05
solario | vento:.03 | +passaro:13:.05 cortinaVento:15:.05 pagina:28:.02 -grilo:16:.03
teatro | salaGrande:.06 | rangido:12:.05 cortinaVento:17:.05 tosse:58:.015 palma:46:.015
vestiarioAcademia | gotejo:.045 *ar:.02 | armario:9:.05 pano:14:.04 chapa:27:.03
vestiarioLoja | *neon:.01 quieto:.035 | pano:8:.05 cortinaVento:14:.05 tranca:34:.02
vestiarioEsportivo | gotejo:.05 | armario:10:.05 bola:23:.03 apito:60:.012 pano:18:.04
mecanica | *maquina:.02 salaGrande:.035 | catraca:8:.06 chapa:14:.05 martelo:26:.04 carro:44:.03
padaria | fogo:.02 *!gente:.015 | saco:12:.04 !sininho:23:.04 rangido:27:.02 faca:19:.03
metro | trilho:.035 caverna:.03 | *anuncio:33:.04 trem:48:.03 passoLonge:11:.05
quartoHotel | *ar:.035 quieto:.03 | passoLonge:22:.04 +carro:35:.02 porta:48:.02 *telefone:95:.01
recepcao | *ar:.04 !gente:.015 | *!telefone:42:.025 *!sininho:27:.04 pagina:17:.04
restaurante | louca:.05 !gente:.045 | talher:7:.05 copo:9:.05 prato:16:.04 !registradora:46:.02
ringue | salaGrande:.04 !plateia:.03 | soco:9:.06 sininho:32:.05 palma:24:.03
saguao | salaGrande:.055 !gente:.02 | passoLonge:9:.05 *!sininho:34:.03 rangido:28:.03
exposicao | salaGrande:.05 *neon:.008 | passoLonge:13:.05 estalo:31:.03 *tecla:40:.02
interrogatorio | *neon:.022 quieto:.03 | gota:13:.05 rangido:18:.05 passoLonge:21:.04
revelacao | bolhas:.022 quieto:.04 | gota:7:.06 pagina:22:.03 tranca:48:.02
trofeus | quieto:.05 | sininho:28:.03 estalo:24:.04 palma:60:.012
velorioSala | quieto:.055 | estalo:17:.05 soluco:44:.015 folha:29:.03
quadra | areal:.02 mata:.02 | bola:7:.05 rangido:15:.04 +apito:38:.02 -grilo:14:.03
tunel | caverna:.075 | gota:8:.06 tombo:52:.02 passoLonge:24:.05
viveiro | mata:.05 | +passaro:3:.07 +pio:4:.06 +arara:12:.05 folha:14:.04
jardim | mata:.05 abelha:.02 | +passaro:7:.06 +pio:13:.05 folha:9:.05 -grilo:6:.06
pasto | mata:.035 areal:.025 | vaca:17:.05 ovelha:22:.05 +cavalo:39:.03 -grilo:8:.05
pontoOnibus | cidade:.07 | carro:9:.06 +buzina:33:.03 passoLonge:16:.04 jato:46:.03
observatorio | *servidor:.02 salaGrande:.045 | *bip:16:.03 estalo:25:.04 -coruja:36:.03
areia | areal:.06 marola:.05 | +gaivota:18:.05 folha:23:.03
coqueiral | marola:.05 folhas:.05 | +gaivota:19:.04 +arara:28:.04 tombo:48:.02 folha:8:.05
clareira | mata:.075 | +passaro:7:.06 folha:10:.05 -coruja:23:.05 -grilo:6:.06
campo | areal:.03 mata:.05 | +passaro:9:.06 -grilo:6:.06 corvo:37:.03
rio | rio:.08 mata:.03 | bolha:8:.05 +passaro:11:.05 -sapo:8:.06
encosta | vento:.07 areal:.03 | racha:44:.03 corvo:28:.04 folha:15:.04
caverna | caverna:.09 | gota:5:.07 racha:58:.03 folha:36:.02
termas | bolhas:.06 marola:.03 | bolha:4:.06 +passaro:20:.04 -sapo:18:.04
ponteComando | *nave:.05 *servidor:.03 | *bip:5:.04 *sonar:24:.03 *tecla:9:.03
dormitorioNave | *nave:.055 quieto:.03 | *bip:27:.02 chapa:33:.03
estufaNave | *nave:.035 bolhas:.03 | gota:8:.05 folha:14:.05 *bip:31:.02
suporteVida | *nave:.04 *maquina:.045 | bolha:9:.05 *bip:14:.03 chapa:26:.03
refeitorioNave | *nave:.045 louca:.03 | prato:15:.04 copo:18:.03 *bip:36:.02
salaTorpedos | *submarino:.075 | metal:12:.05 chapa:18:.05 bolha:16:.04
vagaoPassageiros | trilho:.06 | rangido:9:.05 chapa:21:.04 trem:58:.02 pagina:25:.03
vagaoLeito | trilho:.05 quieto:.03 | rangido:11:.05 cortinaVento:20:.04 -trem:66:.015
vagaoRestaurante | trilho:.045 louca:.045 | talher:11:.05 copo:9:.05 rangido:22:.03
embarque | *ar:.05 !gente:.035 | *!anuncio:21:.05 jato:36:.04 passoLonge:12:.04
picadeiro | salaGrande:.045 !plateia:.03 | tambor:24:.03 palma:21:.03 elefante:75:.02 rangido:16:.04
arena | !plateia:.06 areal:.03 | tambor:19:.04 palma:13:.04 !+grito:42:.02
confessionarioSala | quieto:.045 *neon:.008 | cortinaVento:26:.03 *vibra:48:.015 estalo:36:.02
salaVotacao | quieto:.05 salaGrande:.02 | carta:14:.05 *coracao:17:.03 passoLonge:28:.03
quartoLider | quieto:.045 | sininho:29:.03 pano:22:.04 estalo:34:.03
mina | caverna:.07 | racha:36:.05 enxada:18:.05 gota:11:.05 metal:23:.05
cais | marola:.07 casco:.05 | gaivota:13:.05 rangido:10:.06 sino:64:.02 bolha:15:.04
salaoNobre | salaGrande:.05 orgao:.01 | copo:21:.03 estalo:23:.04 passoLonge:19:.04
galeriaSegredos | caverna:.025 salaGrande:.05 | estalo:11:.06 rangido:25:.04 pagina:31:.03
feira | !+gente:.06 cidade:.03 | +saco:7:.05 !moeda:12:.05 !+grito:27:.025 +latido:42:.02
aldeia | mata:.05 | tambor:29:.03 galinha:21:.04 estalo:10:.05 +passaro:9:.05 -grilo:7:.06
geleira | gelo:.09 | racha:17:.06 gota:14:.04
baseGelo | gelo:.03 *maquina:.03 | *bip:18:.03 racha:44:.03 chapa:25:.04
laje | cidade:.06 vento:.03 | +pio:16:.04 latido:27:.04 cortinaVento:11:.05 jato:58:.02
farol | mar:.05 vento:.05 | gaivota:18:.05 rangido:15:.05 trem:80:.01
casaArvore | folhas:.06 mata:.05 | rangido:9:.06 +passaro:7:.06 -coruja:19:.05 folha:8:.05
estudioTV | *ar:.035 *neon:.014 | *vibra:36:.02 palma:26:.025 tecla:16:.03
redacao | *teclado:.055 *ar:.025 | *telefone:29:.03 pagina:9:.05 *impressora:22:.04 giz:37:.02 colher:44:.02
cassino | *cassino:.05 !gente:.025 | moeda:6:.05 carta:9:.05 bilhar:18:.03
parqueDiversoes | *cassino:.03 criancas:.035 | *rangido:7:.05 !grito:19:.03 sininho:16:.04 *trem:62:.015
zoologico | mata:.05 | macaco:19:.05 elefante:44:.04 +arara:15:.05 ovelha:52:.02
cabineAviao | *cabine:.075 | *anuncio:44:.04 rangido:24:.03 colher:33:.02
ruinas | areal:.05 mata:.025 | racha:41:.04 corvo:24:.04 estalo:16:.05 -coruja:28:.04
quartelBombeiros | salaGrande:.045 | alarmeLonge:62:.02 chapa:16:.05 metal:20:.04 passoLonge:23:.04
lanHouse | *servidor:.03 *teclado:.05 | *ping:12:.03 *tecla:5:.04 !grito:55:.012
`.trim().split('\n').forEach(l => { const p = l.split('|').map(x => x.trim()), ler = x => { const m = x.match(/^([*+!-]*)(.*)$/), q = m[2].split(':'); return { luz: m[1].indexOf('*') >= 0, dia: m[1].indexOf('+') >= 0, noite: m[1].indexOf('-') >= 0, povo: m[1].indexOf('!') >= 0, k: q[0], v: +q[q.length - 1], cada: q.length > 2 ? +q[1] : 0 }; }; L[p[0]] = { cama: p[1].split(' ').filter(Boolean).map(ler), solto: (p[2] || '').split(' ').filter(Boolean).map(ler).filter(x => x.v > 0) }; });

J.presencaDoLugar = (zc, d) => J.lim((zc - 24) / 22, 0, 1) * J.lim(1 - d / 3, 0, 1);
J.chegaDaCoisa = (zc, d, largo, aberto) => (largo ? J.lim(1.2 - d / 8, 0, 1) * J.lim((zc - 13) / 34, 0, 1) : J.lim(1.15 - d / 6, 0, 1) * J.lim((zc - 11) / 56, .06, 1)) * (aberto ? 1 : largo ? .12 : .25);
})(MLS);
