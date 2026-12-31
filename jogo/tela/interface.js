(function (J) {
'use strict';
const $ = id => document.getElementById(id), LIGA = { onclick: 1, oninput: 1, onchange: 1, onfocus: 1, onblur: 1, onkeydown: 1 };
const h = J.h = (tag, at, ...filhos) => { const e = document.createElement(tag); for (const k in at || {}) { if (LIGA[k]) e[k] = at[k]; else if (k === 'cor') e.style.background = at[k]; else if (at[k] != null && at[k] !== false) e.setAttribute(k, at[k]); } for (const f of filhos) if (f != null && f !== false && f !== '') e.appendChild(typeof f === 'object' ? f : document.createTextNode(f)); return e; };
J.trocar = (e, ...filhos) => { while (e.firstChild) e.removeChild(e.firstChild); for (const f of filhos) if (f) e.appendChild(f); };
const NS = 'http://www.w3.org/2000/svg';
J.icone = (nome, cheio) => { const s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path'), d = J.ICONES[nome]; s.setAttribute('viewBox', '0 0 256 256'); s.setAttribute('class', 'ic'); s.setAttribute('aria-hidden', 'true'); if (d) p.setAttribute('d', d[cheio ? 1 : 0]); s.appendChild(p); return s; };
J.botao = (icone, nome, faz, at) => h('button', Object.assign({ class: 'bi', 'aria-label': nome, title: nome, onclick: faz }, at), J.icone(icone, at && at.cheio));

const PADRAO = { segura: 10, bordas: 'ambas', som: 1, volume: 60, vozes: 1, falas: 'balao', leitura: 1, letra: 1, esconde: 1, camera: 'suave', avisos: { casa: 1, amor: 1, briga: 1, vida: 1, quadro: 1 }, telefone: 0, viuAbertura: 0, aberturas: 1, lances: 1, legenda: 'padrao', semparar: 0, noite: 1 };
J.folga = () => [1.4, 1, .72][J.Ajuste.ler('leitura')] || 1;
J.lerEm = (t, min, max) => Math.max(min, Math.min(max, 1800 + t.length * 62)) * J.folga();
if (window.Aparelho && window.Aparelho.letra) { const k = window.Aparelho.letra(); PADRAO.letra = k > 1.45 ? 3 : k > 1.12 ? 2 : k < .92 ? 0 : 1; }
const ERA = { segura: 20, falas: 'legenda', camera: 'serie' }; let guardado = null, escolhido = null;
const ler = () => { if (!guardado) { let x = null; try { x = JSON.parse(localStorage.getItem('mls-ajustes')); } catch (e) { x = null; } escolhido = x || {}; if (!escolhido.feito) { for (const k in ERA) if (escolhido[k] === ERA[k]) delete escolhido[k]; escolhido.feito = 3; } guardado = Object.assign({}, PADRAO, escolhido); guardado.avisos = Object.assign({}, PADRAO.avisos, guardado.avisos); if (!/^(balao|legenda)$/.test(guardado.falas)) guardado.falas = PADRAO.falas; } return guardado; };
J.Ajuste = { ler: k => ler()[k], por: (k, v) => { ler()[k] = escolhido[k] = v; try { localStorage.setItem('mls-ajustes', JSON.stringify(escolhido)); } catch (e) {  } J.Ajuste.valer(); }, valer: () => { document.documentElement.setAttribute('data-letra', ler().letra); const f = document.querySelector('.falas'); if (f) f.className = 'falas lg-' + ler().legenda; } };
J.LEGENDAS = [['padrao', 'Padrão'], ['dvd', 'DVD'], ['fita', 'Fita de vídeo'], ['cinema', 'Cinema'], ['tv', 'TV antiga'], ['gibi', 'Gibi']];

const HORAS = [[0, 169, 164, 240], [4.5, 169, 164, 240], [6.5, 246, 183, 160], [9.5, 159, 214, 232], [15.5, 159, 214, 232], [17.8, 242, 160, 92], [20, 169, 164, 240], [24, 169, 164, 240]]; let corDada = '';
J.corDaHora = hr => { let i = 0; while (i < HORAS.length - 2 && hr >= HORAS[i + 1][0]) i++; const a = HORAS[i], b = HORAS[i + 1], f = Math.max(0, Math.min(1, (hr - a[0]) / (b[0] - a[0] || 1))); return [1, 2, 3].map(k => Math.round(a[k] + (b[k] - a[k]) * f)); };
J.pintarHora = hr => { const c = J.corDaHora(hr).join(','); if (c === corDada) return; corDada = c; document.documentElement.style.setProperty('--hora', 'rgb(' + c + ')'); document.documentElement.style.setProperty('--hora-fraca', 'rgba(' + c + ',.18)'); };

let folha = null, antesDela = null;
J.folha = (titulo, ...filhos) => { J.fecharFolha(1); antesDela = document.activeElement; const caixa = h('div', { class: 'folha', role: 'dialog', 'aria-modal': 'true', 'aria-label': titulo }, h('div', { class: 'cabeca' }, h('h2', {}, titulo), J.botao('x', 'Fechar', () => J.fecharFolha())), h('div', { class: 'corpo' }, ...filhos)); folha = h('div', { class: 'veu', onclick: e => { if (e.target === folha) J.fecharFolha(); } }, caixa); document.body.appendChild(folha); folha.offsetWidth; folha.classList.add('abre'); caixa.querySelector('.bi').focus({ preventScroll: true }); return caixa; };
J.fecharFolha = ja => { if (!folha) return false; const f = folha; folha = null; f.classList.remove('abre'); if (ja) f.parentNode.removeChild(f); else setTimeout(() => f.parentNode && f.parentNode.removeChild(f), 220); if (antesDela && antesDela.focus && document.body.contains(antesDela)) antesDela.focus({ preventScroll: true }); if (J.aoFecharFolha) { const k = J.aoFecharFolha; J.aoFecharFolha = null; k(); } return true; };
J.linhaDeAcao = (icone, txt, faz, at) => h('button', Object.assign({ class: 'fazer', onclick: faz }, at), J.icone(icone), h('span', {}, txt));
J.comCerteza = (icone, txt, pergunta, faz) => { let sim = 0; const b = J.linhaDeAcao(icone, txt, () => { if (sim) { faz(); return; } sim = 1; b.classList.add('perigo'); b.querySelector('span').textContent = pergunta; setTimeout(() => { sim = 0; b.classList.remove('perigo'); b.querySelector('span').textContent = txt; }, 4000); }); return b; };
J.LIMITES = { gente: 40, plantas: [[5, 7, 'Normal'], [7, 10, 'Grande'], [10, 14, 'Enorme']] };
let sumir = 0; J.recado = (txt, dur, acao) => { let e = $('recado'); if (!e) { e = h('div', { id: 'recado', role: 'status' }); document.body.appendChild(e); } J.trocar(e, h('span', {}, txt), acao ? h('button', { onclick: () => { e.classList.remove('abre'); acao[1](); } }, acao[0]) : null); e.classList.toggle('com', !!acao); e.classList.add('abre'); clearTimeout(sumir); sumir = setTimeout(() => e.classList.remove('abre'), dur || 3600); };

J.contagem = (el, ms, faz, volta, para) => {
  const b = h('i', { class: 'conta', 'aria-hidden': 'true' }); let t = 0; el.classList.add('contando'); el.appendChild(b); const fim = () => { clearInterval(k); if (b.parentNode) b.parentNode.removeChild(b); }, mexeu = () => { if (para) fim(); else t = 0; }, k = setInterval(() => { if (!document.body.contains(b) || !b.offsetParent) { fim(); return; } if (document.hidden) return; t += 200; b.style.transform = 'scaleX(' + Math.min(1, t / ms) + ')'; if (t >= ms) { fim(); faz(); } }, 200);
  if (volta) for (const e of ['pointerdown', 'wheel', 'touchmove', 'keydown']) volta.addEventListener(e, mexeu); return fim;
};

J.segmentos = (nome, ops, valor, faz, icones) => h('div', { class: 'seg', role: 'group', 'aria-label': nome }, ...ops.map((o, i) => h('button', { 'aria-pressed': o[0] === valor, onclick: () => faz(o[0]) }, icones && icones[i] ? J.icone(icones[i], o[0] === valor) : null, o[1])));
J.ajuste = (nome, explica, controle) => h('div', { class: 'aj' }, h('div', { class: 'ajn' }, h('b', {}, nome), explica ? h('small', {}, explica) : null), controle);
J.chave = (nome, explica, on, faz) => h('button', { class: 'aj chave', role: 'switch', 'aria-checked': on ? 'true' : 'false', onclick: faz }, h('div', { class: 'ajn' }, h('b', {}, nome), explica ? h('small', {}, explica) : null), h('i', { class: 'botaozinho' }));
J.gaveta = (icone, nome, valor, aberta, faz, ...dentro) => h('div', { class: 'gaveta' + (aberta ? ' aberta' : '') }, h('button', { class: 'puxa', 'aria-expanded': aberta ? 'true' : 'false', onclick: faz }, J.icone(icone), h('span', {}, h('b', {}, nome), h('small', {}, valor)), J.icone('caret-down')), aberta ? h('div', { class: 'miolo' }, ...dentro) : null);
J.passo = (v, a, b, txt, faz) => h('div', { class: 'passo' }, J.botao('minus', 'Menos', () => faz(Math.max(a, v - 1)), { disabled: v <= a ? 'disabled' : null }), h('b', {}, txt(v)), J.botao('plus', 'Mais', () => faz(Math.min(b, v + 1)), { disabled: v >= b ? 'disabled' : null }));
J.maiuscula = t => t.charAt(0).toUpperCase() + t.slice(1);
J.num = (n, um, varios) => n + ' ' + (n === 1 ? um : varios);
J.reduz = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
})(MLS);
