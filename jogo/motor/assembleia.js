(function (J) {
'use strict';
const lim = J.lim, P = J.PROBLEMAS, S = J.SOLUCOES;
const media = (m, f) => { let s = 0, n = 0; for (const p of m.gente) if (J.presente(p) && p.idade > 6) { s += f(p); n++; } return n ? s / n : 0; };
const so = m => { let b = null; for (const p of m.gente) if (J.presente(p) && p.idade > 9 && p.nec.social.nivel < 24 && p.tr.ext > .25 && (!b || p.nec.social.nivel < b.nec.social.nivel)) b = p; return b; };
Object.assign(P, {
  frio: { nome: 'o frio', medir: m => lim(media(m, p => p.corpo.frio) / 62, 0, .95) },
  escuro: { nome: 'a falta de luz', medir: m => m.luz ? 0 : J.hora(m) > 16 ? .66 : .4 },
  tedio: { nome: 'a falta do que fazer', medir: m => lim((62 - media(m, p => p.nec.lazer.nivel)) / 62, 0, .8) },
  sozinho: { nome: 'quem anda isolado', medir: m => { const p = so(m); return p && J.vivos(m).length > 3 ? lim((30 - p.nec.social.nivel) / 38 + (100 - J.humor(p)) / 260, 0, .85) : 0; } },
  bicho: { nome: 'o cuidado com o bicho', medir: m => { let n = 0; for (const b of J.petsAqui(m)) n = Math.max(n, b.fome - 40, b.so - 45); return lim(n / 62, 0, .8); } },
  doente: { nome: 'quem está mal', medir: m => { const v = J.vivos(m).filter(p => (p.doente && !p.doente.tratado) || (p.ferido && !p.ferido.tratado)); return lim(v.length / Math.max(3, v.length + 2) * 1.5, 0, .9); } },
});
const AJUDA = {
  comida: ['horta', 'colher', 'pescar', 'vigiarComida'], agua: ['buscarAgua'], sujeira: ['limpar', 'lavarLouca', 'levarLixo', 'lavarRoupa', 'petLimpar'], banheiro: ['esvaziarBalde'], fogo: ['cozinhar'], frio: ['montarFogo', 'esquentar', 'cuidarRoupa', 'mexerJanela'],
  escuro: ['consertar', 'montarFogo'], furto: ['vigiarComida'], desanimo: ['tocar', 'criar', 'rezar', 'cozinhar'], tedio: ['jogarJunto', 'tocar', 'cartas', 'criar', 'exercitar', 'assistir'], bicho: ['petAlimentar', 'petPassear', 'petBrincar', 'petLimpar'], sono: ['montarCama'],
};
const livre = p => J.presente(p) && p.idade > 12 && !p.ferido && !p.doente && p.saude > 40, pode = (m, p, id) => { const A = J.ACOES[id]; if (!A) return false; try { return !(A.pode && A.pode(m, p)); } catch (e) { return false; } };
const jeito = (p, id) => { const A = J.ACOES[id]; return (A.traco ? p.tr[A.traco] : .5) + (p.costume[id] ? p.costume[id].f * .5 : 0); };
const daGente = (m, id) => m.gente.filter(p => livre(p) && pode(m, p, id)).sort((a, b) => jeito(b, id) - jeito(a, id));
for (const k in AJUDA) for (const id of AJUDA[k]) if (J.ACOES[id]) S[k + '.' + id] = { para: k, nome: 'pôr alguém para ' + J.ACOES[id].nome, emoji: J.ACOES[id].emoji || '🙋', da: m => daGente(m, id).length > 0, gosto: p => .22 + jeito(p, id) * .42, faz: (m, g, quem) => {
  const l = daGente(m, id).filter(p => g.indexOf(p) >= 0), v = l.filter(p => p !== quem || l.length < 2)[0] || l[0]; if (!v) return; const topa = p => J.rnd(m) < .5 + p.tr.gen * .4 - p.estresse * .003; const x = topa(v) ? v : l.filter(p => p !== v && topa(p))[0] || quem;
  if (x !== v) { J.contar(m, 1, v.nome + ' fez que não ouviu, e ' + x.nome + ' ficou com a tarefa.', [v, x]); J.gostar(x, v, -3); } else J.contar(m, 1, x.nome + ' ficou com a tarefa.', [x]); x.promessa = { id, com: quem.id === x.id ? 0 : quem.id, ate: m.t + 900 }; } };
Object.assign(S, {
  tregua: { para: 'briga', nome: 'combinar uma trégua', emoji: '🕊', fica: 1, da: m => !m.regras.tregua, gosto: p => .3 + p.tr.est * .3 + p.tr.gen * .2, faz: (m, g) => { m.regras.tregua = 1; for (const p of g) J.tensionar(p, -10); }, desfaz: m => { m.regras.tregua = 0; } },
  juntinhos: { para: 'frio', nome: 'dividir as cobertas e ficar perto', emoji: '🧣', da: () => true, gosto: p => .35 + p.tr.gen * .35 + p.corpo.frio * .003, faz: (m, g) => { for (const p of g) { p.corpo.frio *= .55; J.muda(p, 'afeto', 8); for (const q of g) if (q !== p) J.gostar(p, q, 1.5); } } },
  chegarPerto: { para: 'sozinho', nome: 'chamar para perto quem anda isolado', emoji: '🫂', da: m => !!so(m), gosto: p => .25 + p.tr.gen * .55, faz: (m, g) => { const x = so(m); if (!x) return; const q = g.filter(p => p !== x).sort((a, b) => J.af(b, x) + b.tr.gen * 40 - J.af(a, x) - a.tr.gen * 40)[0]; if (!q) return; J.muda(x, 'social', 24); J.muda(x, 'afeto', 14); J.sentir(x, 'alegria', 16); J.gostar(x, q, 8); J.confiar(x, q, 6); J.gostar(q, x, 4); J.contar(m, 2, q.nome + ' foi buscar ' + x.nome + ' para ficar com o grupo.', [q, x]); } },
  revezar: { para: 'doente', nome: 'revezar para ninguém ficar sem cuidado', emoji: '🤒', da: m => J.vivos(m).some(p => p.doente || p.ferido), gosto: p => .4 + p.tr.gen * .5, faz: (m, g) => { for (const x of J.vivos(m)) { const d = x.doente || x.ferido; if (!d) continue; const q = g.filter(p => p !== x && livre(p)).sort((a, b) => J.af(b, x) + b.tr.gen * 30 - J.af(a, x) - a.tr.gen * 30)[0]; if (!q) continue; J.muda(x, 'sossego', 12); x.saude = Math.min(100, x.saude + 3); J.gostar(x, q, 7); J.confiar(x, q, 6); q.ajuda++; J.contar(m, 1, q.nome + ' ficou de olho em ' + x.nome + '.', [q, x]); } } },
});
})(MLS);
