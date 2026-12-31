(function (J) {
'use strict';
const h = J.h, F = J.Filme, X = J.Ficha, G = i => J.gente(F.m, i), chave = () => 'mls-cam-' + J.App.uni;
const ler = () => { try { return JSON.parse(localStorage.getItem(chave())) || {}; } catch (e) { return {}; } }, guardar = o => { try { localStorage.setItem(chave(), JSON.stringify(o)); } catch (e) {  } };
const comodos = m => { const n = {}, v = {}; for (const s of m.mapa.salas) if (s.cels.length) n[s.tipo] = (n[s.tipo] || 0) + 1; return m.mapa.salas.filter(s => s.cels.length).map(s => { v[s.tipo] = (v[s.tipo] || 0) + 1; return { id: s.id, nome: J.BLOCOS[s.tipo].nome + (n[s.tipo] > 1 ? ' ' + v[s.tipo] : '') }; }); };
const nomeSala = i => (comodos(F.m).find(s => s.id === i) || { nome: 'Cômodo' }).nome, vivos = m => m.gente.filter(p => p.vivo && !p.saiu);
const nomes = l => l.length < 3 ? l.join(' e ') : l.slice(0, 2).join(', ') + ' e mais ' + (l.length - 2);
J.nomeDaCamera = () => { const f = F.foco; if (F.modo === 'comodo') return ['door-open', F.salas.length > 1 ? F.salas.length + ' cômodos' : nomeSala(F.salas[0])]; if (F.modo === 'diretor' && f) return ['video-camera', f.salas ? f.salas.length > 1 ? f.salas.length + ' cômodos' : nomeSala(f.salas[0]) : f.pessoas.length > 1 ? f.pessoas.length + ' pessoas' : (G(f.pessoas[0]) || {}).nome]; if (F.modo === 'pessoa' && F.sel && G(F.sel.ids[0])) return ['eye', G(F.sel.ids[0]).nome]; return null; };
const usar = b => { J.fecharFolha(); X.fechar(); F.filmar(b); const o = ler(); o.base = F.base; if (F.base.foco || F.base.modo === 'comodo') { const k = JSON.stringify(F.base); o.usadas = [F.base].concat((o.usadas || []).filter(x => JSON.stringify(x) !== k)).slice(0, 6); } guardar(o); };
J.filmar = usar;
function sugestoes(m) {
  const v = vivos(m), l = [], tem = {}, poe = (nome, ids) => { ids = ids.filter(i => v.some(p => p.id === i)); const k = ids.slice().sort((a, b) => a - b).join(); if (ids.length < 2 || ids.length === v.length || tem[k]) return; tem[k] = 1; l.push({ nome, ids }); };
  for (const p of v) if (p.par && p.par > p.id && G(p.par)) poe(p.nome + ' e ' + G(p.par).nome, [p.id, p.par]); const resp = {}; for (const p of v) if (p.resp) (resp[p.resp] = resp[p.resp] || [p.resp]).push(p.id); for (const i in resp) { const a = G(+i), t = resp[i].slice(); if (!a) continue; if (a.par && t.indexOf(a.par) < 0) t.push(a.par); poe('Família de ' + a.nome, t); }
  let b = null, bn = 24; for (const p of v) for (const q of v) if (q.id > p.id) { const g = Math.max(p.rel[q.id] ? p.rel[q.id].mag : 0, q.rel[p.id] ? q.rel[p.id].mag : 0); if (g > bn) { bn = g; b = [p.id, q.id]; } } if (b) poe(G(b[0]).nome + ' contra ' + G(b[1]).nome, b);
  (m.grupos || []).forEach((g, i) => poe('Grupo de ' + (G(g.quem[0]) || {}).nome, g.quem)); const j = m.jogo; if (j && !j.acabou) { if (j.alvo) poe('Na berlinda', j.alvo.slice()); if (j.times) j.times.forEach((t, i) => poe('Time ' + (j.cores ? j.cores[i] : i + 1), t.slice())); } poe('Crianças', v.filter(p => p.idade < 13).map(p => p.id)); return l.slice(0, 8);
}
const opcao = (txt, sub, on, f) => h('button', { class: 'opcao', 'aria-pressed': on ? 'true' : 'false', onclick: f }, h('i'), h('div', {}, h('b', {}, txt), h('small', {}, sub)));
const rosto = (p, on, f) => h('button', { class: 'quem', 'aria-pressed': on ? 'true' : 'false', 'aria-label': p.nome, onclick: f }, J.rosto(p), h('span', {}, p.nome));
function escolherGente(um) {
  const m = F.m, v = vivos(m), marca = new Set(um ? F.modo === 'pessoa' && F.sel ? F.sel.ids : [] : F.foco && F.foco.pessoas || []), grade = h('div', { class: 'quens' }), pe = h('div', { class: 'dupla' }), sug = um ? [] : sugestoes(m);
  const pinta = () => { J.trocar(grade, ...v.map(p => rosto(p, marca.has(p.id), () => { if (um) return usar({ modo: 'pessoa', ids: [p.id] }); if (marca.has(p.id)) marca.delete(p.id); else marca.add(p.id); pinta(); }))); if (um) return; J.trocar(pe, J.Montagem.cta('video-camera', marca.size ? 'Filmar ' + J.num(marca.size, 'pessoa', 'pessoas') : 'Escolha alguém', () => { if (marca.size) usar({ modo: 'diretor', foco: { pessoas: [...marca] } }); }, marca.size)); };
  pinta(); J.folha(um ? 'Seguir quem?' : 'Diretor entre quem?', sug.length ? h('div', { class: 'atalhos' }, ...sug.map(s => h('button', { onclick: () => { marca.clear(); s.ids.forEach(i => marca.add(i)); pinta(); } }, s.nome))) : null, grade, um ? null : pe);
}
function escolherSala(parada) {
  const m = F.m, S = comodos(m), marca = new Set(parada ? F.modo === 'comodo' ? F.salas : [] : F.foco && F.foco.salas || []), lista = h('div', { class: 'comodos' }), pe = h('div', { class: 'dupla' });
  const pinta = () => { J.trocar(lista, ...S.map(s => { const g = m.gente.filter(p => J.presente(p) && m.mapa.salaDe[p.c] === s.id); return h('button', { class: 'comodo', 'aria-pressed': marca.has(s.id) ? 'true' : 'false', onclick: () => { if (marca.has(s.id)) marca.delete(s.id); else marca.add(s.id); pinta(); } }, h('b', {}, s.nome), h('small', {}, g.length ? nomes(g.map(p => p.nome)) : 'Vazio agora')); })); J.trocar(pe, J.Montagem.cta(parada ? 'door-open' : 'video-camera', marca.size ? 'Filmar ' + J.num(marca.size, 'cômodo', 'cômodos') : 'Escolha um cômodo', () => { if (marca.size) usar(parada ? { modo: 'comodo', ids: [...marca] } : { modo: 'diretor', foco: { salas: [...marca] } }); }, marca.size)); };
  pinta(); J.folha(parada ? 'Câmera parada onde?' : 'Diretor entre quais cômodos?', lista, pe);
}
const descreve = b => b.modo === 'comodo' ? 'Parada: ' + nomes(b.ids.map(nomeSala)) : b.foco.salas ? nomes(b.foco.salas.map(nomeSala)) : nomes(b.foco.pessoas.map(G).filter(Boolean).map(p => p.nome));
X.camera = () => {
  const f = F.foco, dir = F.modo === 'diretor', o = ler(), atual = JSON.stringify(F.base), usadas = (o.usadas || []).filter(b => JSON.stringify(b) !== atual && (b.foco && (b.foco.salas ? b.foco.salas.every(i => F.m.mapa.salas[i]) : b.foco.pessoas.every(G)) || b.ids && b.ids.every(i => F.m.mapa.salas[i])));
  J.folha('Câmera', usadas.length ? h('div', { class: 'atalhos' }, ...usadas.slice(0, 5).map(b => h('button', { onclick: () => usar(b) }, descreve(b)))) : null,
    opcao('Diretor', 'Escolhe a melhor cena da casa e corta como numa série.', dir && !f, () => usar({ modo: 'diretor' })),
    opcao('Diretor entre pessoas', f && f.pessoas ? 'Agora: ' + descreve({ foco: f }) + '.' : 'Só mostra as cenas de quem você escolher.', dir && !!f && !!f.pessoas, () => escolherGente(0)),
    opcao('Diretor entre cômodos', f && f.salas ? 'Agora: ' + descreve({ foco: f }) + '.' : 'Só mostra o que acontece nos lugares escolhidos.', dir && !!f && !!f.salas, () => escolherSala(0)),
    opcao('Seguir uma pessoa', F.modo === 'pessoa' && F.sel && G(F.sel.ids[0]) ? 'Agora: ' + G(F.sel.ids[0]).nome + '.' : 'A câmera vai aonde ela for.', F.modo === 'pessoa', () => escolherGente(1)),
    opcao('Parada num cômodo', F.modo === 'comodo' ? 'Agora: ' + nomes(F.salas.map(nomeSala)) + '.' : 'Como uma câmera de segurança. Pode juntar vizinhos.', F.modo === 'comodo', () => escolherSala(1)),
    opcao('O lugar inteiro', 'Vista de cima, com todo mundo à vista.', F.modo === 'geral', () => usar({ modo: 'geral' })),
    opcao('Livre', 'Arraste para passear e use dois dedos para aproximar.', F.modo === 'livre', () => usar({ modo: 'livre' })));
};
const abrir = F.abrir; F.abrir = (...a) => { const r = abrir(...a), b = ler().base; if (b && b.modo !== 'livre' && b.modo && F.m && !F.ensaio) F.filmar(b); return r; };
})(MLS);
