'use strict';
const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar.js'), J = carregar();
const soma = (o, f) => { let v = 0; for (const k in o) v += f(o[k], k); return v; };
function foto(m, p) {
  const f = { n: {}, u: {}, c: {}, a: {}, e: Object.assign({}, p.emo), laco: 0, outros: 0 }; for (const k in p.nec) { f.n[k] = p.nec[k].nivel; f.u[k] = J.urgencia(p, k); } for (const k in J.SENSA) { f.c[k] = p.corpo[k]; f.a[k] = J.ardor(p, k); }
  for (const q of m.gente) if (q !== p && q.vivo) { for (const r of [p.rel[q.id], q.rel[p.id]]) if (r) f.laco += Math.abs(r.af) * .5 + r.conf * .5 + r.mag + (r.atr || 0) * 60; f.outros += soma(q.nec, (x, k) => J.urgencia(q, k)); }
  f.mundo = [m.louca.length + m.coisas.filter(k => k.sujo).length, m.prontas.n, m.extras.length, Math.round(m.comida * 2), Math.round(m.fruta), Math.round(soma(m.sujeira, v => v) / 2), m.varal && m.varal.length, m.nCoisa].join(); f.mente = [Object.keys(p.sei).length, Object.keys(p.sabe).length, p.intento ? p.intento.t : 0, p.feitos.intento || 0, (p.novas || []).length].join(); f.tenso = p.estresse; f.fe = p.esperanca; f.roupa = JSON.stringify([p.vis.mc, p.vis.mb, p.vis.corRoupa, p.traje, p.sem, p.veste, p.ensopa > 20, Math.round((p.maos || 0) / 12), m.coisas.filter(k => k.com === p.id).map(k => k.id)]); return f;
}
function mudou(a, b) {
  let v = 0; for (const k in a.n) if (b.n[k] - a.n[k] > 1) v += a.u[k] * (b.n[k] - a.n[k]); for (const k in a.c) if (a.c[k] - b.c[k] > 2) v += a.a[k] * (a.c[k] - b.c[k]); for (const k of ['medo', 'raiva', 'tristeza', 'vergonha', 'culpa']) if (a.e[k] > 20 && a.e[k] - b.e[k] > 3) v += a.e[k] * a.e[k] * 7e-5 * (a.e[k] - b.e[k]);
  return v >= 1 || a.mundo !== b.mundo || a.mente !== b.mente || a.roupa !== b.roupa || Math.abs(a.laco - b.laco) > 1.2 || b.outros < a.outros - .25 || a.tenso - b.tenso > 3 || Math.abs(b.fe - a.fe) > 1;
}
test('quase todo uso tem razão e deixa diferença, e as intenções são variadas e se cumprem', () => {
  let n = 0, vao = 0, sem = 0, fez = 0; const tipos = {}, ex = {}; for (const [c, s] of [['casa', 1], ['escritorio', 4], ['ilha', 3], ['republica', 2], ['fazenda', 6]]) {
    const m = filme(J, c, s, { pessoas: 6 }), ab = {}, era = {}; for (let i = 0; i < 1440 * 1.2 && !m.fim; i++) { J.tique(m); for (const p of m.gente) {
      const x = ab[p.id]; if (x && p.acao !== x.a) { if (x.a.fase === 'fazendo' || x.a.i > 0) { n++; if (!mudou(x.f, foto(m, p))) { vao++; const k = x.a.id; ex[k] = (ex[k] || 0) + 1; } } ab[p.id] = null; }
      if (p.acao && !ab[p.id] && !p.fora && p.acao.id !== 'esperar') { ab[p.id] = { a: p.acao, f: foto(m, p) }; if (p.porque && p.porque.partes[0] && p.idade > 3 && !p.acao.passos && p.acao.obj && p.porque.partes[0].v <= 0) sem++; }
      const it = p.intento; if (it && era[p.id] !== it.t) { era[p.id] = it.t; tipos[it.d] = (tipos[it.d] || 0) + 1; } } } for (const p of m.gente) fez += p.feitos.intento || 0; }
  const total = soma(tipos, v => v); assert.ok(vao / n < .1, 'à toa: ' + vao + ' de ' + n + ' ' + JSON.stringify(ex)); assert.ok(sem / n < .01, 'sem razão nenhuma: ' + sem); for (const k of ['falta', 'pratica', 'alguem']) assert.ok(tipos[k] > 3, k + ' ' + JSON.stringify(tipos)); assert.ok(fez > total * .3, 'cumpridas: ' + fez + ' de ' + total);
  if (process.env.VER) console.log(vao, 'de', n, 'sem razão', sem, JSON.stringify(tipos), 'cumpridas', fez, JSON.stringify(ex));
});
test('a intenção nasce do que importa para cada um e puxa o que houver, sem citar ação nem objeto', () => {
  const m = filme(J, 'casa', 9, { pessoas: 4 }), p = m.gente[0]; for (let i = 0; i < 300; i++) J.tique(m); p.nec.sede.nivel = 44; p.tr.org = .9; assert.ok(J.preocupa(m, p).some(x => x.d === 'falta' && x.s === 'sede'));
  const q = m.gente.find(x => x !== p && J.presente(x) && x.idade > 5), r = J.rel(p, q.id), quer = () => J.preocupa(m, p).filter(x => x.d === 'laco' && x.q === q.id)[0]; r.af = 70; r.mag = 0; r.cd = m.t; assert.ok(!quer(), 'acabou de falar'); r.cd = m.t - 900; assert.ok(quer().w > .25 && /saber de/.test(quer().txt)); r.mag = 45; assert.ok(quer().w > .25 && /ficar de bem/.test(quer().txt));
  const it = { d: 'falta', s: 'sede', q: 0, k: '', v: 9, t: m.t, ate: m.t + 200, txt: 'x' }; assert.ok(J.rumo(it, { id: 'beber' }) > 5); assert.ok(J.rumo(it, { id: 'plano', passos: [{ op: 'usar', t: 'agua' }] }) > 5); assert.strictEqual(J.rumo(it, { id: 'cartas' }), 0);
});
test('praticar melhora: quem domina aproveita mais do que quem começa', () => { const p = { vezes: { tocar: 30 } }, q = { vezes: {} }; assert.ok(J.pericia(p, 'tocar') > .8 && J.pericia(q, 'tocar') === 0); });
