(function (J) {
'use strict';
const lim = J.lim, G = J.gente, aqui = p => !!p && p.vivo && !p.colo && J.presente(p), TIPO = { briga: 58, desabafo: 36, carinho: 30 };
const RARO = { comerEscondido: 38, esconder: 36, comerGuardado: 30, tratar: 30, chorar: 34, nascer: 80, montarFogo: 20, rezar: 13, nadar: 17, sinalizar: 18, petBrincar: 18, petCarinho: 16, petPassear: 12, dormir: -14, cochilar: -8, banho: 2, banheiro: -30, improvisar: -30, trocarRoupa: -30, velar: 44, sepultar: 50, explorar: 12, tocar: 16, criar: 13, reuniao: 26, andarNervoso: 22, vigiarComida: 24, quadro: 0 };
const INDO = { reclamar: 34, pazes: 36, desabafar: 28, dividir: 20, conversar: 8, separar: 40, consolar: 26, namorar: 24, pedir: 24, tratar: 28 };
const forte = p => Math.max(p.emo.raiva || 0, p.emo.tristeza || 0, p.emo.medo || 0, p.emo.vergonha || 0, (p.emo.alegria || 0) * .5);
J.historias = m => {
  const l = [], v = m.gente.filter(aqui), W = m.mapa, emC = {};
  for (const c of m.conversas) { const g = c.quem.map(i => G(m, i)).filter(aqui); if (g.length < 2) continue; let n = 13 + (TIPO[c.tipo] || 0) + (c.gesto ? 12 : 0) + (c.fio ? 9 : 0), x = 0; for (const p of g) { emC[p.id] = 1; x = Math.max(x, forte(p)); for (const q of g) if (q !== p) { const r = J.rel(p, q.id); n += (r.mag * .16 + Math.max(0, Math.abs(r.af) - 45) * .07) / g.length; } } l.push({ k: 'c' + c.id, ids: g.map(p => p.id).slice(0, 5), n: n + x * .22 + (c.tipo === 'gesto' ? 0 : lim(11 - (c.fala ? c.fala.length : 0) * 5, -14, 11)), sala: W.salaDe[g[0].c], c }); }
  for (const p of v) {
    if (emC[p.id]) continue; const a = p.acao; let n = 5 + forte(p) * .24 + (p.ferido ? 16 : 0), par = 0; if (a) { n += a.passos ? 13 : RARO[a.id] || 0; if (a.fase === 'indo' && a.com && INDO[a.id] && aqui(G(m, a.com))) { n += INDO[a.id]; par = a.com; } } if (J.dormindo(p)) n = 1 + (p.idade < 2 ? 2 : 0); if (J.emMissao(m, p)) n += 7 + (par ? 5 : 0); l.push({ k: 'p' + p.id, ids: par ? [p.id, par] : [p.id], n, sala: W.salaDe[p.c], antes: par ? 1 : 0 });
    if (!J.dormindo(p)) for (const q of v) { if (q.id <= p.id || emC[q.id] || J.dormindo(q) || W.salaDe[q.c] !== W.salaDe[p.c]) continue; const g = Math.max(J.rel(p, q.id).mag, J.rel(q, p.id).mag); if (g > 32) l.push({ k: 'x' + p.id + '-' + q.id, ids: [p.id, q.id], n: 12 + g * .42 + Math.max(p.emo.raiva, q.emo.raiva) * .2, sala: W.salaDe[p.c], antes: 1 }); }
  }
  for (const b of m.pets || []) { if (!b.vivo || b.sumiu || !(b.c >= 0)) continue; const f = b.faz, s = W.salaDe[b.c]; if (s == null || s < 0) continue; l.push({ k: 'b' + b.id, ids: [], bicho: b.id, n: f && f.id === 'dorme' ? 1 : 2.2 + (f ? 7 : 0) + (f && (f.com || f.alvo || f.p) ? 7 : 0) + (b.medo > 40 ? 12 : 0) + (b.balao ? 5 : 0), sala: s }); }
  return l;
};
J.dentroDoFoco = (m, foco, x) => !foco || (foco.salas ? foco.salas.indexOf(x.sala) >= 0 : x.ids.some(i => foco.pessoas.indexOf(i) >= 0));
J.Diretor = foco => {
  const meu = i => !foco || !foco.pessoas || foco.pessoas.indexOf(i) >= 0, noFoco = (m, ids) => !foco || (foco.salas ? ids.some(i => aqui(G(m, i)) && foco.salas.indexOf(m.mapa.salaDe[G(m, i).c]) >= 0) : ids.some(meu));
  let P = null, visto = {}, lido = -1, fatos = [], hist = null, passo = 0, ultSala = -1, relogio = 0, sobra = null, epoca = '', respira = 0; const D = { P: () => P }, tela = {}, calma = () => J.Ajuste && J.Ajuste.ler('camera') === 'suave' ? 1.25 : 1;
  const cansar = (m, t) => { const dt = Math.min(1, (t - relogio) / 1000); relogio = t; const f = Math.pow(.5, dt / 22); for (const k in visto) if ((visto[k] *= f) < .05) delete visto[k]; tela.tudo = (tela.tudo || 0) + dt; if (P && P.bicho) tela.bicho = (tela.bicho || 0) + dt; if (P && hist) { visto[hist.k] = (visto[hist.k] || 0) + dt; for (const i of P.ids) { visto['i' + i] = (visto['i' + i] || 0) + dt * .5; tela[i] = (tela[i] || 0) + dt; } } };
  const devendo = (m, ids) => { let n = 0, s = 0; for (const p of m.gente) if (aqui(p)) { n++; s += tela[p.id] || 0; } const media = s / Math.max(1, n); if (media < 6 || !ids.length) return 0; let v = 0; for (const i of ids) v += lim((media - (tela[i] || 0)) / media, -.6, 1); return v / ids.length * 7; }; let mm = null;
  const nota = x => x.n - (visto[x.k] || 0) * 1.9 - (x.ids.length ? x.ids.reduce((s, i) => s + (visto['i' + i] || 0), 0) / x.ids.length * .9 : 0) + (x.sala !== ultSala ? 1.5 : 0) + (mm ? devendo(mm, x.ids) : 0) - (x.bicho ? 3 + Math.max(0, (tela.bicho || 0) / Math.max(30, tela.tudo || 0) - .06) * 160 : 0);
  const por = (t, tipo, ids, dur, f, sala) => { P = { tipo, ids: ids.slice(), f, sala: sala == null ? -1 : sala, t0: t, ate: t + dur, novo: 1, c: hist && hist.c ? hist.c.id : 0, dur }; if (sala != null) ultSala = sala; return P; };
  const depois = (m, t) => { if (!sobra) return null; const g = sobra.ids.map(i => G(m, i)).filter(aqui).sort((a, b) => forte(b) - forte(a)), s = sobra; sobra = null; return g.length && noFoco(m, [g[0].id]) && t - s.t < 1500 && forte(g[0]) > 24 ? por(t, 'perto', [g[0].id], 3600, 1.7, m.mapa.salaDe[g[0].c]) : null; };
  function prova(m, t, q) {
    const V = q.d, longe = /^(percurso|caca|esconde)$/.test(V.mec), vai = i => { const p = G(m, i); return aqui(p) && J.noQuadro(p) && (longe || p.acao.fase === 'fazendo'); }, foco = (V.foco || []).filter(vai).slice(0, 3), todos = V.vivos.filter(vai), solto = /^(percurso|caca|esconde)$/.test(V.mec), k = foco.join(); if (!todos.length && !foco.length) return null; if (P && P.q === q.t0 && P.ids.every(vai) && (P.fk === k ? t < P.ate : t - P.t0 < 2100)) return P;
    const nova = !P || P.q !== q.t0, mudou = !nova && P.fk !== k; passo = nova ? 0 : passo + 1; const x = !foco.length || nova && !solto || !mudou && !solto && passo % 2 ? por(t, 'dois', todos, 4600, 1.7, q.sala) : solto && !mudou && passo % 4 === 3 ? por(t, 'geral', [], 3600, 0) : por(t, foco.length > 1 ? 'dois' : 'perto', foco, solto ? 5200 : 3800, solto ? 2.6 : 2); x.q = q.t0; x.fk = k; x.vez = 0; hist = null; return x;
  }
  function quadro(m, t) { const q = m.quadro, g = q.quem.map(i => G(m, i)).filter(p => aqui(p) && meu(p.id)); if (!g.length || foco && foco.salas && foco.salas.indexOf(q.sala) < 0) return null; if (q.k === 'prova' && q.d.pt && !q.d.pago) return prova(m, t, q); const vez = q.vez && aqui(G(m, q.vez)) && meu(q.vez) ? q.vez : 0; if (P && P.q === q.t0 && t < P.ate && !(vez && P.vez !== vez && t - P.t0 > 1500)) return P; passo++; let x; if (!P || P.q !== q.t0) { x = por(t, 'sala', [], 3400, 0, q.sala); passo = 0; } else if (vez && P.vez !== vez) x = por(t, 'perto', [vez], 4600, 1.6); else if (passo % 3 === 1) { const r = g.filter(p => p.id !== vez).sort((a, b) => forte(b) + (visto['i' + a.id] || 0) - forte(a) - (visto['i' + b.id] || 0))[0]; x = por(t, 'perto', [(r || g[0]).id], 2500, 1.7); } else if (q.palco.length > 1 && passo % 3 === 2) x = por(t, 'dois', q.palco.filter(i => aqui(G(m, i))).slice(0, 5), 3800, 2); else x = por(t, 'sala', [], 3600, 0, q.sala); x.q = q.t0; x.vez = vez; hist = null; return x; }
  D.fato = (d, t, m) => { if (m && !noFoco(m, d.quem)) return; fatos.push({ ids: d.quem, n: 34 + d.peso * 14, t }); if (fatos.length > 6) fatos.sort((a, b) => b.n - a.n).pop(); };
  const doDia = m => { const h = J.hora(m); return (h < 5.5 ? 'noite' : h < 8 ? 'cedo' : h < 17 ? 'dia' : h < 19.5 ? 'tarde' : 'noite') + (m.ceu ? m.ceu.k : ''); };
  D.plano = (m, t, vel) => {
    cansar(m, t); mm = m; const Q = J.Dialogo, lendo = vel < 2 && Q && Q.foco && Q.lendo() && P; if (m.quadro && !(lendo && Q.foco !== 'q')) { const q = quadro(m, t); if (q) return q; } if (lido < 0) lido = m.seq; for (const d of m.diario) if (d.n > lido && d.peso > 1 && d.quem.length) D.fato(d, t, m); lido = m.seq;
    const vivo = P && P.ids.every(i => aqui(G(m, i))) && (!P.bicho || (m.pets || []).some(b => b.id === P.bicho && b.vivo && !b.sumiu)), c = hist && hist.c && m.conversas.indexOf(hist.c) >= 0 ? hist.c : null, ido = P ? t - P.t0 : 1e9; if (hist && hist.c && !c && !hist.fim) { hist.fim = 1; if (hist.c.tipo === 'briga' || hist.c.tipo === 'desabafo') sobra = { ids: hist.ids, t }; }
    const cena = f => P && f.ids.filter(i => aqui(G(m, i))).every(i => P.ids.indexOf(i) >= 0); fatos = fatos.filter(f => t - f.t < (lendo ? 14000 : 9000) && f.ids.some(i => aqui(G(m, i))) && !(cena(f) && ido > 900)); let fato = fatos.sort((a, b) => b.n - a.n || a.t - b.t)[0] || null; const ouvindo = vel < 2 && Q && hist && hist.c && Q.foco === hist.c.id && (c || Q.falando()), urgente = fato && ido > 1500 && !lendo && (!ouvindo || fato.n > 60) && fato.ids.some(i => aqui(G(m, i)) && P && P.ids.indexOf(i) < 0), ult = Q && Q.atual && ouvindo ? Q.atual.p : c && c.ult, virou = (c || ouvindo) && P && P.tipo === 'perto' && !P.ouve && ult && ult !== P.ids[0] && ido > 1300;
    if (P && vivo && !P.q && (ouvindo && !c || lendo && !ouvindo) && !urgente && !virou) return P;
    if (P && vivo && !P.q && t < P.ate && !urgente && !virou && !sobra) return P; const d0 = depois(m, t); if (d0) return d0;
    if (urgente || fato && !P) { const g = fato.ids.map(i => G(m, i)).filter(aqui), s = g.length ? m.mapa.salaDe[g[0].c] : -1, junto = g.filter(p => m.mapa.salaDe[p.c] === s).slice(0, 4).map(p => p.id); fatos = fatos.filter(f => f !== fato); if (junto.length) { hist = null; passo = 1; return por(t, junto.length > 1 ? 'dois' : 'perto', junto, 4600, junto.length > 1 ? 2 : 2.1, s); } }
    const tudo = J.historias(m), epoca2 = doDia(m); let L = tudo.filter(x => foco ? J.dentroDoFoco(m, foco, x) : x.n > 2); if (foco && L.some(x => x.n > 2)) L = L.filter(x => x.n > 2);
    if (!L.length) {
      hist = null; passo++; if (foco && foco.salas) return por(t, 'sala', [], 5200, 0, foco.salas[passo % foco.salas.length]); if (foco) return por(t, 'geral', [], 3000, 0);
      const s = tudo.sort((a, b) => nota(b) - nota(a))[0]; if (!s || passo % 4 === 0) return por(t, 'geral', [], 6500, 0); hist = s; if (s.bicho) { const x = por(t, 'bicho', [], 5000, 2.4, s.sala); x.bicho = s.bicho; return x; } return passo % 2 ? por(t, 'sala', [], 5600, 0, s.sala) : por(t, 'perto', s.ids, 5600, 2.4, s.sala);
    } L.sort((a, b) => nota(b) - nota(a)); let b = L[0]; const mesma = hist && L.find(x => x.k === hist.k); if (mesma && (ouvindo || nota(mesma) > nota(b) - 7)) b = mesma;
    const nova = !hist || b.k !== hist.k, T = lim((b.n - 18) / 58, 0, 1); hist = b; if (nova) passo = 0; else passo++;
    if (!foco && vel < 2 && !ouvindo && epoca !== epoca2 && T < .35 && t - respira > 40000) { const ja = epoca; epoca = epoca2; if (ja) { respira = t; hist = null; const x = por(t, 'geral', [], 4600, 0); x.respiro = 1; return x; } } if (!epoca) epoca = epoca2;
    if (b.bicho) { const x = por(t, 'bicho', [], (4400 - T * 800) * calma(), 2.3, b.sala); x.bicho = b.bicho; return x; }
    if (vel > 12) return por(t, passo % 3 === 2 ? 'geral' : 'sala', [], 6200, 0, b.sala); if (vel > 2) return passo % 2 ? por(t, 'dois', b.ids, 5600, 2.9, b.sala) : por(t, 'sala', [], 4200, 0, b.sala);
    if (nova && b.sala !== ultSala && T < .75) return por(t, 'sala', [], (2300 - T * 700) * calma(), 0, b.sala); if (b.ids.length < 2) return passo > 2 && passo % 4 === 3 ? por(t, 'sala', [], 3000, 0, b.sala) : por(t, 'perto', b.ids, (5200 - T * 1200) * calma(), 2.3 - T * .5, b.sala);
    const c2 = b.c, diz = ouvindo && ult || c2 && c2.ult, fala = diz && b.ids.indexOf(diz) >= 0 ? diz : 0; if (passo < 2 || passo % 5 === 0 || !fala) return por(t, 'dois', b.ids, (4800 - T * 1900) * calma(), 2.3 - T * .6, b.sala);
    const ouve = b.ids.filter(i => i !== fala).sort((x, y) => forte(G(m, y)) - forte(G(m, x)))[0];
    const reage = passo % 5 === 3 && ouve, x = reage ? por(t, 'perto', [ouve], 2500 - T * 600, 2.2 - T * .4, b.sala) : por(t, 'perto', [fala], (4600 - T * 1500) * calma(), 2.2 - T * .4, b.sala); x.ouve = x.ids[0] !== fala; x.viz = x.ouve ? fala : ouve || 0; x.junto = reage && J.Ajuste.ler('falas') === 'balao' ? 1 : 0; x.tensao = T; return x;
  };
  return D;
};

J.enquadrar = (m, P, v, dpr, w, sobra, agora) => {
  const M = m.mapa; let x0 = -.3, y0 = -.3, x1 = M.W + .3, y1 = M.H + .3, l = [], menor = Math.min(v.w, v.h * .92), max = Math.min(menor / 7, 110 * dpr), solto = !P || P.tipo === 'geral';
  const f1 = Math.min(1, sobra == null ? 1 : sobra), bicho = P && P.bicho && (m.pets || []).filter(b => b.id === P.bicho)[0]; if (P && P.tipo === 'pontos') l = P.pts; else if (bicho) l = [J.Desenho.onde(m, bicho, f1)]; else if (P && P.ids && P.ids.length) l = P.ids.map(i => J.gente(m, i)).filter(J.presente).map(p => J.Desenho.onde(m, p, Math.min(1, sobra == null ? 1 : sobra)));
  if (l.length) { x0 = y0 = 1e9; x1 = y1 = -1e9; for (const o of l) { x0 = Math.min(x0, o.x); x1 = Math.max(x1, o.x); y0 = Math.min(y0, o.y); y1 = Math.max(y1, o.y); } const f = P.f || (l.length > 1 ? 2.4 : 3); x0 -= f; x1 += f; y0 -= f + .5; y1 += f - .2; max = Math.min(menor / (P.tipo === 'perto' ? 4.6 : 5.6), 150 * dpr);
    if (l.length === 1 && P.ids && P.ids.length === 1) { const a = J.gente(m, P.ids[0]); if (a && a.antes != null && a.antes !== a.c && a.passos && a.passos.length > 1) { const dx = Math.sign(a.c % M.W - a.antes % M.W) * .9, dy = Math.sign((a.c / M.W | 0) - (a.antes / M.W | 0)) * .7; x0 += dx; x1 += dx; y0 += dy; y1 += dy; } }
    const q = P.viz && J.gente(m, P.viz); if (q && J.presente(q)) { const o = J.Desenho.onde(m, q, Math.min(1, sobra == null ? 1 : sobra)), dx = o.x - l[0].x, dy = o.y - l[0].y; if (P.junto) { const a = f - .5; x0 = Math.min(x0, o.x - a); x1 = Math.max(x1, o.x + a); y0 = Math.min(y0, o.y - a); y1 = Math.max(y1, o.y + a - .4); } else if (Math.abs(dx) < 3.2 && Math.abs(dy) < 3) { x0 += dx * .42; x1 += dx * .42; y0 += dy * .3; y1 += dy * .3; const g = Math.max(0, Math.abs(dx) * .58 + 1 - (x1 - x0) / 2); x0 -= g; x1 += g; } } }
  else if (P && P.tipo === 'sala' && (P.salas || M.salas[P.sala])) { x0 = y0 = 1e9; x1 = y1 = -1e9; for (const s of P.salas ? P.salas.map(i => M.salas[i]).filter(Boolean) : [M.salas[P.sala]]) for (const p of s.partes) { x0 = Math.min(x0, p.x0 - .7); y0 = Math.min(y0, p.y0 - .9); x1 = Math.max(x1, p.x0 + 7.7); y1 = Math.max(y1, p.y0 + 7.5); } l = [0]; }
  let z = Math.min(max, v.w / (x1 - x0), v.h / (y1 - y0)); if (P && agora != null) z *= 1 + (solto ? .025 : .04 + (P.tensao || 0) * .07) * lim((agora - P.t0) / 6000, 0, 1);
  const prende = (c, meia, tam) => tam + 1 <= meia * 2 ? tam / 2 : lim(c, meia - .5, tam + .5 - meia);
  return { x: (l.length ? prende((x0 + x1) / 2, v.w / 2 / z, M.W) : (x0 + x1) / 2) + (w / 2 - (v.x || 0) - v.w / 2) / z, y: l.length ? prende((y0 + y1) / 2, v.h / 2 / z, M.H) : (y0 + y1) / 2, z, meio: v.y + v.h / 2 };
};
J.Braco = () => {
  let a = null, plano = null, v = [0, 0, 0, 0], segue = 0; const B = {};
  const mola = (x, alvo, i, s, dt) => { const w = 2 / s, q = w * dt, e = 1 / (1 + q + .48 * q * q + .235 * q * q * q), d = x - alvo, k = (v[i] + w * d) * dt; v[i] = (v[i] - w * k) * e; return alvo + (d + k) * e; };
  B.parar = () => { v = [0, 0, 0, 0]; a = null; plano = null; };
  B.ir = (c, e, P, dt, lado) => {
    const novo = P !== plano && !(plano && P && plano.t0 !== P.t0 && P.ids && !P.novo && plano.tipo === P.tipo && plano.ids.join() === P.ids.join()); plano = P; if (novo || !a) { a = { x: e.x, y: e.y, z: e.z }; segue = 0; }
    const fora = Math.max(Math.abs(e.x - a.x), Math.abs(e.y - a.y)) * e.z / lado, muda = Math.abs(Math.log(e.z / a.z)); if (fora > .07 || muda > .13) segue = 1; else if (fora < .012 && muda < .02) segue = 0; if (segue) { a.x = e.x; a.y = e.y; a.z = e.z; } else if (e.z > a.z) a.z += (e.z - a.z) * Math.min(1, dt * 1.5);
    const d = Math.hypot(a.x - c.x, a.y - c.y), n = Math.min(a.z, c.z), telas = d * n / lado, z = telas > .7 ? Math.min(a.z, Math.max(lado * .8 / d, a.z * .34)) : a.z, s = lim(.42 + telas * .16, .42, .95);
    c.x = mola(c.x, a.x, 0, s, dt); c.y = mola(c.y, a.y, 1, s, dt); c.z = Math.exp(mola(Math.log(c.z), Math.log(z), 2, telas > .7 ? .38 : .5, dt)); c.meio = mola(c.meio, e.meio, 3, .4, dt);
  };
  return B;
};
const BEIRA = J.BEIRA = 1.6;
J.conter = (c, M, v, w) => {
  const desvio = (w / 2 - (v.x || 0) - v.w / 2) / c.z, eixo = (x, meia, tam) => tam + BEIRA * 2 <= meia * 2 ? tam / 2 : lim(x, meia - BEIRA, tam + BEIRA - meia);
  c.x = eixo(c.x - desvio, v.w / 2 / c.z, M.W) + desvio; c.y = eixo(c.y, v.h / 2 / c.z, M.H); return c;
};
})(MLS);
