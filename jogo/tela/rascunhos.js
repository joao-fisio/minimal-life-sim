(function (J) {
'use strict';
const h = J.h, R = J.Rascunhos = {}, copia = o => JSON.parse(JSON.stringify(o));
const ler = k => { try { const l = JSON.parse(localStorage.getItem(k) || '[]'); return Array.isArray(l) ? l.filter(Boolean) : []; } catch (e) { return []; } };
const por = (k, l) => { try { localStorage.setItem(k, JSON.stringify(l)); return true; } catch (e) { J.recado(J.App.SEM_ESPACO, 6000); return false; } };
const caixa = k => {
  const novo = l => { let id = Date.now().toString(36); while (l.some(x => x.id === id)) id += 'a'; return id; }, C = {
    lista: () => { const l = ler(k); let falta = 0; for (const x of l) if (!x.id) { x.id = novo(l); x.quando = x.quando || 0; falta = 1; } if (falta) por(k, l); return l.sort((a, b) => (b.quando || 0) - (a.quando || 0)); },
    um: id => C.lista().filter(x => x.id === id)[0] || null,
    guardar: o => { const l = C.lista(), v = o.id && l.filter(x => x.id === o.id)[0], x = Object.assign(v || { id: novo(l) }, copia(o), { quando: Date.now() }); x.id = v ? v.id : x.id || novo(l); if (!v) l.push(x); return por(k, l) ? x.id : ''; },
    apagar: id => por(k, C.lista().filter(x => x.id !== id)), renomear: (id, nome) => { const x = C.um(id); if (x && nome.trim()) C.guardar({ id, nome: nome.trim() }); },
    duplicar: id => { const x = C.um(id); if (!x) return ''; const o = copia(x), raiz = x.nome.replace(/ \d+$/, ''), usados = C.lista().map(y => y.nome); let n = 2; while (usados.indexOf(raiz + ' ' + n) >= 0) n++; delete o.id; o.nome = raiz + ' ' + n; return C.guardar(o); } }; return C;
};
const Pl = R.plantas = caixa('mls-cenarios'), Pe = R.pessoas = caixa('mls-pessoas'), El = R.elencos = caixa('mls-elencos');
R.quantos = () => Pl.lista().length + Pe.lista().length + El.lista().length;

const solta = e => { const x = copia(e); delete x.uid; delete x.resp; delete x.laco; return x; };
R.guardarPessoa = p => Pe.guardar({ id: p.modelo || undefined, nome: p.nome + (p.sobrenome ? ' ' + p.sobrenome : ''), e: solta(Object.assign({}, p.e, { nome: p.nome, sobrenome: p.sobrenome })) });
R.pessoa = x => { const p = J.montarPessoa(solta(x.e)); p.modelo = x.id; return p; };
R.guardarElenco = (a, nome) => El.guardar({ nome, conhecem: a.conhecem, es: a.elenco.map(p => Object.assign({}, p.e, { nome: p.nome, sobrenome: p.sobrenome, uid: p.uid, resp: p.resp, laco: p.laco })), pets: a.pets || [] });
R.trazerElenco = (a, x) => { a.elenco = x.es.map(e => J.montarPessoa(copia(e))); a.pets = copia(x.pets || []); a.conhecem = x.conhecem || 0; J.vincular(a.elenco); };

const nomear = (titulo, valor, faz) => { const c = h('input', { type: 'text', maxlength: 32, value: valor, 'aria-label': 'Nome' }), ok = () => { J.fecharFolha(); faz(c.value.replace(/\s+/g, ' ').trim() || valor); }; c.addEventListener('keydown', e => { if (e.key === 'Enter') ok(); }); J.folha(titulo, c, h('div', { class: 'dupla' }, J.Montagem.cta('check', 'Salvar', ok, 1))); c.focus(); c.select(); }; R.nomear = nomear;
const quando = t => { if (!t) return ''; const d = Math.floor((Date.now() - t) / 60000); return d < 2 ? 'agora há pouco' : d < 60 ? 'há ' + d + ' min' : d < 1440 ? 'há ' + J.num(Math.round(d / 60), 'hora', 'horas') : d < 43200 ? 'há ' + J.num(Math.round(d / 1440), 'dia', 'dias') : 'há mais de um mês'; };
const menu = (C, x, refaz, primeiro) => J.folha(x.nome, h('p', { class: 'nota-p' }, 'Mexido ' + (quando(x.quando) || 'há um tempo') + '.'), ...primeiro, J.linhaDeAcao('pencil-simple', 'Renomear', () => nomear('Renomear', x.nome, v => { C.renomear(x.id, v); refaz(); })), J.linhaDeAcao('copy', 'Duplicar', () => { J.fecharFolha(); C.duplicar(x.id); refaz(); }), J.comCerteza('trash', 'Apagar', 'Apagar mesmo?', () => { J.fecharFolha(); C.apagar(x.id); refaz(); }));
const feito = f => () => { J.fecharFolha(1); f(); }, espacos = c => J.num(c.planta.blocos.filter(Boolean).length, 'espaço', 'espaços');
R.editarPessoa = id => { const x = Pe.um(id); if (!x) return; const p = R.pessoa(x); J.App.cfg = { modelo: id, elenco: [p], pets: [], din: {}, idades: null, conhecem: 0 }; J.Elenco.abrir(0); J.App.ir('elenco'); };
R.novaPessoa = () => { const p = J.novaPessoa(Math.random, [], { idade: 18 + Math.random() * 40 | 0 }), id = R.guardarPessoa(p); if (id) R.editarPessoa(id); };
const vazio = (t, b) => h('div', { class: 'vazio' }, h('p', {}, t), b);
R.tela = (refaz, universos) => {
  const pl = Pl.lista(), pe = Pe.lista(), el = El.lista(), M = J.Montagem, l = [], parte = (tit, n, acao, ...f) => l.push(h('section', { class: 'parte' }, h('div', { class: 'parte-t' }, h('h2', {}, tit, n ? h('small', {}, String(n)) : null), acao), ...f));
  parte('Universos', universos.length, null, universos.length ? h('div', { class: 'mural largo' }, ...universos) : vazio('Nenhum universo começado. Tudo o que você assistir ou guardar fica aqui.', M.cta('map-trifold', 'Escolher um lugar', () => M.irPara('lugares'))));
  parte('Plantas', pl.length, J.botao('plus', 'Montar uma planta', () => J.Construtor.novo()), pl.length ? h('div', { class: 'mural' }, ...pl.map(c => { const x = M.cartaz('m' + c.id + (c.quando || 0), c, () => menu(Pl, c, refaz, [J.linhaDeAcao('play', 'Usar este lugar', feito(() => M.escolher(c))), J.linhaDeAcao('map-trifold', 'Continuar editando', feito(() => J.Construtor.abrir(c.id)))])); x.appendChild(h('small', {}, espacos(c))); return x; })) : vazio('Uma planta em obra se guarda sozinha. Dá para sair no meio e voltar quando quiser.', M.cta('plus', 'Montar uma planta', () => J.Construtor.novo())));
  parte('Pessoas', pe.length, J.botao('user-plus', 'Criar uma pessoa', R.novaPessoa), pe.length ? h('div', { class: 'quens' }, ...pe.map(x => { const p = R.pessoa(x); return h('button', { class: 'quem', onclick: () => menu(Pe, x, refaz, [J.linhaDeAcao('sliders-horizontal', 'Editar', feito(() => R.editarPessoa(x.id)))]) }, J.rosto(p), h('span', {}, x.nome)); })) : vazio('Crie alguém com calma e use em quantos universos quiser. Ao montar um elenco, também dá para guardar cada pessoa.', M.cta('user-plus', 'Criar uma pessoa', R.novaPessoa)));
  if (el.length) parte('Elencos', el.length, null, ...el.map(x => h('button', { class: 'laco elenco-g', onclick: () => menu(El, x, refaz, []) }, h('div', { class: 'monte' }, ...x.es.slice(0, 4).map(e => J.rosto(J.montarPessoa(copia(e))))), h('span', {}, h('b', {}, x.nome), h('small', {}, J.num(x.es.length, 'pessoa', 'pessoas') + (x.pets && x.pets.length ? ' e ' + J.num(x.pets.length, 'bicho', 'bichos') : ''))))));
  return l;
};
})(MLS);
