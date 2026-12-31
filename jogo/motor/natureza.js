(function (J) {
'use strict';
const hora = m => J.hora(m), tem = (m, c) => !!(m.mapa.classes[c] && m.mapa.classes[c].length), dia = m => hora(m) > 5.5 && hora(m) < 18.5, conta = m => J.vivos(m).length;
const faz = (m, id, p) => m.gente.some(q => q !== p && q.vivo && q.acao && q.acao.id === id), jeitoDe = (p, l) => (l.some(t => p.temas.indexOf(t) >= 0) ? 1 : 0) + (p.criacao === 'sitio' || p.criacao === 'litoral' ? .6 : 0);
const pouca = m => Math.max(0, 1 - J.diasDeComida(m) / 3), conversavel = (m, p) => m.gente.filter(q => q !== p && J.acordado(q) && q.idade > 3 && J.af(p, q) > -10).length;
const amigo = (m, p) => p.idade < 9 ? 'um amigo imaginário' : m.mapa.objs.some(o => o.t === 'coqueiro') ? 'um coco' : m.mapa.classes.planta ? 'uma planta' : '';
Object.assign(J.ACOES, {
  buscarAgua: {
    nome: 'buscar água na nascente', emoji: '💧', promete: { proposito: 10 }, repete: 1, dura: 10, esforco: 1, gosto: 1, so: m => !!m.din.agua && tem(m, 'nascente'), pode: (m, p) => m.agua > conta(m) * 9 || faz(m, 'buscarAgua', p) ? '-' : '',
    motivo: (m, p) => ({ v: Math.max(0, 1 - J.diasDeAgua(m) / 1.6) * 26 + Math.max(0, 40 - p.nec.sede.nivel) * .8, txt: 'a água guardada está acabando' }),
    etapas: [{ em: ['nascente'], dur: [5, 10], da: { proposito: 10, higiene: 4 }, ger: 'enchendo garrafas na nascente', papo: 1, fim: (m, p) => { m.agua += 9 + conta(m) * 1.5; J.muda(p, 'sede', 60); J.ajudou(p, 2); if (!m.marcos.nascente) { m.marcos.nascente = 1; J.contar(m, 3, p.nome + ' descobriu que a água da nascente é boa de beber.', [p]); } else J.contar(m, 0, p.nome + ' buscou água na nascente.', [p]); } }],
  },
  colher: {
    nome: 'colher frutas e cocos', emoji: '🍌', promete: { proposito: 10, fome: 10 }, repete: 1, dura: 14, esforco: 1, gosto: 1, so: m => tem(m, 'colheita'), pode: (m, p) => !dia(m) || m.fruta < 2 ? '-' : '',
    motivo: (m, p) => ({ v: pouca(m) * 24 + Math.max(0, 40 - p.nec.fome.nivel) * .5 + jeitoDe(p, ['natureza']) * 3 - Math.max(0, m.comida / conta(m) - 4) * 3, txt: 'dá para comer o que a mata oferece' }),
    etapas: [{ em: ['colheita'], dur: [9, 18], da: { proposito: 10, fome: 10 }, ger: 'colhendo frutas', papo: 1, fim: (m, p) => { const n = Math.min(m.fruta, 1.6 + J.rnd(m) * 2.4 + jeitoDe(p, ['natureza']) * .8); m.fruta -= n; m.comida += n; if (m.din.agua) m.agua += .8; J.ajudou(p, 2); J.feito(p, 'colheu'); J.contar(m, m.marcos.fruta ? 0 : 2, p.nome + (m.marcos.fruta ? ' colheu frutas.' : ' achou frutas que dá para comer.'), [p]); m.marcos.fruta = 1; } }],
  },
  pescar: {
    nome: 'pescar', emoji: '🎣', promete: { proposito: 14, sossego: 10 }, repete: 1, dura: 45, gosto: 1, so: m => tem(m, 'mar'), pode: m => !dia(m) ? '-' : '',
    motivo: (m, p) => ({ v: pouca(m) * 20 + jeitoDe(p, ['pesca']) * 6 + Math.max(0, 60 - p.nec.lazer.nivel) * .08 - Math.max(0, m.comida / conta(m) - 5) * 1.5, txt: pouca(m) > .2 ? 'o mar tem peixe' : 'gosta de ficar olhando o mar' }),
    etapas: [{ em: ['mar'], dur: [28, 60], da: { proposito: 14, sossego: 10, lazer: 6 }, ger: 'pescando', papo: 1, fim: (m, p) => { p.pesca = (p.pesca || 0) + 1; const ok = J.rnd(m) < .26 + (p.acao.rende || 0) * .24 + Math.min(.35, p.pesca * .05) + jeitoDe(p, ['pesca']) * .18; J.aprender(p, 'pescar', ok ? 1 : -.5); if (!ok) { J.contar(m, 0, p.nome + ' voltou do mar sem peixe.', [p]); return; } const n = 2 + J.rnd(m) * 4; m.comida += n; J.ajudou(p, 4); J.feito(p, 'pescou'); J.sentir(p, 'alegria', 14); J.contar(m, m.marcos.peixe ? 1 : 3, p.nome + (m.marcos.peixe ? ' pescou para o grupo.' : ' pegou o primeiro peixe.'), [p]); m.marcos.peixe = 1; } }],
  },
  sinalizar: {
    nome: 'fazer sinal para o mar', emoji: '🔥', promete: { proposito: 12 }, dura: 25, gosto: 1, so: m => tem(m, 'mar') && !!m.din.resgate, pode: (m, p) => !dia(m) || m.t - m.ini < 700 || faz(m, 'sinalizar', p) || m.t - (m.sinal || -9999) < 700 ? '-' : '',
    motivo: (m, p) => ({ v: 4 + p.esperanca * .09 + p.tr.cor * 4, txt: 'pode passar um barco' }),
    etapas: [{ em: ['mar'], dur: [15, 35], da: { proposito: 12 }, ger: 'fazendo sinal para o mar', papo: 1, fim: (m, p) => { m.sinal = m.t; p.esperanca = J.lim(p.esperanca + 3, 0, 100); const fogo = m.extras.some(x => x.t === 'fogareiro'); if (J.rnd(m) < (fogo ? .16 : .07) && m.resgate > J.dia(m) + 1) { m.resgate = J.dia(m) + 1; J.contar(m, 3, p.nome + ' jura que viu um barco mudar de rumo.', [p]); for (const q of m.gente) q.esperanca = J.lim(q.esperanca + 22, 0, 100); } else J.contar(m, 1, p.nome + ' fez sinal para o mar. Ninguém respondeu.', [p]); } }],
  },
  falarSozinho: {
    nome: 'falar sozinho', emoji: '💬', promete: { social: 30, afeto: 12 }, repete: 1, dura: 14, gosto: 1,
    motivo: (m, p) => ({ v: (45 - p.nec.social.nivel) * .3 + (p.idade < 9 ? 6 : p.idade > 74 ? 2 : 0) - Math.min(3, conversavel(m, p)) * 9 - (conversavel(m, p) ? 6 : -6), txt: p.idade < 9 ? 'inventou um amigo' : 'o silêncio ficou grande demais' }),
    etapas: [{ em: ['assento', 'aqui'], dur: [8, 18], da: { social: 30, afeto: 12, sossego: 4 }, ger: (m, p) => amigo(m, p) ? 'conversando com ' + amigo(m, p) : 'falando sozinho', fim: (m, p) => { const a = amigo(m, p); if (a !== 'um coco') { if (J.rnd(m) < .3) J.contar(m, 0, p.nome + (a ? ' contou o dia para ' + a + '.' : ' falou sozinho por um tempo.'), [p]); return; } if (!m.marcos.coco) { m.marcos.coco = 1; J.contar(m, 3, p.nome + ' desenhou um rosto num coco e passou a conversar com ele.', [p]); J.lembrar(m, p, null, 'fez um amigo de casca dura', 5); } else J.contar(m, J.rnd(m) < .3 ? 1 : 0, p.nome + ' contou o dia para o coco.', [p]); } }],
  },
});
J.prepararNatureza = m => { m.frutaMax = (m.mapa.classes.colheita || []).length * 2.2; m.fruta = m.frutaMax; m.sinal = 0; };
J.crescer = m => { if (m.t % 60 === 0 && m.frutaMax) m.fruta = Math.min(m.frutaMax, m.fruta + m.frutaMax * .014); };
for (const n in J.NEC) J.NEC[n].satisfatores = Object.keys(J.ACOES).filter(id => (J.ACOES[id].promete || {})[n] > 0);
})(MLS);
