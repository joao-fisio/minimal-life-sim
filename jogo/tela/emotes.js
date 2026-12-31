(function (J) {
'use strict';
const E = J.Emotes = { N: 12 }, COR = J.CORES_DO_LANCE, D = {}, limpo = e => String(e).replace(/\uFE0F/g, '');
const CABECA = '...kkkkkk.../.kkaaaaaakk./.kaaaaaaaak./kaaaaaaaaaak/kaaaaaaaaaak/kaaaaaaaaaak/kaaaaaaaaaak/kaaaaaaaaaak/kAaaaaaaaaAk/.kAaaaaaaAk./.kkAAAAAAkk./...kkkkkk...', PELE = { calor: { a: 'o', A: 'r' }, raiva: { a: 'r', A: 'R' }, frio: { a: 'i', A: 'b' }, enjoo: { a: 'v', A: 'V' }, bebe: { a: 'q', A: 'Q' } };
const PARTE = {
  normal: '3,4,k/k 8,4,k/k', alegre: '2,4,.k./k.k 7,4,.k./k.k', calmo: '2,5,kkk 7,5,kkk', dorme: '2,4,k.k/.k. 7,4,k.k/.k.', grande: '3,3,kk/kw/kk 7,3,kk/kw/kk', susto: '2,3,kwk/wkw/kwk 7,3,kwk/wkw/kwk', xis: '2,3,k.k/.k./k.k 7,3,k.k/.k./k.k', aperta: '2,3,k../.kk/k.. 7,3,..k/kk./..k', amor: '1,3,r.r/rrr/.r. 8,3,r.r/rrr/.r.', brilho: '1,3,.w./www/.w. 8,3,.w./www/.w.', lado: '2,4,wwk/wwk 7,4,wwk/wwk', cima: '2,3,kkk/www/www 7,3,kkk/www/www', pisca: '3,4,k/k 7,4,kkk', tonto: '2,3,kkk/k.k/kkk 7,3,kkk/k.k/kkk', molhado: '2,3,kkk/kwk/kbb 7,3,kkk/kwk/bbk', escuro: '1,3,kkkkkkkkkk/.kgk..kgk./.kkk..kkk.', oculos: '1,3,kkkk..kkkk/kwwkkkkwwk/kkkk..kkkk 3,4,k 8,4,k', maos: '1,2,qqqqqqqqqq/qqkqkqkqqq/qqkqkqkqqq/kkkkkkkkkk', espia: '1,2,qqqqqqqqqq/qqkqkqkkkq/qqkqkqkwkq/kkkkkkkkkk',
  sorriso: '3,7,k....k/.kkkk.', riso: '3,7,kkkkkk/kwwwwk/.krrk./..kk..', gargalha: '2,6,kkkkkkkk/kwwwwwwk/.krrrrk./..kkkk..', reto: '4,8,kkkk', triste: '3,8,.kkkk./k....k', bico: '5,7,kk/kk', oh: '4,7,.kk./kRRk/.kk.', grito: '3,6,.kkkk./kRRRRk/kRrrRk/.kkkk.', torto: '4,7,...kk/.kk../k....', meio: '4,7,....k/kkkk.', dentes: '3,7,kkkkkk/kwkwwk/kkkkkk', lingua: '3,7,kkkkkk/.krrk./..rr..', onda: '3,7,.k..k./k.kk.k', baba: '3,7,k....k/.kkkbb/....bb', ziper: '3,8,kckckck/.k.k.k.', sem: '', sopra: '7,7,kk/kk 9,7,ccc/.cc', cobre: '2,6,qqqqqqqq/qkqkqkqq/.kkkkkk.', mascara: '1,6,kwwwwwwwwk/.wwwwwwww./.kccccccck',
  cifra: '2,3,.VV/VV./.VV/VV. 7,3,.VV/VV./.VV/VV.', grisalho: '3,0,cwcwcw 2,1,cwcwcwcw 0,3,kc/kw/kc 10,3,ck/wk/ck',
  brava: '2,2,k../.kk 7,2,..k/kk.', aflita: '2,2,.kk/k.. 7,2,kk./..k', uma: '7,2,kkk', corado: '1,6,pp 9,6,pp', lagrima: '3,6,b/b/i', choro: '3,6,b/b/b/b 8,6,b/b/b/b', gota: '9,0,.b./bib/.b.', febre: '7,8,kk../rwk./.kwk/..kk', testa: '2,1,iiiiiiii/bbbbbbbb', faixa: '2,1,wwwwwwww/wwrwwwww/..rrr...', dedo: '5,6,kk/qq/qq/qq/qq/kk', queixo: '1,8,.kk.../kqqkk./kqqqqk/.kkkk.', bufa: '0,8,cc./ccc 9,8,.cc/ccc', festa: '3,0,...l../..lal./.lllll', aureola: '3,0,aaaaaa/a....a', explode: '2,0,o.r.o.o./.rorrro./oraaraoo', zz: '8,0,lll./.l../lll.', nariz: '5,6,rr/rr', lenco: '3,7,.wwww./wwwwww/wwccww', capuz: '1,1,llllllllll/l........l', dica: '9,0,aa/aa/.k', baixo: '3,5,k.k..k/......' };
const ROSTO = `
🙂 normal sorriso
😊☺ alegre sorriso corado
😄 alegre riso
😂 alegre gargalha choro
😅 alegre riso gota
😌 calmo sorriso
😮 normal oh
😲 grande oh
😱 susto grito testa
😨 susto oh testa
😰 aflita normal triste gota testa
😟 aflita normal triste
😕 normal torto
😔 calmo triste aflita
😞 dorme triste
😣😖 aperta onda
😩😫 xis grito aflita
😢 normal triste lagrima aflita
😭 dorme grito choro
🥲 normal sorriso lagrima
🥹🥺 molhado triste
😤 brava calmo torto bufa
😠 brava normal triste
😡 brava normal triste .raiva
😾 brava normal dentes .raiva
😒 lado reto
🙄 cima reto
😏 pisca meio
🤨 normal reto uma
😐 normal reto
😶 normal sem
😬 normal dentes
😳 grande bico corado
😮‍💨 calmo sopra
🤫 normal dedo
🤐 normal ziper
🤔 normal reto uma queixo
🥵 xis lingua gota .calor
🥶 aperta dentes .frio
🤒 dorme reto febre
🤕 dorme triste faixa
😷 dorme mascara
🤧 aperta lenco nariz
🤢 xis onda .enjoo
🥴 tonto onda corado
😵 xis oh
🤯 susto oh explode
🥱 dorme grito
😴 dorme bico zz
😪 dorme reto gota zz
😋 alegre baba
😝 aperta lingua
😜 pisca lingua
🥳 alegre riso festa
🤩 brilho riso
😍 amor riso
😎 escuro sorriso
🤓 oculos riso
😇 alegre sorriso aureola
🙈 maos sorriso
🫣 espia bico
🙊 normal cobre
🤦 maos triste
👶🚼 normal bico corado .bebe
🧒 alegre riso .bebe
🤷 lado torto aflita
🤭 alegre cobre corado
🤑 cifra lingua
🫥 calmo sem .frio
🧓 normal sorriso grisalho
`;
const COISA = `
💕💞💘 .kk.kk....../krrkrrk...../krrrrrk...../krrrrrk.kk.k/.krrrk.kppkp/..krk..kpppp/...k...kpppp/........kppp/.........kpk/..........k.
❤ =..kkk./.krrrk/krrrrr/krrrrr/krrrrr/.krrrr/..krrr/...krr/....kr/.....k
💛 @❤ r>a
💌 kkkkkkkkkkkk/kwkwwwwwwkwk/kwwkwwwwkwwk/kwwwkrrkwwwk/kwwwrrrrwwwk/kwwwwrrwwwwk/kwwwwwwwwwwk/kcccccccccck/kkkkkkkkkkkk
💬 .kkkkkkkkkk./kbbbbbbbbbbk/kbbbbbbbbbbk/kbwwbwwbwwbk/kbwwbwwbwwbk/kbbbbbbbbbbk/kBBBBBBBBBBk/.kkkkBBkkkk./.....kBk..../......kk....
💭 ...kkkkkk.../.kkcccccckk./kccccccccccc/kcccccccccck/kcccccccccck/.kkcccccckk./...kkkkkk.../.kk........./kcck......../.kk........./...k........
👋 ...k.k.k..../..kqkqkqk.../..kqkqkqkk../..kqkqkqkqk./k.kqqqqqkqk./kkkqqqqqqqk./kqkqqqqqqqk./kqqqqqqqqqk./.kqqqqqqqk../..kqqqqqqk../...kQQQQk.../....kkkk....
✋ @👋 q>q
🙋 ...kk......./..kqqk....../..kqqk....../...kqk.kkkk./...kqkkMMMMk/...kqkkMqqMk/...kqkkqkqkk/...kbkkqqqqk/...kbbkkkkk./....kbbbbbbk/.....kbbbbbk/.....kkkkkkk
🙅 k..........k/kk.kkkkkk.kk/kqkMMMMMMkqk/.kqkqqqqkqk./..kqkqqkqk../...kqkkqk.../....kqqk..../...kqkkqk.../.kkqkbbkqkk./.kqkbbbbkqk./..kbbbbbbk../..kkkkkkkk..
👍 .....kk...../....kqqk..../....kqqk..../...kqqk...../kkkqqkkkkk../kbkqqqqqqqk./kbkqqqqkkk../kbkqqqqqqqk./kbkqqqqkkk../kbkqqqqqqk../kkkqqqkkk.../...kkkk.....
👎 @👍 ^
🤝 kkk......kkk/kbbkk..kkrrk/kbbqqkkqqrrk/kbbqqqqqqrrk/kbbqqqQqqrrk/kbbqqQqqqrrk/kbbkqqqqkrrk/kkk.kqqk.kkk/.....kk.....
🙏 =.....k/....kQ/....kQ/...kqQ/...kqQ/..kqqQ/..kqqQ/.kqqqQ/.kqqqk/kbbqk./kbbbk./kkkk..
🤲 kk........kk/kqkk....kkqk/kqqqk..kqqqk/kqqqqkkqqqqk/kqqqqqqqqqqk/.kqqqqqqqqk./.kqqqqqqqqk./..kbbkkbbk../..kbbk.kbbk./..kkk...kkk.
👏🙌 .a..a..a..../..a.a.a...../...k.k..k.../..kqkqkkqk../..kqqqqkqqk./k.kqqqqqqqk./kkqqqqqqqqk./kqqqqqqqqqk./.kqqqqqqqk../..kqqqqqk.../...kbbbk..../...kkkkk....
☝👆 ...kk......./..kqqk....../..kqqk....../..kqqk....../..kqqkkkkk../..kqqkqkqkk./.kkqqkqkqkqk/kqkqqqqqqqqk/kqqqqqqqqqqk/.kqqqqqqqqk./..kbbbbbbk../..kkkkkkkk..
👉 ......kkkk../..kkkkqqqqk./kkqqqqqqkkkk/bkqqqqqqqqqk/bkqqqqqkkkk./bkqqqqqqk.../bkqqqqkk..../bkqqqqqk..../bkkqqqkk..../kk.kkk......
🫵 @👉 <
✊ .kkkkkkkk.../kqqkqqkqqk../kqqkqqkqqkk./kqqkqqkqqkqk/kqqqqqqqqqqk/kqqqkkkkqqqk/kqqqqqqqqqk./.kqqqqqqqk../..kbbbbbk.../..kkkkkkk...
💪 ..kkkk....../.kqqqqk...../.kqqqkk...../.kqqqk....../..kqqk..kkk./..kqqk.kqqqk/..kqqkkqqqqk/.kqqqqqqqqqk/.kqqqqqqqqk./.kqqqqqqqk../..kkkkkkk...
🤞 ...kk.kk..../..kqqkqqk.../..kqqkqqk.../...kqqqk..../...kqqqk..../..kqqkqqkkk./.kkqqkqqqkqk/kqkqqqqqqqqk/kqqqqqqqqqqk/.kqqqqqqqqk./..kbbbbbbk../..kkkkkkkk..
🫶 .kkk....kkk./kqqqkkkkqqqk/kqkkrrkrrkqk/kqkrrrrrrkqk/kqqkrrrrkqqk/.kqqkrrkqqk./..kqqkkqqk../...kqqqqk.../...kbkkbk.../...kkk.kkk..
👂 ...kkkkk..../..kqqqqqk.../.kqqkkkqqk../.kqkQQQkqk../.kqkQqQkqk../..kkQqkqqk../....kQqqk.../...kQqqk..../...kqqk...../...kqqk...../....kk......
🫂 ..kkk..kkk../.kMMMkkoook./.kMqqkkqqok./.kqqqqqqqqk./..kqqqqqqk../.kbbkqqkrrk./kbbbbkkrrrrk/kbbqqqqqrrrk/kbbbbqqqqqrk/.kbbbbrrrrk./.kkkkkkkkkk.
👪👨‍👩‍👧 .kk......kk./kMMk....kook/kqqk....kqqk/.kk..kk..kk./kbbkkMMkkrrk/kbbbkqqkrrrk/kbbbqkkqrrrk/kbbkaaaakrrk/kbbkaaaakrrk/kGGkkaakkLLk/kkk.kkkk.kkk
💃 .....kkk..../....kMMMk.../....kqqMk.../.kk..kqk..../kqqkkrrkkkk./.kkqqrrqqqqk/....krrkkkk./...krrrrk.../..krrrrrrk../.krrrrrrrrk./..kkqkkqkk../....k..k....
🏃🚶 .....kkk..../....kMMMk.../....kqqqk.../.....kkk..../...kkbbkk.../..kqkbbkqk../...kkbbbkk../....kGGGk.../...kGGkGGk../.kkGk..kGk../kGGk....kGk./.kk......kk.
🏊 .....kkk..../....krrrkkk./....kqqqqqqk/.k..kqqkkkk./k.k.kkbbk.../....bbbbbbk./.bb..bb..bb./b..bb..bb..b/............/.bb..bb..bb./b..bb..bb..b
🏋 kk........kk/kGkkkkkkkkGk/kGkqkkkkqkGk/kkkqkMMkqkkk/..kqkqqkqk../..kqqkkqqk../...kbbbbk.../...kbbbbk.../...kGGGGk.../..kGGkkGGk../..kkk..kkk..
🤸 .kk......kk./kqqk....kqqk/.kqqkkkkqqk./..kqbbbbqk../...kbbbbk.../...kbGGbk.../..kGGkkGGk../.kGGk..kGGk./kqqkkMMkkqqk/.kkkqqqqkkk./...kqqqqk.../....kkkk....
🤰 ....kkkk..../...kMMMMk.../...kMqqMk.../...kMqqMk.../...kkqqkk.../..kppppppk../..kpppppppk./.kqkpppPpqk./..kppppPpk../..kppppppk../...kppppk.../...kkkkkk...
🧖 ...kkkkkk.../..kwwwwwwk../.kwccccccwk./.kkkkkkkkkk./.kqqkqqkqqk./.kqqqqqqqqk./.kqqkkkkqqk./..kqqqqqqk../.kwwkqqkwwk./kwwwwwwwwwwk/kwccwwwwccwk/kkkkkkkkkkkk
🕵 ....kkkk..../...kmmmmk.../...kMMMMk.../kkkkkkkkkkkk/.kqqqqqqqqk./.kqkkqqkkqk./.kqqqqqqqqk./..kqqkkqqk../.kTTkqqkTTk./kTTTTkkTTTTk/kTTTTTTTTTTk/kkkkkkkkkkkk
💇 .kkkkkk...../kMMMMMMk..kk/kMqqqqMk.kck/kqkqqkqkkck./kqqqqqqkck../.kqkkqkkckk./..kkkkkk.kck/.kllllllkkkk/klllllllk.../klllllllk.../kkkkkkkkk...
👽 =..kkkk/.kvvvv/kvvvvv/kvvvvv/kvkkvv/kvkkkv/kvvkkv/.kvvvv/.kvvvk/..kvvv/...kkk
🐾 ..kk....kk../.kMMk..kMMk./.kMMk..kMMk./kkkk.kk.kkkk/kMMkkMMkkMMk/kMMkMMMMkMMk/.kkMMMMMMkk./..kMMMMMMk../..kMMMMMMk../...kMkkMk.../....k..k....
🐶🐕🦮 .kk......kk./kMMkkkkkkMMk/kMMTTTTTTMMk/kMMTkTTkTMMk/kMkTkTTkTkMk/.kkTTkkTTkk./..kTTkkTTk../..kTkTTkTk../..kTTkkTTk../...kTrrTk.../....krrk..../.....kk.....
🐱 =kk..../kok.../kookkk/kooooo/kokooo/kokoow/.koowp/koowkw/.koowk/..kwww/...kkk
🐰 ..kk....kk../.kwwk..kwwk./.kwpk..kpwk./.kwpk..kpwk./.kwwkkkkwwk./.kwwwwwwwwk./kwwkwwwwkwwk/kwwkwwwwkwwk/kwpwwppwwpwk/.kwwwkkwwwk./..kwwwwwwk../...kkkkkk...
🐹 =.kk.../kopkkk/kooooo/kowwoo/kwkwwo/kwkwww/kpwwwp/kpwwkw/.kwwwk/..kwww/...kkk
🐠 .....kk...../k...kook..../kk.kkoookk../kokowooowok./kooowooowokk/kooowooowoko/kooowooowook/kokowooowok./kk.kkoookk../k...kook..../.....kk.....
🦜 ...kkkk...../..kvvvvk..../..kvwkvkk.../..kvvvkaak../..krrvvkk.../.krrrvvk..../.krbbvvk..../.kbbbvvk..../..kbbvk...../..kbbkkkk.../...kbbkmm.../....kkk.....
🐦 ....kkkk..../...kbbbbk.../..kbbbkbk.../..kbbbbbakk./.kbbbbwwkaak/kbbBbwwwkkk./kbBBbwwwk.../.kbbbwwk..../..kkkkkk..../....o.o...../...oo.oo....
🐤🐥 ....kkkk..../...kaaaak.../..kaakaak.../..kaaaaaook./..kaaaaakkk./.kaaaaaak.../kaaAAaaak.../kaAAAaaak.../.kaaaaak..../..kkkkkk..../....o.o...../...oo.oo....
🐔 .....rr...../....rrrr..../....kwwwk.../k..kwwkwk.../kkkkwwwwook./kwwwwwwrkk../kwwccwwwk.../kwcccwwwk.../.kwwwwwk..../..kkkkkk..../....o.o...../...oo.oo....
🦆 ...kkkk...../..kVVVVk..../..kVVkVkk.../.kkVVVVook../..kwwwwkk.../k..kmmk...../kkkkmmmkkkk./kccccmmmmmmk/.kcccccmmmk./..kkkkkkkk../...o..o...../..oo.oo.....
🕊 ......kkk.../..kk.kwwwk../.kwwkkwkwok./.kwwwwwwwkk./kwwwwwwwwk../kwcwwwwwk.../.kwcwwwk..../..kkwwk...../.vv.kkk...../..vvv......./....v.......
🐷 =kk..../kpk.../kppkkk/kppppp/kpkppp/kpkppP/kppkPP/kpkPkP/kppkPP/.kppkk/..kkkk
🐐 k..........k/kk........kk/.kckkkkkkck./.kkwwwwwwkk./kwwkwwwwkwwk/.kkkwwwwkkk./...kwwwwk.../...kwccwk.../...kckkck.../....kcck..../....kcck..../.....kk.....
🐑 ..kkk.kkk.../.kwwwkwwwk../kwwwwwwwwwk./kwwwwwkkkkk./kwwwwkGGGGGk/kwwwwkGwGwGk/kwwwwkGGGGGk/.kwwwwkGGGk./..kkkkkkkk../...kGk.kGk../...kkk.kkk..
🐢 ...kkkk...../.kkVVVVkk.../kVVvVVvVVk../kVvvvvvvVk../VVVvVVvVVkkk/VVVvVVvVVkvk/kkkkkkkkkvvk/kvvvvvvvvkk./.kvkkkkvvk../.kkk..kkk...
🦎 .kkkk......./kvvvvk....../kvkvvkkk..../kvvvvvvvkk../.kkkvVvVvvk./..kvkkvvvvvk/.kvk..kvkkvk/.kk..kvk.kvk/.....kk.kvvk/....kkkkvvk./...kvvvvvk../....kkkkk...
🐍 ..kkkkk...../.kvvvvvk..../.kkvvkvkrr../.kvvvvvk..../..kkkkvvk.../....kvVvk.../..kkvVvk..../.kvvVvk...kk/kvVvkk..kkvk/kvvVvkkkvvk./.kvvVvvvvk../..kkkkkkk...
🕷 k..kkkkkk..k/.kkGGGGGGkk./k.kGrGGrGk.k/.kkGGGGGGkk./..kGGrrGGk../.kkGGrrGGkk./k.kGGGGGGk.k/k..kGGGGk..k/...kkkkkk...
🐞 ....k..k..../.....kk...../...kkkkkk.../..krrkkrrk../.krkrkkrkrk./.krrrkkrrrk./krrkrkkrkrrk/krrrrkkrrrrk/.krkrkkrkrk./..krrkkrrk../...kkkkkk...
🦁 =..kkkk/.kMMMM/kMMMMM/kMMaaa/kMakaa/kMakaa/kMaaak/kMMaaa/kMMaaw/.kMMaa/..kkkk
🐚 =.....k/...kkp/..kpPp/.kpPpP/.kpPpP/kpPpPp/kpPpPp/kPpPpP/.kpPpP/..kkkp/....kk
💧 =.....k/.....k/....kb/....kb/...kbb/..kbbb/.kbbbb/.kbwbb/.kbbbb/..kbbb/...kkk
💦 ..........k./...k.....kbk/..kbk....kbk/..kbk...kbbk/.kbbbk..kbbk/.kbbbk...kk./kbbbbbk...../kbwbbbk.k.../kbbwbBk.bk../.kbbBk.kbbk./..kkk...kk..
🔥 .....k....../....kok...../....kook.k../.k..koookok./kok.kooooook/kookoooaoook/koooooaaoook/kooooaaaaook/kooaaawaaaok/.koaawwwaak./..koawwwak../...kkkkkk...
💡 =...kkk/..kaaa/.kawaa/.kwaaa/.kaaaa/.kaaaA/..kaaA/...kaA/...kcc/...kgg/....kc/.....k
✨🌟 ....k......./...kak..k.../...kak.kak../.kkaaakkak../kaaawaaak.../.kkaaakk.k../...kak..kak./...kak.kaaak/....k...kak./.k.......k../kak........./.k..........
⭐ =.....k/....ka/....ka/kkkkaa/kaaaaa/.kaaaa/..kaaa/..kaaa/.kaaaa/.kaakk/.kkk..
🌙🌗 ...kkkkk..../..kaaak...../.kaaak....../kaaak......./kaaak......./kaaak......./kaaaak....k./kaaaaakkkkak/.kaaaaaaaak./..kaaaaaak../...kkkkkk...
💤 ......kkkkkk/......kllllk/......kkklk./........klk./kkkkk..klkkk/klllk.kllllk/kklk..kkkkkk/.klkk......./klllk......./kkkkk.......
💢 ...kk..kk.../...krkkrk.../..krrk.rrk../kkrrk..krrkk/krrk....krrk/.kk......kk./.kk......kk./krrk....krrk/kkrrk..krrkk/..krrk.rrk../...krkkrk.../...kk..kk...
💥 k....k...k../kk..kok.kok./kokkkookook./.koooaaook../..koaaaaok../kkoaawwaaokk/kooaawwaaook/.kkoaaaaokk./..kooaaook../.koookkkook./.kkk...k.kk.
🗯 k..kk..kk..k/kkkwwkkwwkkk/.kwwwwwwwwk./.kwwwrrwwwk./kwwwwrrwwwwk/kwwwwrrwwwwk/.kwwwwwwwwk./.kwwwrrwwwk./kkwwwwwwwkkk/.kkwwkkwk..k/kwk.k..k..../kk..........
❓ ..kkkkkk..../.kbbbbbbk.../kbbkkkkbbk../kbbk..kbbk../.kk..kbbbk../....kbbbk.../...kbbbk..../...kbbk...../....kk....../...kbbk...../...kbbk...../....kk......
❗ =....kk/...krr/...krr/...krr/...krr/...krr/....kr/....kk/...krr/...krr/....kk
⚡🔋 ......kkkk../.....kaaak../....kaaak.../...kaaak..../..kaaakkkk../..kaaaaaak../...kkkaaak../....kaaak.../...kaaak..../...kaak...../..kakk....../..kk........
🎵🎶 ....kkkkkkk./....klllllk./....klllllk./....klkkklk./....klk.klk./....klk.klk./..kkklk.klk./.klllkkkllk./kllllkklllk./klllk.klllk./.kkk...kkk..
🎯 =...kkk/..krrr/.krwww/krwwrr/krwrrr/krwrrw/krwrrw/krwrrr/krwwrr/.krwww/..krrr/...kkk
🔄 ...kkkkk..k./..kvvvvvkkk./.kvkkkkkvvk./kvk....kvvk./kk....kkkkk./............/.kkkkk....kk/.kvvk....kvk/.kvvkkkkkvk./.kkkvvvvvk../.k..kkkkk...
🔤 ............/kkkk..kkkk../kbbkk.krrrk./kbkbk.krkkrk/kbkbk.krrrk./kbbbk.krkkrk/kbkbk.krrrk./kkkkk.kkkk..
🔇 ....kk....../...kck.k..k./kkkcck.kk.../kccccck.kk../kccccck.kk../kccccck.kk../kkkcck.k..k./...kck....../....kk......
🚷🚧 kkkkkkkkkkkk/kaakkaakkaak/kakkaakkaakk/kkaakkaakkak/kkkkkkkkkkkk/..kck..kck../..kck..kck../..kck..kck../.kkkkkkkkkk.
⚖ =.....k/....ka/.kkkka/.kaaaa/kk.kka/k.k.ka/k..kka/kkkkka/kaakka/.kk.ka/...kka/..kkkk
♟ =....kk/...kcc/...kcc/....kc/...kkk/..kccc/...kkc/....kc/....kc/...kcc/..kccc/..kkkk
🏁 .kk........./.kwkkwwkkwwk/.kwkkwwkkwwk/.kkwwkkwwkkk/.kkwwkkwwkkk/.kwkkwwkkwwk/.kwkkwwkkwwk/.kkkkkkkkkkk/.kk........./.kk........./.kk.........
🚩 .kk........./.kkkk......./.krrrkk...../.krrrrrkk.../.krrrrrrrkk./.krrrrrkk.../.krrrkk...../.kkkk......./.kk........./.kk........./.kk.........
🏠🏘🏰🏫 =.....k/....kr/...krr/..krrr/.krrrr/krrrrr/kktttt/.kttkk/.ktkbb/.ktkbb/.kttkk/.kkkkk
🏙🌃🌇 .....kkkk.../.....kLLk.../.kkk.kaLk.../.kBk.kLak.../.kakkkLLkkk./.kBkBkaLklk./.kakakLakak./.kBkBkLLklk./.kakakaLkak./.kkkkkkkkkk.
🌱 ............/.kkk....kkk./kvvvk..kvvvk/kvvvvkkvvvvk/.kvvVkkVvvk./..kkkVVkkk../....kVVk..../....kVVk..../..kkkVVkkk../.kmmmmmmmmk./kMMMMMMMMMMk/kkkkkkkkkkkk
🌿🍃🍂 .......kkkk./.....kkvvvk./....kvvvVvk./...kvvvVvvk./..kvvvVvvk../..kvvVvvvk../..kvVvvvk.../..kVvvkk..../.kVkkk....../.kk........./kk..........
🌳 =...kkk/.kkvvv/kvvvvv/kvvvvv/kvvvvv/kVvvvv/.kVVvv/..kkkk/....km/....km/...kmm/...kkk
🪴 .kk..kk..kk./kvvkkvvkkvvk/kvvvkvvkvvvk/.kvvvvvvvvk./..kvvVVvvk../...kkVVkk.../..kkkkkkkk../..kooooook../...koooork../...koooork../....kkkk....
🌷🌼💐 .kk.kk.kk.../.kpkppkpk.../.kppppppk.../.kppppppk.../..kPPPPk..../...kkkk...../....kv..kk../.kk.kvkkvk../kvvkkvvvk.../.kvvkvkk..../..kkkvk...../....kkk.....
🥀 ..kkkk....../.kPPPPk...../kPPPRPkk..../kRPPPkkVkk../.kkRk..kkVk./..kk.....kVk/.P......kVk./......kkVk../..kk.kVVk.../.kvvkVkk..../..kkkVk...../....kkk.....
☀🌤⛅🌅 .....kk...../.k...aa...k./..a......a../....kkkk..../...kaaaak.../ka.kawaak.ak/ka.kaaaak.ak/...kaaaak.../....kkkk..../..a......a../.k...aa...k./.....kk.....
☁ ............/....kkkk..../..kkwwwwk.../.kwwwwwwkkk./kwwwwwwwwwwk/kwwwwwwwwwwk/kcccccccccck/.kkkkkkkkkk.
🌧 ....kkkk..../..kkcccckk../.kcccccccck./kcccccccccck/kggggggggggk/.kkkkkkkkkk./..b...b...b./.b...b...b../............/...b...b..../..b...b.....
⛈ ....kkkk..../..kkggggkk../.kggggggggk./kggggggggggk/kGGGGGGGGGGk/.kkkkkakkkk./..b..aak..b./.b..kaaak.../....kkak..b./..b..ak.b.../.b...k......
☔ ....kkkk..../..kkrrrrkk../.krrrrrrrrk./krrrrrrrrrrk/krkkrkkrkkrk/kk..k.kk..kk/.....kk...../..b..kk..b../.b...kk.b.../.....kk.k.../.....kkkk...
🌫💨🌬 ............/..kkkkkk..../.kccccccck../..kkkkkkccck/.......kkkk./kkkkkkkkk.../kcccccccccck/kkkkkkkkkcck/..kkkkk..kk./..kcccck..../...kkkk.....
🌊 .....kkkk.../...kkbbbbk../..kbbbwwbbk./.kbbwkkkwbk./.kbbk...kwk./kbbbk....k../kbbbk......./kbbbbk...kk./kbbbbbkkkbbk/kBbbbbbbbbbk/kBBBbbbbBBBk/kkkkkkkkkkkk
🌍 ...kkkkkk.../.kkbbvvvbkk./.kbvvvvbbbk./kbbvvvbbbvbk/kbbbvvbbvvvk/kbbbbvbbvvvk/kbbbvvvbbvbk/kbbbvvvbbbbk/kbbbvvbbbbbk/.kbbvbbbbbk./.kkbbbbbbkk./...kkkkkk...
🌌🚀 ......kkkkk./.....kwwwwk./....kwwbbwk./...kwwwbbwk./.kkkwwwwwwk./krrkwwwwwk../krkkwwwwk.../kkkkwwwrk.../..kokkrrk.../.kook.krk.../.kok..kk..../..k.........
🧊 =....kk/..kkii/kkiiii/kiwiii/kikkii/kiiikk/kiiiik/kibiik/kiibik/.kkibk/...kkk/.....k
💼 ............/...kkkkkk.../...kk..kk.../kkkkkkkkkkkk/kmmmmmmmmmmk/kmmmmmmmmmmk/kMMMMkkMMMMk/kkkkkaakkkkk/kmmmmkkmmmmk/kmmmmmmmmmmk/kkkkkkkkkkkk
🎒 ....kkkk..../...kk..kk.../..kkkkkkkk../.krrrrrrrrk./.krrrrrrrrk./krkkkkkkkkrk/krkrrrrrrkrk/krkrraarrkrk/krkrrrrrrkrk/krkkkkkkkkrk/.krrrrrrrrk./.kkkkkkkkkk.
🍽🍴 .k.k......kk/kckck....kck/kckck....kck/kcccc...kcck/.kcck...kcck/..kk....kck./..kk....kck./..kk....kkk./..kk....kmk./..kk....kmk./..kk....kmk./..kk....kkk.
👕👚👔 .kk.kkkk.kk./kbbkk..kkbbk/kbbbbkkbbbbk/kbbbbbbbbbbk/kkkbbbbbbkkk/..kbbbbbbk../..kbbbbbbk../..kbbbbbbk../..kBBBBBBk../..kkkkkkkk..
👗 =...k.k/...kpk/...kpp/....kp/...kpp/...kaa/..kppp/..kppp/.kpppp/.kpPpp/kppPpp/kkkkkk
📦 .kkkkkkkkkk./kTTTkttkTTTk/kTTTkttkTTTk/kkkkkttkkkkk/kTTTTttTTTTk/kTTTTTTTTTTk/kTTTTTTTTTTk/kTTTTTTTTTTk/kmmmmmmmmmmk/kkkkkkkkkkkk
📖 ............/.kkkk..kkkk./kwwwwkkwwwwk/kwggwkkwggwk/kwwwwkkwwwwk/kwggwkkwggwk/kwwwwkkwwwwk/kwggwkkwwwwk/kwwwwkkwwwwk/krrrrkkrrrrk/.kkkkkkkkkk.
📚 ............/.kkkkkkkkk../.krrrrrrrkk./.kkkkkkkkwk./..kbbbbbbbkk/..kwkkkkkkkk/.kkkkkkkkk../.kvvvvvvvkk./.kkkkkkkkwk./.kaaaaaaakk./.kkkkkkkkkk.
🍲🥣🍚 ...c..c...../..c..c..c.../...c..c...../............/kkkkkkkkkkkk/kooovoorooak/kkkkkkkkkkkk/kbbbbbbbbbbk/.kbbbbbbbbk./..kbbbbbbk../...kkkkkk...
🎈 ...kkkkk..../..krrrrrk.../.krwwrrrrk../.krwrrrrrk../.krrrrrrrk../.krrrrrrRk../..krrrrRk.../...kRRRk..../....kkk...../....kk....../.....k....../....k.......
📺 ..k......k../...k....k.../....k..k..../kkkkkkkkkkkk/kmmmmmmmmmmk/kmkkkkkkkmmk/kmkbbwbbkmrk/kmkbbbwbkmmk/kmkbbbbbkmak/kmkkkkkkkmmk/kkkkkkkkkkkk/..kk....kk..
🔧🔨🧰 .......kk.k./......kccckk/.....kcck.kk/.....kcckkck/.....kccccck/....kccccck./...kccckkk../..kccck...../.kccck....../kcgck......./kcck......../.kk.........
🎬 .kkkkkkkkkk./kwwkkwwkkwwk/kkkkkkkkkkkk/kwkkwwkkwwkk/kkkkkkkkkkkk/kGGGGGGGGGGk/kGwwwwwwwwGk/kGGGGGGGGGGk/kGwwwwwGGGGk/kGGGGGGGGGGk/kkkkkkkkkkkk
🎥📷 ............/...kkkk...../kkkGGGGkkkkk/kGGkkkkGGGrk/kGkccccGGGGk/kGkcbbckGGGk/kGkbwbbkGGGk/kGkbbbbkGGGk/kGGkkkkGGGGk/kGGGGGGGGGGk/kkkkkkkkkkkk
🍞 ............/..kkkkkkkk../.kmmmmmmmmk./kmmTmmTmmTmk/kmTmmTmmTmmk/kmmmmmmmmmmk/.kttttttttk./.kttttttttk./.kttttttttk./.kkkkkkkkkk.
🗳 ....kkkk..../....kwwk..../....kvwk..../kkkkkwwkkkkk/kbbbkwwkbbbk/kbkkkkkkkkbk/kbbbbbbbbbbk/kbbbwwwwbbbk/kbbbwwwwbbbk/kBBBBBBBBBBk/kkkkkkkkkkkk
🧣🧵 ..kkkkkkk.../.krrrrrrrk../krrkkkkkrrk./krwk...krwk./krrkkkkkrrk./.krrwwrrrk../..kkkkkrrkk./......krrwk./......kwrrk./......krrwk./......krkrk./......k.k.k.
🛏🛋🪑 ............/kk........../kMk........./kMk.kkkkkkk./kMkkbbbbbbbk/kMkwkbbbbbbk/kMkwkbbbbbbk/kMkkkkkkkkkk/kMMMMMMMMMMk/kMkkkkkkkkMk/kk........kk
🚪 =..kkkk/..kmmm/..kmkk/..kmkM/..kmkM/..kmkk/..kmmm/..kmkk/..kmkM/..kmkM/..kmmm/.kkkkk
🪟 =kkkkkk/kttttt/ktkkkk/ktkiik/ktkiik/ktkkkk/ktkiik/ktkiik/ktkkkk/kttttt/kkkkkk
🏆🏅 =kkkkkk/k.kaaa/kkkaaa/kakaaa/.kkaaa/...kaa/....ka/.....k/....ka/...kmm/..kmmm/..kkkk
🍳 ............/..kkkkkk..../.kGwwwwGk.../kGwwwwwwGk../kGwwaawwGkkk/kGwwaawwGmmk/kGGwwwwGGkkk/kGGGGGGGGk../.kGGGGGGk.../..kkkkkk....
🥚 =....kk/...ktt/..kttt/..kwtt/.kwttt/.ktttt/.ktttt/.kTttt/..kTTT/...kkk
📱 =..kkkk/..kGGk/..kbbb/..kwbb/..kbbb/..kbbb/..kbbb/..kbbb/..kbbb/..kGGk/..kkkk
☎📞 ............/.kkkkkkkkkk./krrrrrrrrrrk/krrkkkkkkrrk/kkkkrrrrkkkk/..krrwwrrk../..krwkkwrk../.krrwkkwrrk./.krrrwwrrrk./krrrrrrrrrrk/kkkkkkkkkkkk
🧹🚮🗑 .........kk./........kmk./.......kmk../......kmk.../.....kmk..../..kkkmk...../.kaaakk...../kaaaaak...../kaAaAaak..../kaaAaAak..../.kaaaak...../..kkkk......
🔦 kkk........a/kaakk....aa./kaacckkkaa../.kccGGGkaaaa/..kGGGGkaa../.kGGrGGk.aa./kGGGGkk....a/kGGGk......./kGGk......../.kk.........
🎣 ........kkk./......kkkkk./....kkk..k.k/...kk....k../..kk.....k../.kk......k../.kkk.....c../kkckk....c../kk.kk..c.c../.kk....ccc../.........c..
🎨 ...kkkkkk.../.kktttttkk../ktrrtbbttk../ktrrtbbttk../kttttttttk../kvvttttaak../kvvtkkkaak../ktttk..kkk../.kttk......./..kttkk...../...kkkk.....
🚿 kkkkk......./kccck......./kckkkkk...../kck.kcckk.../kck.kccccck./kck.kkkkkkk./kck.b.b.b.b./kck........./kck..b.b.b../kck........./kck.b.b.b.b./kkk.........
🛁 .kk........./kckk......../kc..w.ww.w../kc.wwiwwiww./kkkkkkkkkkkk/kwwwwwwwwwwk/kwwwwwwwwwwk/kcwwwwwwwwck/.kcccccccck./..kkkkkkkk../..kk....kk..
🧼🫧🧽 ....w..w..../..w.kk.w.ww./...kiik.kk../...kiikkiik./....kk.kiik./.kkkkkkkkk../kpppppppppk./kpwwppppppk./kpppppppppk./kPPPPPPPPPk./.kkkkkkkkk..
🩹🩺⛑ .......kkk../......kqqqk./.....kqqqqqk/....kttqqqqk/...ktQtQqqk./..ktQtQtqk../.kqqtQtQk.../kqqqqttk..../kqqqqqk...../.kqqqk....../..kkk.......
💊 ..kkk......./.krrrk....../krwrrrk...../krwrrrrk..../krrrrrwwk.../.krrrwwwwk../..krwwwwwwk./...kwwwwwwk./....kwwwwwk./.....kwwwk../......kkk...
🕯 =.....a/....ao/....aw/....ao/.....k/...kkk/...ktt/...ktt/...ktt/...ktt/.kkktt/.kkkkk
⏳⌛⏱ =.kkkkk/.kmmmm/..kccc/..kaaa/...kaa/....ka/....kc/...kca/..kcaa/..kaaa/.kmmmm/.kkkkk
🕰 =...kkk/..kmmm/.kmwww/kmwwww/kmwwwk/kmwwwk/kmwwwk/kmwwww/.kmwww/..kmmm/...kkk
👑 k...kk...k../kk..kak..kk./kak.kak.kak./kakkaaakkak./kaakaaakaak./kaaaaaaaaak./karaabaaraak/kaaaaaaaaak./kkkkkkkkkkk.
🎤 ......kkkk../.....kccgck./.....kgccgck/.....kcgccgk/.....kkcgck./....kGkkkk../...kGGk...../..kGGk....../.kGGk......./kGGk......../.kk.........
🚽 .kkkk......./.kwwk......./.kwck......./.kwck......./.kwckkkkkkk./.kwwwwwwwwwk/.kcccccccck./..kwwwwwwk../...kwwwwk.../...kwccwk.../...kkkkkk...
🥫 =.kkkkk/.kcccc/.kkkkk/.kcccc/.krrrr/.krrrw/.krrww/.krrrw/.krrrr/.kcccc/.kkkkk
📋📄🧾📰 =...kkk/.kkkaa/.kmkkk/.kmwww/.kmwgg/.kmwww/.kmwgg/.kmwww/.kmwgg/.kmwww/.kmmmm/.kkkkk
☕🍵 ...c..c...../..c..c....../...c..c...../.kkkkkkkk.../.kMMMMMMkkk./.kwwwwwwk.k./.kwwwwwwk.k./.kwwwwwwkk../.kcwwwwck.../..kkkkkk..../kkkkkkkkkk..
🎮 ............/..kk....kk../.kllkkkkllk./kllllllllllk/klkllllllrlk/kkkkllllalvk/klkllllllblk/klllkkkklllk/klkk....kklk/.k........k.
🃏 =..kkkk/..kwww/..krww/..kwwk/..kwkr/..kkrr/..kkrr/..kwkr/..kwwk/..kwww/..kkkk
📻 .........kk./.......kk.../.....kk...../kkkkkkkkkkkk/kmmmmmmmmmmk/kmkkkkmttttk/kmkggkmtrttk/kmkggkmmmmmk/kmkkkkmammak/kMMMMMMMMMMk/kkkkkkkkkkkk
🧺🛒 ...kkkkkk.../..k......k../.k........k./kkkkkkkkkkkk/kTmTmTmTmTmk/kmTmTmTmTmTk/kTmTmTmTmTmk/.kTmTmTmTmk./.kmTmTmTmTk./..kkkkkkkk..
🍼🥛 .....kk...../....kTTk..../....kTTk..../...kkkkkk.../...kbbbbk.../...kkkkkk.../..kwwwwwwk../..kwgwwwwk../..kwwwwwwk../..kwgwwwwk../..kwwwwwwk../..kkkkkkkk..
💸💰💵 ............/kkkkkkkkkkkk/kvvvvvvvvvvk/kvwvvkkvvwvk/kvvvkaakvvvk/kvvvkaakvvvk/kvwvvkkvvwvk/kvvvvvvvvvvk/kkkkkkkkkkkk
🎉 .r....a...b./...b....r.../.....kk....a/..a.kpakk.../...kppaapk../.v.kkppaak.r/..kaakppk.../..kppakkk.b./.kaappak..../.kpakkk.a.../kkkk........
🎓 .....kk...../...kkGGkk.../.kkGGGGGGkk./kGGGGGGGGGGk/.kkGGGGGGkk./...kkGGkk.a./..kGkkkkGka./..kGGGGGGka./..kGGGGGGkA./...kkkkkk.A.
🛟 ...kkkkkk.../..krrwwrrk../.krrrwwrrrk./krrrkkkkrrrk/krrk....krrk/kwwk....kwwk/kwwk....kwwk/krrk....krrk/krrrkkkkrrrk/.krrrwwrrrk./..krrwwrrk../...kkkkkk...
⚽🏐🎾🎱 ...kkkkkk.../..kwwkkwwk../.kwwkkkkwwk./kwwwkkkkwwwk/kkwwwkkwwwkk/kkkwwwwwwkkk/kkkwwwwwwkkk/kkwwkwwkwwkk/kwwkkkkkkwwk/.kwwkkkkwwk./..kwwwwwwk../...kkkkkk...
🍕 kkkkkkkkkkkk/kmmmmmmmmmmk/.kaaaaaaaak./.karraaaaak./..krraarak../..kaaaarrk../...kaaaak.../...karrak.../....krrk..../....kaak..../.....kk.....
🚗🚌🚑 ............/...kkkkkk.../..kiikkiik../..kiikkiik../kkkkkkkkkkkk/krrrrrrrrrrk/karrrrrrrrak/krrrrrrrrrrk/kkkkkkkkkkkk/.kGGk..kGGk./..kk....kk..
🚁 .kkkkkkkkkk./.....kk...../....kkkk..../kk.kbbbbkk../kckkbbbiiik./kcccbbbiiiik/kkkkbbbbiiik/...kbbbbbbk./....kkkkkk../...k....k.../..kkkkkkkkk.
🧩 ....kkk...../...kbbbk..../...kkbkk..../kkkkbbbkkkk./kbbbbbbbbbk./kbbbbbbbbbkk/kkbbbbbbbbbk/.kbbbbbbbbbk/kkbbbbbbbbkk/kbbbbkkbbbk./kkkkkk.kkkk.
👀 .kkkk..kkkk./kwwwwkkwwwwk/kwwwwkkwwwwk/kwwkkkkwwkkk/kwwkkkkwwkkk/kwwkkkkwwkkk/kwwwwkkwwwwk/kwwwwkkwwwwk/.kkkk..kkkk.
🎲 .kkkkkkkkkk./kwwwwwwwwwwk/kwkkwwwwkkwk/kwkkwwwwkkwk/kwwwwwwwwwwk/kwwwwkkwwwwk/kwwwwkkwwwwk/kwwwwwwwwwwk/kwkkwwwwkkwk/kwkkwwwwkkwk/kcccccccccck/.kkkkkkkkkk.
🧭 ...kkkkkk.../..kaaaaaak../.kawwwwwwak./kawwwwwrwwak/kawwwwrrwwak/kawwwrkwwwak/kawwwkbwwwak/kawwbbwwwwak/kawwbwwwwwak/.kawwwwwwak./..kaaaaaak../...kkkkkk...
🪞 =...kkk/..kaaa/.kaiii/.kaiiw/.kaiwi/.kaiii/.kaiii/..kaaa/...kka/....ka/...kaa/..kkkk
🗺 ............/kkkk.kkk.kkk/kttkkvvkktvk/kttvkvvkttvk/ktvvkvtkttbk/kvvvkttkrkrk/kvvtkttktrtk/kvttktbkrkrk/kbttkbbktttk/kkkk.kkk.kkk
📣📢🗣 .........kk./.......kkrk./.....kkrrk.a/...kkrrrrk../kkkrrrrrrkaa/kwkrrrrrrk../kwkrrrrrrkaa/kkkRRrrrrk../..kckkRRrk.a/..kck..kkRk./..kkk....kk.
👜 ....kkkk..../...k....k.../..k......k../kkkkkkkkkkkk/kPPPPaaPPPPk/kPPPPaaPPPPk/kPPPPPPPPPPk/kPPPPPPPPPPk/kPPPPPPPPPPk/.kkkkkkkkkk.
✂ kk........kk/kck......kck/.kck....kck./..kck..kck../...kckkck.../....kcck..../....kkkk..../..kkk..kkk../.krrrk.krrrk/.krkrk.krkrk/.krrrk.krrrk/..kkk...kkk.
🍪 =...kkk/..kTTT/.kTMMT/kTTMMT/kTTTTT/kTTTTM/kTMTTM/kTMTTT/.kTTTT/..kTTM/...kkk
🥕 .......k.k../...k..kvkvk./..kvk.kvvk../...kvkkvk.../....kkkvkkk./....kookvvk./...koooohkk./..kooRoook../..koooook.../.kooRoook.../.koook....../..kkk.......
🥦🥔 =..kkkk/.kvvvv/kvvVvv/kvvvvv/kVvvvV/.kVVvv/..kkvv/....kv/....kv/...kvv/...kkk
🍗 .....kkkk.../...kkmmmmk../..kmmmmmmmk./..kmMmmmmmk./..kmMMmmmmk./..kmmMMmmk../...kmmmmk.../..kwkkkk..../kkwwk......./kwwk......../.kwk......../..k.........
🍎 .....k..kk../.....kkkvk../......kvk.../..kkkkkkkk../.krrrrrrrrk./krwrrrrrrrrk/krwrrrrrrrrk/krrrrrrrrRrk/krrrrrrrRRrk/.krrrrrRRrk./..krrkkrrk../...kk..kk...
🍌 .........kk./.........kMk/........kaak/........kaak/.......kaaak/k.....kaaaak/kkkkkaaaaak./kaaaaaaaaak./.kAaaaaAAk../..kkAAAAk.../....kkkk....
🍬🍫 k..........k/kk..kkkk..kk/klkkppppkklk/kllkpwppkllk/kllkppppkllk/kllkppPpkllk/klkkppppkklk/kk..kkkk..kk/k..........k
🍰🎂 ...a...a..../...r...r..../...w...w..../..kkkkkkkk../.kppppppppk./.kpwppwppwk./.kwwwwwwwwk./.kttttttttk./.kppppppppk./.kttttttttk./kkkkkkkkkkkk/.kcccccccck.
🍹 .......kkk../......kakk../.....kok..../kkkkkkkkkkk./kooooooooook/.kpooooopk../..kppoppk.../...kpppk..../....kkk...../.....k....../.....k....../...kkkkk....
🍱 kkkkkkkkkkkk/krrrrrrrrrrk/krkkkkkkkkrk/krwwwkvvvkrk/krwkwkvvvkrk/krwwwkkkkkrk/krwwwkaookrk/krkkkkkkkkrk/krrrrrrrrrrk/kkkkkkkkkkkk
🧸 =.kk.../kmmkkk/kmTmmm/.kmmmm/kmmkmm/kmmmTT/kmmTTk/.kmTTT/kkkmmm/kmmkmm/kmmkTT/.kkkkk
🪣 ...kkkkkk.../..k......k../.k........k./kkkkkkkkkkkk/kbbiibbiibbk/kkkkkkkkkkkk/kccccccccggk/.kccccccggk./.kccccccggk./..kccccggk../..kkkkkkkk..
🔭 .........kk./.......kkBk./.....kkbbbk./...kkbbbbk../.kkbbbbkk.../kwkbbkkk..../kwkkk.kk..../.kk..kckk.../....kck.kk../...kck..kck./..kck....kck/..kk......kk
🧠 ..kkkk.kkk../.kpppkkpppk./kppPppkpPppk/kpPpppkppPpk/kppPPpkpPPpk/kPpppPkPpppk/kppPppkppPpk/.kpppPkPppk./..kkppkppkk./....kkkPk.../.......kPk../........kk..
🎭 kkkkkkk...../kwwwwwk...../kwkwkwkkkkk./kwwwwwkaaaak/kwkkkwkakakk/kwwkwwkaaaak/.kwwwkakkkak/..kkkkakakak/.....kaaaak./......kkkk..
📅🗓 =.kk.kk/kkrkkr/krrrrr/krrrrr/kkkkkk/kwwwww/kwkwkw/kwwwww/kwkwkw/kwwwww/kkkkkk
🖍 .........k../........krk./.......krrrk/......kwrrk./.....kwwwk../....krwwk.../...krrrk..../..krrrk...../.krrrk....../.kTrk......./.kkk........
🦷 =..kkkk/.kwwww/kwwwww/kwwwww/kwwwww/kwwwww/.kwwww/.kwwww/.kwwwk/.kwwk./..kkk.
🧱 kkkkkkkkkkkk/krrrrkrrrrrk/krrrrkrrrrrk/kkkkkkkkkkkk/krrkrrrrrkrk/krrkrrrrrkrk/kkkkkkkkkkkk/krrrrkrrrrrk/kRRRRkRRRRRk/kkkkkkkkkkkk
👣👟 ............/...kkkkk..../..kwwwwwk.../..kwbwbwk.../..kwwwwwkkk./.kbwwwwwwwwk/kbbbwwwwwwwk/kbbbbbbbbbbk/kwwwwwwwwwwk/.kkkkkkkkkk.
🗄 =.kkkkk/.kgggg/.kgkkk/.kgggk/.kgggg/.kkkkk/.kgggg/.kgkkk/.kgggk/.kgggg/.kkkkk/.kk...
🔎 ...kkkk...../..kiiiik..../.kiwiiiik.../kiwiiiiiik../kiiiiiiiik../kiiiiiiiik../.kiiiiiik.../..kiiiikkk../...kkkkkmmk./.......kmmmk/........kmmk/.........kk.
🛡 =.....k/.kkkkb/kbbbbb/kbwwww/kbwwww/kbbbbw/kbbbbw/kbbbbw/.kbbbw/..kbbb/...kbb/....kk
🧨🧯 ........o.a./.......k.o../......k..a../....kkkk..../...krrrrk.../...krrrrk.../...kaaaak.../...krrrrk.../...krrrrk.../...krrrrk.../...kkkkkk...
💻 ............/.kkkkkkkkkk./.kGGGGGGGGk./.kGbbbbbbGk./.kGbwbbbbGk./.kGbbbbbbGk./.kGGGGGGGGk./.kkkkkkkkkk./kcccccccccck/kcgggggggcck/kkkkkkkkkkkk
🎸 .........kk./........kGGk/........kGk./.......kmk../......kmk.../.kkk.kmk..../kooookmk..../kookkkook.../.kokGkoook../koooooook.../kooooook..../.kkkkkk.....
🪮 .kkkkkkkkkk./klllllllllk./klllllllllk./klklklklklk./klklklklklk./klklklklklk./klklklklklk./klklklklklk./.k.k.k.k.k..
🔪🔱⛏ ..........k./.........kck/........kcck/.......kcck./......kcck../.....kcck.../....kcck..../..kkcck...../..kMkk....../.kMMk......./kMMk......../kkk.........
🦺 .kkk....kkk./kokaakkaakok/kookaaaakook/koookaakoook/koookkkkoook/kaaaokkoaaak/koookkkkoook/kaaaokkoaaak/koookkkkoook/koookkkkoook/kkkkkkkkkkkk
💍 .....kk...../....kiik..../...kiwiik.../....kiik..../...kkkkkk.../..kaakkaak../.kaak..kaak./.kaak..kaak./.kaak..kaak./..kaakkaak../...kaaaak.../....kkkk....
✉ @💌 r>w
❔ @❓ r>c a>c b>c
📆 @📅
🔁 @🔄
🤍 @❤ r>w
🤚 @✋ <
🚸 @🚧
👫 .kkk..kkk.../kMMMkkoook../kMqqkkqqok../.kqqk.kqqk../.kbbkkkrrk../kbbbbkrrrrk./kbbbkqqkrrk./kbbbk.krrrk./.kGGk.krrk../.kGGk.kqqk../.kkkk.kkkk..
✍ kkkkkkkk.kk./kwwwwwwkkaak/kwggggkaaak./kwwwwkaaak../kwggkaaakk../kwwkaaakwk../kwwktakwwk../kwwkkkwwwk../kwggggggwk../kwwwwwwwwk../kkkkkkkkkk..
🌹 ...kkkkk..../..krrrrrk.../.krRRRrrk.../.krRrRRrk.../.krRRrRrk.../..krrrrk..../...kkkk...../..kkvk.kk.../.kvvvkkvvk../..kkvkvvk.../....kvkk..../....kvk.....
🎁 =.kkk../krrrk./krkkrk/kkkkrr/kaaarr/kaaarr/kkkkrr/.kaarr/.kaarr/.kAArr/.kkkkk
🏚 =.....k/....kG/...kGG/..kGGG/.kGGGG/kkkkkk/.kTTTT/.kTkkT/.kTkGT/.kTkkT/.kmTTk/.kkkkk
👤 =...kkk/..kggg/..kggg/..kggg/..kggg/...kgg/..kkgg/.kgggg/kggggg/kggggg/kkkkkk
👻 =...kkk/..kwww/.kwwww/.kwkkw/.kwkkw/.kwwww/.kwwwk/kwwwwk/kwwwww/.kwwww/.kwkww/..k.kk
📏 .........kk./........kaak/.......kaaak/......kakak./.....kaaak../....kakak.../...kaaak..../..kakak...../.kaaak....../kaaak......./.kkk........
📜 .kkkkkkkkkk./.kTttttttTk./.kTkttttttkk/..kktttttk../...ktggggk../...kttttk.../...ktgggk.../...kttttk.../..kkttttkk../.kTttttttTk./.kkkkkkkkkk.
🖼 =kkkkkk/kaaaaa/kakkkk/kakiii/kakiia/kakiii/kakivv/kakvvv/kakkkk/kaaaaa/kkkkkk
🗝 ..kkkk....../.kaaaak...../kaakkaak..../kak..kak..../kaakkaak..../.kaaaak...../..kkaakk..../....kaaak.../.....kaaak../....kakaaak./.....k.kakak/.........k.k
🛑 =...kkk/..krrr/.krrrr/krrrrr/kwwwww/kwwwww/kwwwww/krrrrr/krrrrr/.krrrr/..krrr/...kkk
🛤 =....kc/....kc/..mmmm/...kcv/...kcv/.mmmmm/..kcvv/..kcvv/mmmmmm/.kcvvv/.kcvvv/mmmmmm
🤹 .kk......kk./krrk.kk.kbbk/.kk.kaak.kk./.....kk...../....kkkk..../...kqqqqk.../kk.kqqqqk.kk/kqkkkqqkkkqk/.kqkllllkqk./..kkllllkk../...kllllk.../...kkkkkk...
🥄 ........kkk./.......kcwck/......kcwwck/......kccwck/......kcccck/.....kckkkk./....kck...../...kck....../..kck......./.kck......../kck........./.k..........
🧍 =...kkk/..kMMM/..kMqq/..kqqq/...kqq/..kbbb/.kbbbb/.kqbbb/.kqbbb/..kGGG/..kGGk/..kkkk
🧑‍🏫 kkkkkkkkkkkk/kVVVVVVVVVVk/kVwVwwVVkkkV/kVwVVwVkMMMk/kVwVwwVkqqqk/kVVVVVVkqqqk/kVwwwwkkkqkk/kVVVVVqbbbbk/kkkkkkkkbbbk/.......kbbbk/.......kkkkk
🧘 =...kkk/..kMMM/..kqqq/..kqqq/...kqq/..klll/.kllll/kqklll/kqkkll/.kLLLL/kLLLLL/kkkkkk
🧥 =..kkkk/.kmmkT/kmmmmk/kmmmmm/kmkmmk/kmkmmk/kmkmmm/kmkmmk/kkkmmm/..kmmk/..kMMM/..kkkk
🧦 ...kkkkkk.../...krrrrk.../...kwwwwk.../...krrrrk.../...kwwwwk.../...krrrrk.../..kkwwwwk.../.kwkrrrrk.../kwwwkrrrk.../kwwwwrrk..../.kwwwrk...../..kkkk......
🧲 =.kkkk./kccck./kccck./kkkkk./krrrk./krrrk./krrrk./krrrkk/krrrrr/.krrrr/..krrr/...kkk
🧳 =...kkk/...kgk/...kgk/.kkkkk/kmmmmm/kmTmmm/kmTmmm/kmTmmm/kmTmmm/kmmmmm/kkkkkk/.kk...
🧴 =...kkk/....kc/...kkk/...kcc/..kkkk/.kllll/.kwwww/.kwppp/.kwwww/.kllll/.kllll/.kkkkk
🪙 =...kkk/..kaaa/.kawww/kawaaa/kawaAA/kawaAa/kaaaAA/kaaaaA/kaaaAA/.kaaaa/..kAAA/...kkk
`;
E.CORES = { i: '#a8e0f5', h: '#ff8a3a' }; for (const k in COR) E.CORES[k] = COR[k];
const linhas = s => s.trim().split('\n').map(l => l.trim()).filter(Boolean);
const separa = s => limpo(s).match(/(?:[\uD800-\uDBFF][\uDC00-\uDFFF]|[^\uD800-\uDFFF])(?:\u200D(?:[\uD800-\uDBFF][\uDC00-\uDFFF]|[^\uD800-\uDFFF]))*/g) || [];
const inverte = s => s.split('').reverse().join('');
for (const l of linhas(ROSTO)) { const p = l.split(/\s+/); for (const e of separa(p[0])) D[e] = { rosto: p.slice(1) }; }
for (const l of linhas(COISA)) { const p = l.split(/\s+/), d = p[1] === '=' ? null : p[1].charAt(0) === '@' ? { de: limpo(p[1].slice(1)), muda: p.slice(2) } : { rows: p[1].charAt(0) === '=' ? p[1].slice(1).split('/').map(x => x + inverte(x)) : p[1].split('/') }; if (d) for (const e of separa(p[0])) D[e] = d; }
D['\uD83D\uDC94'] = { rows: '..kkk..kkk../.krrrk.krrk./krrrrk.krrrk/krrrk.krrrrk/krrrrk.krrrk/.krrrrk.krk./..krrk.krk../...krrk.k.../....kr.k..../.....k......'.split('/') };
D['\uD83D\uDE49'] = D['\uD83D\uDE4A'];
const pronto = {};
E.desenho = e => {
  e = limpo(e); if (pronto[e]) return pronto[e]; const d = D[e]; if (!d) return null; let r;
  if (d.rosto) {
    const g = CABECA.split('/').map(x => x.split('')); let pele = null;
    for (const n of d.rosto) { if (n.charAt(0) === '.') { pele = PELE[n.slice(1)]; continue; } if (!PARTE[n]) continue; for (const q of PARTE[n].split(' ')) { const c = q.split(','), x = +c[0], y = +c[1]; c[2].split('/').forEach((l, j) => l.split('').forEach((z, i) => { if (z !== '.' && g[y + j] && x + i < 12) g[y + j][x + i] = z; })); } }
    r = g.map(l => l.map(z => pele && pele[z] || z).join(''));
  } else if (d.de) { r = E.desenho(d.de).slice(); for (const m of d.muda) { if (m === '^') r.reverse(); else if (m === '<') r = r.map(inverte); else r = r.map(l => l.split(m.charAt(0)).join(m.charAt(2))); } } else r = d.rows;
  return pronto[e] = r;
};
E.tem = e => !!D[limpo(e)]; E.todos = () => Object.keys(D); E.partes = PARTE; E.rostos = () => linhas(ROSTO);
E.pintar = (g, e, x, y, u) => { const r = E.desenho(e) || E.desenho('\uD83D\uDCAC'), w = r[0].length, a = x + Math.floor((12 - w) / 2) * u, b = y + Math.floor((12 - r.length) / 2) * u; r.forEach((l, j) => { for (let i = 0; i < l.length;) { const c = l.charAt(i); let n = i + 1; while (n < l.length && l.charAt(n) === c) n++; if (c !== '.') { g.fillStyle = E.CORES[c]; g.fillRect(a + i * u, b + j * u, (n - i) * u, u); } i = n; } }); };
})(MLS);
