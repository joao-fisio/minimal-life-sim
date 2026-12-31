(function (J) {
'use strict';
const lim = J.lim, curva = x => x < 0 ? -Math.pow(-x, .88) : Math.pow(x, .88);
J.apego = p => p.tr ? 1.45 + J.dela(p, 'apego') * .75 + (1 - p.tr.est) * .3 : 1.95;
J.impaciencia = (p, u) => (.02 + (1 - p.tr.org) * .05 + J.dela(p, 'hoje') * .04 + (p.idade < 18 ? .04 : 0)) * (1 + (u || 0) * 1.4);
J.confuso = p => lim(.06 + Math.max(0, 45 - p.nec.energia.nivel) * .006 + p.emo.raiva * .003 + p.emo.medo * .003 + p.estresse * .0015 + (p.idade < 16 ? .12 : 0), .04, .6);
J.pesar = (m, p, x) => {
  const u = lim(x.u || 0, 0, 1.2), L = J.apego(p), k = J.impaciencia(p, u), e = J.confuso(p), erra = () => 1 + (J.rnd(m) - .5) * 2 * e; let perda = 0, depois = 0;
  for (const y of x.perde || []) perda += y.meu ? L * curva(y.v) : curva(y.v) * (.15 + J.gen(p) * .85 + p.tr.est * .1); for (const y of x.depois || []) depois += L * curva(y.v) / (1 + k * (y.h || 0));
  const tunel = 1 - Math.max(0, u - .55) * .7;
  perda *= erra(); depois *= erra() * tunel; const ganho = curva(x.ganho) * (1 + u * .5) * erra(), nota = ganho - perda - depois - (x.esforco || 0) * J.preguica(p);
  return { nota, ganho, perda, depois, u, partes: [{ txt: x.txt || 'precisava', v: ganho }].concat(perda > 3 ? [{ txt: 'mas ia fazer falta', v: -perda }] : [], depois > 3 ? [{ txt: 'e podia dar confusão', v: -depois }] : []) };
};
J.hesitar = (m, p, lados, pressa) => {
  let s = 0, P = 0, n = 0, troca = 0, antes = 0; for (const l of lados) s += l.a; const max = Math.round(4 + (1 - lim(pressa, 0, 1)) * 16 * (.5 + p.tr.org * .6)), alvo = 9 + (1 - pressa) * 12, r = J.confuso(p) * 16;
  while (n < max && Math.abs(P) < alvo) { let k = J.rnd(m) * s, l = lados[0]; for (const y of lados) if ((k -= y.a) <= 0) { l = y; break; } P = P * .94 + l.v * .5 + (J.rnd(m) - .5) * r; const z = P > 0 ? 1 : -1; if (antes && z !== antes) troca++; antes = z; n++; }
  return { vai: P > 0, min: 1 + Math.round(n / 4), pouco: Math.abs(P) < 4 || troca > 2, n };
};
J.modo = (m, p) => { let s = 0, n = 0; for (const k in p.nec) { s += p.nec[k].nivel; n++; } const sat = s / n, certeza = 1 - J.confuso(p) - p.emo.medo * .004 - p.estresse * .003 + (p.idade > 40 ? .08 : 0); return sat > 63 ? certeza > .78 ? 'repete' : 'imita' : certeza > .74 ? 'pensa' : 'pergunta'; };
J.avaliarFato = (m, q, x) => {
  const r = lim(x.ruim, 0, 100), e = x.evitava == null ? .5 : x.evitava; if (r < 2) return ''; if (x.de === q) { J.sentir(q, 'culpa', r * (.25 + q.tr.gen * .5) * (.4 + e)); J.sentir(q, 'vergonha', r * .15); return 'culpa'; }
  if (x.de) { const af = Math.max(0, J.af(q, x.de)), v = r * (.3 + e * .7) * (1.25 - q.tr.est * .6) * (1 - af * .004); J.sentir(q, 'raiva', v); J.magoar(q, x.de, v * .8); J.confiar(q, x.de, -v * .4); if (v > 14 && x.causa) J.queixar(m, q, x.de, x.causa, lim(v * 1.8, 20, 80)); return 'raiva'; }
  J.sentir(q, 'tristeza', r * .45); if (e < .3) J.sentir(q, 'medo', r * .3); return 'tristeza';
};
})(MLS);
