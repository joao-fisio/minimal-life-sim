(function (J) {
'use strict';
const h = J.h, F = J.Filme, X = J.Ficha, B = J.Balao = {}, $ = id => document.getElementById(id), G = i => J.gente(F.m, i), caixa = $('balao'), barra = $('marcando');
let quem = null, marca = null, chave = '', alto = 0, largo = 0, dedo = 0;
const dorme = () => { quem = null; chave = ''; alto = 0; caixa.hidden = true; F.refaz(); }; B.zerar = () => { dorme(); if (marca) larga(); };
B.aberto = () => !!(quem || marca); B.sobre = l => !!quem && quem.t !== 'bicho' && !caixa.hidden && !!l && l.length > 0 && l.every(i => quem.ids.indexOf(i) >= 0);
B.marcando = () => !!marca;
B.espaco = () => !quem || caixa.hidden ? null : window.innerHeight <= 480 ? { lado: largo + 14 } : { topo: alto + 16 };
B.fechar = parado => { if (!quem) return false; dorme(); if (!parado) { F.suave = performance.now() + 1600; F.voltar(); } return true; };
B.abrir = (t, ids) => { if (marca) return; if (quem && quem.t === t && quem.ids.join() === ids.join()) { B.fechar(); return; } quem = { t, ids: ids.slice() }; chave = ''; F.suave = performance.now() + 1600; F.seguir(t, ids.slice()); B.atualizar(1); };
B.tocar = (t, id) => { if (marca) { if (t === 'pessoa') B.alterna(id); return; } if (X.aberta()) { if (t === 'pessoa') X.pessoa(id); else X.bicho(id); return; } B.abrir(t, [id]); };

const URGE = { fome: 1, sede: 1, energia: 1, banheiro: 1, higiene: 1, sossego: 1, lazer: 1, social: 1, afeto: 1, proposito: 1 };
B.estado = (m, p) => {
  const l = []; if (p.ferido) l.push(['first-aid', p.apres === 'a' ? 'machucada' : p.apres === 'b' ? 'machucado' : 'com um ferimento', 3]); if (p.doente) l.push(['first-aid', 'doente', 3]); if (p.gravidez && p.gravidez.soube) l.push(['baby', 'na gravidez', 1]); const e = J.emocaoForte(p); if (e) l.push([{ alegria: 'smiley', raiva: 'smiley-angry', medo: 'smiley-nervous', tristeza: 'smiley-sad', vergonha: 'eye-slash', culpa: 'smiley-sad' }[e] || 'smiley', 'com ' + J.EMOCOES[e].nome, p.emo[e] > 55 ? 2.6 : 1.6]); if (p.estresse > 68) l.push(['lightning', 'no limite do estresse', 2.2]);
  Object.keys(p.nec).filter(n => URGE[n] && p.nec[n].nivel < 34).sort((a, b) => p.nec[a].nivel - p.nec[b].nivel).slice(0, 2).forEach(n => l.push([{ fome: 'fork-knife', sede: 'drop', energia: 'moon', banheiro: 'toilet', higiene: 'drop-half', social: 'chats-circle', afeto: 'heart', lazer: 'game-controller', sossego: 'eye-slash', proposito: 'hand-heart' }[n] || 'info', J.palavra(n, p.nec[n].nivel), 2 - p.nec[n].nivel / 34]));
  if (!l.length) l.push(['smiley', p.humor > 60 ? 'de bem com a vida' : 'sem nada que incomode agora', 0]); return l.sort((a, b) => b[2] - a[2]).slice(0, 3);
};
const selos = l => h('ul', {}, ...l.map(x => h('li', {}, J.icone(x[0], 1), J.maiuscula(x[1]))));
const seguindo = id => F.base && F.base.modo === 'pessoa' && F.base.ids[0] === id;
const botoes = (...l) => h('div', { class: 'acoes' }, ...l.filter(Boolean).map(b => h('button', { class: b[3] ? 'forte' : '', onclick: b[2] }, J.icone(b[0], b[3]), b[1])));
const cabeca = (fig, nome, sub) => h('div', { class: 'quem-b' }, fig, h('div', {}, h('b', {}, nome), h('small', {}, sub)), J.botao('x', 'Fechar', () => B.fechar()));
const mais = f => ['info', 'Saber mais', () => { dorme(); f(); }];
function pessoa(m, id) {
  const p = G(id); if (!p) return null; const vai = p.vivo && !p.saiu, por = vai && p.acao && !p.fora && !p.conversa ? J.explicar(m, p) : '', ja = seguindo(id);
  return [cabeca(J.rosto(p, p.vivo ? '' : 'foi'), p.nome + (p.sobrenome ? ' ' + p.sobrenome : ''), X.idade(p) + (p.idade > 17 ? ', ' + J.PAPEIS[p.papel].nome.toLowerCase() : '') + (J.cargoTxt(m, p) ? '. ' + J.maiuscula(J.cargoTxt(m, p)) : '')), h('p', {}, X.fazendo(m, p).replace(/\.$/, '') + '.' + (por && por.length < 70 ? ' ' : ''), por && por.length < 70 ? h('span', {}, por) : null), vai ? selos(B.estado(m, p)) : null,
    botoes(vai && (ja ? ['eye-slash', 'Parar de seguir', () => { dorme(); J.filmar({ modo: 'diretor' }); }, 1] : ['eye', 'Seguir', () => { dorme(); J.filmar({ modo: 'pessoa', ids: [id] }); J.recado('A câmera agora segue ' + p.nome + '. Para trocar, toque em Câmera.', 3200); }, 1]), mais(() => X.pessoa(id, vai ? 'Agora' : undefined)))];
}
function bicho(m, id) { const b = (m.pets || []).filter(x => x.id === id)[0]; if (!b || !b.vivo || b.sumiu) return null; const c = J.PetsTela.retrato(b); c.className = 'rosto'; return [cabeca(c, b.nome, J.maiuscula(J.especie(b))), h('p', {}, b.fome > 65 ? 'Com fome e avisando.' : b.sede > 65 ? 'Com sede.' : b.sono > 70 ? 'Com sono.' : b.medo > 40 ? 'Com medo.' : b.sujo > 60 ? 'Precisando de um banho.' : b.humor > 70 ? 'De bem com a vida.' : b.humor > 40 ? 'Na sua.' : 'Precisando de atenção.'), botoes(mais(() => X.bicho(id)))]; }
function grupo(m, ids) { const g = ids.map(G).filter(p => p && p.vivo); if (g.length < 2) return null; const c = m.conversas.filter(x => g.every(p => x.quem.indexOf(p.id) >= 0))[0]; return [cabeca(h('div', { class: 'monte' }, ...g.slice(0, 3).map(p => J.rosto(p))), J.nomes(g), c ? 'Na mesma conversa' : 'Costumam ficar juntos'), c && c.temas.length ? h('p', {}, 'Falando sobre ' + c.temas[c.temas.length - 1] + '.') : null, botoes(['video-camera', 'Filmar só o grupo', () => { dorme(); J.filmar({ modo: 'diretor', foco: { pessoas: g.map(p => p.id) } }); }, 1], mais(() => X.grupo(ids)))]; }
B.atualizar = ja => {
  const m = F.m; if (!m) return; if (marca) { const v = marca.filter(i => { const p = G(i); return p && p.vivo && !p.saiu; }); if (v.length !== marca.length) { marca = F.marca = v; if (!v.length) B.desfazer(); else pintar(); } } if (!quem || dedo && !ja) return;
  const l = { pessoa, bicho, grupo }[quem.t](m, quem.t === 'grupo' ? quem.ids : quem.ids[0]); if (!l) { B.fechar(); return; }
  const corpo = h('div', { class: 'dentro-b' }, ...l), k = quem.t + quem.ids + corpo.textContent + (F.base ? F.base.modo : ''); if (k === chave && !ja) return; chave = k; J.trocar(caixa, corpo, h('i', { class: 'bico' })); caixa.hidden = false; largo = caixa.offsetWidth; const a = caixa.offsetHeight; if (Math.abs(a - alto) > 4) { alto = a; F.refaz(); }
};
B.por = (desenhados, dpr) => {
  if (!quem || caixa.hidden) return; const W = window.innerWidth, H = window.innerHeight; let o = null; if (quem.t === 'bicho') o = (desenhados.bichos || []).filter(x => x.b.id === quem.ids[0])[0]; else { const l = desenhados.filter(x => quem.ids.indexOf(x.p.id) >= 0 && !x.fora && x.sx > -900); if (l.length) o = { sx: l.reduce((s, x) => s + x.sx, 0) / l.length, sy: Math.min.apply(null, l.map(x => x.sy)) }; }
  const deitado = H <= 480, teto = (F.teto ? F.teto() : 60) + 8; let x = W / 2, y = teto, bico = 0; if (deitado) { caixa.style.transform = 'translate(' + (W - largo - 10) + 'px,' + Math.min(teto, Math.max(8, H - alto - 60)) + 'px)'; caixa.classList.add('solto'); return; }
  if (o) { x = o.sx / dpr; const acima = o.sy / dpr - 30 - F.cam.z / dpr * .75 - alto; y = Math.max(teto, acima); bico = acima >= teto - 24 ? 1 : 0; } const e = J.lim(x - largo / 2, 10, W - largo - 10); caixa.style.transform = 'translate(' + Math.round(e) + 'px,' + Math.round(y) + 'px)'; caixa.classList.toggle('solto', !bico); caixa.lastChild.style.left = J.lim(x - e, 22, largo - 22) + 'px';
};
for (const e of ['pointerdown']) caixa.addEventListener(e, () => { dedo = 1; }); for (const e of ['pointerup', 'pointercancel']) window.addEventListener(e, () => setTimeout(() => { dedo = 0; }, 80));

B.marcar = id => { if (!F.m || F.m.fim) return; if (marca) { B.alterna(id); return; } if (X.aberta()) X.fechar(); B.fechar(); marca = F.marca = [id]; if (F.vel > 1) F.velocidade(1); $('filme').classList.remove('cinema'); $('filme').classList.add('marcando'); F.refaz(); pintar(); if (navigator.vibrate) try { navigator.vibrate(14); } catch (e) {  } };
B.alterna = id => { const p = G(id); if (!marca || !p || !p.vivo || p.saiu) return; const k = marca.indexOf(id); if (k >= 0) marca.splice(k, 1); else marca.push(id); if (!marca.length) B.desfazer(); else pintar(); };
const larga = () => { marca = F.marca = null; barra.hidden = true; $('filme').classList.remove('marcando'); F.refaz(); };
B.desfazer = () => { if (!marca) return false; larga(); F.suave = performance.now() + 1600; if (F.passeou) F.passeou = 0; F.voltar(); return true; };
function pintar() {
  const n = marca.length, um = n === 1 && G(marca[0]); J.trocar(barra, h('div', { class: 'eleitos' }, ...marca.map(i => { const p = G(i); return h('button', { 'aria-label': 'Tirar ' + p.nome + ' da seleção', onclick: () => B.alterna(i) }, J.rosto(p)); })), h('p', {}, um ? h('b', {}, um.nome) : h('b', {}, n + ' pessoas'), h('span', {}, um ? 'Toque em mais alguém para juntar.' : J.nomes(marca.map(G)))),
    h('div', { class: 'acoes' }, h('button', { onclick: () => B.desfazer() }, J.icone('x'), 'Desfazer'), h('button', { class: 'forte', onclick: () => { const l = marca.slice(); larga(); J.filmar(l.length > 1 ? { modo: 'diretor', foco: { pessoas: l } } : { modo: 'pessoa', ids: l }); J.recado(l.length > 1 ? 'O diretor agora corta só entre essas pessoas.' : 'A câmera agora segue ' + G(l[0]).nome + '.', 3200); } }, J.icone(um ? 'eye' : 'video-camera', 1), um ? 'Seguir' : 'Filmar o grupo'))); barra.hidden = false; X.chips(1);
}
B.segurar = (e, faz) => { let t = 0; e.addEventListener('pointerdown', () => { clearTimeout(t); t = setTimeout(() => { t = 0; e.segurou = 1; faz(); }, 420); }); for (const k of ['pointerup', 'pointercancel', 'pointerleave']) e.addEventListener(k, () => { clearTimeout(t); t = 0; }); e.addEventListener('contextmenu', x => x.preventDefault()); return e; };
})(MLS);
