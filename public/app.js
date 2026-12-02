/* app.js – Rytmverkstan. Musik åk 7–9: puls, rytm och taktart (Lgr22 MU.7-9.2.4).
   Eleven hör en rytm och bygger den genom att sätta slag på taktens åttondelar. */
(function () {
'use strict';
const D = window.RV;
const UPPGIFTER = D.UPPGIFTER, FRASER = D.FRASER;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 1, upp: [], i: 0, stjarnor: [0, 0, 0],
  svarat: false, fel: 0, ljud: true, monster: [], spelar: false
};

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}

/* ---------- Kotten ---------- */
function kotten(uttryck) {
  const mun = { glad:'M40 62 q20 16 40 0', tanker:'M44 64 q16 8 32 -2', hejar:'M38 60 q22 22 44 0', firar:'M36 58 q24 26 48 0', nyfiken:'M46 64 a10 10 0 0 0 20 0' }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- ljud: klick byggs med WebAudio ---------- */
let AK = null;
function ljudkontext() {
  if (!AK) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (C) AK = new C();
  }
  if (AK && AK.state === 'suspended') AK.resume();
  return AK;
}
function klick(tid, stark) {
  const ak = AK;
  if (!ak) return;
  const o = ak.createOscillator(), g = ak.createGain();
  o.type = 'triangle';
  o.frequency.setValueAtTime(stark ? 1180 : 820, tid);
  o.frequency.exponentialRampToValueAtTime(stark ? 780 : 560, tid + 0.05);
  g.gain.setValueAtTime(0.0001, tid);
  g.gain.exponentialRampToValueAtTime(stark ? 0.32 : 0.22, tid + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, tid + 0.10);
  o.connect(g).connect(ak.destination);
  o.start(tid); o.stop(tid + 0.12);
}

let slutarTid = 0, timer = [];
function stoppaSpel() {
  timer.forEach(clearTimeout); timer = [];
  S.spelar = false;
  document.querySelectorAll('.slot.spelar').forEach((e) => e.classList.remove('spelar'));
}
function spela(monster, starkEtta) {
  stoppaSpel();
  const ak = ljudkontext();
  const steg = 0.26;               /* åttondel vid ~115 bpm */
  const start = (ak ? ak.currentTime : 0) + 0.12;
  const rader = document.querySelectorAll('.slot');
  S.spelar = true;
  monster.forEach((v, i) => {
    if (v) klick(start + i * steg, starkEtta && i % 2 === 0);
    timer.push(setTimeout(() => {
      rader.forEach((r) => r.classList.remove('spelar'));
      if (rader[i]) rader[i].classList.add('spelar');
    }, 120 + i * steg * 1000));
  });
  timer.push(setTimeout(() => {
    rader.forEach((r) => r.classList.remove('spelar'));
    S.spelar = false;
  }, 140 + monster.length * steg * 1000));
}

/* ---------- HUD ---------- */
function ritaHud() {
  $('#nivaKnapp').textContent = 'Nivå ' + S.niva;
  $('#stjarnText').textContent = S.stjarnor[S.niva - 1];
  let html = '';
  for (let k = 0; k < S.upp.length; k++) {
    html += `<i class="${k < S.i ? 'gjord' : (k === S.i ? 'nu' : '')}"></i>`;
  }
  $('#prickar').innerHTML = html;
}

function startaNiva(n) {
  stoppaSpel();
  S.niva = n;
  S.upp = UPPGIFTER.filter((f) => f.niva === n);
  S.i = 0;
  S.stjarnor[n - 1] = 0;
  $('#startskarm').hidden = true;
  $('#ruta').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  window.skolappar?.event('level', n);
  tala(FRASER.niva[n - 1]);
  ritaUppgift();
}

function ritaUppgift() {
  const f = S.upp[S.i];
  S.svarat = false; S.fel = 0;
  S.monster = f.monster.map(() => 0);
  $('#fragText').textContent = f.text;
  $('#taktText').textContent = 'Takt: ' + f.takt;
  $('#pulsText').textContent = f.slag === 'fyra' ? 'fyra slag i takten' : (f.slag === 'atta' ? 'åtta åttondelar i takten' : 'sex åttondelar i takten');
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#nasta').hidden = true;
  $('#nastarad').hidden = true;
  $('#kolla').disabled = false;
  $('#lyssnaMin').disabled = false;

  let html = '';
  f.namn.forEach((namn, i) => {
    const stark = i === 0;
    html += `<button class="slot${stark ? ' stark' : ''}" type="button" data-i="${i}"
      aria-pressed="false" aria-label="Slag ${namn}">
      <span class="strack"><span class="prick"></span></span>
      <span class="namn">${namn}</span></button>`;
  });
  $('#taktplan').innerHTML = html;
  ritaHud();
}

function ritaSlots() {
  document.querySelectorAll('.slot').forEach((b) => {
    const i = Number(b.dataset.i);
    b.classList.toggle('slagen', !!S.monster[i]);
    b.setAttribute('aria-pressed', String(!!S.monster[i]));
  });
}

function vaxla(i) {
  if (S.svarat || S.spelar) return;
  S.monster[i] = S.monster[i] ? 0 : 1;
  ritaSlots();
}

function lika(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (!!a[i] !== !!b[i]) return false;
  return true;
}

function kolla() {
  if (S.svarat) return;
  const f = S.upp[S.i];
  if (!lika(S.monster, f.monster)) {
    S.fel += 1;
    if (S.fel === 1) {
      $('#svarText').className = 'fel';
      $('#svarText').textContent = FRASER.fel1;
      tala(FRASER.fel1);
      spela(f.monster, true);
    } else {
      S.svarat = true;
      $('#svarText').className = 'fel';
      $('#svarText').textContent = FRASER.fel2;
      tala(FRASER.fel2);
      window.skolappar?.event('hint');
      document.querySelectorAll('.slot').forEach((b) => {
        const i = Number(b.dataset.i);
        if (f.monster[i]) b.classList.add('ratt', 'puls');
        else if (S.monster[i]) b.classList.add('saknas');
        b.disabled = true;
      });
      S.monster = f.monster.slice();
      ritaSlots();
      $('#kolla').disabled = true;
      $('#nasta').hidden = false;
      $('#nastarad').hidden = false;
      $('#nasta').focus();
    }
    return;
  }
  S.svarat = true;
  S.stjarnor[S.niva - 1] += (S.fel === 0 ? 1 : 0);
  document.querySelectorAll('.slot').forEach((b) => {
    const i = Number(b.dataset.i);
    b.classList.add(f.monster[i] ? 'ratt' : 'slagen');
    b.disabled = true;
  });
  $('#svarText').className = 'ratt';
  $('#svarText').textContent = 'Rätt! ' + f.forklaring;
  tala('Rätt! ' + f.forklaring);
  spela(f.monster, true);
  window.skolappar?.event('round_done', 100);
  $('#kolla').disabled = true;
  $('#nasta').hidden = false;
  $('#nastarad').hidden = false;
  $('#nasta').focus();
  ritaHud();
}

function nasta() {
  S.i += 1;
  if (S.i >= S.upp.length) { ruta(); return; }
  ritaUppgift();
  window.skolappar?.event('round_start');
}

function ruta() {
  const sista = S.niva === 3;
  const st = S.stjarnor[S.niva - 1];
  $('#rutaText').textContent = sista ? FRASER.klar : FRASER.klarniva;
  $('#rutaSiffra').textContent = st + ' av ' + S.upp.length + ' stjärnor';
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaKnapp').setAttribute('aria-label', sista ? 'Spela igen' : 'Nästa nivå');
  $('#rutaKnapp').textContent = sista ? '↻' : '▶';
  $('#rutaKnapp').dataset.nasta = sista ? '1' : String(S.niva + 1);
  $('#ruta').hidden = false;
  tala(sista ? FRASER.klar : FRASER.klarniva);
}

/* ---------- händelser ---------- */
$('#taktplan').addEventListener('click', (e) => {
  const b = e.target.closest('.slot');
  if (b) { ljudkontext(); vaxla(Number(b.dataset.i)); }
});
$('#lyssnaMal').addEventListener('click', () => {
  if (S.svarat) return;
  ljudkontext();
  tala(FRASER.lyssna);
  spela(S.upp[S.i].monster, true);
});
$('#lyssnaMin').addEventListener('click', () => {
  if (S.svarat) return;
  ljudkontext();
  spela(S.monster, true);
});
$('#kolla').addEventListener('click', () => { ljudkontext(); kolla(); });
$('#nasta').addEventListener('click', nasta);
$('#rutaKnapp').addEventListener('click', () => {
  const t = $('#rutaKnapp').dataset.nasta;
  startaNiva(t === '1' ? 1 : Number(t));
  window.skolappar?.event('round_start');
});
$('#nivaKnapp').addEventListener('click', () => {
  startaNiva(S.niva === 3 ? 1 : S.niva + 1);
});
$('#ljud').addEventListener('click', () => {
  S.ljud = !S.ljud;
  $('#ljud').textContent = S.ljud ? '🔊' : '🔇';
  $('#ljud').setAttribute('aria-pressed', String(S.ljud));
  if (!S.ljud) {
    window.__rostStopp && window.__rostStopp();
    stoppaSpel();
    window.skolappar?.event('sound_off');
  }
});
document.addEventListener('pointerdown', ljudkontext, { once: true });

$('#startkotte').innerHTML = kotten('glad');
$('#spela').addEventListener('click', () => {
  ljudkontext();
  tala(FRASER.start);
  startaNiva(1);
  window.skolappar?.event('round_start');
});

/* dev/test-hake */
window.__rytm = { S, startaNiva, ritaUppgift, ritaSlots, vaxla, kolla, nasta, spela, ruta, lika };
})();
