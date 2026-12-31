const { test } = require('node:test'), assert = require('node:assert/strict'), { carregar, filme } = require('./carregar.js');
const J = carregar();
const adultos = n => Array.from({ length: n }, (_, i) => 21 + (i * 7) % 40);
const casa = (jogo, sem = 7, n = 7, op = {}) => filme(J, 'casa', sem, Object.assign({ pessoas: n, idades: adultos(n), din: J.DINAMICAS.confinamento, jogo }, op));
const viver = (m, ate, cada) => { while (!m.fim && m.t < ate) { J.tique(m); if (cada) cada(m); } return m; };

test('quando você decide, o jogo espera e cumpre a sua escolha', () => {
  let pediu = 0, certos = 0; const m = casa({ formato: 'casa', r: { quem: 'voce', falso: 0 }, dur: { tipo: 'dias', v: 5 } }, 5, 8);
  viver(m, 9 * 1440, m => {
    const j = m.jogo; if (!j || !j.pede) return; const alvo = j.pede.op[j.pede.op.length - 1], k = j.pede.k, fora = j.fora.length; for (let i = 0; i < 30; i++) J.tique(m); assert.ok(m.jogo.pede, 'não esperou a decisão'); assert.equal(m.jogo.fora.length, fora);
    pediu++; J.escolherNoJogo(m, alvo); for (let i = 0; i < 90 && !m.fim && m.jogo.fora.length === fora; i++) J.tique(m); if (m.jogo.fora.length > fora && m.jogo.fora[fora].i === alvo) certos++; else if (m.fim) certos++; else console.log('escolha não cumprida', k, alvo, m.jogo.fora);
  });
  assert.ok(pediu >= 2, 'pediu só ' + pediu); assert.equal(certos, pediu);
});

test('duração em tempo real segue o relógio de fora', () => {
  const m = casa({ formato: 'casa', dur: { tipo: 'real', v: 2 } }, 9, 8); assert.equal(m.jogo.dur.tipo, 'real'); const D = J.diasDeJogo(m) * 1440;
  m.jogo.marcha = 0; viver(m, m.t + 2 * 1440); assert.ok(!m.jogo.acabou && !m.fim, 'acabou sem o tempo passar');
  for (let i = 0; i < D * 1.6 && !m.fim && !m.jogo.acabou; i++) { m.jogo.marcha = Math.min(1, i / D); J.tique(m); if (m.jogo.pede) J.escolherNoJogo(m, m.jogo.pede.op[0]); }
  assert.ok(m.fim || m.jogo.acabou, 'o tempo de fora acabou e o jogo não');
});

test('salvar no meio de cada tipo de quadro e continuar dá no mesmo', () => {
  const m = casa({ formato: 'casa', dur: { tipo: 'dias', v: 5 } }, 21, 8), feitos = {}; let n = 0;
  while (!m.fim && m.t < 7 * 1440) {
    J.tique(m); const q = m.quadro; if (!q || feitos[q.k] || q.passo < 1) continue; feitos[q.k] = 1; n++;
    const a = J.carregar(J.salvar(m)), b = J.carregar(J.salvar(m)); for (let i = 0; i < 400; i++) { J.tique(a); J.tique(b); }
    assert.equal(J.salvar(a), J.salvar(b), 'divergiu depois de salvar no quadro ' + q.k); assert.ok(!a.quadro || a.quadro.t0 !== q.t0, 'o quadro ' + q.k + ' travou');
  }
  assert.ok(n >= 5, 'só ' + n + ' quadros');
});

test('quadro avulso funciona em qualquer universo e não deixa rastro', () => {
  let abriu = 0; for (const k of ['prova', 'festa', 'discordia', 'confes']) {
    const m = filme(J, 'republica', 31, { pessoas: 6, idades: adultos(6) }); viver(m, 540 + 180); if (!J.quadroAvulso(m, k)) continue; abriu++; assert.ok(m.quadro); assert.equal(J.temJogo(m), false);
    viver(m, m.t + 400); assert.equal(m.quadro, null, k + ' não fechou'); assert.equal(m.jogo, null, k + ' deixou regra de jogo para trás'); assert.ok(m.gente.every(p => p.vivo || p.fora == null)); viver(m, m.t + 1440);
  }
  assert.ok(abriu >= 3, 'só abriu ' + abriu);
});

test('criança na casa não vota, não é votada e não entra em par', () => {
  for (const fmt of ['casa', 'casais', 'tribos']) {
    const m = filme(J, 'casa', 41, { pessoas: 8, idades: [35, 34, 9, 14, 28, 45, 30, 26], din: J.DINAMICAS.confinamento, conhecem: 2, jogo: { formato: fmt, dur: { tipo: 'dias', v: 4 } } }), menor = {}; for (const p of m.gente) if (p.idade < 18) menor[p.id] = 1;
    viver(m, 6 * 1440, m => { const j = m.jogo; if (j && j.pede) J.escolherNoJogo(m, j.pede.op[0]); if (!j) return; for (const p of J.participantes(m)) assert.ok(!menor[p.id], fmt + ': menor participando'); for (const x of j.fora) assert.ok(!menor[x.i], fmt + ': menor eliminado'); for (const x of j.pares || []) for (const i of x) assert.ok(!menor[i], fmt + ': menor em par'); });
  }
});

test('entre desconhecidos só adulto se inscreve; família leva quem tem', () => {
  for (let i = 0; i < 400; i++) { const v = J.idadeInscrita({ jogo: { formato: 'casa' }, conhecem: i % 2 }, Math.random); assert.ok(v >= 19 && v <= 70 && v % 1 === 0, String(v)); }
  assert.equal(J.idadeInscrita({ jogo: { formato: 'casa' }, conhecem: 2 }, Math.random), null); assert.equal(J.idadeInscrita({ jogo: null, conhecem: 0 }, Math.random), null);
});

test('no ritmo calmo, um acontecimento por dia; e todo voto diz o nome e o motivo', () => {
  const m = casa({ formato: 'casa' }, 13, 9), dias = {}; let ult = '', votos = 0, ruins = [], lido = 0;
  viver(m, 13 * 1440, m => {
    const q = m.quadro, k = q ? q.t0 : ''; if (k && k !== ult && q.k !== 'volta') { const d = m.t / 1440 | 0; dias[d] = (dias[d] || 0) + 1; } ult = k || ult;
    for (const f of m.falas) if (f.n > lido) { lido = f.n; if (q && /^(indica|conselho)$/.test(q.k) && q.vez === f.p) { votos++; if (/alguém\b|:\.|\.\.(?!\.)|\{|undefined/i.test(f.txt) || !m.gente.some(p => f.txt.indexOf(p.nome) >= 0)) ruins.push(f.txt); } }
  });
  const l = Object.keys(dias).map(d => dias[d]); assert.ok(Math.max(...l) <= 2, 'dia cheio demais: ' + JSON.stringify(dias)); assert.ok(l.reduce((a, b) => a + b, 0) / 13 <= 1.2, 'muita coisa: ' + JSON.stringify(dias));
  assert.ok(votos > 6, 'só ' + votos + ' votos'); assert.deepEqual(ruins, []);
});
