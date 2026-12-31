'use strict';
const test = require('node:test'), assert = require('node:assert'), { carregar, filme } = require('./carregar.js'), J = carregar();
const viver = (tempo, extra, lugar) => { const m = filme(J, lugar || 'casa', 5, { pessoas: 8, idades: [34, 15, 37, 7, 24, 64, 13, 28], din: Object.assign({ tempo, estacao: tempo === 'frio' ? 2 : 0 }, extra) }); return m; };
const passar = (m, n, ver) => { for (let i = 0; i < n; i++) { J.tique(m); if (ver) for (const p of m.gente) if (p.vivo && !p.fora) ver(p); } };
test('no calor a casa se veste mais leve do que no frio, e no frio alguém vai buscar agasalho', () => {
  const conta = (t, lugar) => { const m = viver(t, null, lugar); let peso = 0, n = 0, frio = 0; passar(m, 1440, p => { if (p.idade < 3 || J.dormindo(p)) return; peso += J.roupaQuente(m, p); n++; if (m.coisas.some(k => k.com === p.id && /cachecol|gorro|casaco|cobertor|manta|poncho|luvasDeLa/.test(k.t))) frio++; }); return { q: peso / n, frio: frio / n }; }, calor = conta('calor'), frio = conta('frio'), serra = conta('frio', 'montanha');
  assert.ok(frio.q > calor.q + .12, 'calor ' + calor.q.toFixed(2) + ', frio ' + frio.q.toFixed(2));  assert.ok(serra.frio > .02 && calor.frio < serra.frio / 8, 'cachecol, manta ou cobertor na serra ' + serra.frio.toFixed(3) + ', no calor ' + calor.frio.toFixed(3));
});
test('menor de idade nunca fica sem camisa nem usa peça de adulto, em nenhum tempo', () => {
  const ruim = []; for (const t of ['calor', 'frio', 'chuva']) { const m = viver(t); passar(m, 1440, p => { if (p.idade >= 18) return; if (p.sem && p.sem.c) ruim.push(p.nome + ' sem camisa, ' + t); if (/^(top|baby|canga)$/.test(p.vis && p.vis.peca) || /^(top|baby|canga)$/.test(p.veste && p.veste.c)) ruim.push(p.nome + ' com peça de adulto'); }); } assert.deepEqual([...new Set(ruim)], []);
});
test('o guarda-roupa sobrevive a salvar e abrir, e a vida continua igual', () => {
  const m = viver('calor'); passar(m, 700); const b = J.carregar(J.serializar ? J.serializar(m) : J.salvar(m)); passar(m, 300); passar(b, 300); assert.deepEqual(m.gente.map(p => JSON.stringify([p.sem, p.veste, p.c])), b.gente.map(p => JSON.stringify([p.sem, p.veste, p.c])));
});
