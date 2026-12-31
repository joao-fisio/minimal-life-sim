(function (J) {
'use strict';
const ult = (m, l) => l.filter(t => m.t - t < 1440).length;

J.PROBLEMAS = {
  comida: { nome: 'a falta de comida', medir: m => m.din.chega ? J.lim(.9 - J.diasDeComida(m) * 24 / ((33 - J.hora(m)) % 24 || 24), 0, .8) : J.lim(1 - J.diasDeComida(m) / 4.5, 0, 1) },
  agua: { nome: 'a falta de água', medir: m => m.din.agua ? J.lim(1 - J.diasDeAgua(m) / 4, 0, 1) : 0 },
  sujeira: { nome: 'a sujeira', medir: m => { let s = 0, n = 0; for (const x of m.mapa.salas) if (x.cels.length) { s += m.sujeira[x.id] || 0; n++; } return J.lim(s / (n || 1) / 62 + m.louca.length * .025, 0, 1); } },
  sono: { nome: 'o barulho à noite', medir: m => J.lim(ult(m, m.sustos) / (m.gente.length * .8), 0, 1) },
  furto: { nome: 'o sumiço de comida', medir: m => J.lim(ult(m, m.furtos) / 3, 0, 1) },
  briga: { nome: 'as brigas', medir: m => J.lim(ult(m, m.brigas) / (2 + m.gente.length * .35), 0, 1) },
  desanimo: { nome: 'o desânimo', medir: m => { const v = J.vivos(m); let s = 0; for (const p of v) s += p.emo.medo * .5 + p.emo.tristeza * .5 + p.estresse * .4 + (m.din.resgate ? (100 - p.esperanca) * .35 : 0); return J.lim(s / (v.length || 1) / 105, 0, 1); } },
};

J.SOLUCOES = {
  cota2: { para: 'comida', nome: 'racionar: duas refeições por dia', emoji: '🍽', fica: 1, da: m => !m.regras.cota, gosto: p => .55 + p.tr.org * .35 - (p.nec.fome.nivel < 30 ? .2 : 0), faz: m => { m.regras.cota = 2; }, desfaz: m => { m.regras.cota = 0; } },
  cota1: { para: 'comida', nome: 'racionar mais: uma refeição por dia', emoji: '🍽', fica: 1, da: m => !m.din.chega && m.regras.cota === 2 && J.diasDeComida(m) < 2, gosto: p => .35 + p.tr.org * .4 - (p.nec.fome.nivel < 30 ? .25 : 0), faz: m => { m.regras.cota = 1; }, desfaz: m => { m.regras.cota = 2; } },
  buscar: { para: 'comida', ou: 'agua', nome: 'mandar alguém buscar mantimentos', emoji: '🔦', da: m => m.din.saida === 'arriscada', gosto: p => .25 + p.tr.cor * .7, faz: (m, g, quem) => { const v = g.filter(p => p.idade > 17 && p.idade < 75 && p.saude > 55 && !J.soComigo(m, p) && !p.ferido && !p.doente).sort((a, b) => b.tr.cor + b.tr.gen * .4 - a.tr.cor - a.tr.gen * .4)[0]; if (!v) return; v.promessa = { id: 'explorar', com: quem.id === v.id ? 0 : quem.id, ate: m.t + 1500 }; J.contar(m, 2, v.nome + ' se ofereceu para ir.', [v]); for (const p of g) if (p !== v) J.gostar(p, v, 4); } },
  semBanho: { para: 'agua', nome: 'suspender os banhos', emoji: '🚿', fica: 1, da: m => !m.regras.semBanho, gosto: p => .5 + (J.tem(p, 'foge') ? .4 : 0) - (J.tem(p, 'doisBanhos') ? .4 : 0) + p.tr.gen * .15, faz: m => { m.regras.semBanho = 1; }, desfaz: m => { m.regras.semBanho = 0; } },
  rodizio: { para: 'sujeira', nome: 'fazer um rodízio de tarefas', emoji: '✨', fica: 1, da: m => !m.regras.rodizio, gosto: p => .2 + p.tr.org * .75, faz: m => { m.regras.rodizio = 1; J.rodizio(m); }, desfaz: m => { m.regras.rodizio = 0; for (const p of m.gente) p.tarefa = ''; } },
  mutirao: { para: 'sujeira', nome: 'fazer um mutirão de limpeza agora', emoji: '✨', da: () => true, gosto: p => .35 + p.tr.gen * .3 + p.tr.org * .2, faz: (m, g) => { for (const p of g) if (p.tr.gen + p.tr.org > .7) p.promessa = { id: J.rnd(m) < .65 ? 'limpar' : 'lavarLouca', com: 0, ate: m.t + 240 }; } },
  silencio: { para: 'sono', nome: 'fazer silêncio depois das dez', emoji: '🌙', fica: 1, da: m => !m.regras.silencio, gosto: p => .45 + (1 - p.tr.est) * .4 - (J.tem(p, 'coruja') ? .25 : 0), faz: m => { m.regras.silencio = 1; }, desfaz: m => { m.regras.silencio = 0; } },
  juntar: { para: 'furto', nome: 'juntar toda a comida e dividir igual', emoji: '🍞', da: () => true, gosto: p => .3 + p.tr.gen * .55 - (p.estoque ? .4 : 0), faz: (m, g) => { let n = 0; for (const p of g) if (p.estoque > 0 && J.rnd(m) < .3 + p.tr.gen) { n += p.estoque; m.comida += p.estoque; p.estoque = 0; } if (n) J.contar(m, 2, 'Apareceu comida que estava escondida.', g); } },
  guarda: { para: 'furto', nome: 'deixar sempre alguém de olho na comida', emoji: '👀', fica: 1, da: m => !m.regras.guarda, gosto: p => .3 + p.tr.cor * .25 + (1 - p.tr.gen) * .35, faz: m => { m.regras.guarda = 1; }, desfaz: m => { m.regras.guarda = 0; } },
  franca: { para: 'briga', nome: 'conversar abertamente sobre o que incomoda', emoji: '💬', da: () => true, gosto: p => .3 + p.tr.gen * .4 + p.tr.ext * .2, faz: (m, g) => { let bem = 0; for (const p of g) for (const q of g) if (p !== q) { const r = J.rel(p, q.id); if (r.mag > 8) { if (J.rnd(m) < .3 + p.tr.gen * .6) { r.mag *= .5; J.gostar(p, q, 3); bem++; } else r.mag = Math.min(100, r.mag + 6); } } J.contar(m, 2, bem ? 'Algumas mágoas ficaram para trás.' : 'A conversa não resolveu muita coisa.', g); } },
  animar: { para: 'desanimo', nome: 'fazer uma roda de música e histórias', emoji: '🎵', da: () => true, gosto: p => .3 + p.tr.ext * .5, faz: (m, g) => { for (const p of g) { J.sentir(p, 'alegria', 26); J.tensionar(p, -14); p.emo.medo *= .6; J.muda(p, 'lazer', 22); J.muda(p, 'social', 18); p.esperanca = J.lim(p.esperanca + 9, 0, 100); for (const q of g) if (q !== p) J.gostar(p, q, 1); } } },
  oracao: { para: 'desanimo', nome: 'rezar em grupo', emoji: '🙏', da: () => true, gosto: p => .2 + (J.tem(p, 'reza') ? .65 : 0) + p.emo.medo * .003, faz: (m, g) => { for (const p of g) { p.esperanca = J.lim(p.esperanca + (J.tem(p, 'reza') ? 18 : 7), 0, 100); p.emo.medo *= .6; J.muda(p, 'sossego', 16); } } },
  soltar: { para: 'folga', nome: 'afrouxar o racionamento', emoji: '🍴', da: m => !!m.regras.cota, gosto: () => .8, faz: m => { m.regras.cota = 0; m.leis = m.leis.filter(x => !/^cota/.test(x.id)); } },
};

J.rodizio = m => { const t = ['limpar', 'lavarLouca', 'cozinhar', 'limpar', 'lavarLouca'], v = J.vivos(m).filter(p => p.idade > 9); v.forEach((p, i) => { p.tarefa = t[(i + J.dia(m)) % Math.max(t.length, v.length)] || ''; }); };

J.influencia = (m, p) => { let s = 0, n = 0; for (const q of m.gente) if (q !== p && q.vivo) { const r = J.rel(q, p.id); s += r.af * .5 + r.conf * .5; n++; } return s / (n || 1) + p.tr.cor * 20 + p.tr.ext * 14 + p.tr.est * 8 + Math.min(16, p.ajuda) + p.prestigio + (p.lidera || 0) * 10; };
function liderar(m) {
  if (m.din.saida === 'livre' || m.t - m.ini < 900) return; const v = J.vivos(m).filter(p => p.idade > 17); if (v.length < 3) { m.lider = 0; return; }
  const l = v.map(p => ({ p, n: J.influencia(m, p) })).sort((a, b) => b.n - a.n), atual = m.lider && J.gente(m, m.lider);
  if (atual && atual.vivo && l[0].n < J.influencia(m, atual) + 7) return; if (!atual && l[0].n < l[1].n + 2.5) return; if (l[0].p === atual) return;
  m.lider = l[0].p.id; J.feito(l[0].p, 'liderou'); J.contar(m, 3, atual && atual.vivo ? 'O grupo passou a ouvir mais ' + l[0].p.nome + ' do que ' + atual.nome + '.' : 'O grupo começa a seguir ' + l[0].p.nome + '.', [l[0].p]); if (atual && atual.vivo && atual.tr.gen < .5) { J.magoar(atual, l[0].p, 24); J.sentir(atual, 'raiva', 20); }
}
function grupinhos(m) {
  let g = J.vivos(m).filter(J.fala).map(p => [p]); const liga = (a, b) => { let s = 0; for (const p of a) for (const q of b) s += Math.min(J.af(p, q), J.af(q, p)); return s / (a.length * b.length); };
  for (;;) { let b = null, bn = 27; for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) if (g[i].length + g[j].length <= 5) { const n = liga(g[i], g[j]); if (n > bn) { bn = n; b = [i, j]; } } if (!b) break; g[b[0]] = g[b[0]].concat(g[b[1]]); g.splice(b[1], 1); }
  const novos = g.filter(x => x.length > 2 && x.length < J.vivos(m).length).map(x => x.map(p => p.id).sort((a, b) => a - b)), velhos = m.grupos;
  m.grupos = novos.map(q => { const v = velhos.find(x => x.quem.filter(i => q.indexOf(i) >= 0).length >= 2); if (!v) J.contar(m, 2, J.nomes(q.map(i => J.gente(m, i))) + ' formaram um grupo.', q); return { id: v ? v.id : ++m.seq, quem: q }; });
}

function chamar(m) {
  if (m.reuniao || m.quadro || J.vivos(m).length < 3) return; const h = J.hora(m); if (h < 8.5 || h > 21) return;
  const vota = p => p.idade > 12, aqui = m.gente.filter(p => J.acordado(p) && vota(p)); if (aqui.length < Math.max(3, J.vivos(m).filter(vota).length * .6) || !aqui.some(p => p.idade > 17)) return;
  if (m.luto && m.adeus && m.t - m.ultReuniao > 60) { abrir(m, aqui, 'luto'); return; }
  if (m.t - m.ultReuniao < 660) return;
  const l = Object.keys(J.PROBLEMAS).map(k => ({ k, n: J.PROBLEMAS[k].medir(m) - (m.tratou[k] ? Math.max(0, .75 - (m.t - m.tratou[k]) / 3800) : 0) })).filter(x => Object.keys(J.SOLUCOES).some(id => (J.SOLUCOES[id].para === x.k || J.SOLUCOES[id].ou === x.k) && J.SOLUCOES[id].da(m))).sort((a, b) => b.n - a.n);
  if (m.regras.cota && (m.din.chega ? h > 19 && m.comida > J.vivos(m).length * 1.6 : J.diasDeComida(m) > 7)) { abrir(m, aqui, 'folga'); return; }
  if (l.length && l[0].n > (m.din.saida === 'livre' ? .62 : .46)) abrir(m, aqui, l[0].k);
}
function abrir(m, aqui, k) {
  const quem = aqui.filter(p => p.idade > 17).sort((a, b) => (J.influencia(m, b) + (b.id === m.lider ? 20 : 0)) - (J.influencia(m, a) + (a.id === m.lider ? 20 : 0)))[0], s = J.sala(m, quem); if (!s) return;
  const sala = J.lugarPara(m, k === 'luto' ? 'luto' : 'reuniao', { n: aqui.length, de: quem, quem: aqui, so: k === 'luto' }) || s;
  m.reuniao = { k, quem: quem.id, sala: sala.id, c: sala.cels.slice().sort((a, b) => J.dist(m.mapa, a, meio(m, sala)) - J.dist(m.mapa, b, meio(m, sala)))[0], ini: m.t, prox: 0, props: null, vez: 0 }; m.ultReuniao = m.t; if (k === 'luto' && m.adeus) { m.reuniao.c = m.adeus.c; const z = m.mapa.salaDe[m.adeus.c]; if (z >= 0) m.reuniao.sala = z; m.adeus = null; }
  for (const p of aqui) { const r = J.rel(p, quem.id); if (p !== quem && (r.mag > 55 || (r.af < -30 && J.rnd(m) < .6))) { J.contar(m, 1, p.nome + (k === 'luto' ? ' não quis ir à despedida.' : ' não quis ir à reunião.'), [p]); continue; } if (p.nec.banheiro.nivel < 14 || p.nec.sede.nivel < 10) continue; J.largar(m, p); J.iniciar(m, p, { id: 'reuniao' }); p.porque = { partes: [{ txt: quem.nome + ' chamou o grupo', v: 1 }], outras: [], naoDa: [], nota: 0, dist: 0, gosto: 1, rep: 0 }; }
  J.contar(m, 2, k === 'luto' ? 'O grupo se reuniu para se despedir de ' + J.nomes(m.luto.map(i => J.gente(m, i))) + '.' : quem.nome + ' chamou todo mundo para falar sobre ' + (k === 'folga' ? 'o racionamento' : J.PROBLEMAS[k].nome) + '.', [quem]);
}
const meio = (m, s) => (s.y0 + 3) * m.mapa.W + s.x0 + 3;

function reunir(m) {
  const r = m.reuniao; if (!r) return; const g = m.gente.filter(p => J.presente(p) && p.acao && p.acao.id === 'reuniao'), dt = m.t - r.ini;
  if (g.length < 2 || dt > 80) { m.reuniao = null; return; } if (dt < 14 || m.t < r.prox) return; r.prox = m.t + 3;
  if (r.k === 'luto') { for (const p of g) { if (J.rnd(m) < .14 && p.idade > 5) J.dizer1(m, p, 'reuniao.luto', {}, '🙏', 4); else if (J.rnd(m) < .4) J.balao(m, p, J.um(m, ['😢', '🙏', '🌷']), 3); J.sentir(p, 'tristeza', -4); for (const q of g) if (q !== p) J.gostar(p, q, .5); } if (dt > 34) { m.luto = null; m.reuniao = null; } return; }
  if (!r.props) {
    const l = {}; for (const p of g) { let b = null, bn = 0; for (const id in J.SOLUCOES) { const S = J.SOLUCOES[id]; if ((S.para !== r.k && S.ou !== r.k) || !S.da(m)) continue; const n = S.gosto(p) * (1 + .5 * (m.saber[id] || 0)) + J.rnd(m) * .22; if (n > bn) { bn = n; b = id; } } if (b && (!l[b] || bn * (p.id === r.quem ? 1.2 : 1) > l[b].n)) l[b] = { id: b, quem: p.id, n: bn }; }
    r.props = Object.keys(l).map(k => l[k]).sort((a, b) => b.n - a.n).slice(0, 3); if (J.gente(m, r.quem).conversa === 0) J.dizer1(m, J.gente(m, r.quem), 'reuniao.abre', { o: r.k === 'folga' ? 'o racionamento' : J.PROBLEMAS[r.k].nome, crua: 1 }, '📢', 4); if (!r.props.length) { J.contar(m, 2, 'Ninguém soube o que fazer com ' + J.PROBLEMAS[r.k].nome + '.', g); m.reuniao = null; } return;
  }
  if (r.vez < r.props.length) { const o = r.props[r.vez++], p = J.gente(m, o.quem), S = J.SOLUCOES[o.id]; J.dizer1(m, p, 'reuniao.propoe', { s: S.nome, crua: 1 }, S.emoji, 4); J.contar(m, 2, p.nome + ' propôs ' + S.nome + '.', [p]); r.prox = m.t + 4; return; }
  const votos = r.props.map(() => []); let contra = [];
  for (const p of g) { let b = -1, bn = .42; r.props.forEach((o, i) => { const q = J.gente(m, o.quem), n = o.quem === p.id ? 2 : J.SOLUCOES[o.id].gosto(p) * (1 + .4 * (m.saber[o.id] || 0)) + (J.af(p, q) + J.rel(p, q.id).conf) * .0028 + (o.quem === m.lider ? .08 : 0) + (J.rnd(m) - .5) * .3; if (n > bn) { bn = n; b = i; } }); if (b < 0) contra.push(p); else votos[b].push(p); }
  let v = 0; votos.forEach((x, i) => { if (x.length > votos[v].length) v = i; }); const o = r.props[v], S = J.SOLUCOES[o.id], q = J.gente(m, o.quem), sim = votos[v].length;
  m.reuniao = null; m.tratou[r.k] = m.t;
  if (sim < Math.max(2, g.length * .4)) { J.contar(m, 3, 'O grupo não chegou a um acordo sobre ' + (r.k === 'folga' ? 'o racionamento' : J.PROBLEMAS[r.k].nome) + '.', g); for (const p of g) { J.tensionar(p, 6); J.unir(p, -4); } return; }
  const antes = J.PROBLEMAS[r.k] ? J.PROBLEMAS[r.k].medir(m) : 0; J.contar(m, 3, 'O grupo decidiu ' + S.nome + ' (' + sim + ' de ' + g.length + ' votos).', g); J.feito(q, 'decidiu'); q.prestigio += 2;
  for (const p of g) { { const sim = votos[v].indexOf(p) >= 0; if (p !== q && J.rnd(m) < .5) J.dizer1(m, p, sim ? 'reuniao.sim' : 'reuniao.nao', { q }, sim ? '👍' : '👎', 4); else J.balao(m, p, sim ? '👍' : '👎', 4); } J.muda(p, 'proposito', 4); J.unir(p, 5); if (contra.indexOf(p) >= 0 && p.tr.gen < .4) { J.magoar(p, q, 16); J.sentir(p, 'raiva', 14); } else if (votos[v].indexOf(p) >= 0) { J.gostar(p, q, 2); J.confiar(p, q, 3); } }
  if (S.fica) { m.leis = m.leis.filter(x => x.id !== o.id); m.leis.push({ id: o.id, quem: q.id, t: m.t, antes, k: r.k, ok: 0 }); } S.faz(m, g, q);
}
function avaliar(m) {
  for (const l of m.leis.slice()) { if (m.t - l.t < 1300 || l.ok) continue; const S = J.SOLUCOES[l.id], agora = J.PROBLEMAS[l.k].medir(m), q = J.gente(m, l.quem), escassez = l.k === 'comida' || l.k === 'agua', bom = agora < l.antes - .04 || agora < .3 || (escassez && agora < l.antes + .22);
    m.saber[l.id] = J.lim((m.saber[l.id] || 0) + (bom ? .5 : -.6), -1, 1); q.prestigio += bom ? 5 : -5;
    if (bom) { l.ok = 1; J.contar(m, 2, 'Deu certo ' + S.nome + '.', [q]); } else if (!escassez) { m.leis.splice(m.leis.indexOf(l), 1); S.desfaz(m); J.contar(m, 2, 'O grupo desistiu de ' + S.nome + ': não adiantou.', [q]); } else l.t = m.t; }
}

J.agrupar = m => {
  reunir(m); J.turmas(m); J.acalmarDisposicoes(m); if (m.t % 60 === 0) { chamar(m); liderar(m); } if (m.t % 180 === 0) grupinhos(m);
  if (m.t % 1440 === 1200) avaliar(m);
  if (m.t % 1440 === 420 && m.regras.rodizio) {
    J.rodizio(m); const v = J.vivos(m).filter(p => p.idade > 15).sort((a, b) => a.ajuda - b.ajuda), x = v[0]; for (const p of v) if (p !== x && x && p.tr.org > .62 && p.ajuda > x.ajuda + 5 && J.rnd(m) < .5) { J.queixar(m, p, x, 'a falta de ajuda', 44); break; }
  }
};
})(MLS);
