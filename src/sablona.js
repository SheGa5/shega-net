// ── Sablona ───────────────────────────────────────────────────────────────
// Hlavicka, patka a obal stranky. Vsechny stranky z toho vychazeji, takze
// zmena v navigaci nebo v kontaktu se propise vsude najednou - presne to, co
// na Wixu chybelo.

const { FIRMA, MENU } = require('./obsah');

// Verze u stylu. Prohlizec si CSS drzi v pameti i tyden; bez tohohle cisla by
// uzivatel po zmene designu koukal na stary web a myslel si, ze se nic nestalo.
const VERZE = '2';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Texty v obsah.js jsou psane pres vic radku kvuli citelnosti. Do HTML musi
// jit jako jedna veta, jinak by se v <p> objevilo odsazeni ze zdrojaku.
function text(s) {
  return String(s).replace(/\s+/g, ' ').trim();
}

function odstavce(pole) {
  return pole.map(p => `<p>${text(p)}</p>`).join('\n        ');
}

function navigace(aktivni) {
  return MENU.map(m => {
    const je = m.url === aktivni;
    return `<a href="${m.url}"${je ? ' aria-current="page"' : ''}>${m.titulek}</a>`;
  }).join('\n          ');
}

function patka() {
  const sluzby = require('./obsah').SLUZBY;
  return `
  <footer class="patka">
    <div class="patka-obsah">
      <div class="patka-znacka">
        <a class="znacka" href="/"><span class="znacka-s">S</span> ${FIRMA.nazev}</a>
        <p>${FIRMA.claim}</p>
      </div>
      <nav class="patka-sloupec" aria-label="Pages">
        <h2>Pages</h2>
        ${MENU.slice(1).map(m => `<a href="${m.url}">${m.titulek}</a>`).join('\n        ')}
      </nav>
      <nav class="patka-sloupec" aria-label="Services">
        <h2>Services</h2>
        ${sluzby.map(s => `<a href="/services/${s.slug}/">${s.kratky}</a>`).join('\n        ')}
      </nav>
      <div class="patka-sloupec">
        <h2>Contact</h2>
        <a href="mailto:${FIRMA.email}">${FIRMA.email}</a>
        <a href="tel:${FIRMA.telefonLink}">${FIRMA.telefon}</a>
        <p>${FIRMA.adresa.join('<br>')}</p>
        <a href="${FIRMA.linkedin}" rel="noopener">LinkedIn</a>
      </div>
    </div>
    <div class="patka-spodek">
      <span>&copy; ${new Date().getFullYear()} ${FIRMA.nazev}. All rights reserved.</span>
      <span>Company registered in Prague, Czech Republic</span>
    </div>
  </footer>`;
}

// popis = text do vyhledavace a do nahledu na socialnich sitich. Bez nej
// Google vypise prvni nahodna slova ze stranky.
function stranka({ url, titulek, popis, telo, trida }) {
  const plnyTitulek = url === '/' ? `${FIRMA.nazev} — Project Management & Business Consulting`
    : `${titulek} — ${FIRMA.nazev}`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(plnyTitulek)}</title>
<meta name="description" content="${esc(text(popis))}">
<link rel="canonical" href="https://shega.net${url}">
<meta property="og:title" content="${esc(plnyTitulek)}">
<meta property="og:description" content="${esc(text(popis))}">
<meta property="og:type" content="website">
<meta property="og:url" content="https://shega.net${url}">
<meta property="og:image" content="https://shega.net/images/hero-team.png">
<meta name="theme-color" content="#10181a">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap">
<link rel="stylesheet" href="/style.css?v=${VERZE}">
</head>
<body${trida ? ` class="${trida}"` : ''}>
<a class="preskocit" href="#obsah">Skip to content</a>

<header class="hlavicka">
  <div class="hlavicka-obsah">
    <a class="znacka" href="/"><span class="znacka-s">S</span> ${FIRMA.nazev}</a>
    <input type="checkbox" id="menu-prepinac" class="menu-prepinac">
    <label for="menu-prepinac" class="menu-tlacitko" aria-label="Menu">
      <span></span><span></span><span></span>
    </label>
    <nav class="menu" aria-label="Main">
      ${navigace(url === '/' ? '/' : '/' + url.split('/')[1] + '/')}
    </nav>
  </div>
</header>

<main id="obsah">
${telo}
</main>
${patka()}
</body>
</html>
`;
}

module.exports = { stranka, esc, text, odstavce, VERZE };
