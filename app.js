'use strict';
const VERSIE = '0.8';
const BIJGEWERKT = '30 december 2026 om 18:45';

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
  ['mis', '😟', 'Er is iets'], ['afspraak', '📅', 'Afspraak'], ['leuk', '💛', 'Leuk bericht'],
  ['bel', '📞', 'Bel mij'], ['kom', '🚪', 'Kom langs'], ['vaak', '⭐', 'Vaak gebruikt']];

const LIJF = [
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
  anders: [['huis', '🏠', 'Iets in huis'], ['gevoel', '🙁', 'Ik voel me niet goed']],
  afspraak: [['wanneerkom', '🚪', 'Wanneer kom je?'], ['dokter', '👨‍⚕️', 'Mee naar de dokter'], ['vervoer', '🚗', 'Vervoer nodig'], ['afzeggen', '❌', 'Afzeggen']],
  waarheen: [['dokter', '👨‍⚕️', 'Dokter'], ['revalidatie', '🏥', 'Revalidatie'], ['winkel', '🛒', 'Winkel'], ['familie', '👪', 'Familie']],
  dag: [['vandaag', '❗', 'Vandaag'], ['morgen', '🌅', 'Morgen'], ['week', '📅', 'Deze week'], ['volgende', '⏭️', 'Volgende week']],
  leuk: [['denk', '💭', 'Ik denk aan je'], ['dank', '🙏', 'Dank je wel'], ['feest', '🎉', 'Gefeliciteerd'], ['gedaan', '🌷', 'Iets leuks gedaan'], ['mis', '🤗', 'Ik mis je'], ['goed', '😊', 'Het gaat goed']],
  huis: ['tv', 'lamp', 'telefoon', 'rolstoel', 'bed', 'wc'],
  gevoel: [['moe', '🥱', 'Moe'], ['ziek', '🤒', 'Ziek'], ['duizelig', '😵‍💫', 'Duizelig'], ['verdrietig', '😢', 'Verdrietig'], ['bang', '😨', 'Bang'], ['alleen', '🧍‍♀️', 'Alleen']],
  kant: [['links', '⬅️', 'Links'], ['rechts', '➡️', 'Rechts'], ['allebei', '↔️', 'Allebei']],
  erg: [['beetje', '🙁', 'Een beetje'], ['veel', '😣', 'Veel'], ['heel', '😭', 'Heel veel']],
  waarvoor: [['revalidatie', '🏥', 'Revalidatie'], ['buiten', '🌳', 'Buiten lopen'], ['binnen', '🏠', 'Binnen'], ['geen', '🤷‍♀️', 'Weet ik niet']],
  wie: [['jij', '👨', 'Peter'], ['huisarts', '👨‍⚕️', 'Huisarts'], ['verzorging', '👩‍⚕️', 'Verzorging'], ['geen', '🤷‍♀️', 'Weet ik niet']],
  wanneer: [['vandaag', '❗', 'Vandaag'], ['week', '📅', 'Deze week'], ['rustig', '🐢', 'Geen haast']]
};

const VRAGEN = {
  start: 'Wat wil je?', afspraak: 'Welke afspraak?', waarheen: 'Waarheen?', dag: 'Welke dag?', leuk: 'Wat wil je zeggen?', vaak: 'Vaak gebruikt',
  waar: 'Wat is er mis?', welk: 'Wat precies?', anders: 'Wat wil je zeggen?', huis: 'Wat in huis?',
  gevoel: 'Hoe voel je je?', kant: 'Welke kant?', mis: 'Wat is ermee?', erg: 'Hoe erg?',
  wil: 'Wat wil je?', waarvoor: 'Waarvoor?', wie: 'Wie moet helpen?', wanneer: 'Wanneer?'
};

const bewaar = (n, w) => { try { localStorage.setItem(n, w); } catch (e) {} };
const lees = n => { try { return localStorage.getItem(n); } catch (e) { return null; } };

let keuze = {};      // stap -> gekozen code
let stap = 0;
let scherm = null;   // 'instel', 'camera', 'proef' of 'foto' ligt over het verhaal heen
let stroom = null;   // het beeld van de camera
let proef = null;    // foto die nog goedgekeurd moet worden
let kant = 'environment';
let fotos = [];      // bewaard, want Android kan de pagina herladen na de camera
let kijk = 0;        // welke foto groot in beeld staat
const json = (n, leeg) => { try { return JSON.parse(lees(n)) || leeg; } catch (e) { return leeg; } };
({keuze, stap} = json('verhaal2', {keuze: {}, stap: 0}));
fotos = json('fotos', []);
let eigen = json('eigen', {});   // eigen foto's in plaats van plaatjes
let stem = lees('stem') === 'aan';

// Welke stappen horen bij de keuzes tot nu toe?
function stappen() {
  const k = keuze, s = ['start'];
  if (!k.start) return s;
  if (k.start === 'bel' || k.start === 'kom') return s.concat('klaar');
  if (k.start === 'vaak') return s.concat('vaak');
  if (k.start === 'leuk') return s.concat('leuk', k.leuk ? 'klaar' : []);
  if (k.start === 'afspraak') {
    s.push('afspraak');
    if (!k.afspraak) return s;
    if (k.afspraak === 'wanneerkom') return s.concat('klaar');
    if (k.afspraak === 'vervoer') s.push('waarheen');
    return s.concat('dag', 'klaar');
  }
  s.push('waar');
  if (!k.waar) return s;
  let ding = null;
  if (k.waar === 'anders') {
    s.push('anders');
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
  if (naam === 'start') return START;
  if (naam === 'waar') return LIJF;
  if (naam === 'vaak') return [];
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
  if (k.start === 'bel') return ['Wil je mij bellen?'];
  if (k.start === 'kom') return ['Wil je bij mij langskomen?'];
  if (k.start === 'leuk') return [{denk: 'Ik denk aan je.', dank: 'Dank je wel!', feest: 'Gefeliciteerd!', gedaan: 'Ik heb iets leuks gedaan.', mis: 'Ik mis je.', goed: 'Het gaat goed met mij.'}[k.leuk]];
  if (k.start === 'afspraak') {
    const dag = {vandaag: 'vandaag', morgen: 'morgen', week: 'deze week', volgende: 'volgende week'}[k.dag];
    if (k.afspraak === 'wanneerkom') return ['Wanneer kom je?'];
    if (k.afspraak === 'dokter') return [`Ik moet ${dag} naar de dokter.`, 'Ga je mee?'];
    if (k.afspraak === 'afzeggen') return [`Ik kan ${dag} niet naar mijn afspraak.`, 'Wil je afzeggen?'];
    const heen = {dokter: 'naar de dokter', revalidatie: 'naar de revalidatie', winkel: 'naar de winkel', familie: 'naar familie'}[k.waarheen];
    return [`Ik wil ${dag} ${heen}.`, 'Ik heb vervoer nodig.'];
  }
  if (k.waar === 'anders' && k.anders === 'gevoel') {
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
  const wie = {jij: 'Peter, wil jij mij helpen?', huisarts: 'Peter, wil jij de huisarts bellen?', verzorging: 'Peter, wil jij de verzorging vragen?', geen: 'Ik weet niet wie mij kan helpen.'}[k.wie];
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
const plaatjeHtml = p => p.startsWith('<svg') ? p : p.startsWith('data:') ? `<img class="eigen" src="${p}" alt="">` : `<span class="p">${p}</span>`;
const inhoudKnop = (plaatje, woord) => plaatjeHtml(plaatje) + `<span>${woord}</span>`;
const plaatjeVan = o => eigen[o[0]] || o[1];

function verder() { stap++; history.pushState(null, ''); teken(); }
function open(welk) { scherm = welk; history.pushState(null, ''); teken(); }

function teken() {
  const s = stappen();
  stap = Math.max(0, Math.min(stap, s.length - 1));
  const naam = s[stap];
  bewaar('verhaal2', JSON.stringify({keuze, stap}));

  const inhoud = $('inhoud'), balk = $('balk'), strook = $('strook');
  inhoud.innerHTML = ''; balk.innerHTML = ''; inhoud.className = '';
  $('boven').hidden = !!scherm || naam === 'klaar';
  if (scherm !== 'camera') stopCamera();
  if (scherm === 'camera') return tekenCamera();
  if (scherm === 'proef' && proef) return tekenProef();
  if (scherm === 'instel') return tekenInstellen();
  if (scherm === 'foto' && fotos.length) return tekenFoto();
  scherm = null;

  const plaatjes = s.slice(0, stap + 1).map(n => {
    const o = keuze[n] && opties(n).find(x => x[0] === keuze[n]);
    return o ? plaatjeHtml(plaatjeVan(o)) : '';
  }).join('');
  strook.innerHTML = `<div class="verhaal">${plaatjes || (fotos.length ? '' : '<span class="leeg">Hier komt jouw verhaal</span>')}</div>`;
  // Foto's staan vooraan, met een kruisje: aantikken om te bekijken of weg te halen.
  strook.prepend(...fotos.map(fotoKnop));
  strook.lastChild.scrollLeft = strook.lastChild.scrollWidth;

  if (naam === 'klaar') return tekenKlaar();

  $('vraag').textContent = VRAGEN[naam];
  if (naam === 'vaak') tekenVaak();
  const lijst = opties(naam);
  if (lijst.length && lijst.length <= 3) inhoud.className = 'lijst';
  for (const o of lijst) {
    const [code, , woord] = o;
    const b = knop(inhoudKnop(plaatjeVan(o), woord), 'k' + (keuze[naam] === code ? ' aan' : ''), () => kies(s, naam, code, woord));
    b.dataset.code = code;
    b.setAttribute('aria-pressed', keuze[naam] === code);
    inhoud.append(b);
  }
  if (stap > 0) balk.append(knop('↩ Terug', 'k terug', () => history.back()));
  else balk.append(knop(stem ? '🔊 Stem aan' : '🔇 Stem uit', 'k stemknop' + (stem ? ' aan' : ''), () => {
    stem = !stem; bewaar('stem', stem ? 'aan' : 'uit'); teken();
  }));
  if (naam !== 'vaak') {
    const v = knop('Verder ➜', 'k verder', verder);
    v.disabled = !keuze[naam];
    balk.append(v);
  }
  if (stap === 0 && fotos.length && !keuze.start) balk.querySelector('.verder').replaceWith(knop('✔ Stuur foto', 'k stuurfoto', () => deel(['Kijk eens.'])));
  if (stap === 0) balk.append(knop('⚙', 'klein', tikTandwiel));
}

let tikken = [];
function tikTandwiel() {
  tikken = tikken.filter(t => performance.now() - t < 1500).concat(performance.now());
  if (tikken.length < 3) return;
  tikken = [];
  open('instel');
}

let wachtKlaar = null;
function verstuurd() { bewaar('verstuurd', 'ja'); toonVerstuurd(); }

function toonVerstuurd() {
  if (document.hidden || lees('verstuurd') !== 'ja' || wachtKlaar) return;
  $('verstuurd').hidden = false;
  wachtKlaar = setTimeout(() => sluitVerstuurd(true), 5000);
}

// nieuw = false: het is toch niet gelukt, dan blijft haar verhaal staan.
function sluitVerstuurd(nieuw) {
  clearTimeout(wachtKlaar); wachtKlaar = null;
  bewaar('verstuurd', '');
  $('verstuurd').hidden = true;
  if (!nieuw) return;
  if (scherm) { scherm = null; history.back(); }
  opnieuw();
}

// Nog een keer tikken zet de keuze weer uit. Verandert een keuze, dan vervalt wat erna kwam.
function kies(s, naam, code, woord) {
  const uit = keuze[naam] === code;
  if (uit) delete keuze[naam];
  else keuze[naam] = code;
  for (const n of Object.keys(keuze)) if (n !== naam && !s.slice(0, stap).includes(n)) delete keuze[n];
  if (stem && !uit) zeg(woord);
  // Snelknoppen: meteen door.
  if (naam === 'start' && !uit && ['bel', 'kom', 'vaak'].includes(code)) return verder();
  teken();
}

// Wat vaak verstuurd is, staat als één knop klaar.
function tekenVaak() {
  const lijst = json('vaak', []).sort((a, b) => b.n - a.n).slice(0, 5);
  const inhoud = $('inhoud');
  inhoud.className = 'lijst vaak';
  if (!lijst.length) inhoud.innerHTML = '<p class="niets">Nog niets.<br>Wat je verstuurt, komt hier.</p>';
  for (const item of lijst) {
    inhoud.append(knop(`<span>${item.tekst}</span>`, 'k', () => {
      keuze = {...item.keuze}; stap = stappen().length - 1;
      history.pushState(null, ''); teken();
    }));
  }
}

function onthoud() {
  const lijst = json('vaak', []), sleutel = JSON.stringify(keuze);
  const item = lijst.find(x => JSON.stringify(x.keuze) === sleutel);
  if (item) item.n++;
  else lijst.push({keuze: {...keuze}, tekst: zinnen()[0], n: 1});
  bewaar('vaak', JSON.stringify(lijst.sort((a, b) => b.n - a.n).slice(0, 20)));
}

function fotoKnop(f, i) {
  const vak = document.createElement('div');
  vak.className = 'mini';
  const beeld = knop(`<img src="${f}" alt="Foto">`, 'bekijk', () => { kijk = i; open('foto'); });
  const weg = knop('✖', 'kruis', () => { fotos.splice(i, 1); bewaarFotos(); teken(); });
  weg.setAttribute('aria-label', 'Foto weghalen');
  vak.append(beeld, weg);
  return vak;
}

function tekenKlaar() {
  $('vraag').textContent = 'Klopt dit?';
  tekenSlot(zinnen());
  $('balk').append(
    knop('↩ Terug', 'k terug', () => history.back()),
    knop('Opnieuw', 'k opnieuw', opnieuw));
}

// Tekst en foto's met de knoppen om te versturen.
function tekenSlot(regels) {
  const inhoud = $('inhoud');
  inhoud.className = 'controle';
  const tekst = document.createElement('div');
  tekst.className = 'tekst';
  tekst.innerHTML = regels.map(z => `<p>${z}</p>`).join('');
  const rijFoto = document.createElement('div');
  rijFoto.className = 'fotorij';
  rijFoto.append(...fotos.map(fotoKnop));
  if (fotos.length) tekst.append(rijFoto);
  const rij = document.createElement('div');
  rij.className = 'rij';
  rij.append(
    knop(inhoudKnop('🔊', 'Lees voor'), 'k voorlezen', () => zeg(regels.join(' '))),
    knop(inhoudKnop('📷', 'Foto erbij'), 'k fotoknop', maakFoto));
  inhoud.append(tekst, rij, knop(inhoudKnop('✔', 'Versturen'), 'k versturen', versturen));
}

function tekenFoto() {
  kijk = Math.min(kijk, fotos.length - 1);
  $('vraag').textContent = 'Jouw foto';
  const inhoud = $('inhoud');
  inhoud.className = 'controle';
  const img = document.createElement('img');
  img.className = 'groot'; img.src = fotos[kijk]; img.alt = 'Foto';
  const rij = document.createElement('div');
  rij.className = 'rij';
  rij.append(
    knop(inhoudKnop('🗑️', 'Foto weg'), 'k fotoweg', () => {
      fotos.splice(kijk, 1); bewaarFotos();
      if (fotos.length) teken(); else history.back();
    }),
    knop(inhoudKnop('📷', 'Nog een'), 'k nogeen', maakFoto));
  inhoud.append(img, rij, knop(inhoudKnop('✔', 'Alleen foto sturen'), 'k versturen', () => deel(['Kijk eens.'])));
  $('balk').append(knop('Verder ➜', 'k verder', () => history.back()));
}

function tekenInstellen() {
  $('vraag').textContent = 'Instellen';
  const inhoud = $('inhoud');
  inhoud.className = 'instel';
  inhoud.innerHTML = `<label for="nummer">WhatsApp-nummer van Peter (blijft op deze telefoon)</label>
    <input id="nummer" type="tel" inputmode="numeric" autocomplete="off">
    <p>Eigen foto op een knop (nog eens tikken haalt hem weg)</p><div id="eigen"></div><p>Versie ${VERSIE} · ${BIJGEWERKT} · Loek K.</p>`;
  $('nummer').value = lees('nummer') || '';
  $('nummer').oninput = e => bewaar('nummer', e.target.value);
  for (const [code, plaatje, woord] of [['jij', '👨', 'Peter'], ['huisarts', '👨‍⚕️', 'Huisarts'], ['verzorging', '👩‍⚕️', 'Verzorging'], ['rolstoel', '🦽', 'Rolstoel'], ['schoen', '👟', 'Schoen'], ['familie', '👪', 'Familie']]) {
    $('eigen').append(knop(inhoudKnop(eigen[code] || plaatje, woord), 'k', () => {
      if (eigen[code]) { delete eigen[code]; bewaar('eigen', JSON.stringify(eigen)); return teken(); }
      $('keus').dataset.code = code; $('keus').value = ''; $('keus').click();
    }));
  }
  $('balk').append(knop('Klaar ✔', 'k verder', () => history.back()));
}

function verklein(bron, breed, hoog, max) {
  const f = Math.min(1, max / Math.max(breed, hoog));
  const c = document.createElement('canvas');
  c.width = Math.round(breed * f); c.height = Math.round(hoog * f);
  c.getContext('2d').drawImage(bron, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.8);
}

const bewaarFotos = () => bewaar('fotos', JSON.stringify(fotos));
// Eigen camera in de app: de camera van de telefoon kwam niet altijd terug.
function maakFoto() {
  if (scherm) { scherm = 'camera'; teken(); } else open('camera');
}

function stopCamera() {
  if (stroom) stroom.getTracks().forEach(t => t.stop());
  stroom = null;
}

function tekenCamera() {
  stopCamera();
  $('vraag').textContent = 'Maak een foto';
  const inhoud = $('inhoud');
  inhoud.className = 'controle';
  const video = document.createElement('video');
  video.autoplay = video.muted = video.playsInline = true;
  const klik = knop(inhoudKnop('📷', 'Maak foto'), 'k versturen klik', () => {
    proef = verklein(video, video.videoWidth, video.videoHeight, 1280);
    scherm = 'proef'; teken();
  });
  klik.disabled = true;
  video.onloadeddata = () => { klik.disabled = false; };
  inhoud.append(video, klik);
  $('balk').append(
    knop('↩ Terug', 'k terug', () => history.back()),
    knop('🔄 Draaien', 'k draai', () => { kant = kant === 'environment' ? 'user' : 'environment'; teken(); }));

  const gevraagd = navigator.mediaDevices ? navigator.mediaDevices.getUserMedia({video: {facingMode: {ideal: kant}, width: {ideal: 1280}}, audio: false}) : Promise.reject();
  gevraagd.then(s => {
    // Al weer weg van dit scherm: camera meteen uit.
    if (!video.isConnected) return s.getTracks().forEach(t => t.stop());
    stroom = s; video.srcObject = s;
  }).catch(() => {
    if (!video.isConnected) return;
    const uitleg = document.createElement('p');
    uitleg.className = 'niets camerafout';
    uitleg.textContent = 'De camera mag nog niet. Kies Toestaan, of gebruik de camera van de telefoon.';
    video.replaceWith(uitleg);
    klik.replaceWith(knop(inhoudKnop('📷', 'Telefooncamera'), 'k versturen', () => { $('foto').value = ''; $('foto').click(); }));
  });
}

function tekenProef() {
  $('vraag').textContent = 'Is de foto goed?';
  const inhoud = $('inhoud');
  inhoud.className = 'controle';
  const img = document.createElement('img');
  img.className = 'groot'; img.src = proef; img.alt = 'Nieuwe foto';
  inhoud.append(img,
    knop(inhoudKnop('✔', 'Oké'), 'k versturen oke', () => {
      fotos = fotos.concat(proef).slice(-3);
      proef = null; bewaarFotos();
      history.back();
    }),
    knop(inhoudKnop('✖', 'Niet goed, opnieuw'), 'k opnieuwfoto', () => { proef = null; scherm = 'camera'; teken(); }));
}

// 06-nummers omzetten naar de vorm die WhatsApp wil.
function nummer() {
  const n = (lees('nummer') || '').replace(/\D/g, '');
  if (n.startsWith('00')) return n.slice(2);
  if (n.startsWith('06')) return '31' + n.slice(1);
  return n;
}

function zeg(tekst) {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(tekst);
  u.lang = 'nl-NL'; u.rate = 0.85;
  speechSynthesis.speak(u);
}

// Meteen omzetten (zonder wachten), anders weigert Android het delen.
function alsBestand(url, i) {
  const ruw = atob(url.split(',')[1]);
  const bytes = Uint8Array.from(ruw, c => c.charCodeAt(0));
  return new File([bytes], `foto${i + 1}.jpg`, {type: 'image/jpeg'});
}

// Met foto's via het deelmenu, zonder foto's rechtstreeks naar WhatsApp.
async function deel(regels) {
  const tekst = regels.join('\n');
  if (fotos.length) {
    const files = fotos.map(alsBestand);
    if (navigator.canShare && navigator.canShare({files})) {
      try {
        await navigator.share({files, text: tekst});
        verstuurd();
      } catch (e) {}   // afgebroken: foto's blijven staan
      return;
    }
  }
  bewaar('verstuurd', 'ja');   // vinkje zodra ze terug is in de app
  location.href = `https://wa.me/${nummer()}?text=${encodeURIComponent(tekst)}`;
}

function versturen() { onthoud(); deel(zinnen()); }

function opnieuw() {
  keuze = {}; stap = 0; fotos = []; bewaarFotos();
  teken();
}

$('camera').onclick = maakFoto;
$('foto').onchange = async e => {
  const bestand = e.target.files[0];
  if (!bestand) return;
  const b = await createImageBitmap(bestand);
  proef = verklein(b, b.width, b.height, 1280);
  if (scherm) { scherm = 'proef'; teken(); } else open('proef');
};
$('keus').onchange = async e => {
  const bestand = e.target.files[0];
  if (!bestand) return;
  const b = await createImageBitmap(bestand);
  eigen[e.target.dataset.code] = verklein(b, b.width, b.height, 240);
  bewaar('eigen', JSON.stringify(eigen));
  teken();
};

// Camera uit als de app naar de achtergrond gaat.
document.addEventListener('visibilitychange', () => { if (document.hidden && scherm === 'camera') history.back(); });

// Ook de terugknop van de telefoon gaat een stap terug.
window.onpopstate = () => {
  if (scherm) scherm = null;
  else if (stap > 0) stap--;
  teken();
};
for (let i = 0; i < stap; i++) history.pushState(null, '');
teken();
// Staat er online een andere versie, dan komt er een melding over het scherm heen.
// Na "Later" komt de melding na vijf minuten terug.
let nieuweVersie = false, uitgesteldTot = 0;

function toonMelding() {
  // Niet midden in het fotograferen.
  $('update').hidden = !nieuweVersie || Date.now() < uitgesteldTot || scherm === 'camera' || scherm === 'proef';
}

function zoekUpdate() {
  fetch('versie.json?' + Date.now(), {cache: 'no-store'}).then(r => r.json())
    .then(v => { nieuweVersie = v.versie !== VERSIE; toonMelding(); })
    .catch(() => {});   // geen internet: later weer
}

async function vernieuw() {
  try { await fetch('./', {cache: 'reload'}); } catch (e) { return; }
  location.reload();
}

$('update-nu').onclick = vernieuw;
$('update-later').onclick = () => { uitgesteldTot = Date.now() + 300000; toonMelding(); };
document.addEventListener('visibilitychange', () => { if (!document.hidden) zoekUpdate(); });
setInterval(() => { if (!document.hidden) zoekUpdate(); }, 30000);
zoekUpdate();

// Haalde de telefoon bij het openen ongemerkt een nieuwe versie op, dan wordt dat ook gemeld.
const vorige = lees('versie');
bewaar('versie', VERSIE);
if (vorige && vorige !== VERSIE) {
  $('bijgewerkt-tekst').innerHTML = `Versie ${VERSIE}<br>${BIJGEWERKT}<br>Loek K.`;
  $('bijgewerkt').hidden = false;
}
$('bijgewerkt-ok').onclick = () => { $('bijgewerkt').hidden = true; };

$('verstuurd-ok').onclick = () => sluitVerstuurd(true);
$('verstuurd-niet').onclick = () => sluitVerstuurd(false);
document.addEventListener('visibilitychange', toonVerstuurd);
window.addEventListener('pageshow', toonVerstuurd);
toonVerstuurd();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
