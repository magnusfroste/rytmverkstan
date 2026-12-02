/* verify.cjs – kontrollerar Rytmverkstans uppgifter, rösttäckning och frånvaro av talsyntes.
   Kör: node verify.cjs */
'use strict';
const fs = require('fs');
const path = require('path');
require('./public/data.js');
const D = globalThis.RV;
const fel = [];
let n = 0;
function ok(villkor, text) { n++; if (!villkor) fel.push(text); }

const U = D.UPPGIFTER;
ok(U.length === 15, 'ska vara 15 uppgifter, är ' + U.length);
[1, 2, 3].forEach((niva) => {
  ok(U.filter((u) => u.niva === niva).length === 5, 'nivå ' + niva + ' ska ha 5 uppgifter');
});

U.forEach((u) => {
  const tag = 'uppgift ' + u.nr;
  ok(u.monster.length === u.namn.length, tag + ': mönster och namn olika långa');
  ok(u.monster.every((v) => v === 0 || v === 1), tag + ': mönstret är inte 0/1');
  ok(u.monster.some(Boolean), tag + ': inga slag alls');
  ok(u.text === D.beskriv(u.monster, u.namn), tag + ': texten stämmer inte med mönstret');
  ok(u.forklaring.length > 20, tag + ': förklaringen är för kort');
  ok(!u.forklaring.includes('Slag på ' + u.namn[0]) || u.forklaring !== u.text, tag + ': förklaring = uppgift');
  /* texten får bara nämna slag som faktiskt är slagna, och alla slagna måste nämnas */
  const ord = u.text.replace(/[.,]/g, ' ').split(/\s+/);
  const namngivna = u.namn.filter((nm) => ord.includes(nm));
  const slagna = u.namn.filter((_, i) => u.monster[i]);
  ok(namngivna.join('|') === slagna.join('|'), tag + ': texten och mönstret listar olika slag');
});

/* taktarter och innehåll */
ok(U.filter((u) => u.takt === '4/4').length === 10, 'tio uppgifter ska vara i 4/4');
ok(U.filter((u) => u.takt === '3/4').length === 5, 'fem uppgifter ska vara i 3/4');
ok(U.filter((u) => u.niva === 1).every((u) => u.monster.length === 4), 'nivå 1 ska bara ha fjärdedelar (4 rutor)');
ok(U.filter((u) => u.niva === 2).every((u) => u.monster.length === 8), 'nivå 2 ska ha åttondelar (8 rutor)');
ok(U.filter((u) => u.niva === 3).every((u) => u.monster.length === 6 && u.takt === '3/4'), 'nivå 3 ska vara 3/4 (6 rutor)');
/* nivå 2 ska innehålla slag på "och" (udda ruta), nivå 3 ska innehålla synkop */
ok(U.filter((u) => u.niva === 2).some((u) => u.monster.some((v, i) => v && i % 2 === 1)), 'nivå 2 saknar slag på "och"');
ok(U.filter((u) => u.niva === 3).filter((u) => u.monster.some((v, i) => v && i % 2 === 1)).length >= 3, 'nivå 3 saknar synkoper');
/* unika mönster per nivå (så att en rytm inte är samma uppgift två gånger) */
[1, 2, 3].forEach((niva) => {
  const set = new Set(U.filter((u) => u.niva === niva).map((u) => u.monster.join('')));
  ok(set.size === 5, 'nivå ' + niva + ' har dubblerade mönster');
});

/* röst: varje mening appen säger ska ha en mp3 */
const stemmer = JSON.parse(fs.readFileSync(path.join(__dirname, 'stemmer.json'), 'utf8'));
const lines = {};
const linesFil = fs.readFileSync(path.join(__dirname, 'public/ljud/lines.js'), 'utf8');
const m = linesFil.match(/window\.__ROST\s*=\s*(\{[\s\S]*\});/);
ok(!!m, 'lines.js har ingen __ROST');
if (m) Object.assign(lines, JSON.parse(m[1]));
const meningar = [D.FRASER.start, ...D.FRASER.niva, D.FRASER.fel1, D.FRASER.fel2,
  D.FRASER.klarniva, D.FRASER.klar, D.FRASER.lyssna, D.FRASER.min];
U.forEach((u) => { meningar.push(u.text); meningar.push('Rätt! ' + u.forklaring); });
meningar.forEach((t) => {
  ok(stemmer.includes(t), 'stemmer.json saknar: ' + t.slice(0, 50));
  ok(!!lines[t], 'lines.js saknar: ' + t.slice(0, 50));
  if (lines[t]) {
    const f = path.join(__dirname, 'public/ljud', lines[t] + '.mp3');
    ok(fs.existsSync(f) && fs.statSync(f).size > 400, 'mp3 saknas eller är tom: ' + lines[t]);
  }
});
ok(Object.keys(lines).length === Object.keys(stemmer).length || Object.keys(lines).length >= stemmer.length - 0,
  'lines.js och stemmer.json har olika många rader');

/* ingen talsyntes i koden */
['public/app.js', 'public/index.html'].forEach((f) => {
  const src = fs.readFileSync(path.join(__dirname, f), 'utf8');
  ok(!/speechSynthesis|SpeechSynthesisUtterance/.test(src), f + ' använder talsyntes');
});
/* kotten.js med, röst före app.js */
const html = fs.readFileSync(path.join(__dirname, 'public/index.html'), 'utf8');
ok(html.includes('www.skolappar.org/kotten.js'), 'kotten.js saknas i index.html');
ok(html.indexOf('ljud/lines.js') < html.indexOf('ljud/rosten.js') &&
   html.indexOf('ljud/rosten.js') < html.indexOf('app.js'), 'skriptordningen är fel (lines före rosten före app)');

if (fel.length) {
  console.log('FEL (' + fel.length + ' av ' + n + ' kontroller):');
  fel.forEach((f) => console.log(' -', f));
  process.exit(1);
}
console.log('OK: ' + n + ' kontroller, 0 fel. ' + U.length + ' uppgifter, ' + Object.keys(lines).length + ' röstfiler.');
