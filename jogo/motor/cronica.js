(function (J) {
'use strict';
const R = [];
const regra = (k, re, txt) => { const so = []; re.source.replace(/\\.|\((?!\?)(\\d\))?/g, (y, d) => { if (y.charAt(0) === '(') so.push(!!d); return y; }); R.push({ k, re, so, l: txt.trim().split('\n').map(l => { const i = l.lastIndexOf(' | '), t = (i < 0 ? l : l.slice(0, i)).trim(); return { t, c: i < 0 ? [] : l.slice(i + 3).trim().split(/\s+/), k: 'd' + J.marca(k + t) }; }) }); };
regra('amizade', /^Nasceu uma amizade entre (\d) e (\d)\.$/, `
Nasceu uma amizade entre {a} e {b}.
{a} e {b} perceberam que já contam um com o outro.
{a} guardou um lugar para {b}. Isso virou costume.
Entre {a} e {b}, conversa fiada virou amizade.
{b} já sabe como {a} gosta do café. É assim que amizade começa. | casa
Sem combinar nada, {a} e {b} agora se procuram. 
{a} e {b} riram da mesma coisa {o}, e ficou uma amizade.
De tanto dividir o mesmo aperto, {a} e {b} ficaram amigos. | preso
{q}, {a} e {b} já se tratavam por apelido.
Quem diria: {a} e {b}, que mal se falavam, agora são amigos. | briga
{a} contou a {b} o que não conta a qualquer pessoa. Ficou amizade.`);
regra('grude', /^(\d) e (\d) não se desgrudam mais\.$/, `
{a} e {b} não se desgrudam mais.
Onde está {a}, está {b}.
{a} e {b} já terminam a frase um do outro.
{a} e {b} viraram a pessoa de confiança um do outro.
Se perguntarem por {a}, é só procurar {b}.
{a} e {b} passaram por tanta coisa que já se entendem no olhar. | preso
Os outros já dizem o nome dos dois juntos: {a} e {b}.
{a} e {b} já nem batem na porta um do outro. | casa`);
regra('raiva', /^(\d) e (\d) não se suportam mais\.$/, `
{a} e {b} não se suportam mais.
Quando {a} entra, {b} sai.
{a} e {b} já não dividem nem o mesmo silêncio.
Entre {a} e {b}, qualquer coisa vira briga.
{a} e {b} desistiram de fingir.
{a} e {b} agora só se falam por recado.`);
regra('separou', /^(\d) separou a briga entre (\d) e (\d)\.$/, `
{a} separou a briga entre {b} e {c}.
{a} entrou no meio, e {b} e {c} pararam.
{a} pôs a mão no ombro de {b} e tirou {c} dali.
{a} falou mais baixo que {b} e {c}, e funcionou.
{a} mandou {b} para um lado e {c} para o outro.
"Chega." {a} disse só isso, e {b} e {c} se calaram.
De novo sobrou para {a} apartar {b} e {c}. | n2
{a} já conhece o caminho: ficou entre {b} e {c} antes que piorasse. | n3
{a} fez uma piada no pior momento, e {b} e {c} perderam o fio da briga.`);
regra('paz', /^(\d) e (\d) fizeram as pazes\.$/, `
{a} e {b} fizeram as pazes.
{a} e {b} se acertaram {o}.
{a} disse o que devia ter dito antes, e {b} aceitou.
{q}, {a} e {b} deixaram a briga para trás.
{a} deu o primeiro passo, e {b} deu o segundo.
{a} e {b} pediram desculpa ao mesmo tempo e acabaram rindo.
Mais uma vez, {a} e {b} se perdoaram. | n2
{a} e {b} brigam e voltam. Hoje foi dia de voltar. | n3`);
regra('pazfalha', /^(\d) tentou fazer as pazes, mas (\d) ainda tem mágoa\.$/, `
{a} tentou fazer as pazes, mas {b} ainda tem mágoa.
{a} pediu desculpa. {b} ouviu, mas não esqueceu.
{b} ainda não consegue olhar para {a} como antes.
{a} estendeu a mão, e {b} fingiu que não viu.
Para {b}, a desculpa de {a} chegou cedo demais.
{a} já pediu desculpa {n} vezes. {b} precisa de tempo, não de palavras. | n2
{a} entendeu: com {b}, só o tempo, ou um gesto. | n3`);
regra('pazfalha2', /^(\d) tentou fazer as pazes, mas (\d) (.+)\.$/, `
{a} tentou fazer as pazes, mas {b} {r}.
{a} foi falar com {b} e escolheu a hora errada: {b} {r}.
Não foi desta vez: {a} queria se acertar, só que {b} {r}.`);
regra('flagra', /^(?!Ninguém )(.+) (viu|viram) (\d) pegando comida fora da cota\.$/, `
{r} {v} {a} pegando comida fora da cota.
{a} foi à despensa sem fazer barulho. {r} {v} tudo.
{r} {v} {a} de boca cheia fora de hora.
A porta da despensa rangeu, e {r} {v} {a} sair de lá.
{a} jurou que era só um biscoito, mas {r} {v}. 
De novo {a} na despensa. {r} {v}. | n2
Já virou costume: {a} pega comida, e {r} {v}. | n3`);
regra('flagracego', /^Ninguém viu (\d) (.+)\.$/, `
Ninguém viu {a} {r}.
{a} olhou para os dois lados. Ninguém viu {a} {r}.
{q}, sem testemunha, {a} foi {r}. 
{a} agora carrega isso: foi {r}, e ninguém sabe.
Outra vez ninguém viu {a} {r}. | n2`);
regra('flagrafinge', /^(\d) viu (\d) (.+) e fingiu que não viu\.$/, `
{a} viu {b} {r} e fingiu que não viu.
{a} viu {b} {r}, e escolheu o silêncio.
Se perguntarem, {a} não viu nada. Mas viu {b} {r}.
{a} virou o rosto para não ver {b} {r}. Amizade tem dessas.`);
regra('flagra2', /^(?!Ninguém )(.+) (viu|viram) (\d) escondendo comida\.$/, `
{r} {v} {a} escondendo comida.
{a} enfiou um pacote atrás das coisas. {r} {v}.
{r} {v} {a} guardando comida onde ninguém guarda comida.
{a} disse que estava arrumando. {r} {v} o que era.`);
regra('briga', /^(\d) e (\d) começaram a brigar por causa d(.+)\.$/, `
{a} e {b} começaram a brigar por causa d{r}.
O motivo foi {R}, mas {a} e {b} brigaram por tudo o que veio antes. | briga
{a} levantou a voz com {b} {o}. Era por causa d{r}.
{q}, {a} e {b} brigaram. O estopim: {R}.
{b} respondeu, {a} não deixou passar. Tudo por causa d{r}.
Outra vez {a} e {b}. Agora, por causa d{r}. | n2
Ninguém mais se espanta: {a} e {b} brigando, desta vez por causa d{r}. | n3
A conversa azedou entre {a} e {b}, por causa d{r}.
{a} vinha engolindo {R}. Hoje, {b} ouviu.`);
regra('grupo', /^(.+) formaram um grupo\.$/, `
{r} formaram um grupo.
{r} agora decidem as coisas entre si.
{r} sentam sempre juntos. Os outros já notaram.
{r} fecharam um acordo sem dizer a palavra.
Formou-se uma panelinha: {r}.`);
regra('lider', /^O grupo começa a seguir (\d)\.$/, `
O grupo começa a seguir {a}.
Quando a coisa aperta, todo mundo olha para {a}.
Ninguém votou, mas {a} já decide.
{a} fala, e os outros se mexem.
{a} ganhou o grupo sem pedir.`);
regra('lidertroca', /^O grupo passou a ouvir mais (\d) do que (\d)\.$/, `
O grupo passou a ouvir mais {a} do que {b}.
{b} falou, mas foram atrás de {a}.
A palavra de {a} agora pesa mais que a de {b}.
{b} percebeu: agora é {a} que todo mundo procura.`);
regra('clima', /^Pintou um clima entre (\d) e (\d)\.$/, `
Pintou um clima entre {a} e {b}.
{a} e {b} demoraram um pouco mais do que precisava naquele olhar.
{b} riu de uma coisa que {a} disse, e nem tinha graça.
{a} e {b} acham que ninguém percebeu.
{a} arrumou um motivo para sentar perto de {b}.
De novo {a} e {b}, conversando baixo. | n2
Já não dá para disfarçar: {a} e {b}. | n3`);
regra('fora', /^(\d) (paquerou|levou um fora de) (\d)(, mas não rolou)?\.$/, `
{a} paquerou {b}, mas não rolou.
{a} tentou um charme com {b}. Ficou no charme.
{b} foi gentil, mas disse não a {a}.
{a} ensaiou, falou, e {b} mudou de assunto.
{b} gosta de {a}. Só não desse jeito.`);
regra('namoro', /^(\d) e (\d) começaram a namorar\.$/, `
{a} e {b} começaram a namorar.
{a} e {b} apareceram de mãos dadas {o}.
{a} pegou na mão de {b}, e {b} não soltou.
Agora é oficial: {a} e {b} estão juntos.
Todo mundo já sabia. {a} e {b} foram os últimos a saber que estavam namorando.`);
regra('reuniao', /^(\d) chamou todo mundo para falar sobre (.+)\.$/, `
{a} chamou todo mundo para falar sobre {r}.
{a} bateu palmas {o}: era hora de falar sobre {r}.
"Precisamos conversar." {a} juntou o grupo por causa de {r}.
{a} não aguentou mais e pôs {r} na mesa.
{q}, {a} reuniu quem estava acordado. O assunto: {r}.
De novo {r}, e de novo é {a} que chama o grupo. | n2`);
regra('propos', /^(\d) propôs (.+)\.$/, `
{a} propôs {r}.
A ideia de {a}: {r}.
{a} levantou a mão e sugeriu {r}.
{a} defendeu {r}.`);
regra('decidiu', /^O grupo decidiu (.+) \((\d+) de (\d+) votos\)\.$/, `
O grupo decidiu {r} ({x} de {y} votos).
Ficou resolvido: {r}. Foram {x} de {y} votos.
{x} de {y} concordaram: {r}.
Por {x} votos em {y}, passou a ideia: {r}.`);
regra('luzacaba', /^Acabou a luz\.$/, `
Acabou a luz.
A luz piscou duas vezes e apagou.
Tudo ficou escuro de uma vez. | noite
O motor da geladeira parou, e só então perceberam: acabou a luz. | casa
Faltou luz. Alguém gritou, alguém riu.`);
regra('luzvolta', /^(\d) conseguiu religar a luz\.$/, `
{a} conseguiu religar a luz.
{a} mexeu num fio, prendeu a respiração, e a luz voltou.
Com um estalo, a luz voltou. Bateram palmas para {a}.`);
regra('febre', /^(\d) está com febre\.$/, `
{a} está com febre.
{a} acordou com o corpo quente e a voz fraca.
{a} disse que não era nada. A testa dizia outra coisa.
{a} está com calafrios.`);
regra('cuidou', /^(\d) cuidou de (\d)\.$/, `
{a} cuidou de {b}.
{a} ficou do lado de {b} até a respiração acalmar.
{a} trocou o pano da testa de {b} três vezes.
{b} não pediu, mas {a} cuidou.
{a} fez {b} beber água, devagar, gole por gole.`);
regra('dividiu', /^(\d) dividiu a própria comida com (\d)\.$/, `
{a} dividiu a própria comida com {b}.
{a} partiu o pouco que tinha em dois, e deu a {b} a metade maior.
{a} disse que estava sem fome e empurrou o prato para {b}. Era mentira.
{b} comeu. {a} ficou olhando, contente.`);
regra('contou', /^(\d) contou a (.+) que (.+)\.$/, `
{a} contou a {r} que {s}.
{r} ficou sabendo por {a} que {s}.
{a} puxou {r} para um canto: {s}.
"Você ficou sabendo?" {a} contou a {r} que {s}.
A notícia correu: {s}. Foi {a} quem contou a {r}.`);
regra('falapelas', /^(\d) descobriu que (\d) anda falando pelas costas\.$/, `
{a} descobriu que {b} anda falando pelas costas.
Chegou aos ouvidos de {a} o que {b} anda dizendo.
{a} chegou bem na hora em que {b} dizia seu nome.`);
regra('segredo', /^(\d) contou um segredo a (\d)\.$/, `
{a} contou um segredo a {b}.
{a} respirou fundo e contou a {b} o que nunca tinha dito.
{b} agora sabe uma coisa de {a} que ninguém mais sabe.
{q}, {a} abriu para {b} uma porta que estava trancada fazia anos.`);
regra('vazou', /^(\d) contou a (\d) um segredo de (.+)\.$/, `
{a} contou a {b} um segredo de {r}.
{a} tinha prometido. Mesmo assim, contou a {b} o segredo de {r}.
O segredo de {r} já não é segredo: {a} contou a {b}.`);
regra('chuva', /^Choveu forte e deu para juntar água\.$/, `
Choveu forte e deu para juntar água.
Puseram balde, panela e bacia na chuva. Deu para juntar água.
A chuva veio, e com ela, água para beber.`);
regra('radio', /^O rádio falou em equipes de resgate na região\.$/, `
O rádio falou em equipes de resgate na região.
Entre um chiado e outro, o rádio disse "resgate".
Uma voz no rádio citou um lugar perto daqui. Todo mundo parou de mastigar.
O rádio pegou por vinte segundos. Bastou: ainda estão procurando.`);
regra('magoaacerto', /^(\d) percebeu que (\d) estava com mágoa, perguntou, e os dois se acertaram\.$/, `
{a} percebeu que {b} estava com mágoa, perguntou, e os dois se acertaram.
"Você tá diferente comigo." {a} perguntou, {b} contou, e passou.
{a} perguntou a {b} o que tinha feito de errado. Era só isso que faltava.`);
regra('reparo', /^No meio da briga, (\d) baixou o tom, e (\d) também\.$/, `
No meio da briga, {a} baixou o tom, e {b} também.
{a} parou no meio da frase e pediu desculpa a {b}. A briga acabou ali.
{a} e {b} iam brigar feio, mas {a} riu de nervoso e desarmou os dois.
{a} disse "eu não quero brigar com você", e {b} soltou o ar.`);
regra('elo', /^(\d) e (\d) descobriram que a vida deles já tinha se cruzado antes\.$/, `
{a} e {b} descobriram que a vida deles já tinha se cruzado antes.
{a} e {b} compararam datas e lugares, e ficaram sem fala: já tinham se cruzado.
O mundo é pequeno: {a} e {b} têm um passado em comum e não sabiam.`);
regra('opiniao', /^(\d) fez (\d) mudar de ideia numa discussão\.$/, `
{a} fez {b} mudar de ideia numa discussão.
{b} entrou na discussão com uma certeza e saiu com a de {a}.
{a} não levantou a voz, e {b} acabou concordando.`);
regra('deucerto', /^Deu certo (.+)\.$/, `
Deu certo {r}.
A ideia pegou: {r}. Todo mundo sente a diferença.
Quem duvidou teve que admitir: valeu a pena {r}.`);
regra('desistiu', /^O grupo desistiu de (.+): não adiantou\.$/, `
O grupo desistiu de {r}: não adiantou.
Ninguém mais cumpria. Acabou a ideia de {r}.
{r}? Durou pouco.`);

const vivos = m => { let n = 0; for (const p of m.gente) if (p.vivo) n++; return n; }, OUTROS = /(^|[^a-zà-ú])(d?o grupo|todo mundo|todos|todas|o pessoal|os outros|as outras|a turma|cada um|juntos|gente!|duas dão palpite)(?![a-zà-ú])|algu[ée]m (?!que já)|ningu[ée]m (?!respondeu)/i, PARA = /(mostrou|contou|chamou|avisou|disse)? para (o grupo|todo mundo|todos|o pessoal)(?![a-zà-ú])/g;
const semOutros = t => t.replace(PARA, (z, v) => v ? z : '');
J.paraQuantos = (m, l, f) => { if (vivos(m) > 1) return l; const r = l.filter(x => !OUTROS.test(semOutros(f ? f(x) : x))); return r.length ? r : l; };
const COND = {
  so: m => vivos(m) < 2, noite: m => J.hora(m) >= 18 || J.hora(m) < 5, casa: m => !!(m.onde && m.onde.casa), preso: m => m.din.saida !== 'livre', n2: (m, x) => x.n > 1, n3: (m, x) => x.n > 2,
  briga: (m, x) => !!(x.p && x.q && (x.p.brigas[x.q.id] > 0 || J.rel(x.p, x.q.id).mag > 20)),
};
J.quando = m => { const h = J.hora(m); return h < 5 ? 'de madrugada' : h < 7 ? 'antes de o dia clarear' : h < 9 ? 'logo cedo' : h < 11.5 ? 'no meio da manhã' : h < 14 ? 'na hora do almoço' : h < 17 ? 'no meio da tarde' : h < 19 ? 'no fim da tarde' : h < 22 ? 'à noite' : 'tarde da noite'; };
J.narrar = (m, txt, ids) => {
  const g = ids.map(i => J.gente(m, i)).filter(Boolean); let t = txt; const ord = m.gente.filter(p => txt.indexOf(p.nome) >= 0).sort((a, b) => b.nome.length - a.nome.length), marc = []; for (const p of ord) { const s = t.split(p.nome); if (s.length > 1) { marc.push(p); t = s.join('\u0001' + (marc.length - 1) + '\u0002'); } }
  const quem = []; t = t.replace(/\u0001(\d+)\u0002/g, (z, i) => { const p = marc[+i]; let k = quem.indexOf(p); if (k < 0) { quem.push(p); k = quem.length - 1; } return String.fromCharCode(0xE000 + k); });
  const cru = t.replace(/[\uE000-\uE0FF]/g, c => String(c.charCodeAt(0) - 0xE000)), volta = s => s.replace(/[\uE000-\uE0FF]/g, c => quem[c.charCodeAt(0) - 0xE000].nome);
  for (const x of R) {
    const z = x.re.exec(cru); if (!z) continue; if (/[0-9]/.test(txt) && !/votos|decidiu/.test(x.re.source) && /\d/.test(txt.replace(/\s\d+\s/g, ''))) return { txt, k: x.k, n: 1 };
    const nm = i => i == null ? '' : quem[+i] ? quem[+i].nome : '', bruto = s => s.replace(/\b(\d+)\b/g, (y, i) => quem[+i] ? quem[+i].nome : y), c = {}; let a, b, e, r = '', s = '';
    if (/^flagra2?$/.test(x.k)) { r = bruto(z[1]); c.v = z[2]; a = nm(z[3]); } else if (x.k === 'grupo') r = bruto(z[1]); else if (x.k === 'contou') { a = nm(z[1]); r = bruto(z[2]); s = bruto(z[3]); } else if (x.k === 'fora') { a = nm(z[1]); b = nm(z[3]); } else if (/^(decidiu)$/.test(x.k)) { r = z[1]; c.x = z[2]; c.y = z[3]; } else if (/^(deucerto|desistiu)$/.test(x.k)) r = z[1]; else { const v = [], w = []; for (let i = 1; i < z.length; i++) if (z[i] != null) { if (x.so[i - 1]) v.push(nm(z[i])); else w.push(bruto(z[i])); } a = v[0]; b = v[1]; e = v[2]; r = w[0] || ''; s = w[1] || ''; }
    const kv = x.k + ':' + (x.k === 'briga' || x.k === 'paz' || x.k === 'pazfalha' ? ids.slice(0, 2).sort((p, q) => p - q).join('-') : ids.slice(0, 2).join('-')), n = (m.vezes[kv] = (m.vezes[kv] || 0) + 1); m.vezes[x.k] = (m.vezes[x.k] || 0) + 1;
    const X = { n, p: g[0], q: g[1] }, l = J.paraQuantos(m, x.l.filter(L => L.c.every(k => COND[k](m, X))), y => y.t), L = J.sortearNovo(m, l, y => 1 + y.c.length * 1.6); if (!L) return { txt, k: x.k, n };
    const R1 = r.replace(/^(o|a|os|as) /, z2 => z2).replace(/^e uma /, 'uma '), o = g[0] && g[0].c >= 0 && !g[0].fora ? J.no(m, g[0]) : 'por ali', so = COND.so(m) ? semOutros : z2 => z2, sai = L.t.replace(/\bd\{r\}/g, 'd' + r).replace(/\{(\w)\}/g, (y, k) => k === 'a' ? a : k === 'b' ? b : k === 'c' ? e : k === 'r' ? r : k === 'R' ? R1 : k === 's' ? s : k === 'o' ? o : k === 'q' ? J.quando(m) : k === 'n' ? String(n) : c[k] || '');
    return { txt: J.maiuscula(J.contrair(so(sai)).trim()).replace(/([.!?] )([a-zà-ú])/g, (y, a1, b1) => a1 + b1.toUpperCase()).replace(/\.\.$/, '.').replace(/ +([.,?!:])/g, '$1').replace(/  +/g, ' '), k: x.k, n, geral: m.vezes[x.k] };
  }
  return { txt: COND.so(m) ? semOutros(volta(t)) : volta(t), k: '', n: 1 };
};
const novo = (m, txt) => {
  let k = txt; for (const p of m.gente.concat(m.pets || [])) k = k.split(p.nome).join('N'); k = J.marca(k.replace(/\d+/g, '#')); const B = m.batido || (m.batido = {}), b = B[k], v = b ? b[0] * Math.pow(.5, (m.t - b[1]) / 2600) : 0, sim = v < 1;
  B[k] = [Math.round((v + (sim ? 1 : .12)) * 100) / 100, m.t]; const l = Object.keys(B); if (l.length > 420) for (const x of l) if (m.t - B[x][1] > 4000 || l.length > 900) delete B[x]; return sim;
};
const DELAS = { do: 'da', ao: 'à', no: 'na', pelo: 'pela' }; J.entreElas = (txt, g) => { const l = g.filter(p => p && p.nome && txt.indexOf(p.nome) >= 0); return l.length < 2 || l.some(p => p.apres !== 'a') ? txt : txt.replace(/(^|[ ,])um ((?:(?:com|para|sobre|contra) )?)(do|ao|no|pelo|o) outro(?![a-zà-ú])/g, (y, x, c, k) => x + 'uma ' + c + (k === 'o' ? 'a' : DELAS[k]) + ' outra').replace(/(^|[ ,])(d|n|pel)?os dois(?! lados)(?![a-zà-ú])/g, (y, x, c) => l.length > 2 ? y : x + (c || '') + 'as duas').replace(/ dois juntos/g, ' duas juntas').replace(/as duas juntos/g, 'as duas juntas'); };
const CRUA = J.contar, BASE = (m, peso, txt, quem) => CRUA(m, peso, J.entreElas(txt, (quem || []).map(p => p.id ? p : J.gente(m, p))), quem), PAPO = { prosa: 1, prosa3: 1, falamde: 1, naroda: 1, casinho: 1 };
J.contar = (m, peso, txt, quem) => {
  const ids = (quem || []).map(p => p.id || p); const crua = () => COND.so(m) ? semOutros(txt) : txt; if (!m.ditas || !m.vezes || peso < 1) return BASE(m, peso, crua(), quem); if (peso < 2) { if (!novo(m, txt)) return BASE(m, 0, crua(), quem); const y = J.narrar(m, txt, ids); BASE(m, 1, y.txt, quem); const D = m.diario[m.diario.length - 1]; if (y.k) D.k = y.k; if (PAPO[y.k]) D.papo = 1; return; } const x = J.narrar(m, txt, ids); let w = peso;
  if (x.k && !/namoro|elo|segredo/.test(x.k)) { if (x.n > 2) w--; if (x.n > 5) w--; if (x.geral > 9 && w > 2) w--; } const s0 = m.seq; BASE(m, Math.max(0, w), x.txt, quem); if (x.k && m.seq !== s0 && m.diario.length) m.diario[m.diario.length - 1].k = x.k;
};
J.CRONICAS = R; J.regraDoDiario = regra;
J.varia = (m, k, x) => k === 'separou' ? x.a.nome + ' separou a briga entre ' + x.b.nome + ' e ' + x.c.nome + '.' : '';
})(MLS);
