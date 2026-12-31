'use strict';
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), { carregar, motor } = require('./carregar.js'), J = carregar();

test('todo bloco sozinho vira sala com chão alcançável', () => {
  for (const tipo in J.BLOCOS) { const M = J.montarMapa({ cols: 1, lins: 1, blocos: [tipo], lados: { 'd0,0': 'saida' } }); assert.strictEqual(M.isoladas.length, 0, tipo); assert.strictEqual(M.saidas.length > 0, true, tipo); assert.strictEqual(M.salas.length, 1, tipo); }
});
test('quaisquer dois blocos lado a lado se ligam por porta e por vão', () => {
  for (const a in J.BLOCOS) for (const b in J.BLOCOS) for (const v of ['porta', 'aberto']) for (const deitado of [true, false]) {
    const M = J.montarMapa(deitado ? { cols: 2, lins: 1, blocos: [a, b], lados: { 'd0,0': v } } : { cols: 1, lins: 2, blocos: [a, b], lados: { 'b0,0': v } }); assert.strictEqual(M.isoladas.join(), '', a + ' ' + b + ' ' + v); }
});
test('sala sem porta é avisada como isolada', () => { assert.strictEqual(J.montarMapa({ cols: 2, lins: 1, blocos: ['sala', 'quarto'], lados: {} }).isoladas.length, 1); });
test('os cenários prontos não têm sala isolada e têm onde comer, beber e ir ao banheiro', () => {
  for (const id in J.CENARIOS) { const M = J.montarMapa(J.CENARIOS[id].planta); assert.strictEqual(M.isoladas.join(), '', id); if (/natureza|recomeco/.test(J.CENARIOS[id].dinamica)) continue; if (J.DINAMICAS[J.CENARIOS[id].dinamica].saida !== 'trancada') assert.ok(M.saidas.length, id); assert.ok(M.objs.some(o => o.cl.indexOf('vaso') >= 0), id); assert.ok(M.objs.some(o => o.cl.indexOf('despensa') >= 0), id); }
});
test('os dados combinam entre si: traços, hábitos, papéis e emoções existem', () => {
  for (let i = 0; i < 300; i++) { const p = J.novaPessoa(Math.random, []); assert.ok(J.PAPEIS[p.papel]); for (const h of p.habitos) assert.ok(J.HABITOS[h]); for (const t of p.temas) assert.ok(J.TEMAS[t]); for (const t in J.TRACOS) assert.ok(p.tr[t] >= 0 && p.tr[t] <= 1); assert.ok(J.descrever(p.tr).length > 3); }
});
test('nenhum arquivo usa recurso que o WebView do Android 5 não entende', () => {
  const raiz = path.join(__dirname, '..', 'jogo'), proibido = [/\?\./, /\?\?/, /[^*/\s]\s\*\*\s/, /\bObject\.(values|entries|fromEntries)\b/, /\bpadStart\b/, /\.flat(Map)?\(/, /catch \{/, /\basync\b/, /\bawait\b/, /\{ \.\.\./, /\.at\(/, /replaceAll/];
  for (const pasta of ['dados', 'motor', 'tela']) for (const f of fs.readdirSync(path.join(raiz, pasta)).filter(f => /\.js$/.test(f))) { const t = fs.readFileSync(path.join(raiz, pasta, f), 'utf8').replace(/\/\/.*$/gm, ''); for (const r of proibido) assert.ok(!r.test(t), f + ' usa ' + r + ': ' + (t.match(r) || [''])[0]); }
  const css = fs.readFileSync(path.join(raiz, 'estilo.css'), 'utf8'); for (const r of [/[^-]gap:/, /\binset:/, /aspect-ratio/, /clamp\(/, /dvh/, /\bmin\(/, /\bmax\(/]) assert.ok(!r.test(css), 'estilo.css usa ' + r);
});
test('a página carrega todos os arquivos, na ordem do motor', () => {
  const raiz = path.join(__dirname, '..', 'jogo'), l = (fs.readFileSync(path.join(raiz, 'index.html'), 'utf8').match(/src="([^"]+\.js)"/g) || []).map(x => x.slice(5, -1)); for (const f of l) assert.ok(fs.existsSync(path.join(raiz, f)), f);
  assert.deepStrictEqual(l.filter(f => /^(dados|motor)/.test(f)), motor);
});

test('o interior do cômodo pode ser redesenhado: paredes, divisórias, lados e variações', () => {
  const linhas = ['V.#.D..', 'V.#.D..', '..#.D..', '.......', '%%%.###', 'W.S...B', 'W.....b'], M = J.montarMapa({ cols: 1, lins: 1, blocos: ['banheiro'], lados: { 'd0,0': 'saida' }, dentro: { '0,0': { linhas, piso: 'deque', pecas: { '2,5': { t: 'sofa', d: 'c' }, '6,5': { t: 'cama', v: { m: 2, c: 6, e: 2 } } } } } }), de = t => M.objs.filter(o => o.t === t);
  assert.strictEqual(de('vaso').length, 2); assert.strictEqual(de('chuveiro').length, 3); assert.strictEqual(de('divisoria').length, 3); assert.strictEqual(de('sofa')[0].d, 'c'); assert.strictEqual(de('cama')[0].v.c, 6); assert.strictEqual(M.salas[0].piso, 'deque'); assert.ok(J.descansoDe(de('cama')[0]) < 1); assert.strictEqual(M.isoladas.length, 0); assert.strictEqual(M.tipo[1 * M.W + 3], J.CASA.PAREDE); assert.strictEqual(M.semAcesso.length, 0);
  const F = J.montarMapa({ cols: 1, lins: 1, blocos: ['banheiro'], lados: {}, dentro: { '0,0': { linhas: ['V#.....', '##.....', '.......', '.......', '.......', '.......', '.......'] } } }); assert.strictEqual(F.semAcesso.join(), 'vaso sanitário');
});
test('uma regra solta de estilo não invade a mesma classe dentro de outra tela', () => {
  const css = fs.readFileSync(path.join(__dirname, '..', 'jogo', 'estilo.css'), 'utf8').replace(/\/\*[^]*?\*\//g, ''), solta = {}, dentro = {}, estado = /^\.(em|cinema|com|marca|reduz|lance|parte|la-)/;
  css.replace(/([^{}]+)\{([^{}]*)\}/g, (z, s, r) => { for (const x of s.split(',').map(y => y.trim())) { const m = x.match(/^\.([a-z][\w-]*)$/i), p = x.split(/[ >]+/); if (m && /(^|;)\s*(width|position|text-align|overflow)\s*:/.test(r)) solta[m[1]] = 1; else if (p.length === 2 && /^\.[a-z][\w-]*$/i.test(p[0]) && /^\.[a-z][\w-]*$/i.test(p[1]) && !estado.test(p[0]) && /(^|;)\s*display\s*:/.test(r)) dentro[p[1].slice(1)] = p[0]; } });
  for (const k in dentro) assert.ok(!solta[k], '.' + k + ' tem regra solta e outra em ' + dentro[k]);
  let geral = '', i = 0; while (i < css.length) { if (css[i] === '@') { let j = css.indexOf('{', i) + 1, n = 1; for (; n; j++) n += css[j] === '{' ? 1 : css[j] === '}' ? -1 : 0; i = j; } else geral += css[i++]; }
  const vezes = {}; geral.replace(/([^{}]+)\{/g, (z, s) => { for (const x of s.split(',').map(y => y.trim())) if (/^\.[a-z][\w-]*$/i.test(x)) { assert.ok(!vezes[x], x + ' é definida duas vezes: são duas coisas com o mesmo nome?'); vezes[x] = 1; } });
});
test('não sobra estilo de tela que não existe mais', () => {
  const pasta = path.join(__dirname, '..', 'jogo'), css = fs.readFileSync(path.join(pasta, 'estilo.css'), 'utf8').replace(/\/\*[^]*?\*\//g, ''), tudo = fs.readdirSync(path.join(pasta, 'tela')).map(f => fs.readFileSync(path.join(pasta, 'tela', f), 'utf8')).join('\n') + fs.readFileSync(path.join(pasta, 'index.html'), 'utf8'), ditas = new Set();
  for (const m of tudo.matchAll(/(['"`])((?:\\.|(?!\1)[^\\\n])*)\1/g)) for (const w of m[2].split(/[^\w-]+/)) ditas.add(w); const sobra = {};
  css.replace(/([^{}]+)\{/g, (z, s) => { for (const m of s.matchAll(/\.([a-zA-Z][\w-]*)/g)) if (!ditas.has(m[1]) && !/^(p-|lg-|la-|p\d)/.test(m[1])) sobra[m[1]] = 1; }); assert.deepEqual(Object.keys(sobra), []);
});
