(function (J) {
'use strict';
const lim = J.lim, LIMITE = 170, MACA = 1, VEM = { barco: 9, helicoptero: 9, porta: 6, corda: 6 };
const SOM = {
  barco: ['Um motor lá no mar. Cada vez mais perto.', 'Tem um barco vindo. Dá para ouvir o motor.', 'Uma luz na água, e depois o barulho de um motor.'],
  helicoptero: ['Um barulho de hélice cresce no céu.', 'As folhas começam a voar. Tem um helicóptero em cima.', 'O céu ronca, e dessa vez não é trovão.'],
  porta: ['Batidas na porta. Vozes que ninguém conhece.', 'Uma sirene para bem ali do lado de fora.', 'Do outro lado da porta, alguém grita que é o resgate.'],
  corda: ['Um barulho de serra vem do teto.', 'Poeira cai do teto, e depois um facho de luz.', 'Passos lá em cima. Alguém está abrindo o teto.'],
}, POR = { barco: 'pela praia', helicoptero: 'pelo ar', porta: 'pela porta', corda: 'pelo teto' };
const aberto = (m, c) => { const s = m.mapa.salas[m.mapa.salaDe[c]], B = s && J.BLOCOS[s.tipo]; return !!B && !!(B.ar || B.natural); };
const copas = (M, c) => { let n = 0; for (const o of M.objs) if (!o.sumiu && J.materia(o).verde > .3 && J.materia(o).alt > 1.1) { const dx = Math.abs(o.c % M.W - c % M.W), dy = (o.c / M.W | 0) - (c / M.W | 0); if (dx < 2 && dy > -2 && dy < 5) n++; } return n; };
const espaco = (M, c) => { const x = c % M.W, y = c / M.W | 0; let n = 0; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const k = (y + b) * M.W + x + a; if (x + a >= 0 && x + a < M.W && y + b >= 0 && y + b < M.H && M.livre[k]) n++; } return n; };
function entrada(m) {
  const M = m.mapa, vivos = m.gente.filter(J.presente), alc = c => { const d = J.campo(M, c).d; let n = 0; for (const p of vivos) if (d[p.c] >= 0) n++; return n; }, op = []; let b = null;
  for (const o of M.classes.mar || []) for (const c of M.viz(o.c)) if (M.livre[c]) { const n = espaco(M, c) - Math.abs(o.c % M.W - M.W / 2) * .3 - copas(M, c) * 9; if (!b || n > b.n) b = { c, v: o.c, n }; } if (b) op.push(['barco', b, 1.2]);
  const s = M.saidas[0]; if (s) { let d = J.campo(M, s.c).d, c = M.livre[s.c] ? s.c : M.viz(s.c).filter(k => M.livre[k])[0]; if (c != null && d) op.push(['porta', { c, v: s.c }, 1]); }
  let t = null, a = null; for (const S of M.salas) for (const c of S.cels) { const n = espaco(M, c) - Math.abs(c % M.W - M.W / 2) * .05; if (aberto(m, c)) { if (!a || n > a.n) a = { c, v: c, n }; } else if (!t || n > t.n) t = { c, v: c, n }; }
  if (a && a.n > 13) op.push(['helicoptero', a, m.onde && m.onde.natureza ? 1 : .35]); if (!op.length && (t || a)) op.push([t ? 'corda' : 'helicoptero', t || a, 1]); if (!op.length) return null;
  const max = Math.max.apply(null, op.map(o => alc(o[1].c))), l = op.filter(o => alc(o[1].c) >= max); let k = J.rnd(m) * l.reduce((z, o) => z + o[2], 0); for (const o of l) if ((k -= o[2]) <= 0) return { tipo: o[0], c: o[1].c, v: o[1].v }; return { tipo: l[0][0], c: l[0][1].c, v: l[0][1].v };
}
J.chegarResgate = (m, motivo, txt) => {
  if (m.fim || m.salvando) return; const E = entrada(m), n = m.gente.filter(J.presente).length; if (!E || !n) { J.acabar(m, motivo, txt); return; }
  const usados = m.gente.map(p => ({ nome: p.nome, idade: 30 })), eq = [], nEq = lim(2 + Math.ceil(n / 2.5), 3, 7); for (let i = 0; i < nEq; i++) { const d = J.novaPessoa(() => J.rnd(m), usados, { fase: 'adulto', idade: 24 + (J.rnd(m) * 26 | 0) }); usados.push({ nome: d.nome, idade: 30 }); eq.push({ id: 900 + i, nome: d.nome, idade: d.idade, tr: d.tr, criacao: d.criacao, e: { gen: d.e.gen, estudo: d.e.estudo }, vis: Object.assign({}, d.vis), cor: d.cor, papel: i === 0 ? 'lider' : i % 3 === 1 ? 'medico' : 'socorro', rel: {}, c: E.c, antes: E.c, passos: [], rota: [], dentro: 0, com: 0, faz: '', ate: 0, balao: null }); }
  m.salvando = { t0: m.t, tipo: E.tipo, c: E.c, v: E.v, motivo, txt, eq, fase: 'vem', fora: [], n: 0, saiuT: 0 }; m.pensa = []; if (m.reuniao) m.reuniao = null; m.quadro = null; m.conversas = [];
  for (const p of m.gente) { if (!p.vivo) continue; if (p.fora) { if (!p.fora.mora && !p.saiu) m.salvando.fora.push(p.id); continue; } if (!p.colo) J.largar(m, p); p.conversa = 0; p.balao = null; p.acao = null; p.rota = []; p.passos = []; p.antes = p.c; p.salva = { e: 'escuta', com: 0 }; }
  J.contar(m, 3, J.um(m, SOM[E.tipo]), []);
};
const grave = p => (p.ferido && !(p.ferido.tratado > 1) ? 40 : 0) + (p.doente ? 26 : 0) + Math.max(0, 62 - p.saude) + Math.max(0, 14 - p.nec.sede.nivel) + (p.idade < 6 ? 16 : p.idade < 13 ? 9 : p.idade > 70 ? 14 : 0) + (p.gravidez ? 18 : 0);
const deMaca = p => p.idade > 9 && (p.saude < 42 || p.ferido && p.saude < 68 || p.doente && p.saude < 58);
const vai = (m, x, c) => { x.rota = x.c === c ? [] : J.caminho(J.campo(m.mapa, x.c), c); return x.rota.length > 0 || x.c === c; };
const anda = (x, n) => { x.antes = x.c; x.passos = []; while (x.rota.length && x.passos.length < n) { x.c = x.rota.shift(); x.passos.push(x.c); } };
const lado = (m, c, de) => { const d = J.campo(m.mapa, de).d; let b = -1; for (const v of m.mapa.viz(c)) if (m.mapa.livre[v] && d[v] >= 0 && (b < 0 || d[v] < d[b])) b = v; return b < 0 ? c : b; };
const fala = (m, x, ato, q, e) => { const t = J.frase(m, x, ato, { q, crua: 1 }); x.balao = { e: e || '💬', ate: m.t + (t ? 5 : 3), f: t }; };
function reagir(m, p) {
  const S = m.salvando, r = J.rnd(m), s = p.salva; J.sentir(p, 'alegria', 40); p.esperanca = lim(p.esperanca + 40, 0, 100); if (p.idade < 5) { s.e = 'espera'; return; }
  const luto = (m.luto || []).length && J.tristeza ? .2 : 0; s.e = deMaca(p) ? 'fraco' : r < .16 + (1 - p.tr.est) * .2 + luto ? 'chora' : r < .34 + (1 - p.tr.est) * .22 ? 'paralisa' : p.tr.ext > .45 || r > .8 ? 'corre' : 'espera';
  if (s.e === 'corre') { const M = m.mapa, d = J.campo(M, S.c).d; let b = -1, bn = 1e9; for (let c = 0; c < d.length; c++) if (d[c] >= 2 && d[c] <= 6 && M.livre[c] && !m.gente.some(q => q !== p && q.salva && (q.c === c || q.salva.vai === c))) { const n = Math.abs(d[c] - 3) + J.dist(M, c, p.c) * .1; if (n < bn) { bn = n; b = c; } } if (b >= 0 && vai(m, p, b)) s.vai = b; }
  if (J.rnd(m) < .75) J.dizer1(m, p, 'resgate.ouviu', { }, s.e === 'chora' ? '😭' : s.e === 'corre' ? '🙌' : '😮', 5);
}
function sair(m, p, com) {
  const S = m.salvando; p.salva.e = 'salvo'; p.salva.com = 0; p.fora = { ate: 1e9, salvo: m.t, ger: 'a salvo, longe dali', emoji: '🛟' }; p.alvo = -1; p.rota = []; p.passos = []; S.n++; S.ultT = m.t; J.levarPets(m, p, !m.gente.some(q => J.presente(q)));
  if (p.carrega) { const b = J.gente(m, p.carrega); if (b && b.salva && b.salva.e !== 'salvo') { b.salva.e = 'salvo'; b.fora = { ate: 1e9, salvo: m.t, ger: 'a salvo, longe dali', emoji: '🛟' }; S.n++; } }
  const falta = m.gente.filter(q => J.presente(q)); if (S.n === 1) J.contar(m, 2, p.nome + ' foi a primeira pessoa a sair' + (com ? ', com a ajuda de ' + com.nome : '') + '.', [p]); else if (!falta.length) { J.contar(m, 2, p.nome + ' olhou para trás mais uma vez e foi a última pessoa a sair.', [p]); } else { const q = falta.find(z => z.par === p.id || J.af(z, p) > 60); J.contar(m, 1, p.nome + ' saiu ' + POR[S.tipo] + (q ? ', chamando por ' + q.nome : '') + '.', [p]); }
}
function escolher(m, x) {
  const S = m.salvando, d = J.campo(m.mapa, x.c).d, menor = m.gente.some(p => J.presente(p) && p.idade < 13 && !p.colo && !p.salva.com), adultos = m.gente.filter(p => J.presente(p) && p.idade > 15 && !p.salva.com).length; let b = null; for (const p of m.gente) { if (!J.presente(p) || p.colo || p.salva && p.salva.com || p.salva && p.salva.adeus) continue; const k = d[p.c]; if (k < 0 && !m.mapa.viz(p.c).some(v => d[v] >= 0)) { p.salva.solta = 1; continue; } const n = grave(p) * (x.papel === 'medico' ? 1.6 : .9) - (k < 0 ? 20 : k) * 1.3 - (menor && adultos < 2 && p.idade > 15 ? 500 : 0); if (!b || n > b.n) b = { p, n }; } return b && b.p;
}
function trabalhar(m, x) {
  const S = m.salvando, p = x.com ? J.gente(m, x.com) : null;
  if (x.ajuda) { const y = S.eq.find(z => z.id === x.ajuda); if (!y || y.faz === '' || y.faz === 'fora') { x.ajuda = 0; x.faz = ''; } else { if (J.dist(m.mapa, x.c, y.c) > 1 || y.faz === 'leva') vai(m, x, y.c === S.c ? y.c : lado(m, y.c, x.c)); anda(x, y.faz === 'leva' ? 2 : 3); return; } }
  if (x.faz === 'indo') { if (!p || !J.presente(p)) { x.faz = ''; x.com = 0; return; } const L = lado(m, p.c, x.c); if (J.dist(m.mapa, x.c, p.c) <= 1 || !x.rota.length && !vai(m, x, L)) { x.faz = 'cuida'; x.maca = MACA && deMaca(p) ? 1 : 0; x.ate = m.t + (x.maca ? 6 : p.salva.e === 'paralisa' || p.salva.e === 'chora' ? 4 : 2); p.rota = []; p.passos = []; p.salva.e = x.maca ? 'cuidado' : p.salva.e === 'corre' ? 'abraca' : 'cuidado'; fala(m, x, p.idade < 13 ? 'resgate.crianca' : x.maca ? 'resgate.ferido' : 'resgate.acolhe', p, x.maca ? '⛑️' : '🤝'); x.rota = []; anda(x, 0); if (x.maca) { const y = S.eq.find(z => z !== x && z.faz === '' && z.dentro); if (y) { y.ajuda = x.id; y.faz = 'ajuda'; } } return; } if (m.t % 4 === 0) vai(m, x, L); anda(x, 3); return; }
  if (x.faz === 'cuida') { anda(x, 0); if (m.t < x.ate) return; x.faz = 'leva'; p.salva.e = x.maca ? 'maca' : p.idade < 7 && p.idade > 0 ? 'mao' : 'segue'; p.salva.coberta = p.corpo.frio > 15 || J.rnd(m) < .5 ? 1 : 0; if (x.maca) { J.contar(m, 2, x.nome + ' colocou ' + p.nome + ' na maca.', [p]); x.c = p.c; x.antes = p.c; } else if (J.rnd(m) < .8) J.dizer1(m, p, p.idade < 13 ? 'resgate.menor' : 'resgate.obrigado', {}, '🥹', 5); vai(m, x, S.c); return; }
  if (x.faz === 'leva') {
    anda(x, x.maca ? 1 + m.t % 2 : 2); p.antes = p.c; p.passos = []; if (x.maca) { p.c = x.c; p.antes = x.antes; p.passos = x.passos.slice(); } else { const at = x.passos.length > 1 ? x.passos[x.passos.length - 2] : x.antes, r = p.c === at ? [] : J.caminho(J.campo(m.mapa, p.c), at).slice(0, 3); for (const c of r) { p.c = c; p.passos.push(c); } }
    if (x.c === S.c && !x.rota.length) { sair(m, p, x); x.com = 0; x.faz = ''; x.maca = 0; fala(m, x, 'resgate.proximo', null, '📻'); } return;
  }
  const q = escolher(m, x); if (q) { x.com = q.id; x.faz = 'indo'; q.salva.com = x.id; vai(m, x, lado(m, q.c, x.c)); anda(x, 3); return; }
  if (x.c !== S.c && !x.rota.length) vai(m, x, S.c); anda(x, 2);
}
function despedir(m) { const S = m.salvando; if (S.adeus) return; S.adeus = 1; const t = m.mapa.classes.tumulo || []; for (const o of t.slice(0, 3)) { const id = o.x && o.x.de || o.de, morto = id && J.gente(m, id); let b = null; for (const p of m.gente) if (J.presente(p) && p.idade > 9 && !deMaca(p) && !p.colo && !p.salva.com && !p.salva.adeus) { const a = morto ? J.af(p, morto) + 20 : J.rnd(m) * 20; if (a > 14 && (!b || a > b.a)) b = { p, a }; } if (b && vai(m, b.p, lado(m, o.c, b.p.c))) { b.p.salva.adeus = 1; b.p.salva.e = 'adeus'; b.p.salva.o = o.id; b.p.salva.de = morto ? morto.nome : ''; } } }
J.socorrer = m => {
  const S = m.salvando, k = m.t - S.t0, vem = VEM[S.tipo] + 3; for (const p of m.gente) if (p.balao && p.balao.ate < m.t) p.balao = null; for (const x of S.eq) if (x.balao && x.balao.ate < m.t) x.balao = null;
  for (const p of m.gente) if (J.presente(p) && p.salva) { const s = p.salva; if (s.com && (s.e === 'segue' || s.e === 'mao' || s.e === 'maca')) continue; if (p.colo) { const q = J.gente(m, p.colo); if (q) { p.antes = q.antes; p.c = q.c; } continue; } if (s.e === 'cuidado' || s.e === 'abraca') { anda(p, 0); continue; } anda(p, lim(p.vel || 2, 1, 3)); if (s.e === 'corre' && !p.rota.length) s.e = 'espera'; if (s.e === 'adeus' && !p.rota.length) { s.ate = s.ate || m.t + 7; if (m.t === s.ate - 5) { J.dizer1(m, p, 'resgate.adeus', {}, '🥀', 5); J.contar(m, 2, p.nome + ' foi se despedir' + (s.de ? ' de ' + s.de : '') + ' antes de ir embora.', [p]); } if (m.t >= s.ate) { s.adeus = 0; s.e = 'espera'; } } }
  if (k === 2) { for (const p of m.gente) if (J.presente(p) && p.salva && !p.colo) reagir(m, p); despedir(m); }
  if (k === vem) { S.fase = 'socorre'; J.contar(m, 3, 'O resgate chegou ' + POR[S.tipo] + '.', []); for (const id of S.fora) { const p = J.gente(m, id); if (!p || !p.vivo || !p.fora || p.fora.salvo) continue; p.fora = { ate: 1e9, salvo: m.t, ger: 'a salvo, longe dali', emoji: '🛟' }; S.n++; J.contar(m, 2, 'A equipe já tinha encontrado ' + p.nome + ' no caminho.', [p]); } }
  if (S.fase === 'socorre') {
    S.eq.forEach((x, i) => { if (!x.dentro && k >= vem + i) { x.dentro = 1; x.entrou = m.t; x.c = x.antes = S.c; if (!i) fala(m, x, 'resgate.entra', null, '📢'); } if (x.dentro) trabalhar(m, x); });
    if (!m.gente.some(p => J.presente(p) && !p.colo) || k > LIMITE) { for (const p of m.gente) if (J.presente(p)) { p.salva = p.salva || {}; sair(m, p, null); } for (const x of S.eq) { x.com = 0; x.ajuda = 0; x.faz = 'fora'; vai(m, x, S.c); } S.fase = 'volta'; }
  } else if (S.fase === 'volta') { let n = 0; for (const x of S.eq) { if (!x.dentro) continue; if (x.c === S.c && !x.rota.length) { x.dentro = 0; x.antes = x.c; x.passos = []; } else { anda(x, 3); n++; } } if (!n) { S.fase = 'vai'; S.saiuT = m.t; } }
  else if (S.fase === 'vai' && m.t - S.saiuT >= VEM[S.tipo]) { const v = J.vivos(m), t = m.gente.length; S.fase = 'fim'; J.acabar(m, S.motivo, S.txt || (v.length < t ? 'O resgate levou ' + v.length + ' de ' + t + ' pessoas para longe dali.' : 'O resgate levou todo mundo para casa.')); }
};
J.veiculo = (m, f) => { const S = m.salvando; if (!S) return 0; const n = VEM[S.tipo]; if (S.fase === 'vem') return lim((m.t - S.t0 - 3 + f) / n, 0, 1); if (S.fase === 'vai') return lim(1 - (m.t - S.saiuT + f) / n, 0, 1); return S.fase === 'fim' ? 0 : 1; };
})(MLS);
