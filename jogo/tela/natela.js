(function (J) {
'use strict';
const N = J.NaTela = {}, VAZIAS = /^(para|pela|pelo|como|mais|quem|esta|este|isso|essa|esse|depois|antes|entre|sobre|causa|todo|toda|todos|mundo|ainda|agora|quando|muito|tudo|nada|sem|foi|era|que|uma|com|dos|das|seu|sua|nao|mas|por|ele|ela|the|estao|ficou|disse|vez|dia|hora)$/;
let l = [], de = null;
N.zerar = m => { l = []; de = m; };
const raiz = p => p.length > 6 ? p.slice(0, 5) : p.slice(0, 4);
const palavras = N.palavras = (m, t) => { let s = t; for (const p of m.gente.concat(m.pets || [])) s = s.split(p.nome).join(' '); const o = {}; for (const w of s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/[^a-z]+/)) if (w.length > 2 && !VAZIAS.test(w)) o[raiz(w)] = 1; return Object.keys(o); };
const comuns = (a, b) => { let n = 0; for (const x of a) if (b.indexOf(x) >= 0) n++; return n; };
const LACO = { briga: 'atrito', raiva: 'atrito', separou: 'atrito', reparo: 'atrito', tregua: 'atrito', magoaacerto: 'atrito', queixaaceita: 'atrito', opiniao: 'atrito', paz: 'paz', pazfalha: 'paz', pazfalha2: 'paz', amizade: 'elo', grude: 'elo', elo: 'elo', clima: 'amor', namoro: 'amor', fora: 'amor', amor: 'amor', fim: 'amor', segredo: 'segredo', vazou: 'segredo', vazou2: 'segredo', contou: 'segredo', falapelas: 'segredo', flagra: 'furto', flagra2: 'furto', flagracego: 'furto', flagrafinge: 'furto', furto: 'furto', lider: 'lider', lidertroca: 'lider', grupo: 'grupo', reuniao: 'grupo', propos: 'grupo', decidiu: 'grupo', deucerto: 'grupo', desistiu: 'grupo', prosa: 'papo', prosa3: 'papo', falamde: 'papo', naroda: 'papo', casinho: 'papo', luzacaba: 'luz', luzvolta: 'luz', voltaluz: 'luz', luznao: 'luz', temporal: 'chuva', chuva: 'chuva', comecachuva: 'chuva', febre: 'saude', melhorou: 'saude', cuidou: 'saude', saude: 'saude' };
const laco = k => LACO[k] || k || '';
N.ficha = (m, x) => ({ d: x.d || x.n0 || 0, k: laco(x.k), quem: (x.quem || []).slice(0, 5), p: palavras(m, x.txt || ''), txt: x.txt || '' });
N.igual = (a, b) => {
  if (a.d && a.d === b.d || a.txt && a.txt === b.txt) return true; const g = comuns(a.quem, b.quem), menos = Math.min(a.quem.length, b.quem.length); if (menos ? g < Math.min(2, menos) : a.quem.length !== b.quem.length) return false;
  if (a.k && a.k === b.k) return true; const n = comuns(a.p, b.p), min = Math.min(a.p.length, b.p.length); return min > 1 && n >= Math.max(2, min * .5);
};
N.por = (m, onde, x, agora, ate) => { if (de !== m) N.zerar(m); const f = N.ficha(m, x); f.onde = onde; f.ini = agora; f.ate = ate; l.push(f); if (l.length > 24) l.shift(); return f; };
N.tirar = onde => { for (const f of l) if (f.onde === onde) f.ate = Math.min(f.ate, f.ini + 1); };
N.aberto = (onde, agora) => l.some(f => f.onde === onde && f.ate > agora);
const MEMORIA = 50000;
N.dito = (m, x, agora) => { if (de !== m) return false; const f = N.ficha(m, x); return l.some(y => (y.ate > agora || agora - y.ate < MEMORIA) && N.igual(y, f)); };
const CENA = { atrito: 1, papo: 1, segredo: 1, paz: 1, elo: 1 };
N.emCena = (m, x) => { const Q = J.Dialogo; if (!Q || !Q.foco || Q.foco === 'q' || Q.longe) return false; const c = m.conversas.filter(c => c.id === Q.foco)[0], g = c ? c.quem : Q.atual ? [Q.atual.p] : []; return (x.quem || []).length > 0 && (x.quem || []).slice(0, 2).every(i => g.indexOf(i) >= 0); };
let ouvida = [];
N.ouvir = (m, quem, agora) => { if (de !== m) { N.zerar(m); ouvida = []; } const k = quem.slice().sort().join(); ouvida = ouvida.filter(o => o[0] !== k && agora - o[1] < MEMORIA); ouvida.push([k, agora, quem.slice()]); };
N.vista = (m, x, agora) => de === m && !!CENA[laco(x.k)] && (x.quem || []).length > 1 && ouvida.some(o => agora - o[1] < 25000 && x.quem.slice(0, 2).every(i => o[2].indexOf(i) >= 0));
})(MLS);
