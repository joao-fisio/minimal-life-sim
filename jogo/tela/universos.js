(function (J) {
'use strict';
const U = J.Universos = { cheio: false }, LISTA = 'mls-universos', ler = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const por = (k, v) => { try { localStorage.setItem(k, v); U.cheio = false; return true; } catch (e) { U.cheio = true; return false; } };
const indice = () => { const l = ler(LISTA); return Array.isArray(l) ? l.filter(x => x && x.id) : []; };
const mudar = (id, faz) => { const l = indice(), x = l.filter(q => q.id === id)[0]; if (!x) return null; faz(x); por(LISTA, JSON.stringify(l)); return x; };
U.lista = () => indice().sort((a, b) => b.quando - a.quando);
U.um = id => indice().filter(x => x.id === id)[0] || null;
U.montagem = id => ler('mls-m-' + id);
const inedito = (nome, fora) => { const usados = indice().filter(x => x.id !== fora).map(x => x.nome); if (usados.indexOf(nome) < 0) return nome; const raiz = nome.replace(/ \d+$/, ''); let n = 2; while (usados.indexOf(raiz + ' ' + n) >= 0) n++; return raiz + ' ' + n; };
U.batizar = a => inedito(a.nome, a.uni);
U.criar = (a, nome) => {
  const l = indice(); let id = Date.now().toString(36); while (l.some(x => x.id === id)) id += 'a'; const cfg = Object.assign({}, a, { uni: id });
  if (!por('mls-m-' + id, JSON.stringify(cfg))) { localStorage.removeItem('mls-m-' + id); return null; }
  l.push({ id, nome: inedito((nome || '').trim() || U.batizar(a)), lugar: a.nome, gente: a.elenco.length, vivos: a.elenco.length, t: 0, quando: Date.now() }); if (!por(LISTA, JSON.stringify(l))) { localStorage.removeItem('mls-m-' + id); return null; } return id;
};
U.remontar = (id, a, nome) => { if (!por('mls-m-' + id, JSON.stringify(Object.assign({}, a, { uni: id })))) return false; localStorage.removeItem('mls-u-' + id); mudar(id, x => { x.nome = inedito((nome || '').trim() || x.nome, id); x.lugar = a.nome; x.gente = x.vivos = a.elenco.length; x.t = 0; x.fim = 0; x.quando = Date.now(); }); return true; };
U.guardar = (id, m) => { if (!id || !U.um(id) || !por('mls-u-' + id, J.salvar(m))) return false; mudar(id, x => { x.t = m.t; x.gente = m.gente.length; x.vivos = m.gente.filter(p => p.vivo).length; x.fim = m.fim ? 1 : 0; x.quando = Date.now(); }); return true; };
U.abrir = id => { try { const s = localStorage.getItem('mls-u-' + id); return s && JSON.parse(s).v === J.VERSAO ? J.carregar(s) : null; } catch (e) { return null; } };
U.renomear = (id, nome) => mudar(id, x => { x.nome = inedito(nome.trim() || x.nome, id); });
U.recomecar = id => { localStorage.removeItem('mls-u-' + id); mudar(id, x => { x.t = 0; x.fim = 0; const a = U.montagem(id); if (a) x.gente = x.vivos = a.elenco.length; }); };
U.apagar = id => { localStorage.removeItem('mls-u-' + id); localStorage.removeItem('mls-m-' + id); por(LISTA, JSON.stringify(indice().filter(x => x.id !== id))); };
U.duplicar = id => { const x = U.um(id), a = U.montagem(id); if (!x || !a) return null; const n = U.criar(a, x.nome); if (!n) return null; const s = localStorage.getItem('mls-u-' + id); if (s && !por('mls-u-' + n, s)) { U.apagar(n); U.cheio = true; return null; } mudar(n, y => { y.t = x.t; y.fim = x.fim; y.gente = x.gente; y.vivos = x.vivos; }); return n; };
U.anotar = (tela, cfg) => por('mls-rascunho', JSON.stringify({ tela, cfg }));
U.esquecer = () => { try { localStorage.removeItem('mls-rascunho'); } catch (e) {  } };
U.retomar = () => { const r = ler('mls-rascunho'); if (r && r.cfg && r.cfg.planta && Array.isArray(r.cfg.elenco)) return r; U.esquecer(); return null; };
U.situacao = x => { const n = x.vivos, quem = n + (n === 1 ? ' pessoa' : ' pessoas'); if (!x.t) return quem + '. Ainda não começou.'; return (x.fim ? 'Terminou no dia ' : 'Dia ') + ((x.t / 1440 | 0) + 1) + (x.fim ? '' : ', ' + J.relogio(x.t)) + '. ' + quem + (x.vivos < x.gente ? ' de ' + x.gente : '') + '.'; };
})(MLS);
