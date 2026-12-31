const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar.js');
const J = carregar({ tela: 1 }), Mo = J.Moveis, info = (n, v, d) => ({ n, v, giro: d || '', d: d || 'f', viz: { c: 0, b: 0, l: 0, r: 0 }, cheio: 1, luz: 1, ceu: 'dia', sala: 'sala' });
const desenho = (t, v, d) => { const l = []; Mo.objeto((c, x, y, w, h) => { assert.ok(typeof c === 'string' && /^(#[0-9a-f]{6}|rgba?\(|hsl)/i.test(c), t + ' cor ' + c); assert.ok([x, y, w, h].every(n => isFinite(n)), t + ' medida'); l.push(c + x + ',' + y + ',' + w + ',' + h); }, t, info(5, v, d)); return l.join('|'); };
const todos = []; for (const a in J.BIBLIOTECA) if (a !== 'acervo')
  for (const id of J.BIBLIOTECA[a].itens) todos.push(id);

test('toda peça tem nome, prateleira única e desenho em todos os lados', () => {
  assert.strictEqual(new Set(todos).size, todos.length); assert.ok(todos.length > 200);
  for (const t of todos) { assert.ok(J.OBJ[t] && J.OBJ[t].nome, t); for (const d of [''].concat(Mo.lados(t))) assert.ok(desenho(t, null, d).split('|').length > 2, t + ' ' + d); }
  const fora = Object.keys(J.OBJ).filter(t => !J.OBJ[t].acervo && todos.indexOf(t) < 0); assert.deepStrictEqual(fora.sort(), ['abrigo', 'bacia', 'corpo', 'fogareiro', 'latrina', 'memorial', 'monte', 'ninho', 'pe', 'saida', 'tumulo'].filter(t => J.OBJ[t]).sort());
});
test('material, cor e estado mudam o desenho de fato', () => {
  let total = 0, poucas = [];
  for (const t of todos) { const s = new Set(); for (let m = 0; m < J.MATERIAIS.length; m += 3) for (let c = 0; c < J.CORES.length; c += 2) for (let e = 0; e < 3; e++) s.add(desenho(t, { m, c, e })); total += s.size; if (s.size < 6) poucas.push(t + ':' + s.size); }
  assert.deepStrictEqual(poucas, []); assert.ok(total > 8000, 'só ' + total);
});
test('nenhuma cor escolhida apaga os detalhes: frutas, fogo e livros ficam como são', () => {
  const cores = (t, v) => new Set(desenho(t, v).split('|').map(x => x.slice(0, 7)));
  assert.ok(cores('macieira', { c: 2 }).has('#e8503a')); assert.ok(cores('lareira', { c: 6 }).has('#ffe39a')); assert.ok(!cores('poltrona', { c: 1 }).has('#4f86a8'));
});
test('toda serventia é procurada por alguma ação', () => {
  const J2 = carregar(), usadas = new Set(), m = filme(J2, 'bairro', 3), p = m.gente[0];
  for (const id in J2.ACOES) for (const e of J2.ACOES[id].etapas) for (const g of m.gente.slice(0, 3).concat(Object.assign({}, p, { idade: 1 }))) { let l = []; try { l = typeof e.em === 'function' ? e.em(m, g) : e.em; } catch (x) { } for (const c of l || []) usadas.add(c); } for (const c in J2.SERVE) usadas.add(c);
  const codigo = require('fs').readdirSync(__dirname + '/../jogo/motor').map(f => require('fs').readFileSync(__dirname + '/../jogo/motor/' + f, 'utf8')).join('\n'), sem = [];
  for (const t in J2.OBJ) for (const c of J2.OBJ[t].classes) if (!usadas.has(c) && codigo.indexOf("'" + c + "'") < 0 && codigo.indexOf('classes.' + c) < 0) sem.push(t + ':' + c);
  assert.deepStrictEqual(sem, []);
});
test('num bairro cheio de coisa, as pessoas usam o que existe sem ninguém mandar', () => {
  const J2 = carregar(), planta = { cols: 4, lins: 3, blocos: ['quarto', 'cozinha', 'banheiro', 'quartoCrianca', 'salaoJogos', 'bar', 'atelie', 'cinema', 'parquinho', 'parque', 'piscina', 'academia'], lados: {} };
  for (let l = 0; l < 3; l++) for (let c = 0; c < 4; c++) { if (c < 3) planta.lados['d' + c + ',' + l] = 'porta'; if (l < 2) planta.lados['b' + c + ',' + l] = 'porta'; } planta.lados['d3,1'] = 'saida';
  const fez = {};
  for (const semente of [7, 8]) {
    const m = filme(J2, 'bairro', semente, { planta, pessoas: 9, idades: [34, 41, 8, 5, 1, 67, 22, 25, 16] }); m.gente[6].gostos.tocar = 1.9;
    for (let t = 0; t < 1440 * 3; t++) { J2.tique(m); for (const p of m.gente) if (p.acao && p.acao.fase === 'fazendo') fez[p.acao.id] = 1; }
  }
  const novas = ['brincarNo', 'jogarJunto', 'exercitar', 'criar', 'nadar', 'apreciar', 'arrumarSe', 'ouvirMusica', 'assistir', 'tocar']; const faltou = novas.filter(a => !fez[a]); assert.ok(faltou.length === 0, 'ninguém fez: ' + faltou.join());
});
test('qualquer peça gira de 90 em 90 graus e cada lado tem a sua aparência', () => {
  const grade = (t, d) => { const m = {}; Mo.objeto((c, x, y, w, h) => { for (let j = Math.round(y); j < Math.round(y + h); j++) for (let i = Math.round(x); i < Math.round(x + w); i++) m[i + ',' + j] = c; }, t, info(5, null, d)); return m; };
  const igual = (a, b) => { const s = Object.assign({}, a, b); for (const k in s) if (a[k] !== b[k]) return false; return true; }, iguais = [];
  assert.deepStrictEqual(Mo.lados('cama').join(''), 'flce');
  for (const t in J.OBJ) { if (t === 'pe' || t === 'saida' || t === 'corpo' || !Mo.OBJ[t] || J.OBJ[t].acervo) continue; const g = Mo.lados(t).map(d => grade(t, d)); for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) if (igual(g[a], g[b])) iguais.push(t + ' ' + a + b); }
  assert.strictEqual(iguais.join(), '');
});
