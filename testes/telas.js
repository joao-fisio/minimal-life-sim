'use strict';
const { assistir } = require('./assistir.js'), TODOS = { briga: 1, amor: 1, quadro: 1, vida: 1, casa: 1 };
exports.medir = op => {
  const vis = { cima: null, baixo: null, fala: null }, trechos = [], r = { cima: 0, baixo: 0, juntos: 0, mesmos: 0, comFala: 0, eco: 0, exemplos: [] }; let el = null, J0 = null;
  const nomes = (m, t) => m.gente.filter(p => t.indexOf(p.nome) >= 0).map(p => p.id), comum = (a, b) => a.filter(x => b.indexOf(x) >= 0), lido = e => typeof e === 'string' ? e : !e ? '' : (e.filhos || []).map(lido).filter(Boolean).join(' / ');
  const z = assistir(Object.assign({}, op, { plantao: 1, ajustes: Object.assign({ avisos: TODOS, falas: 'legenda' }, op.ajustes), pronto: (J, m, F) => {
    J0 = J; J.lerEm = J.lerEm || ((t, min, max) => Math.max(min, Math.min(max, 1800 + t.length * 62))); const e = J.ctx.document.getElementById('plantao'), f = J.ctx.document.getElementById('falas'), d = J.ctx.document.getElementById('dialogo'); let aberto = false; e.classList.add = () => { aberto = true; }; e.classList.remove = () => { aberto = false; }; const linhas = []; f.appendChild = c => { c.parentNode = f; linhas.push(c); return c; }; f.removeChild = c => { const i = linhas.indexOf(c); if (i >= 0) linhas.splice(i, 1); c.parentNode = null; };
    el = { cima: () => aberto ? lido(e).trim() : '', baixo: () => linhas.map(lido).join(' ').trim(), fala: () => J.Dialogo.atual ? J.Dialogo.atual.p + '|' + J.Dialogo.atual.txt : '', d }; if (op.pronto) op.pronto(J, m, F);
  }, cada: (J, m, F, t) => {
    for (const k of ['cima', 'baixo', 'fala']) { const x = el[k](), v = vis[k]; if (v && v.txt === x) { v.ate = t; continue; } vis[k] = null; if (!x) continue; const y = vis[k] = { k, txt: x, ini: t, ate: t, quem: k === 'fala' ? (J.Dialogo.foco && J.Dialogo.foco !== 'q' ? (m.conversas.find(c => c.id === J.Dialogo.foco) || { quem: [+x.split('|')[0]] }).quem : [+x.split('|')[0]]) : nomes(m, x) }; trechos.push(y); r[k] = (r[k] || 0) + 1; }
  } }));
  const T = trechos, C = T.filter(x => x.k === 'cima'), B = T.filter(x => x.k === 'baixo'), D = T.filter(x => x.k === 'fala');
  for (const c of C) { for (const b of B) { const junto = b.ini < c.ate && c.ini < b.ate, q = comum(c.quem, b.quem).length; if (junto) r.juntos++; if (junto && q) r.mesmos++; else if (q && q >= Math.min(2, c.quem.length) && Math.abs(b.ini - c.ini) < 45000) r.eco++; else continue; if (q) r.exemplos.push((junto ? 'JUNTO ' : 'ECO ') + c.txt + '  ||  ' + b.txt); } if (D.some(d => d.ini < c.ate && c.ini < d.ate && comum(d.quem, c.quem).length > 1)) { r.comFala++; r.exemplos.push('FALA ' + c.txt + '  ||  ' + D.filter(d => d.ini < c.ate && c.ini < d.ate).map(d => d.txt)[0]); } }
  r.fala = D.length; r.z = z; return r;
};
const MUNDOS = [['republica', 4, 700], ['casa', 3, 2000], ['ilha', 6, 600], ['casa', 8, 900], ['escritorio', 5, 600], ['mercado', 2, 800]], CAMPOS = ['cima', 'baixo', 'juntos', 'mesmos', 'comFala', 'eco'];
if (require.main === module) {
  if (process.argv[2] === 'um') { const c = MUNDOS[process.argv[3]], r = exports.medir({ cenario: c[0], semente: c[1], antes: c[2], segundos: 420 }); process.stdout.write(JSON.stringify({ n: CAMPOS.map(k => r[k]), ex: r.exemplos.slice(0, 7) })); }
  else { const { execFile } = require('node:child_process'), S = CAMPOS.map(() => 0); Promise.all(MUNDOS.map((c, i) => new Promise(ok => execFile(process.execPath, [__filename, 'um', i], (e, o, x) => { if (e) { console.log(c[0], x.slice(-400)); return ok(); } const r = JSON.parse(o); r.n.forEach((v, k) => { S[k] += v; }); console.log(c[0].padEnd(12), CAMPOS.map((k, j) => k + ' ' + r.n[j]).join('  ')); console.log(r.ex.map(y => '   ' + y).join('\n')); ok(); })))).then(() => console.log('soma'.padEnd(12), CAMPOS.map((k, j) => k + ' ' + S[j]).join('  '))); }
}
