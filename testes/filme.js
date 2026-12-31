'use strict';
const assert = require('node:assert'), { carregar, filme } = require('./carregar.js');
module.exports = (cenario, dias, semente, op) => {
  const J = carregar(), m = filme(J, cenario, semente, op), M = m.mapa, soma = { sono: 0, fora: 0, vivos: 0 }, onde = 'semente ' + semente + ' ' + cenario, cuidado = { n: 0, fome: 0, zero: 0, sono: [0, 0], q: [0, 0], fez: {} };
  const t0 = m.t; let inteiro = null;
  while (!m.fim && m.t < dias * 1440) {
    J.tique(m); const donos = {}; if ((m.t - t0) % 1440 === 0) inteiro = { sono: soma.sono, vivos: soma.vivos };
    for (const p of m.gente) {
      if (!p.vivo) { assert.ok(p.idade >= 18, onde + ': menor morreu'); assert.ok(p.morte && !p.acao && !p.conversa, onde + ': morto agindo'); continue; }
      if (p.idade < 13) { const g = p.idade < 3 ? 0 : 1; cuidado.q[g]++; if (J.dormindo(p)) cuidado.sono[g]++; if (!g) { cuidado.n++; cuidado.fome += p.nec.fome.nivel; if (p.nec.fome.nivel < 3) cuidado.zero++; } } if (p.acao && p.acao.fase === 'fazendo') cuidado.fez[p.acao.passos ? p.acao.passos[p.acao.i].op : p.acao.id] = 1; if (p.carrega) cuidado.fez.pegarColo = 1; if (p.conversa) { const c = m.conversas.find(x => x.id === p.conversa); if (c && c.gesto) cuidado.fez[c.gesto] = 1; }
      soma.vivos++; if (J.dormindo(p)) soma.sono++; if (p.fora) soma.fora++;
      for (const n in p.nec) assert.ok(p.nec[n].nivel >= 0 && p.nec[n].nivel <= 100, onde + ': ' + n + ' = ' + p.nec[n].nivel);
      for (const e in p.emo) assert.ok(p.emo[e] >= 0 && p.emo[e] <= 100, onde + ': ' + e + ' = ' + p.emo[e]);
      assert.ok(p.estresse >= 0 && p.estresse <= 100 && p.saude >= 0 && p.saude <= 100, onde);
      if (J.presente(p)) assert.ok(M.livre[p.c] || M.objEm[p.c], onde + ': ' + p.nome + ' dentro da parede');
      if (p.conversa) assert.ok(m.conversas.some(c => c.id === p.conversa && c.quem.indexOf(p.id) >= 0), onde + ': conversa fantasma');
      if (p.idade < 18) { assert.ok(!p.par && !p.interesse, onde + ': menor em namoro'); assert.ok(!p.acao || !/^(explorar|sairTrabalho|paquerar|carinho)$/.test(p.acao.id), onde + ': menor em ' + (p.acao && p.acao.id)); assert.ok(J.gente(m, p.resp) && J.gente(m, p.resp).idade >= 18 || !m.gente.some(q => q.vivo && q.idade >= 18), onde + ': ' + p.nome + ' sem responsável'); if (p.acao) assert.ok(J.podeIdade(p, p.acao.id), onde + ': ' + p.idade + ' anos fazendo ' + p.acao.id); }
      if (p.idade < 12 && !p.fora && !(p.salva && p.salva.com)) assert.ok(m.gente.some(q => q.vivo && !q.fora && q.idade >= 16) || !m.gente.some(q => q.vivo && q.idade >= 16), onde + ': ' + p.nome + ', ' + p.idade + ' anos, ficou só em ' + J.relogio(m.t));
      if (p.colo) assert.ok(J.gente(m, p.colo).carrega === p.id && p.c === J.gente(m, p.colo).c || J.gente(m, p.colo).id > p.id, onde + ': colo solto'); if (p.carrega) assert.strictEqual(J.gente(m, p.carrega).colo, p.id, onde + ': colo de um lado só');
      if (p.par) { const q = J.gente(m, p.par); assert.ok(J.podeNamorar(p, q), onde + ': casal de ' + p.idade + ' e ' + q.idade); }
      if (p.par) assert.strictEqual(J.gente(m, p.par).par, p.id, onde + ': namoro de um lado só');
    }
    for (const id in m.dono) { const d = m.dono[id]; if (!d) continue; assert.ok(J.gente(m, d).vivo, onde + ': objeto reservado por quem morreu'); donos[id] = 1; }
    assert.ok(m.comida >= 0 && m.agua >= 0 && isFinite(m.comida), onde + ': estoque negativo');
  }
  const media = n => m.gente.reduce((s, p) => s + p.nec[n].nivel, 0) / m.gente.length;
  cuidado.sono = cuidado.sono.map((x, i) => x / (cuidado.q[i] || 1) * 24);
  return { J, m, cuidado, sono: (inteiro || soma).sono / (inteiro || soma).vivos * 24, media };
};
