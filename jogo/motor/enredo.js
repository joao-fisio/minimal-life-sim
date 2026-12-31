(function (J) {
'use strict';
const F = (m, p, ato, c) => J.frase(m, p, J.ato(p, ato), c);
J.MAIS_FIOS = [];

J.FIOS.entrega = (m, c, f, A, B) => {
  const x = J.gente(m, f.x), G = J.sabemSegredo(m, B);
  if (f.i === 0) return { p: A, txt: F(m, A, 'entrega.conta', { q: B, x }), e: '😟', nome: 'um segredo que se espalhou' };
  G.conta = 0; G.furou = x.id; J.magoar(B, x, 34); J.confiar(B, x, -34); J.gostar(B, x, -12); J.confiar(B, A, 9); J.gostar(B, A, 4); J.sentir(B, 'vergonha', 30); J.sentir(B, 'raiva', 26); J.tensionar(B, 10); J.lembrar(m, B, x, x.nome + ' espalhou um segredo', -10);
  J.contar(m, 2, B.nome + ' soube por ' + A.nome + ' que ' + x.nome + ' espalhou o seu segredo.', [B, x, A]); return { p: B, txt: F(m, B, 'entrega.reage', { q: A, x }), e: '😳', d: .8, fim: 1 };
};
J.FIOS.cobra = (m, c, f, A, B) => {
  const G = J.sabemSegredo(m, A);
  if (f.i === 0) { G.furou = 0; return { p: A, txt: F(m, A, 'segredo.vazou', { q: B }), e: '💔', nome: 'a confiança quebrada' }; }
  if (f.i === 1) { const assume = J.rnd(m) < .2 + B.tr.gen * .5 + B.emo.culpa * .006 + (B.brigar === 'conversa' ? .15 : 0) - (B.brigar === 'guarda' ? .1 : 0); f.ok = assume ? 1 : 0; if (assume) J.sentir(B, 'culpa', 22); return { p: B, txt: F(m, B, assume ? 'cobra.desculpa' : 'segredo.vazou.nega', { q: A }), e: assume ? '😔' : '😶', d: assume ? .4 : -1.4, risco: assume ? 1 : 2.6 }; }
  if (f.ok) { const r = J.rel(A, B.id); r.mag *= .55; J.contar(m, 3, A.nome + ' cobrou ' + B.nome + ' pelo segredo espalhado, e ouviu um pedido de desculpa.', [A, B]); return { p: A, txt: F(m, A, 'cobra.perdoa', { q: B }), e: '😮', d: .6, fim: 1 }; }
  J.queixar(m, A, B, 'o segredo espalhado', 72); J.gostar(A, B, -14); J.fato(m, B, A, -.7, B.nome + ' espalhou um segredo de ' + A.nome); J.contar(m, 3, A.nome + ' cobrou ' + B.nome + ' pelo segredo espalhado. Não houve desculpa.', [A, B]); return { p: A, txt: F(m, A, 'cobra.rompe', { q: B }), e: '😠', d: -2.4, risco: 2, fim: 1 };
};
J.MAIS_FIOS.push((m, c, A, B, g, poe) => {
  if (!m.segredos || g.length > 2) return; const Gb = m.segredos[B.id], Ga = m.segredos[A.id];
  if (Gb && Gb.conta === A.id && Gb.quem) { const x = J.gente(m, Gb.quem); if (x && x.vivo && x !== B && x !== A) poe(3.4 + Math.max(0, J.af(A, B)) * .05, { t: 'entrega', a: A.id, b: B.id, i: 0, x: x.id }); }
  if (Ga && Ga.furou === B.id) poe(A.brigar === 'guarda' || A.brigar === 'silencio' ? 1 : 5, { t: 'cobra', a: A.id, b: B.id, i: 0 });
});

const BOAS = [[/^casou com (.+)$/, 'eu casei com $1'], [/^adotou (.+)$/, '$1 agora é da nossa família'], [/^saiu de casa$/, 'eu vou morar no meu próprio canto'], [/^começou a trabalhar com (.+)$/, 'arrumei trabalho, vou mexer com $1'], [/^se aposentou$/, 'eu me aposentei'], [/^mudou de profissão$/, 'eu mudei de profissão, de verdade'], [/^realizou o sonho de (.+)$/, 'eu consegui $1'], [/^foi morar com (.+)$/, 'eu fui morar com $1'], [/^ganhou (.+)$/, 'eu ganhei $1']];
const marco = J.marcoDaVida;
J.marcoDaVida = (m, p, txt) => { marco(m, p, txt); if (p.idade < 6) return; for (const b of BOAS) if (b[0].test(txt)) { J.boaNova(m, p, txt.replace(b[0], b[1])); return; } };

J.pensarAlto = m => {
  if (m.t % 7) return; const p = m.gente[J.rnd(m) * m.gente.length | 0]; if (!p || J.noQuadro(p) || p.idade < 4 || !J.acordado(p) || p.conversa || p.balao || !J.fala(p)) return; const a = p.acao; if (a && (a.fase !== 'fazendo' || J.ACOES[a.id] && J.passoDe(m, p).escondido)) return;
  const so = !J.testemunhas(m, p).length, chance = (so ? .05 : .012) + p.tr.ext * .03 + p.estresse * .0004 + (a && a.id === 'falarSozinho' ? .5 : 0); if (J.rnd(m) > chance) return; const x = alto(m, p); J.dizer1(m, p, x ? x[0] : 'naorua', x ? x[1] : {}, '💭', 4);
};
const alto = (m, p) => {
  const r = J.rnd(m); if (p.idade < 6) return null;
  if (r < .2) { const l = J.meusCasos(m, p); if (!l.length) return null; const K = J.sortearNovo(m, l.map(z => ({ k: 'alto:' + z.k, c: [], n: z.nome }))); return K && /^(o|a|os|as) /.test(K.n) ? ['alto.lembra', { ocaso: K.n, dcaso: J.contrai(K.n, 'de'), ncaso: J.contrai(K.n, 'em') }] : null; }
  if (r < .34) { for (let i = (m.diario || []).length - 1, n = 0; i >= 0 && n < 60; i--, n++) { const d = m.diario[i]; if (m.t - d.t > 4300) break; if (!J.daParaContar(d) || d.quem.indexOf(p.id) < 0 || (p.ruminou || []).indexOf(d.n) >= 0) continue; const t = J.fatoEu(p, d.txt); if (!t) continue; (p.ruminou = p.ruminou || []).push(d.n); if (p.ruminou.length > 16) p.ruminou.shift(); return ['alto.fato', { fatoeu: t }]; } return null; }
  if (r < .44) { const l = m.gente.filter(q => q !== p && q.vivo && !q.saiu && J.af(p, q) > 24 && !J.testemunhas(m, p).some(w => w === q)); return l.length ? ['alto.gente', { nome: J.um(m, l).nome }] : null; }
  if (r < .52 && J.saudade(m, p) > 6) { const d = p.perdas.slice().sort((a, b) => b.v - a.v)[0], q = d && m.gente.filter(z => z.id === d.id)[0]; return q ? ['alto.falta', { nome: q.nome }] : null; }
  return null;
};
})(MLS);
