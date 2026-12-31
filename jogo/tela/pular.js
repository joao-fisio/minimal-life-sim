(function (J) {
'use strict';
const h = J.h, $ = id => document.getElementById(id), P = J.Pular = {}, F = J.Filme;
const OPS = [[360, '6 horas', 'clock'], [1440, '1 dia', 'sun'], [4320, '3 dias', 'calendar-blank'], [10080, '1 semana', 'calendar-blank'], [0, 'Até algo importante', 'lightning']];
P.abrir = () => { const m = F.m; if (!m || m.fim) return; if (m.salvando) { J.recado('O resgate está chegando. Esse momento não dá para pular.'); return; } J.folha('Pular quanto tempo?', ...OPS.map(o => J.linhaDeAcao(o[2], o[1], () => { J.fecharFolha(1); P.ir(o[0] ? m.t + o[0] : m.t + 20160, { importante: !o[0] }); })), J.linhaDeAcao('hourglass', 'Continuar com o app fechado', () => { J.fecharFolha(1); J.App.ir('ajustes'); }), h('p', { class: 'nota-p', style: 'margin-top:.6rem' }, 'Tudo acontece de verdade nesse tempo, só que sem você ver. No fim, vem o resumo. Se for sair alguém ou começar um resgate, a história para ali.')); };

let vez = 0; P.ir = (ate, op) => {
  op = op || {}; const m = F.m, a = J.retrato(m), t0 = m.t, minha = ++vez, u = h('i'), tit = h('h1', {}, op.titulo || 'Passando o tempo'), sub = h('p', {}, ''), marcha0 = m.jogo && m.jogo.marcha, marcha1 = op.marcha; let ult = 0; F.pulando = 1;
  const parar = () => { vez++; fim('parou'); }; J.Cartela.abrir([tit, sub, h('div', { class: 'andamento' }, u), J.Montagem.cta('pause', 'Parar aqui', ev => { ev.stopPropagation(); parar(); })], 0); $('cartela').onclick = null;
  const fim = porque => { F.pulando = 0; F.salvar(); if (m.fim) { J.Cartela.passar(); J.Ficha.creditos(); return; } for (const p of m.gente) p.humor = J.humor(p); F.velocidade(F.vel || 1); const x = m.salvando ? 'Parou aqui porque o resgate chegou.' : m.jogo && m.jogo.pede ? 'Parou aqui porque falta a sua decisão.' : op.importante && porque === 'parou' ? 'Parou aqui porque aconteceu alguma coisa.' : ''; P.resumo(J.resumir(m, a), x, op); };
  const passo = () => { if (vez !== minha || F.m !== m) { if (F.m !== m) F.pulando = 0; return; } const r = J.avancar(m, ate, 26, op.importante, marcha1 != null && m.jogo ? (marcha1 - marcha0) / (ate - t0) : 0); if (r !== 'segue') { vez++; fim(r); return; } const f = (m.t - t0) / (ate - t0); if (!op.importante) u.style.width = f * 100 + '%'; else u.style.width = (1 - Math.exp(-f * 6)) * 100 + '%'; const agora = Date.now(); if (agora - ult > 160) { ult = agora; tit.textContent = 'Dia ' + J.dia(m); sub.textContent = J.relogio(m.t); J.pintarHora(J.hora(m)); } setTimeout(passo, 0); }; passo();
};

const ICONE = { chegou: 'user-plus', morreu: 'flower', saiu: 'sign-out', voltou: 'door-open', par: 'heart', fim: 'heart-break', bebe: 'baby', sobe: 'trend-up', cai: 'trend-down', lider: 'crown-simple' };
P.resumo = (R, porque, op) => {
  const m = F.m, l = [], sobra = h('button', { class: 'temmais', 'aria-label': 'Ver o resto do resumo' }, h('span', {}, 'Tem mais'), J.icone('caret-down')), rostos = ids => h('div', { class: 'monte' }, ...ids.slice(0, 2).map(i => J.gente(m, i)).filter(Boolean).map(p => J.rosto(p, p.vivo ? '' : 'foi'))), fecha = () => { $('resumo').hidden = true; F.parado = 0; J.Cartela.passar(); }; J.Cartela.passar(); F.parado = 1;
  l.push(h('h2', {}, op && op.fora ? 'Enquanto você esteve fora' : 'O que você não viu'), h('p', {}, 'Passaram ' + R.tempo + '. ' + (R.humor > 5 ? 'O clima melhorou. ' : R.humor < -5 ? 'O clima piorou. ' : '') + (R.brigas ? J.num(R.brigas, 'briga', 'brigas') + ' no período. ' : R.destaques.length ? 'Nenhuma briga. ' : '') + (porque || '')));
  if (R.mudou.length) l.push(h('h3', {}, 'O que mudou'), ...R.mudou.slice(0, 9).map(x => h('div', { class: 'manchete' }, J.icone(ICONE[x.k] || 'info'), h('div', {}, h('b', {}, x.txt)))));
  if (R.destaques.length) { l.push(h('h3', {}, 'Os momentos')); let d0 = -1; for (const d of R.destaques) { const k = (d.t / 1440 | 0) + 1; l.push(h('div', { class: 'nota p' + d.peso }, h('time', {}, (k !== d0 ? 'Dia ' + k + ', ' : '') + J.relogio(d.t)), h('span', {}, d.txt))); d0 = k; } }
  const f = R.frases.filter(x => J.gente(m, x.p)).sort((a, b) => b.txt.length - a.txt.length).slice(0, 3); if (f.length) { l.push(h('h3', {}, 'Frases que ficaram')); for (const x of f) { const p = J.gente(m, x.p); l.push(h('div', { class: 'laco' }, J.rosto(p), h('span', {}, h('b', {}, p.nome), h('small', {}, x.txt)))); } }
  if (!R.mudou.length && !R.destaques.length) l.push(h('p', { class: 'vazia' }, 'Dias comuns: gente comendo, dormindo, conversando e deixando louça na pia.')); if (R.proximo) l.push(h('h3', {}, 'A seguir'), h('p', {}, R.proximo.nome + '.'));
  const rolo = h('div', { class: 'rolo' }, h('div', { class: 'relato' }, ...l)), falta = () => { sobra.hidden = rolo.scrollHeight - rolo.clientHeight - rolo.scrollTop < 24; }; rolo.onscroll = falta; sobra.onclick = () => { const y = rolo.scrollTop + rolo.clientHeight * .8; if (rolo.scrollTo) rolo.scrollTo({ top: y, behavior: J.reduz() ? 'auto' : 'smooth' }); else rolo.scrollTop = y; };
  J.trocar($('resumo'), rolo, h('div', { class: 'pe' }, sobra, J.Montagem.cta('play', 'Continuar assistindo', fecha, 1, { id: 'continuar' }), J.Montagem.cta('fast-forward', 'Pular mais', () => { fecha(); P.abrir(); }))); $('resumo').hidden = false; rolo.scrollTop = 0; falta(); $('continuar').focus({ preventScroll: true }); if (F.m === m) J.contagem($('continuar'), J.lerEm(rolo.textContent, 14000, 70000), fecha, $('resumo'), 1); J.Ficha.chips(1);
};
P.fechar = () => { if ($('resumo').hidden) return false; $('resumo').hidden = true; F.parado = 0; return true; };

const RITMOS = P.RITMOS = [[0, 'Pausa'], [1, 'Tempo real'], [6, '6 vezes'], [24, '1 dia por hora']];
const noRelogio = m => J.temJogo(m) && !m.jogo.acabou && m.jogo.dur.tipo === 'real' && !!m.jogo.real0;
P.ritmo = m => !m || m.fim ? 0 : noRelogio(m) ? J.diasDeJogo(m) * 1440 / (m.jogo.dur.v * 60) : m.fora || 0;
const teto = m => (noRelogio(m) ? 9 : 7) * 1440;
P.fora = (m, x) => {
  const r = P.ritmo(m), passou = x && x.quando ? (Date.now() - x.quando) / 60000 : 0; if (!r || !(passou > 20)) return false;
  const min = Math.round(Math.min(passou * r, teto(m))); if (min < 30) return false; P.ir(m.t + min, { titulo: 'Vendo o que aconteceu', fora: 1, marcha: noRelogio(m) ? Math.min(1, m.jogo.marcha + min / (J.diasDeJogo(m) * 1440)) : null }); return true;
};

let volta = 0; P.voltou = () => { volta++; if (window.Aparelho && window.Aparelho.esquecer) window.Aparelho.esquecer(); };
P.adiantar = atual => {
  const Ap = window.Aparelho; P.voltou(); if (!Ap || !Ap.lembrar || !J.Ajuste.ler('telefone') || !Ap.podeAvisar()) return 0; const minha = volta, saida = Date.now(), ids = (atual ? [atual] : []).concat(J.Universos.lista().map(x => x.id).filter(i => i !== atual)).slice(0, 4), quer = J.Ajuste.ler('avisos'); let n = 0, m = null, id = '', r = 0, t0 = 0, n0 = 0, ult = 0, gasto = 0;
  const canal = new MessageChannel(), segue = () => canal.port2.postMessage(0), proximo = () => { m = null; while (ids.length && !m) { id = ids.shift(); const x = J.Universos.um(id); if (!x || x.fim || !x.t) continue; try { m = J.Universos.abrir(id); } catch (e) { m = null; } r = P.ritmo(m); if (!r) { m = null; continue; } m.nome = x.nome; t0 = m.t; n0 = m.nNot || 0; ult = 0; gasto = 0; } return !!m; };
  canal.port1.onmessage = () => {
    if (volta !== minha || n >= 8 || !m && !proximo()) { canal.port1.close(); m = null; return; } const a = J.agora(), s = J.avancar(m, t0 + teto(m), 45, 0, noRelogio(m) ? 1 / (J.diasDeJogo(m) * 1440) : 0); gasto += J.agora() - a;
    for (const x of m.noticias) { if (x.n <= n0 || x.p < 2 || n >= 8 || !quer[J.grupoDaNoticia(x)]) continue; const min = (x.t - t0) / r; if (min < 21 || min - ult < (x.p > 2 ? 25 : 70)) continue; ult = min; Ap.lembrar(n++, saida + min * 60000, id, x.tit, (x.sub ? x.sub + ' ' : '') + 'Em ' + m.nome + '.'); } n0 = m.nNot || 0;
    if (s !== 'segue' || gasto > 3000) m = null; segue();
  }; segue(); return minha;
};
})(MLS);
