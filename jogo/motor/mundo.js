(function (J) {
'use strict';
const VAZIO = 0, PAREDE = 1, CHAO = 2, PORTA = J.PORTA = 3;
J.CASA = { VAZIO, PAREDE, CHAO, PORTA };
J.lim = (v, a, b) => v < a ? a : v > b ? b : v;

J.rnd = m => {
  m.s = (m.s + 0x6D2B79F5) | 0;
  let t = Math.imul(m.s ^ m.s >>> 15, 1 | m.s);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
J.um = (m, l) => l[J.rnd(m) * l.length | 0];
J.entre = (m, a, b) => a + J.rnd(m) * (b - a);

J.ladoDe = (planta, d, c, l) => {
  const dentro = (x, y) => x >= 0 && y >= 0 && x < planta.cols && y < planta.lins && !!planta.blocos[y * planta.cols + x];
  const v = planta.lados[d + c + ',' + l], a = dentro(c, l), b = d === 'd' ? dentro(c + 1, l) : dentro(c, l + 1);
  if (a && b) { if (v !== 'fundido') return v === 'porta' || v === 'aberto' ? v : ''; const i = l * planta.cols + c, t = planta.blocos[i]; return t === planta.blocos[d === 'd' ? i + 1 : i + planta.cols] && !J.BLOCOS[t].corredor ? v : 'aberto'; }
  return (a || b) && v === 'saida' ? v : '';
};
J.fusao = planta => {
  const pai = {}, raiz = k => { while (pai[k] !== k) k = pai[k]; return k; }; for (let l = 0; l < planta.lins; l++) for (let c = 0; c < planta.cols; c++) pai[c + ',' + l] = c + ',' + l;
  const ordem = k => { const x = k.split(','); return +x[1] * 100 + +x[0]; }, une = (a, b) => { a = raiz(a); b = raiz(b); if (a !== b) { if (ordem(a) < ordem(b)) pai[b] = a; else pai[a] = b; } };
  for (let l = 0; l < planta.lins; l++) for (let c = 0; c < planta.cols; c++) { if (J.ladoDe(planta, 'd', c, l) === 'fundido') une(c + ',' + l, (c + 1) + ',' + l); if (J.ladoDe(planta, 'b', c, l) === 'fundido') une(c + ',' + l, c + ',' + (l + 1)); }
  const r = {}; for (const k in pai) r[k] = raiz(k); return r;
};

J.linhasDe = (planta, c, l) => {
  const t = planta.blocos[l * planta.cols + c], B = J.BLOCOS[t], fase = planta.fase || [0, 0], k = (((c + fase[0]) * 3 + (l + fase[1]) * 5) % 8 + 8) % 8; if (!B.natural || !k) return B.linhas; const q = B.linhas, mar = q.some(x => /./.test(x) && x.split('').some(z => { const y = B.leg && B.leg[z] || J.LETRA[z]; return y && J.OBJ[y].agua && y !== 'nascente'; }));
  return q.map((x, j) => x.split('').map((z, i) => { let a = k & 1 ? 6 - i : i, b = !mar && k & 2 ? 6 - j : j; return !mar && k & 4 ? q[a][b] : q[b][a]; }).join(''));
};
const sorteio = (a, b) => { let x = Math.imul(a ^ b * 0x9E3779B1, 0x85EBCA6B); x ^= x >>> 13; x = Math.imul(x, 0xC2B2AE35); return ((x ^ x >>> 16) >>> 0) / 4294967296; };
const decorar = (M, tom) => { for (const o of M.objs) { const s = M.salas[o.sala], B = J.BLOCOS[s.tipo], D = J.OBJ[o.t], F = D.forma || ({ cama: 'leito', sofa: 'assento', cadeira: 'assento', mesa: 'mesa', estante: 'armario' })[o.t]; if (o.v || s.meu || B.natural || !/^(leito|assento|mesa|armario|bau)$/.test(F || '') || D.luz || D.tomada) continue;
  const u = n => sorteio(tom + n * 7919, s.id * 131 + 17), v = {}, w = u(1), tecido = F === 'leito' || F === 'assento', k = tecido ? 2 : 3; if (w > .4) v.m = 1 + (w * 97 | 0) % 3; if (tecido && u(2) > .35) v.c = 1 + (u(3) * (J.CORES.length - 1) | 0); if (tecido && sorteio(tom + o.t.length * 31, s.id * 57 + k) > .72) v.f = 1 + (u(5) * (J.ESTAMPAS.length - 1) | 0); if (u(6) > .8) v.e = 1; if (v.m || v.c || v.f || v.e) o.v = v; } };
J.montarMapa = planta => {
  const cols = planta.cols, lins = planta.lins, W = cols * 8 + 1, H = lins * 8 + 1, n = W * H;
  const M = { W, H, cols, lins, tipo: new Uint8Array(n), salaDe: new Int16Array(n).fill(-1), livre: new Uint8Array(n), objEm: {}, objs: [], salas: [], classes: {}, saidas: [] };
  const lado = (d, c, l) => J.ladoDe(planta, d, c, l), conta = {}, junto = J.fusao(planta);
  const nevado = planta.blocos.some(b => b && /neve/.test(b));
  const botar = (t, c, sala) => { const o = { id: M.objs.length + 1, t, c, sala, cl: J.OBJ[t].classes.slice() }; M.objs.push(o); if (!J.OBJ[t].piso) M.objEm[c] = o; return o; };
  const salaNo = {}, por = (Z, i, k, sala) => { for (const x of [Z.chao && Z.chao[i], Z.pecas && Z.pecas[i]]) if (x && J.OBJ[x.t]) { const o = botar(x.t, k, sala); if (x.d) o.d = x.d; if (x.v) o.v = x.v; } };
  const aguaEm = (B, z) => { const t = B.leg && B.leg[z] || J.LETRA[z]; return t && J.OBJ[t].agua ? z : ''; }, margem = (q, B, j, norte, sul) => { const z = q[j][2] === q[j][4] && aguaEm(B, q[j][2]); if (!z) return ''; const ate = (a, p) => { for (let y = j; y >= 0 && y < 7; y += p) if (!(q[y][2] === q[y][4] && aguaEm(B, q[y][2]))) return false; return !a; }; return ate(norte, -1) || ate(sul, 1) ? z : ''; };

  for (let l = 0; l < lins; l++) for (let c = 0; c < cols; c++) {
    const tipo = planta.blocos[l * cols + c], B = tipo && J.BLOCOS[tipo]; if (!B) continue;
    const D = planta.dentro && planta.dentro[c + ',' + l], linhas = D && D.linhas || J.linhasDe(planta, c, l), x0 = c * 8 + 1, y0 = l * 8 + 1, um = salaNo[junto[c + ',' + l]], s = um || { id: M.salas.length, tipo, nome: B.nome, no: B.no, piso: D && D.piso || B.piso || tipo, parede: D && D.parede || B.parede || tipo, meu: D && !D.auto ? 1 : 0, c, l, x0, y0, amb: M.salas.length, cels: [], partes: [] };
    if (!um) { M.salas.push(s); conta[tipo] = (conta[tipo] || 0) + 1; } else if (D && !D.auto) s.meu = 1; salaNo[c + ',' + l] = s; s.partes.push({ c, l, x0, y0 });
    for (let j = -1; j < 8; j++) for (let i = -1; i < 8; i++) {
      const k = (y0 + j) * W + x0 + i;
      if (i < 0 || j < 0 || i > 6 || j > 6) { if (!M.tipo[k]) M.tipo[k] = PAREDE; continue; }
      if (linhas[j][i] === '#') { M.tipo[k] = PAREDE; continue; } if (linhas[j][i] === '|') { M.tipo[k] = PORTA; M.salaDe[k] = s.id; continue; }
      if (B.corredor) {
        const mx = i > 1 && i < 5, my = j > 1 && j < 5;
        const ok = (mx && my) || (my && i > 4 && lado('d', c, l)) || (my && i < 2 && lado('d', c - 1, l)) || (mx && j > 4 && lado('b', c, l)) || (mx && j < 2 && lado('b', c, l - 1));
        if (!ok) { M.tipo[k] = PAREDE; continue; }
      }
      M.tipo[k] = CHAO; M.salaDe[k] = s.id;
      const x = D && D.pecas && D.pecas[i + ',' + j], ch = !D && B.natural && i === 3 && linhas[j][i] === '.' && margem(linhas, B, j, lado('b', c, l - 1), lado('b', c, l)) || linhas[j][i], t0 = x ? x.t : D ? J.LETRA[ch] : B.leg && B.leg[ch] || J.LETRA[ch], t = t0 === 'coqueiro' && !D && nevado ? 'arbusto' : t0; if (t && J.OBJ[t]) { const o = botar(t, k, s.id); if (x && x.d) o.d = x.d; if (x && x.v) o.v = x.v; }
      const z = D && D.chao && D.chao[i + ',' + j]; if (z && J.OBJ[z.t]) { const o = botar(z.t, k, s.id); if (z.v) o.v = z.v; }
    }
  }
  for (let l = -1; l < lins; l++) for (let c = -1; c < cols; c++) for (const d of ['d', 'b']) {
    const v = lado(d, c, l); if (!v) continue;
    const a = salaNo[c + ',' + l], b = salaNo[d === 'd' ? (c + 1) + ',' + l : c + ',' + (l + 1)], s = a || b;
    const cel = i => d === 'd' ? (l * 8 + 1 + i) * W + (c + 1) * 8 : (l + 1) * 8 * W + c * 8 + 1 + i;
    const Q = planta.emenda && planta.emenda[d + c + ',' + l], estreito = a && J.BLOCOS[a.tipo].corredor || b && J.BLOCOS[b.tipo].corredor, naPorta = Q && Q.porta >= 0 ? estreito ? J.lim(Q.porta, 2, 4) : Q.porta : 3;
    if (v === 'saida') { const o = botar('saida', cel(naPorta), s.id); M.tipo[o.c] = PORTA; M.salaDe[o.c] = s.id; M.saidas.push(o); continue; }
    if (v === 'porta') { M.tipo[cel(naPorta)] = PORTA; M.salaDe[cel(naPorta)] = a.id; continue; }
    const Z = v === 'fundido' || Q && Q.vao && !estreito ? Q : null;
    for (let i = estreito ? 2 : 0; i < (estreito ? 5 : 7); i++) { if (Z && Z.linhas && Z.linhas[i] === '#') continue; M.tipo[cel(i)] = Z && Z.linhas && Z.linhas[i] === '|' ? PORTA : CHAO; if (Z) por(Z, i, cel(i), a.id); M.salaDe[cel(i)] = a.id; const p = d === 'd' ? 1 : W, x = M.objEm[cel(i) - p], y = M.objEm[cel(i) + p]; if (x && y && x.t === y.t && J.OBJ[x.t].agua && J.BLOCOS[a.tipo].natural && J.BLOCOS[b.tipo].natural) botar(x.t, cel(i), a.id); }
    const de = b.amb, para = a.amb; for (const x of M.salas) if (x.amb === de) x.amb = para;
  }
  for (let l = 0; l < lins - 1; l++) for (let c = 0; c < cols - 1; c++) if (lado('d', c, l) === 'fundido' && lado('d', c, l + 1) === 'fundido' && lado('b', c, l) === 'fundido' && lado('b', c + 1, l) === 'fundido') { const k = (l + 1) * 8 * W + (c + 1) * 8, Z = planta.emenda && planta.emenda['q' + c + ',' + l]; if (Z && Z.linhas === '#') continue; M.tipo[k] = CHAO; M.salaDe[k] = salaNo[c + ',' + l].id; if (Z) por(Z, 0, k, M.salaDe[k]); }
  if (planta.tom) decorar(M, planta.tom);
  const viz = J.vizinhos(M);
  for (const o of M.objs) {
    if (J.OBJ[o.t].cad) for (const v of viz(o.c)) { const q = M.objEm[v]; if (q && J.OBJ[q.t].mesa && o.cl.indexOf('mesa') < 0) o.cl.push('mesa'); if (q && q.t === 'computador' && o.cl.indexOf('pc') < 0) o.cl.push('pc'); }
    if ((o.t === 'sofa' || J.OBJ[o.t].forma === 'assento') && M.objs.some(q => q.t === 'tv' && q.sala === o.sala)) o.cl.push('sofaTv');
  }
  for (let i = 0; i < n; i++) M.livre[i] = (M.tipo[i] === CHAO || M.tipo[i] === PORTA) && !M.objEm[i] ? 1 : 0;

  let maior = []; const visto = new Uint8Array(n);
  for (let i = 0; i < n; i++) if (M.livre[i] && !visto[i]) { const f = [i], g = []; visto[i] = 1; while (f.length) { const k = f.pop(); g.push(k); for (const v of viz(k)) if (M.livre[v] && !visto[v]) { visto[v] = 1; f.push(v); } } if (g.length > maior.length) maior = g; }
  for (const k of maior) if (M.tipo[k] === CHAO && M.salaDe[k] >= 0) M.salas[M.salaDe[k]].cels.push(k);
  M.isoladas = M.salas.filter(s => !s.cels.length).map(s => s.nome);
  const ligado = {}; for (const k of maior) ligado[k] = 1;
  for (let i = 0; i < n; i++) if (M.livre[i] && !ligado[i]) M.livre[i] = 0;
  for (const o of M.objs) { if (!viz(o.c).some(v => ligado[v])) continue; for (const c of o.cl) (M.classes[c] = M.classes[c] || []).push(o); }
  M.semAcesso = M.objs.filter(o => o.cl.length && !J.OBJ[o.t].agua && !viz(o.c).some(v => ligado[v])).map(o => J.OBJ[o.t].nome);
  const dentroDe = {}; for (const s of M.salas) if (conta[s.tipo] > 1) { dentroDe[s.tipo] = (dentroDe[s.tipo] || 0) + 1; s.num = dentroDe[s.tipo]; }
  J.porJanelas(M, planta); M.viz = viz; M.meio = maior[maior.length >> 1]; M.chaoLivre = maior.length;
  return M;
};

J.SEM_JANELA = /^(porao|cela|tunel|metro|elevador|interrogatorio|salaServidores|salaMaquinas|cinema|teatro|boate|auditorio|centroCirurgico|salaCirurgia|adega|revelacao|estudioMusical|estudioFoto|deposito|almoxarifado|acougue|sauna|escadaria|centralMonitoramento|salaControle|caverna)$/;
J.casaDaJanela = (M, p, lado, i) => { const W = M.W; return lado === 'c' ? { c: (p.y0 - 1) * W + p.x0 + i, dentro: p.y0 * W + p.x0 + i, fora: p.y0 > 1 ? (p.y0 - 2) * W + p.x0 + i : -1 } : lado === 'b' ? { c: (p.y0 + 7) * W + p.x0 + i, dentro: (p.y0 + 6) * W + p.x0 + i, fora: p.y0 + 8 < M.H ? (p.y0 + 8) * W + p.x0 + i : -1 } : lado === 'e' ? { c: (p.y0 + i) * W + p.x0 - 1, dentro: (p.y0 + i) * W + p.x0, fora: p.x0 > 1 ? (p.y0 + i) * W + p.x0 - 2 : -1 } : { c: (p.y0 + i) * W + p.x0 + 7, dentro: (p.y0 + i) * W + p.x0 + 6, fora: p.x0 + 8 < W ? (p.y0 + i) * W + p.x0 + 8 : -1 }; };
J.cabeJanela = (M, s, p, lado, i) => { const B = J.BLOCOS[s.tipo]; if (B.ar || B.natural) return null; const w = J.casaDaJanela(M, p, lado, i); if (M.tipo[w.c] !== PAREDE || M.tipo[w.dentro] !== CHAO) return null; const f = w.fora >= 0 ? M.salas[M.salaDe[w.fora]] : null; if (w.fora >= 0 && M.tipo[w.fora] !== VAZIO && !(f && (J.BLOCOS[f.tipo].ar || J.BLOCOS[f.tipo].natural))) return null; w.para = f ? f.id : -1; return w; };
J.porJanelas = (M, planta) => {
  M.janelas = []; M.janEm = {}; const fl = planta.fase ? planta.fase[1] : 0;
  for (const s of M.salas) {
    s.jan = []; for (const p of s.partes) {
      const D = planta.dentro && planta.dentro[p.c + ',' + p.l], poe = (l, i) => { const w = J.cabeJanela(M, s, p, l, i); if (!w || M.janEm[w.c]) return 0; w.s = s.id; w.lado = l; w.i = i; M.janelas.push(w); M.janEm[w.c] = w; s.jan.push(w); return 1; };
      if (D && D.jan) { for (const k in D.jan) if (D.jan[k] && poe(k[0], +k.slice(1))) M.janelas[M.janelas.length - 1].v = D.jan[k]; continue; } const como = J.como(s.tipo); if (J.SEM_JANELA.test(s.tipo) || como === 'corredor') continue;
      let n = poe('c', 1) + (como === 'banheiro' ? 0 : poe('c', 5)); if (como === 'banheiro') { if (!n) poe('e', 3) || poe('d', 3) || poe('b', 3); continue; } n += poe('e', 2) + poe('d', 4); if (!n || ((p.l + fl) % 3 + 3) % 3 === 1) { poe('b', 1); poe('b', 5); }
    }
  }
};

J.vizinhos = M => i => { const x = i % M.W, r = []; if (x) r.push(i - 1); if (x < M.W - 1) r.push(i + 1); if (i >= M.W) r.push(i - M.W); if (i < M.W * (M.H - 1)) r.push(i + M.W); return r; };

J.campo = (M, de) => { let G = M.pes || (M.pes = {}), g = G[de]; if (!g) { if ((M.nPes = (M.nPes || 0) + 1) > 6e6 / (M.W * M.H)) { G = M.pes = {}; M.nPes = 1; } g = G[de] = J.medir(M, de); } return { d: g.d, veio: g.veio, de }; };
J.mexeu = M => { M.presos = M.cabe = M.enc = M.pes = M.leitos = M.dupla = null; M.nPes = 0; };
J.medir = (M, de) => {
  const n = M.W * M.H, W = M.W, d = new Int16Array(n).fill(-1), veio = new Int16Array(n).fill(-1), fila = new Int16Array(n); let a = 0, b = 0;
  fila[b++] = de; d[de] = 0;
  const L = M.livre; while (a < b) { const k = fila[a++], e = d[k] + 1; let v = k - 1; for (let i = 0; i < 4; i++) { if (v >= 0 && v < n && L[v] && d[v] < 0) { d[v] = e; veio[v] = k; fila[b++] = v; } v = i === 0 ? k + 1 : i === 1 ? k - W : k + W; } }
  return { d, veio, de };
};
J.caminho = (campo, ate) => { const r = []; for (let k = ate; k !== campo.de && k >= 0; k = campo.veio[k]) r.push(k); return r.reverse(); };
J.dist = (M, a, b) => { let X = M.X; if (!X) { const n = M.W * M.H; X = M.X = new Int16Array(n); M.Y = new Int16Array(n); for (let i = 0; i < n; i++) { X[i] = i % M.W; M.Y[i] = i / M.W | 0; } } const Y = M.Y, x = X[a] - X[b], y = Y[a] - Y[b]; return (x < 0 ? -x : x) + (y < 0 ? -y : y); };

J.hora = m => (m.t / 60) % 24;
J.dia = m => (m.t / 1440 | 0) + 1;
J.relogio = t => { const h = (t / 60 | 0) % 24, n = t % 60 | 0; return (h < 10 ? '0' : '') + h + ':' + (n < 10 ? '0' : '') + n; };
J.gente = (m, id) => m.gente[id - 1];
J.sala = (m, p) => m.mapa.salas[m.mapa.salaDe[p.c]] || null;
J.no = (m, p) => { const s = J.sala(m, p); return s ? s.no : ''; };
J.presente = p => p.vivo && !p.fora;
J.vivos = m => m.gente.filter(p => p.vivo && !p.saiu);
J.dormindo = p => !!p.acao && (p.acao.id === 'dormir' || p.acao.id === 'cochilar') && p.acao.fase === 'fazendo';
J.acordado = p => J.presente(p) && !J.dormindo(p);
J.testemunhas = (m, p) => { const s = J.sala(m, p); return m.gente.filter(q => q !== p && q.idade >= 4 && J.acordado(q) && s && J.sala(m, q) && J.sala(m, q).amb === s.amb && J.dist(m.mapa, p.c, q.c) <= 8); };

J.contar = (m, peso, txt, quem) => {
  const ids = (quem || []).map(p => p.id || p), p = ids.length && J.gente(m, ids[0]);
  m.diario.push({ n: ++m.seq, t: m.t, peso, txt, quem: ids, c: p ? p.c : -1 }); if (m.diario.length > 300) { let i = 0; while (i < 220 && m.diario[i].peso > 0) i++; m.diario.splice(i < 220 ? i : 0, 1); }
};
J.nomes = l => { const n = l.map(p => p.nome); return n.length < 2 ? n.join('') : n.slice(0, -1).join(', ') + ' e ' + n[n.length - 1]; };
})(MLS);
