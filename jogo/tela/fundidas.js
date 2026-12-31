(function (J) {
'use strict';
const semente = (t, l) => { let h = 7; for (const x of t + l.join('|')) h = Math.imul(h ^ x.charCodeAt(0), 0x01000193) >>> 0; return h % 1e9; };
const temDe = M => { const r = {}; for (const c in M.classes) r[c] = M.classes[c].length; return r; }, ESSENCIAL = /^(vaso|cama|pia|chuveiro|fogao|geladeira|agua|comida|leito|saida|nascente|toalhas|guarda|louca)$/;
const serve = (antes, depois) => { for (const c in antes) if (!(depois[c] >= (ESSENCIAL.test(c) ? Math.ceil(antes[c] * .8) : 1))) return false; return true; };
J.arrumarFundidas = planta => {
  if (!planta || !J.Obra || !J.mobiliar || !Object.keys(planta.lados || {}).some(k => planta.lados[k] === 'fundido')) return planta;
  const o = J.Obra(planta); let mudou = 0; for (const g of o.salas()) {
    const l = o.sala(g).slice(), t = o.tipoDe(g); if (l.length < 2 || !J.podeMobiliar(t) || l.some(x => o.b().dentro[x[0] + ',' + x[1]])) continue;
    const antes = temDe(o.mapa()), presos = o.mapa().semAcesso.length, s = semente(t, l);
    for (let i = 0; i < 4; i++) { if (!J.mobiliar(o, g, s + i * 101)) break; const M = o.mapa(); if (serve(antes, temDe(M)) && M.semAcesso.length <= presos) { mudou++; break; } o.desfazer(); }
  }
  if (!mudou) return planta; const P = o.planta(), meus = JSON.stringify(planta.dentro || {}); if (meus === '{}') for (const k in P.dentro) P.dentro[k].auto = 1; J.ultimasFundidas = mudou; return P;
};
})(MLS);
