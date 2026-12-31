const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar.js');
const J = carregar();
const rodar = (cen, semente, dias, muda) => {
  const m = filme(J, cen, semente, muda), v = { sozinhas: 0, vestidas: 0, trocou: {}, lavou: 0, soCima: 0, soBaixo: 0, pano: 0 }; let antes = m.gente.map(p => Object.assign({}, p.veste));
  while (!m.fim && m.t < m.ini + dias * 1440) {
    J.tique(m);
    m.gente.forEach((p, i) => {
      if (!p.vivo) return; const a = p.acao;
      if (p.idade < 6 && a && (a.id === 'trocarRoupa' || a.id === 'lavarRoupa')) v.sozinhas++;
      for (const q of ['c', 'b']) { const x = p.armario[q][p.veste[q]]; assert.ok(x && x.s >= 0 && x.s <= 100, 'peça inválida em ' + p.nome); }
      const c = p.veste.c !== antes[i].c, b = p.veste.b !== antes[i].b; if (c || b) { v.trocou[p.id] = (v.trocou[p.id] || 0) + 1; if (p.idade < 6) v.vestidas++; if (c && !b) v.soCima++; if (b && !c) v.soBaixo++; antes[i] = Object.assign({}, p.veste); }
      assert.strictEqual(p.vis.corRoupa, p.armario.c[p.veste.c].v.corRoupa, 'a roupa na tela não é a que está vestida');
    });
    assert.ok(m.fraldas >= 0 && m.panos.l >= 0 && m.panos.s >= 0 && m.roupas >= 0, 'estoque negativo'); if (m.panos.s) v.pano = 1;
  }
  v.lavou = m.gente.reduce((s, p) => s + (p.feitos.lavouRoupa || 0), 0); return { m, v };
};
const FAMILIA = [34, 1, 36, 4, 9, 15, 68];
test('em casa todo mundo troca de roupa, junta ou em separado, e alguém lava', () => {
  let cima = 0, baixo = 0; for (const s of [2, 9]) { const { m, v } = rodar('casa', s, 4, { idades: FAMILIA, pessoas: 7, din: { saida: 'livre', agua: 0, mortes: 0, resgate: 0, chega: 0 } });
    assert.strictEqual(v.sozinhas, 0); assert.ok(v.vestidas >= 2, 'as crianças pequenas não foram trocadas: ' + v.vestidas); assert.ok(m.gente.filter(p => v.trocou[p.id]).length >= 6, 'pouca gente trocou de roupa'); assert.ok(v.lavou >= 1, 'ninguém lavou roupa'); cima += v.soCima; baixo += v.soBaixo; const l = [].concat(...m.gente.map(p => p.armario.c.concat(p.armario.b))); assert.ok(l.filter(x => x.s > 55).length < l.length * .35, 'a roupa suja tomou conta da casa'); }
  assert.ok(cima > 0 && baixo > 0, 'as peças não são trocadas em separado: ' + cima + ' e ' + baixo);
});
test('no mercado as fraldas acabam e o pano assume', () => {
  let pano = 0; for (const s of [3, 8]) { const { m, v } = rodar('mercado', s, 9, { idades: FAMILIA, pessoas: 7, din: { dias: 3, resgate: 0 } }); assert.strictEqual(v.sozinhas, 0); pano += v.pano || (m.fraldas < 1 ? 1 : 0); } assert.ok(pano > 0, 'as fraldas nunca acabaram');
});
test('salvar e abrir mantém a roupa de cada um', () => { const { m } = rodar('casa', 5, 1, { idades: FAMILIA, pessoas: 7 }), n = J.carregar(J.salvar(m)); assert.deepStrictEqual(JSON.stringify(n.gente.map(p => [p.armario, p.veste, p.vis])), JSON.stringify(m.gente.map(p => [p.armario, p.veste, p.vis]))); J.tique(n); });
