(function (J) {
'use strict';
const hora = m => J.hora(m), livre = m => m.din.saida === 'livre', perigo = m => m.din.saida !== 'livre' && !!m.din.mortes, falta = m => !livre(m) && !m.din.chega;
const solto = l => { l.solto = 1; return l; }, SENTAR = solto(['mesa', 'sofa', 'assento', 'aqui']);
J.SENTAR = SENTAR;
const alguem = (m, id, menos) => m.gente.some(q => q !== menos && q.vivo && q.acao && q.acao.id === id);
const poupa = (m, p) => m.din.agua && J.diasDeAgua(m) < .5 + p.tr.gen * 2;
const desespero = m => Math.min(J.diasDeComida(m), J.diasDeAgua(m)) < 1;
const fora = m => m.gente.filter(q => q.vivo && q.acao && q.acao.id === 'explorar').length;
const prato = (m, p) => { m.louca.push(p.id); m.restos += .5; J.sujar(m, p, 3); J.muda(p, 'banheiro', -6); };

J.sujar = (m, p, v) => { const s = J.sala(m, p); if (!s) return; m.sujeira[s.id] = J.lim((m.sujeira[s.id] || 0) + v * 2.6 * (1.6 - p.tr.org), 0, 100); if (v > 2 && p.tr.org < .55) m.sujou[s.id] = p.id; };
J.ajudou = (p, v) => { p.ajuda += v; J.muda(p, 'proposito', v * .9); J.unir(p, v * .5); };
J.feito = (p, k) => { p.feitos[k] = (p.feitos[k] || 0) + 1; };
J.queixar = (m, p, q, causa, forca) => { if (!q || q === p || !q.vivo || q.idade < 7 || p.idade < 7 || (p.queixa && p.queixa.forca >= forca)) return;
  const k = q.id + causa; if (forca < 60 && m.t - (p.jaReclamou[k] || -9999) < 1500) return; p.jaReclamou[k] = m.t;
  p.queixa = { com: q.id, causa, forca, t: m.t }; J.magoar(p, q, forca * .12); };
J.aprender = (p, id, v) => { p.aprendeu[id] = J.lim((p.aprendeu[id] || 0) * .8 + v * .25, -1, 1); };

function flagra(m, p, id, txt, causa, fato) {
  const ws = J.testemunhas(m, p), calados = ws.filter(w => J.af(w, p) > 38 && J.rnd(m) < .6), viram = ws.filter(w => calados.indexOf(w) < 0);
  for (const w of calados) { J.contar(m, 2, w.nome + ' viu ' + p.nome + ' ' + txt + ' e fingiu que não viu.', [w, p]); J.confiar(p, w, 12); }
  if (viram.length) {
    m.furtos.push(m.t); J.fato(m, p, null, -1, p.nome + ' ' + fato, calados); for (const w of viram) { J.queixar(m, w, p, causa, 65); J.lembrar(m, w, p, 'viu ' + p.nome + ' ' + txt, -8); }
    if (viram[0].idade > 3 && !viram[0].conversa) { J.dizer1(m, viram[0], 'flagra.pega', { q: p }, '😮', 4); J.dizer1(m, p, 'flagra.pego', { q: viram[0] }, '😳', 5); }
    J.sentir(p, 'vergonha', 45); J.aprender(p, id, -1.6); J.lembrar(m, p, null, 'foi visto ' + txt, -6);
    J.contar(m, 3, J.nomes(viram.slice(0, 2)) + (viram.length > 1 ? ' viram ' : ' viu ') + p.nome + ' ' + txt + '.', [p].concat(viram.slice(0, 2)));
  } else if (!calados.length) { J.sentir(p, 'culpa', 40 * J.gen(p)); J.aprender(p, id, .8); J.contar(m, 2, 'Ninguém viu ' + p.nome + ' ' + txt + '.', [p]); }
}

J.ACOES = {
  comer: {
    nome: 'comer o que cozinharam', emoji: '🍴', promete: { fome: 80, lazer: 5 }, repete: 1, dura: 18, semLugar: 'fogão ocupado',
    pode: (m, p) => m.prontas.n < 1 ? '-' : !J.naCota(m, p) ? 'já comeu a cota de hoje' : p.nec.fome.nivel > 72 ? '-' : '',
    etapas: [
      { em: ['fogao'], dur: [1, 2], ger: 'fazendo o prato', fim: (m, p) => {
        if (m.prontas.n < 1) { J.largar(m, p); J.sentir(p, 'raiva', 10); return; }
        m.prontas.n--; p.refeicoes++; const q = J.gente(m, m.prontas.quem); if (q && q !== p && q.vivo) { J.gostar(p, q, 2); J.confiar(p, q, 1.5); J.muda(q, 'proposito', 2); J.muda(q, 'afeto', 2); }
      } },
      { em: SENTAR, dur: [12, 20], da: { fome: 80, lazer: 6 }, ger: 'comendo', papo: 1, fim: (m, p) => { prato(m, p); p.quente = m.t; p.falta.fogo *= .6; } },
    ],
  },
  lanchar: {
    nome: 'comer algo da despensa', emoji: '🍞', promete: { fome: 50 }, repete: 1, dura: 12,
    pode: (m, p) => m.comida < 1 ? 'acabou a comida' : !J.naCota(m, p) ? 'já comeu a cota de hoje' : p.nec.fome.nivel > 66 ? '-' : '',
    etapas: [
      { em: m => m.mapa.classes.despensa ? ['despensa'] : ['aqui'], dur: [1, 3], ger: 'procurando o que comer', fim: (m, p) => { if (m.comida < .8) { J.largar(m, p); return; } m.comida = Math.max(0, m.comida - .8 * (p.idade < 13 ? .7 : 1)); p.refeicoes++; } },
      { em: SENTAR, dur: [7, 12], da: { fome: 50 }, ger: 'comendo', papo: 1, fim: (m, p) => { J.sujar(m, p, 2); if (m.t - p.quente > 1100) J.sentirFalta(p, 'fogo', 6); if (J.rnd(m) < .5) m.louca.push(p.id); J.muda(p, 'banheiro', -4); } },
    ],
  },
  cozinhar: {
    nome: 'cozinhar para todo mundo', emoji: '🍳', promete: { proposito: 14, lazer: 4 }, dura: 40, esforco: 1, semLugar: 'fogão ocupado',
    pode: (m, p) => m.prontas.n >= 2 ? '-' : m.comida < 3 ? 'falta comida para cozinhar' : !J.temAgua(m, 2) ? 'falta água para cozinhar' : hora(m) < 6 || hora(m) > 22 ? '-' : alguem(m, 'cozinhar', p) ? '-' : m.louca.length > 12 ? 'não tem panela limpa' : '',
    motivo: (m, p) => { let n = 0; for (const q of m.gente) if (J.presente(q) && q.nec.fome.nivel < 58 && J.naCota(m, q)) n++; const eu = p.nec.fome.nivel < 60 && J.naCota(m, p) ? J.urgencia(p, 'fome') * 46 : 0; return { v: eu + n * 4.5 * (.4 + J.gen(p)), txt: n > 1 ? 'tem gente com fome' : 'bateu fome' }; },
    etapas: [{ em: ['fogao'], dur: [28, 44], da: { proposito: 14, lazer: 4 }, ger: 'cozinhando', papo: 1, fim: (m, p) => {
      const n = 5 + (J.jeito(p) === 'cozinha' ? 2 : 0) + Math.round(J.pericia(p, 'cozinhar')) + (J.vivos(m).length > 8 ? 2 : 0); m.comida = Math.max(0, m.comida - 3); J.gastaAgua(m, 2); m.prontas = { n, quem: p.id, t: m.t };
      J.sujar(m, p, 7); m.restos += 2; J.ajudou(p, 3); J.feito(p, 'cozinhou'); J.contar(m, 1, p.nome + ' cozinhou para o grupo.', [p]);
    } }],
  },
  beber: {
    nome: 'beber água', emoji: '💧', promete: { sede: 62 }, repete: 1, dura: 2,
    pode: (m, p) => !J.temAgua(m, 1) && !m.mapa.classes.nascente ? 'acabou a água' : p.nec.sede.nivel > 78 ? '-' : '',
    etapas: [{ em: m => m.mapa.classes.nascente ? (J.temAgua(m, 1) ? ['despensa', 'nascente'] : ['nascente']) : m.din.agua ? m.mapa.classes.despensa ? ['despensa'] : ['aqui'] : ['pia', 'chuveiro', 'despensa'], dur: [1, 2], da: { sede: 62, banheiro: -4 }, ger: 'bebendo água', papo: 1, fim: (m, p) => { const o = m.mapa.objs[p.acao.obj - 1]; if (!o || o.t !== 'nascente') J.gastaAgua(m, 1); } }],
  },
  cafe: {
    nome: 'tomar um café', emoji: '☕', promete: { energia: 16, lazer: 6, sede: 10 }, repete: 1, dura: 14,
    pode: (m, p) => hora(m) < 5 || hora(m) > 17 || m.t - (p.fez.cafe || -999) < 260 ? '-' : m.comida < 1 ? 'acabou o café' : !J.temAgua(m, 1) || poupa(m, p) ? 'falta água para o café' : '',
    motivo: (m, p) => ({ v: J.tem(p, 'cafe') ? 14 : hora(m) < 10 ? 5 : 1, txt: J.tem(p, 'cafe') ? 'não funciona sem café' : 'cheirinho de café' }),
    etapas: [
      { em: solto(['fogao', 'despensa']), dur: [3, 5], ger: 'passando um café', papo: 1, fim: m => { J.gastaAgua(m, 1); m.comida = Math.max(0, m.comida - .1); } },
      { em: SENTAR, dur: [8, 14], da: { energia: 16, lazer: 6, sede: 10, banheiro: -8 }, ger: 'tomando café', papo: 1, fim: (m, p) => J.sentir(p, 'alegria', 6) },
    ],
  },
  dormir: {
    nome: 'dormir', emoji: '💤', promete: { energia: 95 }, repete: 1, dura: 380, sozinho: 1,
    pode: (m, p) => J.janelaSono(m, p) || p.nec.energia.nivel < 12 ? '' : '-',
    motivo: (m, p) => { const s = J.sonolencia(m, p); const cedo = J.acordaCedo(m, p); return { v: (J.noiteBio(m, p) ? 26 : 14) + Math.max(-.1, s) * 240 - p.estresse * .1 + (cedo ? 18 : 0) + (p.cortado ? 14 : 0), txt: s > .06 ? 'já passou da hora de dormir' : s > -.05 ? 'bateu o sono' : 'ainda é noite' }; },
    etapas: [{ em: (m, p) => p.idade < 3 ? ['leito', 'berco', 'canto'] : ['repouso'], ger: 'dormindo', dur: [600, 660],
      ini: (m, p) => { const o = p.acao.obj, fixa = o && /cama|palete|bercinho/.test(m.mapa.objs[o - 1].cl.join()); let minha = 0; for (const id in m.dono) if (m.dono[id] === p.id) minha = +id; if (p.acao.divide) { p.canto = -1; } else if (fixa) { for (const id in m.dono) if (m.dono[id] === p.id && +id !== o) delete m.dono[id]; m.dono[o] = p.id; p.canto = -1; } else if (!o) p.canto = p.c;
        const saiu = minha && !fixa && p.idade > 3; J.contar(m, saiu ? 1 : 0, p.nome + (saiu ? ' deixou a própria cama e foi dormir ' : ' foi dormir ') + J.no(m, p) + '.', [p]); },
      cada: (m, p) => { const o = p.acao.obj && m.mapa.objs[p.acao.obj - 1], q = o ? J.descansoDe(o) : p.idade < 3 ? 1 : .62; const e = p.nec.energia; e.nivel += (100 - e.nivel) / 252 * q * (p.descanso || 1) * (1 - p.estresse / 300); },
      ate: (m, p) => { return J.jaDormiu(m, p) || (J.faltaTurno(m, p) < 55 && p.nec.energia.nivel > 35); },
      fim: (m, p) => { const o = p.acao.obj && m.mapa.objs[p.acao.obj - 1], s = J.sala(m, p); if (p.idade > 2) J.sentirFalta(p, 'cama', (1 - (o ? J.descansoDe(o) : .62)) * 52); if (s && p.malDormiu[s.id]) p.malDormiu[s.id] *= .7; p.cortado = 0; if (p.nec.energia.nivel < 45 && p.estresse > 50) J.lembrar(m, p, null, 'dormiu mal', -2); } }],
  },
  cochilar: {
    nome: 'tirar um cochilo', emoji: '💤', promete: { energia: 20 }, dura: 60, sozinho: 1,
    pode: (m, p) => J.janelaSono(m, p) || (p.idade > 6 && (hora(m) > 19 || hora(m) < 6)) || p.nec.energia.nivel > (J.tem(p, 'cochila') || p.idade > 69 ? 70 : p.idade < 3 ? 74 : p.idade < 7 ? 60 : 52) ? '-' : '',
    motivo: (m, p) => J.tem(p, 'cochila') && hora(m) > 12 && hora(m) < 16 ? { v: 12, txt: 'sempre cochila depois do almoço' } : null,
    etapas: [{ em: (m, p) => p.idade < 3 ? ['leito', 'berco', 'canto'] : ['leito', 'sofa', 'palete', 'assento'], dur: (m, p) => Math.round(p.idade < 3 ? J.entre(m, 70, 150) : p.idade < 7 ? J.entre(m, 45, 90) : J.entre(m, 25, 55)), da: { energia: 20 }, ger: 'cochilando' }],
  },
  banheiro: {
    nome: 'ir ao banheiro', emoji: '🚽', promete: { banheiro: 100 }, repete: 1, sozinho: 1, semLugar: 'banheiro ocupado', pode: (m, p) => p.nec.banheiro.nivel > 46 ? '-' : '',
    etapas: [{ em: ['vaso'], dur: [2, 5], da: { banheiro: 100 }, ger: 'no vaso', escondido: 1, fim: (m, p) => { const o = m.mapa.objs[p.acao.obj - 1]; if (o && o.t === 'latrina') { m.balde++; J.sujar(m, p, m.balde > 7 ? 3 : 1.2); J.muda(p, 'higiene', -3); } else { J.sujar(m, p, m.din.agua ? 1.4 : .7); J.gastaAgua(m, .12); } } }],
  },
  esperar: {
    nome: 'esperar o banheiro vagar', emoji: '⌛', promete: {}, repete: 1, so: (m, p) => p.nec.banheiro.nivel < 34 && !!m.mapa.classes.vaso,
    pode: (m, p) => m.mapa.classes.vaso.some(o => !m.uso[o.id]) ? '-' : '', motivo: (m, p) => ({ v: J.urgencia(p, 'banheiro') * 60, txt: 'o banheiro está ocupado' }),
    etapas: [{ em: ['fila'], dur: [2, 3], ger: 'na fila do banheiro', papo: 1, fim: (m, p) => J.sentirFalta(p, 'vaso', 3.5) }],
  },
  improvisar: {
    nome: 'se aliviar longe do banheiro', emoji: '🍃', promete: { banheiro: 100 }, repete: 1, sozinho: 1, pode: (m, p) => p.nec.banheiro.nivel > 42 ? '-' : '',
    motivo: (m, p, q, L) => { const caipira = L.ar && (p.criacao === 'sitio' || p.criacao === 'interior'), so = J.vivos(m).length < 2; let c = [70, 25, 14][L.ar] * (.6 + p.tr.org * .6) * (p.idade < 7 ? .6 : 1) + L.gente * (L.ar ? 8 : 12) - (caipira ? 6 : 0); if (L.ar && m.din.agua) c -= Math.max(0, 2.6 - J.diasDeAgua(m)) * 5; if (L.horta) c -= J.sabe(p, J.DA_TERRA) * 18; if (so) c *= .5; return { v: -Math.max(3, c), txt: L.horta ? 'a horta aproveita' : 'era mais fácil por ali mesmo' }; },
    etapas: [{ em: ['moita'], dur: [2, 3], da: { banheiro: 95 }, ger: (m, p) => J.arLivre(m, p.c) ? 'atrás de uma moita' : 'se aliviando num canto', escondido: 1, fim: (m, p) => {
      const s = J.sala(m, p), ar = J.arLivre(m, p.c), ws = J.testemunhas(m, p), horta = ar && s && (m.mapa.classes.canteiro || []).some(o => o.sala === s.id); if (s) { m.sujeira[s.id] = J.lim((m.sujeira[s.id] || 0) + (ar ? horta ? 1 : 3 : 26), 0, 100); if (!ar) m.sujou[s.id] = p.id; }
      J.sentirFalta(p, 'vaso', ar ? 3 + p.tr.org * 6 : 22); J.sentir(p, 'vergonha', ar ? ws.length * 16 : 40); if (!ar) for (const w of ws) J.queixar(m, w, p, 'a sujeira num canto', 45);
      if (horta) m.adubo = Math.min(9, m.adubo + .4); if (!ar) { m.apertos++; J.contar(m, 1, p.nome + (m.mapa.classes.vaso ? ' não conseguiu esperar o banheiro.' : ' se aliviou num canto ' + s.no + '.'), [p]); } else J.contar(m, 0, p.nome + (horta ? ' usou o quintal como banheiro, e a horta agradece.' : ' usou o mato como banheiro.'), [p]);
    } }],
  },
  banho: {
    nome: 'tomar banho', emoji: '🚿', promete: { higiene: 100, sossego: 8 }, repete: 1, dura: 15, sozinho: 1, semLugar: 'chuveiro ocupado',
    pode: (m, p) => p.nec.higiene.nivel > 62 && p.corpo.suor < 40 ? '-' : !J.temAgua(m, 5) ? 'falta água para banho' : poupa(m, p) ? 'a água ficou só para beber' : '',
    motivo: (m, p) => { const h = hora(m); let v = (h > 5 && h < 9) || (h > 17 && h < 22) ? 7 : 0; if (m.regras.semBanho) v -= 26 + 52 * J.gen(p); if (p.emo.vergonha > 30 && p.nec.higiene.nivel < 45) v += 14; return { v, txt: p.emo.vergonha > 30 ? 'ficou com vergonha do cheiro' : 'é hora do banho' }; },
    etapas: [{ em: ['chuveiro'], dur: [9, 17], da: { higiene: 100, sossego: 8, energia: 2 }, ger: 'no banho', escondido: 1, fim: (m, p) => {
      J.sairDoBanho(m, p); if (!m.din.agua) return; J.gastaAgua(m, 5);
      if (m.regras.semBanho || J.diasDeAgua(m) < 3) for (const w of m.gente) if (w !== p && J.acordado(w) && J.rnd(m) < .3) J.queixar(m, w, p, 'o banho com a água contada', m.regras.semBanho ? 55 : 34);
      if (m.regras.semBanho) { J.contar(m, 2, p.nome + ' tomou banho escondido, mesmo com a água contada.', [p]); J.sentir(p, 'culpa', 20 * p.tr.gen); }
    } }],
  },
  lavarSe: {
    nome: 'se lavar na pia', emoji: '💦', promete: { higiene: 42 }, repete: 1, dura: 5, pode: (m, p) => p.nec.higiene.nivel > 48 ? '-' : !J.temAgua(m, 1) ? 'falta água para se lavar' : poupa(m, p) && p.nec.higiene.nivel > 15 ? 'a água ficou só para beber' : '',
    etapas: [{ em: ['pia'], dur: [4, 6], da: { higiene: 42 }, ger: 'se lavando na pia', fim: m => J.gastaAgua(m, 1) }],
  },

  descansar: { nome: 'descansar um pouco', emoji: '😌', promete: { sossego: 22, energia: 3, lazer: 5 }, dura: 25, etapas: [{ em: solto(['sofa', 'leito', 'assento']), dur: [15, 30], da: { sossego: 22, energia: 3, lazer: 5 }, ger: 'descansando', papo: 1 }] },
  ficarSo: { nome: 'ficar em paz num canto', emoji: '🍃', promete: { sossego: 36 }, dura: 30, sozinho: 1, motivo: (m, p) => p.emo.raiva > 45 ? { v: 8, txt: 'precisava esfriar a cabeça' } : null, etapas: [{ em: ['vazio'], dur: [18, 36], da: { sossego: 36 }, ger: 'em silêncio num canto', cada: (m, p) => { p.emo.raiva *= .985; } }] },
  chorar: {
    nome: 'chorar', emoji: '😭', promete: { sossego: 10 }, sozinho: 1, so: (m, p) => p.emo.tristeza > 48 || p.estresse > 84, motivo: (m, p) => ({ v: p.emo.tristeza * .3 + Math.max(0, p.estresse - 70) * .5, txt: p.emo.tristeza > 48 ? 'a tristeza apertou' : 'chegou no limite' }),
    etapas: [{ em: ['vazio'], dur: [7, 16], da: { sossego: 10 }, ger: 'chorando', ini: (m, p) => J.contar(m, 1, p.nome + ' foi chorar ' + J.no(m, p) + '.', [p]), fim: (m, p) => { J.sentir(p, 'tristeza', -20); J.tensionar(p, -20); } }],
  },
  andarNervoso: {
    nome: 'andar de um lado para o outro', emoji: '😰', promete: {}, repete: 1, so: (m, p) => p.estresse > 60 || p.emo.medo > 52, motivo: (m, p) => ({ v: 4 + p.estresse * .08 + p.emo.medo * .08, txt: 'não consegue parar no lugar' }),
    etapas: [{ em: ['passeio'], dur: [1, 2], ger: 'andando de um lado para o outro' }, { em: ['passeio'], dur: [1, 2], ger: 'andando de um lado para o outro', fim: (m, p) => J.tensionar(p, -4) }],
  },
  rezar: { nome: 'rezar', emoji: '🙏', promete: { sossego: 15, proposito: 8 }, dura: 10, sozinho: 1, gosto: .45, motivo: (m, p) => p.esperanca < 45 || p.emo.medo > 40 ? { v: 7, txt: 'buscou força na fé' } : null, etapas: [{ em: ['leito', 'vazio'], dur: [6, 12], da: { sossego: 15, proposito: 8 }, ger: 'rezando', fim: (m, p) => { p.esperanca = J.lim(p.esperanca + 5, 0, 100); p.emo.medo *= .8; } }] },
  verTV: { nome: 'ver TV', emoji: '📺', promete: { lazer: 46, sossego: 4 }, dura: 50, barulho: 1, so: m => !!m.mapa.classes.sofaTv, pode: m => m.luz ? '' : 'está sem luz', motivo: (m, p) => J.juntos(m, p, 'verTV'), etapas: [{ em: ['sofaTv'], dur: [35, 70], da: { lazer: 46, sossego: 4 }, ger: 'vendo TV', papo: 1, junto: 1 }] },
  ler: { nome: 'ler um livro', emoji: '📖', promete: { lazer: 30, sossego: 12 }, dura: 45, sozinho: 1, etapas: [{ em: ['estante'], dur: [1, 2], ger: 'escolhendo um livro' }, { em: solto(['sofa', 'leito', 'assento', 'aqui']), dur: [28, 55], da: { lazer: 30, sossego: 12 }, ger: 'lendo' }] },
  jogar: { nome: 'jogar no computador', emoji: '🎮', promete: { lazer: 50 }, dura: 55, sozinho: 1, pode: m => m.luz ? '' : 'está sem luz', etapas: [{ em: ['pc'], dur: [35, 75], da: { lazer: 50 }, ger: 'jogando no computador' }] },
  trabalhar: { nome: 'trabalhar no computador', emoji: '💻', promete: { proposito: 36, lazer: -6 }, dura: 70, esforco: 1, traco: 'org', so: m => !perigo(m), pode: m => !m.luz ? 'está sem luz' : hora(m) < 8 || hora(m) > 21 ? '-' : '', etapas: [{ em: ['pc'], dur: [50, 90], da: { proposito: 36, energia: -4, lazer: -6 }, ger: 'trabalhando no computador' }] },
  tocar: {
    nome: 'tocar violão', emoji: '🎸', promete: { lazer: 24, proposito: 16 }, dura: 28, barulho: 3, gosto: .5,
    etapas: [{ em: ['violao'], dur: [18, 34], da: { lazer: 24, proposito: 16 }, ger: 'tocando violão', cada: (m, p) => { if (m.t % 6) return; for (const q of J.testemunhas(m, p)) { if (q.emo.raiva > 40 || J.rel(q, p.id).mag > 40) { J.sentir(q, 'raiva', 2); continue; } J.muda(q, 'lazer', 1.6); J.sentir(q, 'alegria', 2.5); J.gostar(q, p, .4); q.esperanca = J.lim(q.esperanca + .5, 0, 100); } } }],
  },
  cartas: { nome: 'jogar cartas', emoji: '🃏', promete: { lazer: 30, social: 14 }, dura: 35, pode: (m, p) => J.testemunhas(m, p).length ? '' : '-', motivo: (m, p) => J.juntos(m, p, 'cartas'), etapas: [{ em: ['mesa'], dur: [25, 45], da: { lazer: 26 }, ger: 'jogando cartas', papo: 1, junto: 1 }] },
  radio: {
    nome: 'ouvir o rádio', emoji: '📻', promete: { lazer: 9, sossego: 6 }, dura: 10, barulho: 1, motivo: (m, p) => m.din.resgate ? { v: 5 + (100 - p.esperanca) * .1, txt: 'quer notícias lá de fora' } : null,
    etapas: [{ em: ['radio'], dur: [6, 12], da: { lazer: 9, sossego: 6 }, ger: 'ouvindo o rádio', papo: 1, fim: (m, p) => J.noticia(m, p) }],
  },
  celular: { nome: 'mexer no celular', emoji: '📱', promete: { lazer: 16, social: 5 }, dura: 20, pode: m => m.t > m.bateria ? 'o celular descarregou' : '', etapas: [{ em: solto(['sofa', 'leito', 'assento', 'aqui']), dur: [10, 28], da: { lazer: 16, social: 5 }, ger: 'no celular', papo: 1 }] },
  pensar: { nome: 'ficar pensando na vida', emoji: '💭', promete: { sossego: 6 }, motivo: () => ({ v: 2.5, txt: 'ficou com a cabeça longe' }), etapas: [{ em: solto(['assento', 'sofa', 'aqui']), dur: [6, 16], da: { sossego: 5 }, ger: 'pensando na vida', papo: 1, fim: (m, p) => { if (p.estresse > 55 && p.esperanca < 50) J.sentir(p, 'tristeza', 5); } }] },
  caminhar: { nome: 'dar uma volta', emoji: '🚶', promete: { lazer: 3 }, repete: 1, motivo: () => ({ v: 2, txt: 'não tinha nada melhor para fazer' }), etapas: [{ em: ['passeio'], dur: [3, 9], da: { lazer: 2 }, ger: 'andando à toa', papo: 1 }] },
  regar: { nome: 'regar as plantas', emoji: '🌱', promete: { proposito: 7, sossego: 5 }, dura: 3, traco: 'org', pode: (m, p) => J.diasDeAgua(m) < 4 ? '-' : m.t - m.regou < 900 ? '-' : '', etapas: [{ em: ['planta'], dur: [2, 4], da: { proposito: 7, sossego: 5 }, ger: 'regando as plantas', fim: m => { m.regou = m.t; J.gastaAgua(m, 1); } }] },
  horta: { nome: 'cuidar da horta', emoji: '🌱', promete: { proposito: 16, lazer: 8, sossego: 6 }, dura: 25, esforco: 1, pode: (m, p) => hora(m) < 6 || hora(m) > 18 ? '-' : !J.temAgua(m, 1) ? 'falta água para a horta' : '', etapas: [{ em: ['canteiro'], dur: [15, 30], da: { proposito: 16, lazer: 8, sossego: 6 }, ger: 'cuidando da horta', papo: 1, fim: (m, p) => { m.comida += .7 * (1 + Math.min(1, m.adubo * .16)); m.adubo = Math.max(0, m.adubo - .3); J.gastaAgua(m, 1); J.ajudou(p, 1); } }] },

  limpar: {
    nome: 'fazer uma faxina', emoji: '✨', promete: { limpeza: 52, proposito: 6 }, dura: 14, traco: 'org', esforco: 1, pode: (m, p) => !J.salaSuja(m) || p.nec.sede.nivel < 18 || p.nec.fome.nivel < 14 || p.saude < 45 ? '-' : '',
    motivo: (m, p) => { const s = J.salaSuja(m), v = s ? m.sujeira[s.id] / 100 : 0; return { v: v * v * 16 * (.4 + p.tr.org), txt: 'a sujeira estava demais' }; },
    etapas: [{ em: ['sujo'], dur: [8, 16], da: { limpeza: 20, proposito: 6 }, ger: 'fazendo faxina', papo: 1, fim: (m, p) => {
      const s = J.sala(m, p); if (!s) return; const q = J.gente(m, m.sujou[s.id] || 0); m.sujeira[s.id] = Math.max(0, (m.sujeira[s.id] || 0) - 58); J.ajudou(p, 2.5); J.feito(p, 'limpou');
      if (q && q !== p && p.tr.org > .5) J.queixar(m, p, q, 'a bagunça ' + s.no, 34 + p.tr.org * 16); J.contar(m, 0, p.nome + ' fez faxina ' + s.no + '.', [p]);
    } }],
  },
  lavarLouca: {
    nome: 'lavar a louça', emoji: '🍽', promete: { limpeza: 16, proposito: 5 }, dura: 8, traco: 'org', pode: (m, p) => m.louca.length + J.loucaLargada(m) < 2 ? '-' : !J.temAgua(m, 1) || poupa(m, p) ? 'falta água para a louça' : '',
    motivo: (m, p) => { const n = m.louca.length + J.loucaLargada(m); return { v: Math.min(18, n * n * .13) + (m.louca.indexOf(p.id) >= 0 ? 4 : 0) + (n > 12 && p.nec.fome.nivel < 40 ? 24 : 0), txt: n + ' pratos sujos na pia' }; },
    etapas: [{ em: ['pia'], dur: [5, 11], da: { limpeza: 12, proposito: 5 }, ger: 'lavando a louça', papo: 1, fim: (m, p) => {
      const c = {}; let pior = 0; for (const i of m.louca) { c[i] = (c[i] || 0) + 1; if (i !== p.id && c[i] > (c[pior] || 0)) pior = i; }
      for (const i in c) { const q = J.gente(m, +i); if (q !== p && q.vivo && J.rnd(m) < q.tr.gen) J.gostar(q, p, 1.6); }
      if (c[pior] >= 3) { J.queixar(m, p, J.gente(m, pior), 'a louça na pia', 30 + c[pior] * 4); } m.louca = []; J.gastaAgua(m, 1); J.ajudou(p, 1.5); J.feito(p, 'lavou');
    } }],
  },
  consertar: {
    nome: 'tentar religar a luz', emoji: '🔧', promete: { proposito: 24 }, dura: 60, esforco: 1, so: m => !m.luz, pode: (m, p) => alguem(m, 'consertar', p) ? '-' : '', motivo: (m, p) => ({ v: J.jeito(p) === 'conserto' ? 34 : 3, txt: 'a luz acabou' }),
    etapas: [{ em: ['passeio'], dur: [35, 80], da: { proposito: 24 }, ger: 'mexendo na fiação', papo: 1, fim: (m, p) => { if (m.luz) return; const ok = J.rnd(m) < (J.jeito(p) === 'conserto' ? .66 : .1 + J.pericia(p, 'consertar') * .3) + (p.acao.rende || 0) * .2; J.aprender(p, 'consertar', ok ? 1 : -.8); if (!ok) { J.contar(m, 1, p.nome + ' tentou religar a luz e não conseguiu.', [p]); return; } m.luz = true; J.ajudou(p, 6); J.feito(p, 'consertou'); J.contar(m, 2, p.nome + ' conseguiu religar a luz.', [p]); for (const q of m.gente) if (J.presente(q)) { J.sentir(q, 'alegria', 18); J.gostar(q, p, 4); } } }],
  },
  vigiar: { nome: 'vigiar a entrada', emoji: '👀', promete: { proposito: 16 }, dura: 45, traco: 'cor', so: m => perigo(m) && m.mapa.saidas.length > 0, pode: (m, p) => alguem(m, 'vigiar', p) ? '-' : '', motivo: (m, p) => { let s = 0; for (const q of m.gente) s += q.emo.medo; return { v: Math.min(12, s / m.gente.length * .3), txt: 'o grupo está com medo do que tem lá fora' }; }, etapas: [{ em: ['porta'], dur: [30, 60], da: { proposito: 16, lazer: -3 }, ger: 'vigiando a entrada', papo: 1, fim: (m, p) => { J.ajudou(p, 2); for (const q of m.gente) q.emo.medo *= .85; } }] },

  comerEscondido: {
    nome: 'pegar comida escondido', emoji: '🙊', promete: { fome: 50 }, repete: 1, sozinho: 1, so: (m, p) => !!m.regras.cota && !J.naCota(m, p), pode: (m, p) => m.regras.guarda && alguem(m, 'vigiarComida', p) ? 'tem gente vigiando a comida' : m.comida < 1 ? 'acabou a comida' : p.nec.fome.nivel > 38 ? '-' : '',
    motivo: (m, p) => ({ v: -15 - J.gen(p) * 46 - J.testemunhas(m, p).length * 9 + p.estresse * .08, txt: 'a fome falou mais alto que o combinado' }),
    etapas: [{ em: ['despensa'], dur: [3, 6], da: { fome: 50 }, ger: 'comendo escondido', fim: (m, p) => { m.comida = Math.max(0, m.comida - .8); J.feito(p, 'pegou'); flagra(m, p, 'comerEscondido', 'pegando comida fora da cota', 'a comida roubada', 'pegou comida fora da cota'); } }],
  },
  esconder: {
    nome: 'guardar comida só para si', emoji: '👜', promete: { sossego: 8 }, sozinho: 1, so: (m, p) => falta(m) && J.gen(p) < .42 && p.estoque < 4, pode: m => m.comida < 4 || J.diasDeComida(m) > 4.5 ? '-' : '',
    motivo: (m, p) => ({ v: (.5 - J.gen(p)) * 46 + p.emo.medo * .1 - J.testemunhas(m, p).length * 5, txt: 'teve medo de ficar sem comida' }),
    etapas: [{ em: ['despensa'], dur: [2, 5], da: { sossego: 8 }, ger: 'separando comida para si', fim: (m, p) => { m.comida -= 2; p.estoque += 2; J.feito(p, 'escondeu'); flagra(m, p, 'esconder', 'escondendo comida', 'a comida escondida', 'escondeu comida'); } }],
  },
  comerGuardado: { nome: 'comer o que guardou', emoji: '🍫', promete: { fome: 48 }, repete: 1, sozinho: 1, so: (m, p) => p.estoque >= 1, pode: (m, p) => p.nec.fome.nivel > 50 ? '-' : '', etapas: [{ em: ['vazio'], dur: [4, 8], da: { fome: 48 }, ger: 'comendo o que guardou', fim: (m, p) => { p.estoque--; } }] },
  vigiarComida: { nome: 'tomar conta da comida', emoji: '👀', promete: { proposito: 14 }, repete: 1, dura: 60, so: m => !!m.regras.guarda, pode: (m, p) => alguem(m, 'vigiarComida', p) ? '-' : '', motivo: (m, p) => ({ v: 9 + p.tr.org * 6, txt: 'o grupo combinou de vigiar a comida' }), etapas: [{ em: ['despensa'], dur: [50, 90], da: { proposito: 14, lazer: -4 }, ger: 'tomando conta da comida', papo: 1, fim: (m, p) => J.ajudou(p, 2) }] },
  explorar: {
    nome: 'sair para procurar mantimentos', emoji: '🔦', promete: { proposito: 20 }, dura: 200, traco: 'cor', esforco: 2, semLugar: 'não tem saída', so: m => m.din.saida === 'arriscada',
    pode: (m, p) => { const d = desespero(m); return hora(m) < (d ? 5 : 6) || hora(m) > (d ? 17 : 15) ? '-' : J.soComigo(m, p) ? 'não pode deixar as crianças sem ninguém' : p.saude < (d ? 30 : 50) || p.ferido || p.doente ? 'sem saúde para sair' : m.t - (p.fez.explorar || -9999) < (d ? 700 : 1300) ? '-' : fora(m) >= (d ? Math.max(2, Math.round(J.vivos(m).length / 4)) : 1) ? '-' : ''; },
    motivo: (m, p) => { const d = Math.min(J.diasDeComida(m), J.diasDeAgua(m)); return { v: Math.max(0, 1 - d / 5) * 66 - p.emo.medo * (d < 1 ? .12 : .3) - (d < .4 ? -14 : d < 1 ? 0 : 14), txt: J.diasDeAgua(m) < J.diasDeComida(m) ? 'a água está acabando' : 'a comida está acabando' }; },
    etapas: [{ em: ['saida'], fora: 1, dur: [150, 400], ger: 'lá fora, procurando mantimentos', ini: (m, p) => { J.contar(m, 2, p.nome + ' saiu para procurar mantimentos.', [p]); for (const q of m.gente) if (J.acordado(q) && J.af(q, p) > 25) J.sentir(q, 'medo', 14); }, fim: (m, p) => J.voltarDaRua(m, p) }],
  },

  sairTrabalho: {
    nome: 'ir para o trabalho', emoji: '💼', promete: { proposito: 40 }, repete: 1, so: (m, p) => J.faltaTurno(m, p) <= 0, motivo: () => ({ v: 130, txt: 'está na hora do trabalho' }), semLugar: 'não tem saída',
    etapas: [{ em: ['saida'], fora: 1, dur: (m, p) => (p.turno[1] - p.turno[0]) * 60 + 40, ger: 'no trabalho', ini: (m, p) => { J.receber(m, p); p.trabalhou = J.dia(m); J.contar(m, 0, p.nome + ' saiu para o trabalho.', [p]); }, fim: (m, p) => {
      J.muda(p, 'proposito', 42); J.muda(p, 'social', 16); J.muda(p, 'energia', -9); J.muda(p, 'lazer', -10); J.muda(p, 'higiene', -8); J.muda(p, 'sossego', 12);
      for (const n of [['fome', 48], ['sede', 60], ['banheiro', 62]]) p.nec[n[0]].nivel = Math.max(p.nec[n[0]].nivel, n[1]);
      if (J.rnd(m) < .22) { J.tensionar(p, 16); J.sentir(p, 'raiva', 18); J.lembrar(m, p, null, 'teve um dia ruim no trabalho', -4); J.contar(m, 1, p.nome + ' voltou de um dia ruim no trabalho.', [p]); } else J.contar(m, 0, p.nome + ' voltou do trabalho.', [p]);
    } }],
  },
  sairCompras: {
    nome: 'fazer compras', emoji: '👜', promete: { proposito: 8 }, dura: 50, so: livre, semLugar: 'não tem saída', pode: (m, p) => (m.comida > J.bocas(m) * 2.6 && !(J.bebes(m) && m.fraldas < 3)) || alguem(m, 'sairCompras', p) ? '-' : hora(m) < 8 || hora(m) > 21 ? 'o mercado está fechado' : '',
    motivo: (m, p) => { const f = Math.max(0, 1 - m.comida / (J.bocas(m) * 2.8)); return { v: f * f * 30 * (.4 + p.tr.org) + (m.comida < 1 && m.prontas.n < 1 ? 14 + J.urgencia(p, 'fome') * 46 : 0) + (J.bebes(m) && m.fraldas < 3 ? 22 : 0), txt: J.bebes(m) && m.fraldas < 3 ? 'as fraldas estão acabando' : m.comida < 1 ? 'a geladeira está vazia' : 'a comida está no fim' }; },
    etapas: [{ em: ['saida'], fora: 1, dur: [30, 60], ger: 'no mercado', fim: (m, p) => { J.muda(p, 'energia', -3); p.nec.sede.nivel = Math.max(p.nec.sede.nivel, 45); } }, { em: ['despensa', 'aqui'], dur: [2, 5], ger: 'guardando as compras', fim: (m, p) => { const x = J.aperto(m) > .8 ? .55 : 1; J.pagar(m, J.bocas(m) * 1.9 * x); m.comida += J.bocas(m) * 5 * x; J.comprarFraldas(m); J.ajudou(p, 3); J.feito(p, 'comprou'); J.contar(m, 1, p.nome + ' fez as compras da casa.', [p]); } }],
  },
  sairPasseio: { nome: 'sair para espairecer', emoji: '🌳', promete: { sossego: 42, lazer: 24 }, dura: 55, so: livre, semLugar: 'não tem saída', pode: m => hora(m) < 7 || hora(m) > 22 ? '-' : '', etapas: [{ em: ['saida'], fora: 1, dur: [30, 80], ger: 'dando uma volta na rua', fim: (m, p) => { J.muda(p, 'sossego', 42); J.muda(p, 'lazer', 24); J.tensionar(p, -12); for (const n of ['sede', 'banheiro']) p.nec[n].nivel = Math.max(p.nec[n].nivel, 45); } }] },
  sairComer: { nome: 'comer fora', emoji: '🍕', promete: { fome: 72, lazer: 10 }, repete: 1, gosto: .7, dura: 45, so: livre, semLugar: 'não tem saída', pode: (m, p) => J.aperto(m) > .6 ? 'o dinheiro está curto' : hora(m) < 11 || hora(m) > 22 || p.nec.fome.nivel > 55 ? '-' : '', etapas: [{ em: ['saida'], fora: 1, dur: [35, 60], ger: 'comendo fora', fim: (m, p) => { J.pagar(m, .8); J.muda(p, 'fome', 76); J.muda(p, 'sede', 50); J.muda(p, 'lazer', 10); p.nec.banheiro.nivel = Math.max(p.nec.banheiro.nivel, 60); } }] },

  reuniao: { nome: 'participar da reunião', emoji: '💬', promete: {}, repete: 1, so: () => false, etapas: [{ em: ['roda'], dur: [90, 90], ger: 'na reunião do grupo', papo: 0, ate: m => !m.reuniao }] },
};

J.juntos = (m, p, id) => { let v = 0, nome = ''; for (const q of m.gente) if (q !== p && q.vivo && q.acao && q.acao.id === id && J.presente(q)) { const x = 5 + J.af(p, q) * .08; if (x > 0) { v += x; nome = q.nome; } } return v ? { v: Math.min(v, 15) * (.5 + p.tr.ext), txt: 'quis acompanhar ' + nome } : null; };
J.salaSuja = m => { let b = null; for (const s of m.mapa.salas) if (s.cels.length && (m.sujeira[s.id] || 0) > 34 && (!b || m.sujeira[s.id] > m.sujeira[b.id])) b = s; return b; };

for (const id in J.ACOES) if (J.ACOES[id].gosto == null) J.ACOES[id].gosto = 1;
for (const n in J.NEC) J.NEC[n].satisfatores = Object.keys(J.ACOES).filter(id => (J.ACOES[id].promete || {})[n] > 0);
})(MLS);
