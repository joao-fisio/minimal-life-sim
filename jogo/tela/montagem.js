(function (J) {
'use strict';
const h = J.h, $ = id => document.getElementById(id), Mo = J.Montagem = {}, U = J.Universos, copia = o => JSON.parse(JSON.stringify(o));
Mo.topo = (titulo, volta, ...mais) => h('div', { class: 'topo' }, J.botao('caret-left', 'Voltar', () => typeof volta === 'function' ? volta() : J.App.ir(volta)), h('h2', {}, titulo), ...mais);
Mo.rodape = (...b) => h('div', { class: 'barra-pe' }, ...b);
Mo.cta = (icone, txt, faz, forte, at) => h('button', Object.assign({ class: 'cta' + (forte ? ' forte' : ''), onclick: faz }, at), icone ? J.icone(icone, forte) : null, txt);
Mo.recado = t => { J.App.ir(J.App.tela); J.recado(t, 5000); };

Mo.montagem = c => { const a = { nome: c.nome, texto: c.texto || '', grupo: c.grupo || '', planta: copia(J.arrumarFundidas(c.planta)), dinamica: c.dinamica || 'sobrevivencia', din: null, conhecem: c.conhecem || 0, elenco: [], pessoas: c.pessoas || 6, idades: c.idades ? c.idades.slice() : null, jogo: c.jogo ? copia(c.jogo) : null, pets: [], titulo: '' }; a.din = Object.assign({}, J.DINAMICAS[a.dinamica], c.din); (c.pets || []).forEach(e => a.pets.push(J.novoPet(Math.random, e, a.pets.map(b => b.nome)))); return a; };
Mo.escolher = c => { J.App.cfg = Mo.montagem(c); J.Elenco.sortear(); aberta = ''; J.App.ir('regras'); };

const V = Mo.vitrine = { m: null, id: '', cfg: null, cv: null, cena: null, dir: null, cam: { x: 0, y: 0, z: 20, meio: 0, dpr: 1 }, antes: 0, sobra: 0, tempo: 0, roda: 0 };
const MOSTRA = ['republica', 'vila', 'ilha', 'cidadezinha', 'castelo', 'universitarios', 'fazenda', 'circo', 'condominio'];
Mo.sorteia = fora => { const l = MOSTRA.filter(k => J.CENARIOS[k].nome !== fora), a = Mo.montagem(J.CENARIOS[l[Math.random() * l.length | 0]]), era = J.App.cfg; J.App.cfg = a; J.Elenco.sortear(); J.App.cfg = era; return a; };
const AMOSTRA = [[['republica', 'República'], ['universitarios', 'Alojamento'], ['condominio', 'Prédio'], ['vila', 'Vila']], [['ilha', 'Ilha'], ['navio', 'Navio'], ['montanha', 'Montanha'], ['floresta', 'Floresta']], [['mansao', 'Reality'], ['castelo', 'Traidores'], ['chefs', 'Chefs'], ['picadeiroDesafio', 'Olimpíada']], [['marte', 'Marte'], ['estacaoEspacial', 'Espaço'], ['submarino', 'Submarino'], ['basePolar', 'Polo']], [['circo', 'Circo'], ['hospital', 'Hospital'], ['restaurante', 'Restaurante'], ['bombeiros', 'Quartel']]];
let amostras = null, vez = 0, pedido = 0, mundos = {}; const lista5 = () => amostras || (amostras = AMOSTRA.map(l => [Math.random(), l[Math.random() * l.length | 0]]).sort((a, b) => a[0] - b[0]).map(x => x[1]));
function preparar(depois) {
  const x = U.lista()[0], meu = ++pedido; V.m = null; V.cfg = null; V.id = x ? x.id : ''; V.cena = null; V.dir = J.Diretor ? J.Diretor() : null; if (V.cv) V.cv.classList.remove('pronto');
  setTimeout(() => {
    if (J.App.tela !== 'inicio' || meu !== pedido) return;
    try {
      if (x) { V.m = U.abrir(x.id); if (!V.m) { const a = U.montagem(x.id); V.m = a && J.App.nascer(a, x.nome); } if (V.m) V.m.nome = x.nome; } else {
        const id = lista5()[vez][0], c = J.CENARIOS[id], era = J.App.cfg; if (!mundos[id]) { const a = Mo.montagem(c); J.App.cfg = a; try { J.Elenco.sortear(); } finally { J.App.cfg = era; } const m = J.App.nascer(a, c.nome); for (let i = 0; i < 25; i++) J.tique(m); mundos[id] = { a, m }; } V.cfg = mundos[id].a; V.m = mundos[id].m; }
    } catch (e) { V.m = null; }
    if (V.m) { for (const p of V.m.gente) p.humor = J.humor(p); V.corte = 1; } V.desde = V.tempo; depois();
  }, 40);
}
function rodar(t) {
  if (J.App.tela !== 'inicio' || !V.cv) { V.roda = 0; return; } requestAnimationFrame(rodar); if (!V.m || document.hidden || t - V.antes < 31 ) return; const dt = Math.min(.12, (t - V.antes) / 1000), m = V.m; V.antes = t; V.tempo += dt; if (V.outra && V.tempo - V.desde > 15) { V.desde = V.tempo; V.outra(); return; }
  const dpr = Math.min(2, window.devicePixelRatio || 1), w = Math.round(V.cv.clientWidth * dpr), l = Math.round(V.cv.clientHeight * dpr); if (!w) return; if (V.cv.width !== w || V.cv.height !== l) { V.cv.width = w; V.cv.height = l; V.corte = 1; }
  if (!m.fim && !m.salvando) { V.sobra += dt * 1.6; if (V.sobra >= 1) { J.passar(m); V.sobra--; if (m.t % 4 === 0) for (const p of m.gente) p.humor = J.humor(p); } J.pensar(m, 4); }
  if (!V.cena) V.g = V.cv.getContext('2d', { alpha: false }); const D = V.cv.nextSibling, livre = D ? J.lim(D.offsetTop / Math.max(1, V.cv.clientHeight) + .03, .4, .8) : .68;  V.cena = J.Desenho.cenario(m, V.cena); J.pintarHora(J.hora(m)); const c = V.cam, plano = V.dir ? V.dir.plano(m, t, 1) : null, q = J.enquadrar(m, plano, { x: 0, y: l * .02, w, h: l * livre }, dpr, w, V.sobra), k = V.corte || plano && plano.novo ? 1 : 1 - Math.exp(-dt * 2.6); c.dpr = dpr; if (plano) plano.novo = 0; V.corte = 0;
  c.x += (q.x - c.x) * k; c.y += (q.y - c.y) * k; c.z += (q.z - c.z) * k; c.meio += (q.meio - c.meio) * k; J.Desenho.semNomes = 1; J.Desenho.miudo = w < 900 * dpr ? 1 : 0; J.Desenho.quadro(V.g, w, l, m, V.cena, c, Math.min(1, V.sobra), null, V.tempo); J.Desenho.semNomes = J.Desenho.miudo = 0; if (!V.cv.classList.contains('pronto')) V.cv.classList.add('pronto');
}
Mo.parar = () => { V.m = null; V.cena = null; V.cv = null; V.outra = null; mundos = {}; };

const gancho = m => { const l = (m && m.noticias || []).filter(x => x.p > 1); return l.length ? l[l.length - 1].tit : ''; };
function opcoes(x) {
  const a = U.montagem(x.id), refaz = () => { J.fecharFolha(); Mo.inicio(); }, nome = h('input', { type: 'text', maxlength: 40, value: x.nome, 'aria-label': 'Nome do universo' });
  J.folha(x.nome, h('p', { class: 'nota-p' }, U.situacao(x)), J.linhaDeAcao('play', x.fim ? 'Ver como terminou' : x.t ? 'Continuar' : 'Começar', () => { J.fecharFolha(1); J.App.abrir(x.id); }),
    J.linhaDeAcao('pencil-simple', 'Renomear', () => { J.folha('Renomear', nome, h('div', { class: 'dupla' }, Mo.cta('check', 'Salvar nome', () => { U.renomear(x.id, nome.value); refaz(); }, 1))); nome.focus(); }), !x.t && a && J.linhaDeAcao('sliders-horizontal', 'Editar lugar, regras e pessoas', () => { J.fecharFolha(1); J.App.editar(x.id); }),
    a && J.linhaDeAcao('copy', 'Duplicar', () => { if (U.duplicar(x.id)) refaz(); else J.recado(J.App.SEM_ESPACO, 5000); }), !!x.t && a && J.comCerteza('arrow-counter-clockwise', 'Voltar ao primeiro dia', 'Perder a história até aqui?', () => { U.recomecar(x.id); refaz(); }), J.comCerteza('trash', 'Apagar', 'Apagar mesmo?', () => { U.apagar(x.id); refaz(); }));
}
function universo(x) { const a = U.montagem(x.id); return h('div', { class: 'uni' }, h('button', { onclick: () => J.App.abrir(x.id) }, h('div', { class: 'capa' }, a ? J.Cartaz.quando('u' + x.id + a.elenco.length, cv => J.Cartaz.universo(cv, a)) : null, a && h('div', { class: 'elenquinho' }, ...a.elenco.slice(0, 6).map(p => J.rosto(p)))), h('b', {}, x.nome), h('small', {}, U.situacao(x))), J.botao('dots-three-vertical', 'Opções de ' + x.nome, () => opcoes(x))); }
Mo.cartaz = (chave, c, faz, id) => h('button', { class: 'poster', onclick: faz || (() => Mo.escolher(c)) }, J.Cartaz.quando(chave, cv => J.Cartaz.cenario(cv, id || '', c)), h('b', {}, c.nome), c.jogo ? h('span', { class: 'selo' }, J.icone('trophy', 1)) : null);
const poster = id => Mo.cartaz('c' + id, J.CENARIOS[id], null, id);
const PARTES = [['inicio', 'house-simple', 'Início'], ['lugares', 'map-trifold', 'Lugares'], ['guardados', 'bookmark-simple', 'Guardados']]; Mo.aba = 'inicio';
Mo.irPara = k => { Mo.aba = k; Mo.inicio(); $('inicio').scrollTop = 0; };
Mo.voltar = () => { if (Mo.aba === 'inicio') return false; Mo.irPara('inicio'); return true; };
const pe = () => h('nav', { class: 'abas-pe', 'aria-label': 'Partes do app' }, ...PARTES.map(p => h('button', { 'aria-current': Mo.aba === p[0] ? 'page' : null, onclick: () => { if (Mo.aba !== p[0]) Mo.irPara(p[0]); else $('inicio').scrollTop = 0; } }, J.icone(p[1], Mo.aba === p[0]), h('span', {}, p[2]))));
const ajustes = () => J.botao('gear-six', 'Ajustes', () => J.App.ir('ajustes'));
const aoAcaso = () => { const l = Object.keys(J.CENARIOS); return J.CENARIOS[l[Math.random() * l.length | 0]]; };
const surpresa = () => { Mo.montagemSorteada(aoAcaso()); J.App.assistir(); };
Mo.montagemSorteada = c => { J.App.cfg = Mo.montagem(c); J.Elenco.sortear(); aberta = ''; };
const criarReality = () => { Mo.escolher(J.CENARIOS.mansao); aberta = 'jogo'; Mo.regras(); };
const rota = (icone, nome, diz, faz) => h('button', { class: 'rota', onclick: faz }, J.icone(icone), h('div', {}, h('b', {}, nome), h('small', {}, diz)));
function telaInicio(el) {
  const x = U.lista()[0], cena = V.cv = h('canvas', { 'aria-hidden': 'true' }), diz = h('div', { class: 'ini-diz' }), tiras = x ? null : h('div', { class: 'ini-amostra', role: 'group', 'aria-label': 'Exemplos de mundos' });
  const escrever = () => {
    const m = V.m, c = V.cfg, g = x && !x.fim ? gancho(m) : '';
    J.trocar(diz, h('b', {}, x ? x.nome : J.CENARIOS[lista5()[vez][0]].nome), h('p', {}, x ? U.situacao(x) : J.CENARIOS[lista5()[vez][0]].texto || ''), g ? h('p', { class: 'gancho' }, J.icone('newspaper'), g) : null, h('div', { class: 'botoes' }, x ? Mo.cta('play', x.fim ? 'Ver como terminou' : x.t ? 'Continuar' : 'Começar', entrar, 1) : Mo.cta('play', 'Assistir', () => { if (m) entrar(); }, 1), x ? null : Mo.cta('sliders-horizontal', 'Mudar antes', () => { if (!c) return; mundos = {}; J.App.cfg = c; aberta = ''; J.App.ir('regras'); })));
    if (tiras) [].forEach.call(tiras.children, (b, i) => b.setAttribute('aria-pressed', i === vez ? 'true' : 'false'));
  };
  const troca = i => { vez = i; escrever(); preparar(escrever); }; V.outra = x ? null : () => troca((vez + 1) % lista5().length);
  if (tiras) J.trocar(tiras, ...lista5().map((q, i) => h('button', { 'aria-pressed': 'false', onclick: () => { V.outra = null; if (i !== vez) troca(i); } }, J.Cartaz.quando('c' + q[0], cv => J.Cartaz.cenario(cv, q[0], J.CENARIOS[q[0]])), h('span', {}, q[1]))));
  J.trocar(el, h('div', { class: 'ini' + (x ? ' volta' : '') }, h('div', { class: 'ini-topo' }, h('b', {}, 'Minimal Life Sim'), ajustes()), x ? null : h('h1', {}, 'Ponha gente num lugar e veja o que acontece'), x ? null : h('p', { class: 'ini-sub' }, 'Elas sentem, lembram e decidem sozinhas.'),
    h('div', { class: 'ini-bloco' }, h('div', { class: 'ini-cena' }, cena, diz), tiras),
    h('h2', { class: 'ini-outro' }, x ? 'Começar outro mundo' : 'Ou comece do seu jeito'),
    h('div', { class: 'ini-rotas' }, rota('map-trifold', 'Escolher lugar', Object.keys(J.CENARIOS).length + ' já prontos', () => Mo.irPara('lugares')), rota('squares-four', 'Montar o meu', 'Planta e regras', () => J.Construtor.novo()), rota('trophy', 'Criar um reality', 'Provas e votação', criarReality), rota('dice-five', 'Me surpreenda', 'Sorteia e começa', surpresa))), pe());
  escrever(); if (V.m && V.id === (x ? x.id : '')) { V.cena = null; V.corte = 1; } else preparar(escrever); if (!V.roda) { V.roda = 1; requestAnimationFrame(rodar); }
}
let grupo = 'hoje', busca = ''; const semAcento = s => s.normalize ? s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase() : s.toLowerCase();
const deHoje = () => { const d = Math.floor(Date.now() / 86400000), l = Object.keys(J.CENARIOS).map(id => [J.marca(id + d), id]).sort((a, b) => a[0] < b[0] ? -1 : 1).map(z => z[1]), r = [], g = {}; for (const id of l) { const k = J.CENARIOS[id].grupo || 'comum'; if (g[k]) continue; g[k] = 1; r.push(id); if (r.length === 6) break; } return r; };
function telaLugares(el) {
  const ids = Object.keys(J.CENARIOS), mural = h('div', { class: 'mural' }), abas = h('div', { class: 'fila abas', role: 'group', 'aria-label': 'Tema' }), acha = h('input', { type: 'text', value: busca, placeholder: 'Buscar entre ' + ids.length + ' lugares', 'aria-label': 'Buscar um lugar' }), nota = h('p', { class: 'nota-p' });
  const pinta = () => { const q = semAcento(busca.trim()), l = q ? ids.filter(id => { const c = J.CENARIOS[id]; return semAcento(c.nome + ' ' + (c.texto || '') + ' ' + ((J.GRUPOS.filter(g => g[0] === (c.grupo || 'comum'))[0] || [])[1] || '')).indexOf(q) >= 0; }) : grupo === 'hoje' ? deHoje() : ids.filter(id => (J.CENARIOS[id].grupo || 'comum') === grupo);
    J.trocar(abas, ...[['hoje', 'Para hoje']].concat(J.GRUPOS).map(g => h('button', { 'aria-pressed': !q && grupo === g[0], onclick: () => { grupo = g[0]; busca = acha.value = ''; pinta(); } }, g[1]))); J.trocar(mural, ...l.map(poster)); nota.textContent = l.length ? '' : 'Nenhum lugar com esse nome. Você pode montar o seu.'; nota.hidden = !!l.length; const on = abas.querySelector('[aria-pressed=true]'); if (on && on.offsetLeft + on.offsetWidth > abas.scrollLeft + abas.clientWidth) abas.scrollLeft = on.offsetLeft - 40; };
  acha.oninput = () => { busca = acha.value; pinta(); }; pinta();
  J.trocar(el, h('div', { class: 'miolo-p larga folga' }, h('div', { class: 'cab-aba' }, h('h1', {}, 'Lugares'), J.botao('dice-five', 'Sortear um lugar', () => Mo.escolher(aoAcaso())), ajustes()),
    h('div', { class: 'convites' }, h('button', { class: 'convite', onclick: () => J.Construtor.novo() }, J.icone('map-trifold'), h('div', {}, h('b', {}, 'Montar a planta'), h('small', {}, 'Cômodo por cômodo, do seu jeito.')))), h('div', { class: 'busca' }, acha), abas, nota, mural), pe());
}
function telaGuardados(el) { J.trocar(el, h('div', { class: 'miolo-p larga folga' }, h('div', { class: 'cab-aba' }, h('h1', {}, 'Guardados'), ajustes()), ...J.Rascunhos.tela(Mo.inicio, U.lista().map(universo))), pe()); }
Mo.inicio = () => { const el = $('inicio'), rol = el.scrollTop; if (Mo.aba !== 'inicio') V.cv = null; ({ inicio: telaInicio, lugares: telaLugares, guardados: telaGuardados })[Mo.aba](el); if (Mo.aba !== 'inicio') el.scrollTop = rol; };
function entrar() { const m = V.m; mundos = {}; if (V.id) { J.App.abrir(V.id, m); return; } if (!V.cfg || !m) return; const a = V.cfg; J.App.cfg = a; const id = U.criar(a, a.nome); a.uni = id; J.App.uni = id; J.App.ir('filme'); J.Filme.abrir(m); J.Filme.salvar(); }

let aberta = ''; const abre = k => () => { aberta = aberta === k ? '' : k; Mo.regras(); };
const nomeDe = (k, v) => { const o = J.AJUSTES[k].opcoes.filter(x => x[0] === v)[0]; return o ? o[1] : ''; }, TEMPOS = [['', 'Muda sozinho'], ['sol', 'Sempre sol'], ['nublado', 'Sempre nublado'], ['garoa', 'Garoa sem fim'], ['chuva', 'Chuva sem fim'], ['temporal', 'Temporal sem fim'], ['neblina', 'Neblina'], ['vento', 'Ventania'], ['neve', 'Neve'], ['nevasca', 'Nevasca']], EST = [[-1, 'Passa o ano'], [0, 'Verão'], [1, 'Outono'], [2, 'Inverno'], [3, 'Primavera']], CLIMAS = [['', 'O do lugar'], ['cidade', 'Cidade'], ['praia', 'Praia'], ['mata', 'Mata'], ['deserto', 'Deserto'], ['neve', 'Neve']];
const lista = (nome, ops, v, faz) => { const s = h('select', { 'aria-label': nome }, ...ops.map(o => h('option', { value: String(o[0]) }, o[1]))); s.selectedIndex = Math.max(0, ops.map(o => String(o[0])).indexOf(String(v))); s.onchange = () => faz(ops[s.selectedIndex][0]); return J.ajuste(nome, '', s); };
const opcao = (on, nome, texto, faz) => h('button', { class: 'opcao', 'aria-pressed': on ? 'true' : 'false', onclick: faz }, h('i'), h('div', {}, h('b', {}, nome), h('small', {}, texto)));
Mo.opcao = opcao; Mo.lista = lista;
Mo.regras = () => {
  const a = J.App.cfg, el = $('regras'), rol = el.scrollTop, capa = h('canvas', { 'aria-hidden': 'true' }), d = a.din, m = (k, v) => { d[k] = v; Mo.regras(); }; const L = window.innerWidth, A = window.innerHeight, deitado = L > A && (L >= 900 || L >= 560 && A <= 480); try { if (deitado) J.Cartaz.capa(capa, a, L * .44 / A, A > 480 ? .72 : .56); else J.Cartaz.capa(capa, a); } catch (e) {  } const orfas = !J.vincular(a.elenco);
  const din = J.DINAMICAS[a.dinamica], fora = [], climas = Object.keys(J.CLIMAS || {}); if (d.lugar && climas.indexOf(d.lugar) < 0 && !CLIMAS.some(x => x[0] === d.lugar)) CLIMAS.push([d.lugar, J.maiuscula(d.lugar)]); fora.push(lista('Clima', CLIMAS, d.lugar || '', v => { if (v) d.lugar = v; else delete d.lugar; Mo.regras(); }), lista('Estação', EST, d.estacao == null ? -1 : d.estacao, v => { if (v >= 0) d.estacao = v; else delete d.estacao; Mo.regras(); }), lista('Tempo', TEMPOS, d.tempo || '', v => { if (v) d.tempo = v; else delete d.tempo; Mo.regras(); }));
  const diz = [d.lugar && (CLIMAS.filter(x => x[0] === d.lugar)[0] || [])[1], d.estacao >= 0 && EST[d.estacao + 1][1], d.tempo && TEMPOS.filter(x => x[0] === d.tempo)[0][1]].filter(Boolean).join(', ').toLowerCase(), fino = Object.keys(J.AJUSTES).filter(k => nomeDe(k, d[k]) && d[k] !== din[k]);
  const l = [h('div', { class: 'regras-capa' }, h('div', { class: 'capa-g' }, capa, J.botao('caret-left', 'Voltar', () => J.App.ir('inicio'))), h('div', { class: 'titulo-g' }, h('h1', {}, a.nome), a.texto ? h('p', {}, a.texto) : null, h('div', { class: 'botoes' }, Mo.cta('play', 'Assistir', () => { if (orfas) J.App.ir('elenco'); else J.App.assistir(); }, 1), Mo.cta('users-three', 'Ver as pessoas', () => J.App.ir('elenco'))))), h('div', { class: 'regras-ops' }, J.Elenco.quantas(a, Mo.regras),
    h('div', { class: 'gavetas' },
      J.gaveta('film-slate', 'Que história é esta', din.nome, aberta === 'din', abre('din'), ...Object.keys(J.DINAMICAS).map(k => opcao(a.dinamica === k, J.DINAMICAS[k].nome, J.DINAMICAS[k].texto, () => { const clima = { lugar: d.lugar, estacao: d.estacao, tempo: d.tempo }; a.dinamica = k; a.din = Object.assign({}, J.DINAMICAS[k]); for (const c in clima) if (clima[c] != null) a.din[c] = clima[c]; Mo.regras(); }))),
      J.gaveta('trophy', 'Reality e experimento', a.jogo ? J.Reality.resumo(a) : 'Nenhum. Só a vida acontecendo.', aberta === 'jogo', abre('jogo'), ...(aberta === 'jogo' ? J.Reality.montar(a, Mo.regras) : [])),
      J.gaveta('map-trifold', 'Planta', J.num(a.planta.blocos.filter(Boolean).length, 'espaço', 'espaços'), false, () => J.Construtor.editar()),
      J.gaveta('sun', 'Tempo lá fora', diz ? J.maiuscula(diz) : 'Muda sozinho, como sempre foi', aberta === 'fora', abre('fora'), ...fora),
      J.gaveta('paw-print', 'Bichos', a.pets && a.pets.length ? a.pets.map(b => b.nome).join(', ') : 'Nenhum', aberta === 'pets', abre('pets'), ...(aberta === 'pets' ? J.Elenco.bichos(a, Mo.regras) : [])),
      J.gaveta('sliders-horizontal', 'Ajuste fino', fino.length ? fino.map(k => J.AJUSTES[k].nome.toLowerCase() + ': ' + nomeDe(k, d[k]).toLowerCase()).join(', ').replace(/^./, c => c.toUpperCase()) : 'Como a história pede', aberta === 'fino', abre('fino'), ...Object.keys(J.AJUSTES).map(k => J.ajuste(J.AJUSTES[k].nome, '', J.segmentos(J.AJUSTES[k].nome, J.AJUSTES[k].opcoes, d[k], v => m(k, v)))))))];
  J.trocar(el, h('div', { class: 'miolo-p regras-g' }, ...l)); el.scrollTop = rol;
};
Mo.abrirGaveta = k => { aberta = k; };
let deLado = window.innerWidth > window.innerHeight; window.addEventListener('resize', () => { const d = window.innerWidth > window.innerHeight; if (d !== deLado) { deLado = d; if (J.App.tela === 'regras') Mo.regras(); } });
})(MLS);
