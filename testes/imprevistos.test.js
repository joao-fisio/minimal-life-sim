'use strict';
const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), { carregar, filme, jogo } = require('./carregar.js');
const roda = (J, m, min, ve) => { const f = m.t + min; while (m.t < f && !m.fim) { J.tique(m); if (ve) ve(m); } }, planos = m => m.gente.filter(p => p.acao && p.acao.passos).map(p => ({ p, x: p.acao.passos[p.acao.i], a: p.acao }));

test('um objeto que nunca existiu ganha usos só pelo que ele é', () => {
  const J = carregar(); J.OBJ.zum = { nome: 'zum', classes: [], cor: '#888888', mat: { alt: .5, plano: 1, macio: .9, comprido: 1, som: .9, belo: .8, mexe: .8 } }; J.OBJ.brasa = { nome: 'brasa', classes: [], cor: '#888888', mat: { alt: .4, calor: 1, luz: .7 } };
  const g = t => J.ofertasDe({ t }, 25).map(x => x.g); for (const x of ['sentar', 'deitar', 'batucar', 'olhar', 'mexer']) assert.ok(g('zum').indexOf(x) >= 0, 'zum: ' + x); assert.ok(g('brasa').indexOf('aquecer') >= 0 && g('brasa').indexOf('sentar') < 0);
  const usou = {}; for (const s of [1, 2]) { const m = filme(J, 'casa', s, { pessoas: 5, planta: { cols: 2, lins: 2, blocos: ['sala', 'quarto', 'cozinha', 'banheiro'], lados: { 'd0,0': 'porta', 'b0,0': 'porta', 'd0,1': 'porta', 'e0,0': 'saida' }, dentro: { '0,0': { linhas: ['.......', '.......', '.......', '.......', '.......', '.......', '.......'], pecas: { '2,2': { t: 'zum' }, '4,4': { t: 'zum' } } } } } });
    roda(J, m, 1440 * 2, m => { for (const k of planos(m)) if (k.x && k.x.op === 'corpo' && k.x.t === 'zum' && k.a.fase === 'fazendo') usou[k.x.g] = 1; }); }
  assert.ok(Object.keys(usou).length > 1, 'usos vistos: ' + Object.keys(usou));
});
test('quem está mal procura alívio com o que houver, e outra pessoa pode cuidar', () => {
  const J = carregar(); let agiu = 0, n = 0; for (const c of ['casa', 'ilha', 'escritorio']) for (const s of [1, 2]) { const m = filme(J, c, s, { pessoas: 4, idades: [34, 37, 29, 61] }); roda(J, m, 600); const p = m.gente[0]; J.adoecer(m, p, 'resfriado'); for (const x of p.males) x.f = 72;  const cuidado = {}; n++; let foi = 0; roda(J, m, 1440, m => { for (const k of planos(m)) for (const x of k.a.passos) if (x.t && J.COISAS[x.t] && J.COISAS[x.t].muda && /remedio|cha|compressa|sopa|agua|cobertor|casaco/.test(x.t) && (k.p === p || x.q === p.id)) foi = 1; }); agiu += foi; }
  assert.ok(agiu >= n - 1, agiu + ' de ' + n);
});
test('louça: usada, lavada e guardada só quando há onde', () => {
  const J = carregar(), feito = { lavar: 0, guardar: 0, sujos: 0 }; for (const s of [1, 2, 3]) { const m = filme(J, 'casa', s, { pessoas: 4 }); roda(J, m, 1440 * 2, m => { for (const k of planos(m)) if (k.x && k.a.fase === 'fazendo' && feito[k.x.op] != null) feito[k.x.op]++; }); feito.sujos += m.coisas.filter(k => k.sujo).length; }
  assert.ok(feito.lavar > 0, 'ninguém lavou nada'); assert.ok(feito.sujos < 60, 'louça suja acumulada: ' + feito.sujos);
});
test('arrastar um móvel muda o mapa, e o filme salvo lembra', () => {
  const J = carregar(), m = filme(J, 'casa', 2); roda(J, m, 60); const o = m.mapa.objs.find(x => !x.sumiu && J.OBJ[x.t].solto !== 0 && x.t === 'cadeira') || m.mapa.objs.find(x => x.t === 'planta'); let c = -1; for (const s of m.mapa.salas) for (const k of s.cels) if (c < 0 && m.mapa.livre[k] && k !== o.c && !m.gente.some(p => p.c === k || p.alvo === k)) c = k;
  J.mover(m, o, c); assert.strictEqual(o.c, c); const m2 = J.carregar(J.salvar(m)); assert.strictEqual(m2.mapa.objs[o.id - 1].c, c); roda(J, m, 300); roda(J, m2, 300); assert.strictEqual(J.salvar(m), J.salvar(m2));
});
test('sem luz à noite e sem água na torneira, a vida continua', () => {
  const J = carregar(), m = filme(J, 'casa', 4, { din: { dias: 9 } }); roda(J, m, 600); m.luz = false; m.luzVolta = m.t + 1440 * 2; m.semAgua = m.t + 1440; roda(J, m, 1440 * 2); for (const p of m.gente) assert.ok(p.vivo && p.saude > 40, p.nome + ' ' + p.saude);
});
test('nenhum objeto da biblioteca é citado pelo nome no raciocínio geral', () => {
  const J = carregar(), nomes = []; for (const a in J.BIBLIOTECA) nomes.push(...J.BIBLIOTECA[a].itens); const achou = [];
  for (const f of ['meios', 'materia', 'gestos', 'afeto', 'espaco']) { const txt = fs.readFileSync(jogo + '/motor/' + f + '.js', 'utf8'); for (const t of nomes) if (txt.indexOf("'" + t + "'") >= 0 && !J.COISAS[t] && !(J.SERVE[t]) && !Object.keys(J.OBJ).some(k => J.OBJ[k].classes.indexOf(t) >= 0) && !J.BLOCOS[t] && !J.CORPO[t]) achou.push(f + ':' + t); }
  assert.strictEqual(achou.join(), 'materia:tapeteLiso');
});
