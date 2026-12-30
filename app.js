'use strict';
const VERSIE = '0.1';

// Poppetje waarop het bedoelde deel van het lichaam rood is.
function pop(deel) {
  const k = d => d === deel ? '#d81b60' : '#c9b3a5';
  return `<svg viewBox="0 0 60 100" aria-hidden="true">
  <circle cx="30" cy="13" r="11" fill="${k('hoofd')}"/>
  <rect x="19" y="27" width="22" height="33" rx="7" fill="${k('romp')}"/>
  <path d="M17 31 L6 56 M43 31 L54 56" stroke="${k('arm')}" stroke-width="7" stroke-linecap="round" fill="none"/>
  <circle cx="5" cy="60" r="5" fill="${k('arm')}"/><circle cx="55" cy="60" r="5" fill="${k('arm')}"/>
  <path d="M24 63 L22 86 M36 63 L38 86" stroke="${k('been')}" stroke-width="9" stroke-linecap="round" fill="none"/>
  <ellipse cx="18" cy="94" rx="10" ry="5" fill="${k('voet')}"/><ellipse cx="42" cy="94" rx="10" ry="5" fill="${k('voet')}"/>
  </svg>`;
}

// Keuzes: [code, plaatje, woord]
const START = [
  ['hoofd', pop('hoofd'), 'Hoofd'], ['romp', pop('romp'), 'Buik en rug'],
  ['arm', pop('arm'), 'Arm en hand'], ['been', pop('been'), 'Been en broek'],
  ['voet', pop('voet'), 'Voet en schoen'], ['anders', '💬', 'Iets anders']];

const WELKE = {
  hoofd: ['hoofdpijn', 'oog', 'oor', 'tand', 'haar', 'bril'],
  romp: ['buik', 'rug', 'borst', 'trui'],
  arm: ['schouder', 'arm', 'hand', 'vinger'],
  been: ['been', 'knie', 'broek'],
  voet: ['voet', 'teen', 'schoen', 'sok']
};

// soort: lijf, kleding of ding. mv = meervoud (bij "allebei").
const DING = {
  hoofdpijn: {p: '🤕', w: 'Hoofd', soort: 'lijf', een: 'Mijn hoofd'},
  oog:       {p: '👁️', w: 'Oog', soort: 'lijf', een: 'Mijn oog', mv: 'Mijn ogen', kant: 'oog'},
  oor:       {p: '👂', w: 'Oor', soort: 'lijf', een: 'Mijn oor', mv: 'Mijn oren', kant: 'oor'},
  tand:      {p: '🦷', w: 'Tand', soort: 'lijf', een: 'Mijn tand'},
  haar:      {p: '💇‍♀️', w: 'Haar', soort: 'haar', een: 'Mijn haar'},
  bril:      {p: '👓', w: 'Bril', soort: 'kleding', een: 'Mijn bril', nieuw: 'een nieuwe bril'},
  buik:      {p: pop('romp'), w: 'Buik', soort: 'lijf', een: 'Mijn buik'},
  rug:       {p: pop('romp'), w: 'Rug', soort: 'lijf', een: 'Mijn rug'},
  borst:     {p: pop('romp'), w: 'Borst', soort: 'lijf', een: 'Mijn borst'},
  trui:      {p: '👚', w: 'Trui of bloes', soort: 'kleding', een: 'Mijn trui', nieuw: 'een nieuwe trui'},
  schouder:  {p: pop('arm'), w: 'Schouder', soort: 'lijf', een: 'Mijn schouder', mv: 'Mijn schouders', kant: 'schouder'},
  arm:       {p: '💪', w: 'Arm', soort: 'lijf', een: 'Mijn arm', mv: 'Mijn armen', kant: 'arm'},
  hand:      {p: '✋', w: 'Hand', soort: 'lijf', een: 'Mijn hand', mv: 'Mijn handen', kant: 'hand'},
  vinger:    {p: '☝️', w: 'Vinger', soort: 'lijf', een: 'Mijn vinger'},
  been:      {p: '🦵', w: 'Been', soort: 'lijf', een: 'Mijn been', mv: 'Mijn benen', kant: 'been'},
  knie:      {p: '🦵', w: 'Knie', soort: 'lijf', een: 'Mijn knie', mv: 'Mijn knieën', kant: 'knie'},
  broek:     {p: '👖', w: 'Broek', soort: 'kleding', een: 'Mijn broek', nieuw: 'een nieuwe broek'},
  voet:      {p: '🦶', w: 'Voet', soort: 'lijf', een: 'Mijn voet', mv: 'Mijn voeten', kant: 'voet'},
  teen:      {p: '🦶', w: 'Teen', soort: 'lijf', een: 'Mijn teen'},
  schoen:    {p: '👟', w: 'Schoen', soort: 'kleding', een: 'Mijn schoen', mv: 'Mijn schoenen', kant: 'schoen', nieuw: 'nieuwe schoenen'},
  sok:       {p: '🧦', w: 'Sok', soort: 'kleding', een: 'Mijn sok', mv: 'Mijn sokken', kant: 'sok', nieuw: 'nieuwe sokken'},
  tv:        {p: '📺', w: 'TV', soort: 'ding', een: 'Mijn tv', nieuw: 'een nieuwe tv'},
  lamp:      {p: '💡', w: 'Lamp', soort: 'ding', een: 'Mijn lamp', nieuw: 'een nieuwe lamp'},
  telefoon:  {p: '📱', w: 'Telefoon', soort: 'ding', een: 'Mijn telefoon', nieuw: 'een nieuwe telefoon'},
  rolstoel:  {p: '🦽', w: 'Rolstoel', soort: 'ding', een: 'Mijn rolstoel', nieuw: 'een nieuwe rolstoel'},
  bed:       {p: '🛏️', w: 'Bed', soort: 'ding', een: 'Mijn bed', nieuw: 'een nieuw bed'},
  wc:        {p: '🚽', w: 'Wc', soort: 'ding', een: 'De wc', nieuw: 'een nieuwe wc'}
};

// code: [plaatje, woord, zin bij één, zin bij meervoud]
const MIS = {
  pijn:  ['🤕', 'Doet pijn', 'doet pijn', 'doen pijn'],
  jeuk:  ['🐜', 'Jeukt', 'jeukt', 'jeuken'],
  dik:   ['🎈', 'Is dik', 'is dik', 'zijn dik'],
  raar:  ['😵‍💫', 'Voelt raar', 'voelt raar', 'voelen raar'],
  wond:  ['🩹', 'Heeft een wond', 'heeft een wond', 'hebben een wond'],
  knip:  ['✂️', 'Moet geknipt', 'moet geknipt worden'],
  kapot: ['💔', 'Is kapot', 'is kapot', 'zijn kapot'],
  past:  ['📏', 'Past niet', 'past niet', 'passen niet'],
  vies:  ['🍝', 'Is vies', 'is vies', 'zijn vies'],
  kwijt: ['🔍', 'Is kwijt', 'is kwijt', 'zijn kwijt'],
  stuk:  ['🚫', 'Doet het niet', 'doet het niet', 'doen het niet']
};

const WIL = {
  nieuw:  ['✨', 'Nieuw'], maken: ['🔧', 'Laten maken'], passend: ['📏', 'Passend maken'],
  wassen: ['🧼', 'Wassen'], zoeken: ['🔍', 'Zoeken']
};

const LIJSTEN = {
  anders: [['huis', '🏠', 'Iets in huis'], ['gevoel', '🙁', 'Ik voel me niet goed'], ['bel', '📞', 'Bel mij'], ['kom', '🚪', 'Kom langs'], ['goed', '😊', 'Het gaat goed']],
  huis: ['tv', 'lamp', 'telefoon', 'rolstoel', 'bed', 'wc'],
  gevoel: [['moe', '🥱', 'Moe'], ['ziek', '🤒', 'Ziek'], ['duizelig', '😵‍💫', 'Duizelig'], ['verdrietig', '😢', 'Verdrietig'], ['bang', '😨', 'Bang'], ['alleen', '🧍‍♀️', 'Alleen']],
  kant: [['links', '⬅️', 'Links'], ['rechts', '➡️', 'Rechts'], ['allebei', '↔️', 'Allebei']],
  erg: [['beetje', '🙁', 'Een beetje'], ['veel', '😣', 'Veel'], ['heel', '😭', 'Heel veel']],
  waarvoor: [['revalidatie', '🏥', 'Revalidatie'], ['buiten', '🌳', 'Buiten lopen'], ['binnen', '🏠', 'Binnen'], ['geen', '🤷‍♀️', 'Weet ik niet']],
  wie: [['jij', '🫵', 'Jij'], ['huisarts', '👨‍⚕️', 'Huisarts'], ['verzorging', '👩‍⚕️', 'Verzorging'], ['geen', '🤷‍♀️', 'Weet ik niet']],
  wanneer: [['vandaag', '❗', 'Vandaag'], ['week', '📅', 'Deze week'], ['rustig', '🐢', 'Geen haast']]
};

const VRAGEN = {
  waar: 'Wat is er mis?', welk: 'Wat precies?', anders: 'Wat wil je zeggen?', huis: 'Wat in huis?',
  gevoel: 'Hoe voel je je?', kant: 'Welke kant?', mis: 'Wat is ermee?', erg: 'Hoe erg?',
  wil: 'Wat wil je?', waarvoor: 'Waarvoor?', wie: 'Wie moet helpen?', wanneer: 'Wanneer?'
};

const bewaar = (n, w) => { try { localStorage.setItem(n, w); } catch (e) {} };
const lees = n => { try { return localStorage.getItem(n); } catch (e) { return null; } };

let keuze = {};   // stap -> gekozen code
let stap = 0;
let foto = null;
let instellen = false;
try { const b = JSON.parse(lees('verhaal')); if (b) { keuze = b.keuze; stap = b.stap; } } catch (e) {}

// Welke stappen horen bij de keuzes tot nu toe?
function stappen() {
  const k = keuze, s = ['waar'];
  if (!k.waar) return s;
  let ding = null;
  if (k.waar === 'anders') {
    s.push('anders');
    if (k.anders === 'goed') return s.concat('klaar');
    if (k.anders === 'bel' || k.anders === 'kom') return s.concat('wanneer', 'klaar');
    if (k.anders === 'gevoel') return s.concat('gevoel', 'wie', 'wanneer', 'klaar');
    if (k.anders !== 'huis') return s;
    s.push('huis'); ding = DING[k.huis];
  } else {
    s.push('welk'); ding = DING[k.welk];
  }
  if (!ding) return s;
  if (ding.kant) s.push('kant');
  s.push('mis');
  if (k.mis === 'pijn' || k.mis === 'jeuk') s.push('erg');
  if (ding.soort === 'kleding' || ding.soort === 'ding') s.push('wil');
  if (k.welk === 'schoen' && k.waar !== 'anders') s.push('waarvoor');
  return s.concat('wie', 'wanneer', 'klaar');
}

const gekozenDing = () => DING[keuze.waar === 'anders' ? keuze.huis : keuze.welk];

function opties(naam) {
  if (naam === 'waar') return START;
  const code = c => [c, DING[c].p, DING[c].w];
  if (naam === 'welk') return WELKE[keuze.waar].map(code);
  if (naam === 'huis') return LIJSTEN.huis.map(code);
  if (naam === 'mis') {
    const d = gekozenDing(), w = keuze.welk;
    let m;
    if (d.soort === 'lijf') m = w === 'tand' ? ['pijn', 'kapot', 'raar'] : ['pijn', 'jeuk', 'dik', 'raar', 'wond'];
    else if (d.soort === 'haar') m = ['knip', 'vies', 'jeuk'];
    else if (d.soort === 'ding') m = keuze.huis === 'wc' ? ['kapot', 'stuk', 'vies'] : ['kapot', 'stuk', 'kwijt'];
    else if (w === 'schoen') m = ['pijn', 'kapot', 'past', 'vies', 'kwijt'];
    else if (w === 'bril') m = ['kapot', 'past', 'vies', 'kwijt'];
    else m = ['kapot', 'past', 'vies', 'kwijt'];
    return m.map(c => [c, MIS[c][0], MIS[c][1]]);
  }
  if (naam === 'wil') {
    const w = {kapot: ['nieuw', 'maken'], stuk: ['maken', 'nieuw'], past: ['nieuw', 'passend'], pijn: ['nieuw', 'passend'],
      vies: keuze.waar === 'anders' ? ['wassen'] : ['wassen', 'nieuw'], kwijt: ['zoeken', 'nieuw']}[keuze.mis] || ['nieuw', 'maken'];
    return w.map(c => [c, WIL[c][0], c === 'wassen' && keuze.waar === 'anders' ? 'Schoonmaken' : WIL[c][1]]);
  }
  return LIJSTEN[naam];
}

const meervoud = () => keuze.kant === 'allebei';

function onderwerp() {
  const d = gekozenDing();
  if (meervoud()) return d.mv;
  // "Mijn linkervoet": links en rechts staan in het Nederlands vast aan het woord.
  if (keuze.kant === 'links' || keuze.kant === 'rechts') {
    const woord = d.een.slice(5);
    return 'Mijn ' + (keuze.kant === 'links' ? 'linker' : 'rechter') + woord;
  }
  return d.een;
}

function zinnen() {
  const k = keuze, z = [];
  if (k.anders === 'goed' && k.waar === 'anders') return ['Het gaat goed met mij.'];
  if (k.waar === 'anders' && k.anders === 'bel') z.push('Wil je mij bellen?');
  else if (k.waar === 'anders' && k.anders === 'kom') z.push('Wil je bij mij langskomen?');
  else if (k.waar === 'anders' && k.anders === 'gevoel') {
    z.push(k.gevoel === 'alleen' ? 'Ik voel me alleen.' : k.gevoel === 'bang' ? 'Ik ben bang.' : `Ik ben ${k.gevoel}.`);
  } else {
    const m = MIS[k.mis];
    let zin = `${onderwerp()} ${meervoud() ? m[3] : m[2]}.`;
    if (k.erg && k.mis === 'pijn') zin = `${onderwerp()} ${meervoud() ? 'doen' : 'doet'} ${{beetje: 'een beetje', veel: 'veel', heel: 'heel veel'}[k.erg]} pijn.`;
    else if (k.erg) zin = zin.replace(/\.$/, {beetje: ' een beetje.', veel: ' erg.', heel: ' heel erg.'}[k.erg]);
    z.push(zin);
    const d = gekozenDing();
    if (k.wil === 'nieuw') z.push(`Ik wil graag ${d.nieuw}.`);
    if (k.wil === 'maken') z.push(meervoud() ? 'Kunnen ze gemaakt worden?' : 'Kan het gemaakt worden?');
    if (k.wil === 'passend') z.push(meervoud() ? 'Kunnen ze passend gemaakt worden?' : 'Kan het passend gemaakt worden?');
    if (k.wil === 'wassen') z.push(k.waar === 'anders' ? 'Kan het schoongemaakt worden?' : meervoud() ? 'Kunnen ze gewassen worden?' : 'Kan het gewassen worden?');
    if (k.wil === 'zoeken') z.push('Wil je helpen zoeken?');
    if (k.waarvoor === 'revalidatie') z.push('Het is voor de revalidatie.');
    if (k.waarvoor === 'buiten') z.push('Het is om buiten te lopen.');
    if (k.waarvoor === 'binnen') z.push('Het is voor binnen.');
  }
  const wie = {jij: 'Wil jij mij helpen?', huisarts: 'Wil jij de huisarts bellen?', verzorging: 'Wil jij de verzorging vragen?', geen: 'Ik weet niet wie mij kan helpen.'}[k.wie];
  if (wie) z.push(wie);
  const wanneer = {vandaag: 'Het liefst vandaag.', week: 'Het liefst deze week.', rustig: 'Het heeft geen haast.'}[k.wanneer];
  if (wanneer) z.push(wanneer);
  return z;
}

const $ = id => document.getElementById(id);

function knop(html, klas, doe) {
  const b = document.createElement('button');
  b.className = klas; b.innerHTML = html; b.onclick = doe;
  return b;
}
const inhoudKnop = (plaatje, woord) =>
  (plaatje.startsWith('<svg') ? plaatje : `<span class="p">${plaatje}</span>`) + `<span>${woord}</span>`;

function teken() {
  const s = stappen();
  stap = Math.max(0, Math.min(stap, s.length - 1));
  const naam = s[stap];
  bewaar('verhaal', JSON.stringify({keuze, stap}));

  const inhoud = $('inhoud'), balk = $('balk'), strook = $('strook');
  inhoud.innerHTML = ''; balk.innerHTML = ''; inhoud.className = '';
  strook.hidden = !instellen && naam === 'klaar';
  if (instellen) return tekenInstellen();

  strook.innerHTML = s.slice(0, stap + (naam === 'klaar' ? 0 : 1)).map(n => {
    const o = keuze[n] && opties(n).find(x => x[0] === keuze[n]);
    return o ? (o[1].startsWith('<svg') ? o[1] : `<span>${o[1]}</span>`) : '';
  }).join('') || '<span class="leeg">Hier komt jouw verhaal</span>';
  strook.scrollLeft = strook.scrollWidth;

  if (naam === 'klaar') return tekenKlaar();

  $('vraag').textContent = VRAGEN[naam];
  const lijst = opties(naam);
  if (lijst.length <= 3) inhoud.className = 'lijst';
  for (const [code, plaatje, woord] of lijst) {
    const b = knop(inhoudKnop(plaatje, woord), 'k' + (keuze[naam] === code ? ' aan' : ''), () => kies(s, naam, code));
    b.dataset.code = code;
    b.setAttribute('aria-pressed', keuze[naam] === code);
    inhoud.append(b);
  }
  if (stap > 0) balk.append(knop('↩ Terug', 'k terug', () => history.back()));
  const verder = knop('Verder ➜', 'k verder', () => { stap++; history.pushState(null, ''); teken(); });
  verder.disabled = !keuze[naam];
  balk.append(verder);
  if (stap === 0) balk.append(knop('⚙', 'klein', () => { instellen = true; history.pushState(null, ''); teken(); }));
}

// Nog een keer tikken zet de keuze weer uit. Verandert een keuze, dan vervalt wat erna kwam.
function kies(s, naam, code) {
  if (keuze[naam] === code) delete keuze[naam];
  else keuze[naam] = code;
  for (const n of Object.keys(keuze)) if (n !== naam && !s.slice(0, stap).includes(n)) delete keuze[n];
  foto = null;
  teken();
}

function tekenKlaar() {
  $('vraag').textContent = 'Klopt dit?';
  const inhoud = $('inhoud');
  inhoud.className = 'controle';
  const tekst = document.createElement('div');
  tekst.className = 'tekst';
  tekst.innerHTML = zinnen().map(z => `<p>${z}</p>`).join('');
  if (foto) {
    const img = document.createElement('img');
    img.src = URL.createObjectURL(foto); img.alt = 'Foto';
    tekst.append(img);
  }
  const rij = document.createElement('div');
  rij.className = 'rij';
  rij.append(
    knop(inhoudKnop('🔊', 'Lees voor'), 'k voorlezen', voorlezen),
    knop(inhoudKnop('📷', foto ? 'Foto weg' : 'Foto erbij'), 'k fotoknop' + (foto ? ' aan' : ''), () => {
      if (foto) { foto = null; teken(); } else { $('foto').value = ''; $('foto').click(); }
    }));
  inhoud.append(tekst, rij,
    knop(inhoudKnop('✔', 'Versturen'), 'k versturen', versturen));
  $('balk').append(
    knop('↩ Terug', 'k terug', () => history.back()),
    knop('Opnieuw', 'k opnieuw', opnieuw));
}

function tekenInstellen() {
  $('strook').innerHTML = '<span class="leeg">Instellen (voor de helper)</span>';
  $('vraag').textContent = 'Naar wie?';
  const inhoud = $('inhoud');
  inhoud.className = 'instel';
  inhoud.innerHTML = `<label for="nummer">WhatsApp-nummer van de ontvanger, met landcode (bijvoorbeeld 316…). Het blijft alleen op deze telefoon.</label>
    <input id="nummer" type="tel" inputmode="numeric" autocomplete="off"><p>Versie ${VERSIE}</p>`;
  $('nummer').value = lees('nummer') || '';
  $('nummer').oninput = e => bewaar('nummer', e.target.value);
  $('balk').append(knop('Klaar ✔', 'k verder', () => history.back()));
}

// 06-nummers omzetten naar de vorm die WhatsApp wil.
function nummer() {
  const n = (lees('nummer') || '').replace(/\D/g, '');
  if (n.startsWith('00')) return n.slice(2);
  if (n.startsWith('06')) return '31' + n.slice(1);
  return n;
}

function voorlezen() {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(zinnen().join(' '));
  u.lang = 'nl-NL'; u.rate = 0.85;
  speechSynthesis.speak(u);
}

async function versturen() {
  const tekst = zinnen().join('\n');
  if (foto && navigator.canShare && navigator.canShare({files: [foto]})) {
    try { await navigator.share({files: [foto], text: tekst}); } catch (e) {}
    return;
  }
  location.href = `https://wa.me/${nummer()}?text=${encodeURIComponent(tekst)}`;
}

function opnieuw() {
  keuze = {}; stap = 0; foto = null;
  teken();
}

$('foto').onchange = e => { foto = e.target.files[0] || null; teken(); };

// Ook de terugknop van de telefoon gaat een stap terug.
window.onpopstate = () => {
  if (instellen) instellen = false;
  else if (stap > 0) stap--;
  teken();
};
for (let i = 0; i < stap; i++) history.pushState(null, '');
teken();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
