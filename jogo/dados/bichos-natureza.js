(function (J) {
'use strict';
const N = (fora, arisco, colo, necess, mesa) => ({ fora, arisco, colo, necess: { chao: necess[0], longe: necess[1], reserva: necess[2], mesmo: necess[3], avisa: necess[4] || 0 }, mesa: { modo: mesa[0], sossego: mesa[1], junto: mesa[2] || 0 } });
J.NATUREZA = {
  cao: N(.25, .12, 40, ['mato', 1, .1, .4, 1], ['devora', .1, .3]), gato: N(-.05, .5, 7, ['areia', 1.4, .8, 1], ['belisca', .7]), coelho: N(.2, .55, 8, ['areia', .6, .3, 1.1], ['belisca', .5, .3]), porquinho: N(-.3, .5, 14, ['tanto', .5, .3, .7], ['belisca', .4, .6]), hamster: N(-.8, .55, 5, ['tanto', 1, .5, 1.2], ['belisca', .6]), furao: N(-.2, .2, 9, ['areia', 1, .6, .8], ['belisca', .2]), ourico: N(-.4, .8, 5, ['tanto', .3, .2, 0], ['cisca', .8]),
  papagaio: N(-.1, .3, 9, ['tanto', 0, 0, .2], ['belisca', .1, .7]), calopsita: N(-.3, .3, 10, ['tanto', 0, 0, .2], ['belisca', .2, .6]), canario: N(-.4, .85, 2, ['tanto', 0, 0, .1], ['belisca', .5, .2]), galinha: N(.9, .6, 4, ['tanto', 0, 0, 0], ['cisca', .1, .7]), pato: N(.9, .55, 4, ['agua', 0, 0, .1], ['cisca', .1, .7]), ganso: N(.95, .4, 2, ['mato', 0, 0, .1], ['pasta', .1, .5]),
  porco: N(.6, .15, 25, ['terra', 1.8, .3, 1.2, .5], ['devora', .1, .4]), cabra: N(.95, .25, 10, ['tanto', .1, 0, 0], ['pasta', 0, .5]), ovelha: N(.95, .6, 8, ['tanto', .1, 0, 0], ['pasta', .2, .9]), tartaruga: N(.6, .35, 5, ['mato', .2, .1, .1], ['pasta', .2]), iguana: N(.25, .6, 6, ['agua', .8, .4, .9], ['espera', .5]), cobra: N(-.4, .5, 10, ['tanto', .8, .7, .3], ['espera', .9]), peixe: N(0, 0, 0, ['agua', 0, 0, 0], ['espera', 0])
};
J.TEXTOS.falas.push(`
# pet.desce
{desce|desce daí}, {bicho}. {agora|já falei}.
{bicho}! {não|aí não}. {chão|desce}.
{esse lugar é meu|eu sento aí}, {bicho}. {vai|desce}.
# pet.cede
{tá bom, só hoje|fica, vai}, {bicho}. {cinco minutos|mas não conta pra ninguém}.
{eu devia dizer não|eu não sei dizer não pra essa cara}. {vem, {bicho}|vem cá}.
{pronto, {bicho}|vem}. {folgad[o/a] sou eu que deixo|me ganhou de novo}.
# pet.sai
{já vai|já vou}, {bicho}. {deixa eu pôr o sapato|um minuto}.
{quer sair|tá na hora, né}, {bicho}? {vamos|vem}.
# pet.espera
{agora não|daqui a pouco}, {bicho}. {segura aí|já já}.
{tá chovendo|eu acabei de sentar}, {bicho}. {espera um pouco|mais tarde}.
# pet.paciencia
{tudo bem, {bicho}|eu não vou te pegar}. {quando você quiser|fico aqui quietinh[o/a]}.
{sem pressa, {bicho}|no seu tempo}. {eu também sou assim|ninguém te obriga}.
`);
})(MLS);
