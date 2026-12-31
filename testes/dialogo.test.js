'use strict';
const test = require('node:test'), assert = require('node:assert'), { assistir } = require('./assistir.js'), { carregar, filme } = require('./carregar.js');
const CASOS = [['republica', 4, 700], ['casa', 3, 2000], ['escritorio', 5, 600], ['ilha', 6, 600]];
for (const c of CASOS) test('uma fala de cada vez, com tempo de ler: ' + c[0], () => {
  const r = assistir({ cenario: c[0], semente: c[1], antes: c[2], segundos: 200 }), v = r.vistas; let trocas = 0;
  assert.ok(v.length > 3, c[0] + ': só ' + v.length + ' falas em 200 segundos'); assert.ok(v.length < 65, c[0] + ': ' + v.length + ' falas em 200 segundos é correria');
  for (let i = 1; i < v.length; i++) { const dt = v[i].s - v[i - 1].s; assert.ok(dt >= v[i - 1].ler - .08, c[0] + ': "' + v[i - 1].txt + '" ficou ' + dt.toFixed(1) + 's e precisava de ' + v[i - 1].ler.toFixed(1) + 's'); if (v[i].foco !== v[i - 1].foco) trocas++; }
  for (const x of v) assert.ok(x.ler >= 2 && x.txt.length / x.ler < 17, 'rápido demais: ' + x.txt);
  assert.ok(trocas <= v.length / 2, c[0] + ': o foco pula demais, ' + trocas + ' vezes em ' + v.length + ' falas');
});
test('a conversa em foco chega inteira, na ordem em que foi dita', () => {
  const ditas = {}, r = assistir({ cenario: 'republica', semente: 4, antes: 700, segundos: 200, cada: (J, m) => { for (const f of m.falas) if (f.c) (ditas[f.c] = ditas[f.c] || {})[f.n] = f.txt; } }), por = {}; for (const x of r.vistas) if (x.foco && x.foco !== 'q') (por[x.foco] = por[x.foco] || []).push(x.txt); let inteiras = 0;
  for (const c in por) { const tudo = Object.keys(ditas[c]).map(Number).sort((a, b) => a - b).map(n => ditas[c][n]), i = tudo.indexOf(por[c][0]); assert.deepStrictEqual(por[c], tudo.slice(i, i + por[c].length), 'faltou fala no meio da conversa ' + c); if (por[c].length === tudo.length) inteiras++; }
  assert.ok(inteiras >= Object.keys(por).length / 2, 'só ' + inteiras + ' de ' + Object.keys(por).length + ' conversas foram ouvidas do começo ao fim');
});
test('de longe e acelerado, ninguém precisa ler nada', () => {
  assert.strictEqual(assistir({ cenario: 'republica', semente: 4, antes: 700, segundos: 60, pronto: (J, m, F) => F.seguir('geral') }).vistas.length, 0); assert.strictEqual(assistir({ cenario: 'republica', semente: 4, antes: 700, segundos: 40, pronto: (J, m, F) => F.velocidade(5) }).vistas.length, 0);
});
test('câmera livre acompanha a conversa mais perto do meio da tela', () => {
  const r = assistir({ cenario: 'republica', semente: 4, antes: 700, segundos: 150, pronto: (J, m, F) => { F.modo = 'livre'; }, cada: (J, m, F) => { const c = m.conversas.filter(c => c.tipo !== 'gesto')[0]; if (!c) return; const o = J.Desenho.onde(m, J.gente(m, c.quem[0]), 1); F.cam.x = o.x; F.cam.y = o.y; F.cam.z = 60; } }); assert.ok(r.vistas.filter(v => v.foco).length > 2);
});
test('assistir devagar ou depressa dá na mesma história', () => {
  const a = assistir({ cenario: 'casa', semente: 9, antes: 600, segundos: 60 }), J = carregar(), m = filme(J, 'casa', 9); while (m.t < a.m.t) J.tique(m); assert.strictEqual(JSON.stringify(m.diario.map(d => d.txt)), JSON.stringify(a.m.diario.map(d => d.txt)));
});
