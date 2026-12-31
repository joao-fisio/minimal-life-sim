(function (J) {
'use strict';
const h = (...a) => J.h(...a), B = J.Bandeja = { visao: 'daqui', grupo: '', lugar: '', quantos: 48 }, FORA = { pe: 1, saida: 1, corpo: 1 };
B.simples = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const nomeGrupo = g => J.GRUPOS_PECA.filter(x => x[0] === g)[0][1];

let IND = null, TODAS = null, CASA = null;
const casa = () => { if (CASA) return CASA; CASA = {}; for (const k in J.BLOCOS) { const b = J.BLOCOS[k], vi = {}; for (const l of b.linhas || []) for (const c of l) { const t = b.leg && b.leg[c] || J.LETRA[c]; if (t && J.OBJ[t] && !FORA[t]) vi[t] = 1; } CASA[k] = Object.keys(vi); } return CASA; };
B.todas = () => TODAS || (TODAS = [].concat(...Object.keys(J.BIBLIOTECA).map(a => J.BIBLIOTECA[a].itens)));
const indice = () => { if (IND) return IND; const onde = {}, c = casa(); for (const k in c) for (const t of c[k]) (onde[t] = onde[t] || []).push(J.BLOCOS[k].nome); IND = {}; for (const t of B.todas()) { const o = J.OBJ[t]; IND[t] = { n: B.simples(o.nome), x: ' ' + B.simples([o.nome, nomeGrupo(J.grupoDe(t)), J.serve(t).join(' '), o.acervo ? J.BLOCOS[o.acervo].nome : (onde[t] || []).join(' ')].join(' ')) }; } return IND; };

B.doLugar = k => { const l = J.DO_AMBIENTE[k] || []; return l.concat((casa()[k] || []).filter(t => l.indexOf(t) < 0)); };
B.achar = (txt, aqui, folga) => {
  const q = B.simples(txt.trim()).split(/\s+/).filter(Boolean); if (!q.length) return []; const I = indice(), meu = {}, l = []; for (const t of aqui ? B.doLugar(aqui) : []) meu[t] = 1; const tudo = q.join(' ');
  B.todas().forEach((t, i) => { const e = I[t]; const achou = q.filter(w => e.x.indexOf(w) >= 0).length; if (achou < (folga ? 1 : q.length)) return; const nome = q.filter(w => (' ' + e.n).indexOf(' ' + w) >= 0).length, dentro = q.filter(w => e.n.indexOf(w) >= 0).length; l.push({ t, i, v: (e.n === tudo ? 9 : e.n.indexOf(tudo) === 0 ? 5 : 0) + nome * 2 + dentro + (folga ? achou * 2 : 0) + (meu[t] ? 2.5 : 0) + (J.OBJ[t].acervo ? 0 : .5) }); });
  return l.sort((a, b) => b.v - a.v || a.i - b.i).map(x => x.t);
};
const emGrupos = l => { const g = {}; for (const t of l) { const k = J.grupoDe(t); (g[k] = g[k] || []).push(t); } return J.GRUPOS_PECA.filter(x => g[x[0]]).map(x => ({ nome: x[1], itens: g[x[0]] })); };
const guardadas = k => (J.Ajuste && J.Ajuste.ler(k) || []).filter(t => J.OBJ[t]);
B.secoes = aqui => {
  if (B.visao === 'daqui') return emGrupos(B.doLugar(aqui)); if (B.visao === 'lugar') return emGrupos(B.doLugar(B.lugar || aqui));
  if (B.visao === 'meus') return [{ nome: 'Favoritas', itens: guardadas('favoritas') }, { nome: 'Usadas há pouco', itens: guardadas('recentes') }].filter(s => s.itens.length);
  const meu = {}, l = B.todas().filter(t => J.grupoDe(t) === B.grupo); for (const t of B.doLugar(aqui)) meu[t] = 1;
  const s = [{ nome: 'Daqui', itens: l.filter(t => meu[t]) }, { nome: 'As de sempre', itens: l.filter(t => !meu[t] && !J.OBJ[t].acervo) }]; for (const z in J.PRATELEIRAS) s.push({ nome: z, itens: l.filter(t => !meu[t] && J.OBJ[t].acervo && J.PRATELEIRAS[z].indexOf(J.OBJ[t].acervo) >= 0) }); return s.filter(x => x.itens.length);
};
B.usou = t => { const l = guardadas('recentes').filter(x => x !== t); l.unshift(t); J.Ajuste.por('recentes', l.slice(0, 32)); };
B.favorita = t => guardadas('favoritas').indexOf(t) >= 0;
B.favoritar = t => { const l = guardadas('favoritas'), i = l.indexOf(t); if (i < 0) l.unshift(t); else l.splice(i, 1); J.Ajuste.por('favoritas', l.slice(0, 120)); return i < 0; };
B.lugares = txt => { const q = B.simples(txt.trim()).split(/\s+/).filter(Boolean), l = []; for (const z in J.PRATELEIRAS) for (const k of J.PRATELEIRAS[z]) { const n = B.simples(J.BLOCOS[k].nome), x = n + ' ' + B.simples(z); if (q.every(w => x.indexOf(w) >= 0)) l.push([n.indexOf(q[0]) === 0 ? 0 : 1, k]); } return l.sort((a, b) => a[0] - b[0]).map(x => x[1]); };

const botao = (c, t, comLugar) => { const o = J.OBJ[t]; return h('button', { 'aria-pressed': c.mao === t, onclick: () => c.pegar(t) }, c.figura(t), h('span', {}, o.nome, comLugar && o.acervo && o.acervo !== c.aqui ? h('small', {}, J.BLOCOS[o.acervo].nome) : null)); };
const secoes = (c, l, comLugar) => { let cabe = B.quantos, resta = 0; const e = []; for (const s of l) { const x = s.itens.slice(0, cabe); resta += s.itens.length - x.length; cabe -= x.length; if (!x.length) continue; if (s.nome) e.push(h('h4', { class: 'parte-b' }, s.nome, h('i', {}, '' + s.itens.length))); e.push(h('div', { class: 'pecas' }, ...x.map(t => botao(c, t, comLugar)))); } if (resta) e.push(h('button', { class: 'mais', onclick: () => { B.quantos += 72; c.refaz(); } }, 'Mostrar mais ' + Math.min(72, resta) + ' de ' + resta)); return e; };
const volta = (nome, faz) => h('button', { class: 'volta-i', onclick: () => { B.quantos = 48; faz(); } }, J.icone('caret-left'), h('b', {}, nome)), entra = (c, faz) => () => { B.quantos = 48; faz(); c.refaz(); c.subir && c.subir(); };
const indiceTipos = c => { const n = {}; for (const t of B.todas()) { const g = J.grupoDe(t); (n[g] = n[g] || []).push(t); } const meu = {}; for (const t of B.doLugar(c.aqui)) { const g = J.grupoDe(t); if (!meu[g]) meu[g] = t; } return h('div', { class: 'tipos' }, ...J.GRUPOS_PECA.map(g => h('button', { onclick: entra(c, () => { B.grupo = g[0]; }) }, c.figura(meu[g[0]] || n[g[0]][0]), h('span', {}, g[1], h('small', {}, '' + n[g[0]].length))))); };
const indiceLugares = c => { const e = []; for (const z in J.PRATELEIRAS) e.push(h('h4', { class: 'parte-b' }, z), h('div', { class: 'fichas' }, ...J.PRATELEIRAS[z].map(k => h('button', { 'aria-pressed': k === c.aqui, onclick: entra(c, () => { B.lugar = k; }) }, J.BLOCOS[k].nome)))); return e; };
B.resultado = c => {
  if (c.busca.trim()) { let l = B.achar(c.busca, c.aqui), perto = 0; if (!l.length) { l = B.achar(c.busca, c.aqui, 1).slice(0, 40); perto = l.length; } return l.length ? secoes(c, [{ nome: perto ? 'Nada com tudo isso. O mais parecido' : l.length === 1 ? 'Uma peça' : 'Peças achadas', itens: l }], 1) : [h('p', { class: 'vazia' }, 'Nada com esse nome. Tente pelo uso (dormir, cozinhar, jogar) ou pelo lugar (praia, cinema).')]; }
  const e = []; if (B.visao === 'tipo') { if (!B.grupo) return [indiceTipos(c)]; e.push(volta(nomeGrupo(B.grupo), () => { B.grupo = ''; c.refaz(); })); }
  if (B.visao === 'lugar') { if (!B.lugar) return indiceLugares(c); e.push(volta(J.BLOCOS[B.lugar].nome, () => { B.lugar = ''; c.refaz(); })); }
  if (B.visao === 'daqui' && c.sortear) e.push(h('button', { class: 'mais solto', onclick: c.sortear }, J.icone('dice-five'), 'Pôr quatro coisas daqui, ao acaso'));
  const s = B.secoes(c.aqui); if (!s.length) e.push(h('p', { class: 'vazia' }, 'As peças que você usar aparecem aqui. Para guardar uma favorita, escolha a peça e toque no coração.')); return e.concat(secoes(c, s, B.visao === 'tipo' || B.visao === 'meus'));
};
B.ver = c => {
  const lugar = h('div', { class: 'achados' }), poe = () => J.trocar(lugar, ...B.resultado(c)); c.refaz = poe; poe();
  const abas = J.segmentos('Como procurar', [['daqui', 'Daqui'], ['tipo', 'Por tipo'], ['lugar', 'Por lugar'], ['meus', 'Meus']], c.busca.trim() ? '' : B.visao, v => { B.visao = v; B.grupo = B.lugar = ''; B.quantos = 48; c.busca = ''; c.buscou(''); c.montar(); });
  return [h('input', { type: 'text', class: 'busca', value: c.busca, placeholder: 'Procurar entre ' + B.todas().length + ' objetos', 'aria-label': 'Procurar objeto', oninput: x => { c.busca = x.target.value; c.buscou(c.busca); B.quantos = 48; [].forEach.call(abas.children, (b, i) => b.setAttribute('aria-pressed', !c.busca.trim() && ['daqui', 'tipo', 'lugar', 'meus'][i] === B.visao)); poe(); } }), abas, lugar];
};
B.coracao = (t, refaz) => J.botao('heart', B.favorita(t) ? 'Tirar das favoritas' : 'Guardar nas favoritas', () => { B.favoritar(t); refaz(); }, { cheio: B.favorita(t), 'aria-pressed': B.favorita(t) });
})(MLS);
