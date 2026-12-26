// ── Generator webu ────────────────────────────────────────────────────────
// Prevede obsah.js na staticke HTML v korenu repozitare. GitHub Pages nic
// nespousti, takze co tady vznikne, to lidi uvidi.
//
//   node src/build.js
//
// Stranky maji adresy bez .html (/about/ misto /about.html), protoze takova
// adresa prezije prestehovani webu kamkoliv jinam.

const fs = require('fs');
const path = require('path');
const { stranka, text, odstavce } = require('./sablona');
const { FIRMA, SLUZBY, PBM, MARCO, PRACE, TYM, HODNOTY } = require('./obsah');

const KOREN = path.join(__dirname, '..');

function zapis(url, html) {
  const slozka = url === '/' ? KOREN : path.join(KOREN, url.replace(/^\/|\/$/g, ''));
  fs.mkdirSync(slozka, { recursive: true });
  fs.writeFileSync(path.join(slozka, 'index.html'), html, 'utf8');
  console.log('  ' + url);
}

// ── Kousky, ktere se opakuji ──────────────────────────────────────────────

function sekce({ stitek, nadpis, uvod, obsah, trida }) {
  return `
  <section class="sekce${trida ? ' ' + trida : ''}">
    <div class="sekce-rail">${stitek ? `<p class="stitek">${stitek}</p>` : ''}</div>
    <div class="sekce-telo">
      ${nadpis ? `<h2>${nadpis}</h2>` : ''}
      ${uvod ? `<p class="uvod">${text(uvod)}</p>` : ''}
      ${obsah || ''}
    </div>
  </section>`;
}

function vyzva(nadpis, text1, odkaz, popisek, druhy) {
  return `
  <section class="vyzva">
    <div class="vyzva-obsah">
      <h2>${nadpis}</h2>
      <p>${text(text1)}</p>
      <p class="tlacitka">
        <a class="tlacitko" href="${odkaz}">${popisek}</a>
        ${druhy ? `<a class="tlacitko druhy" href="${druhy[0]}">${druhy[1]}</a>` : ''}
      </p>
    </div>
  </section>`;
}

function kartaSluzby(s) {
  return `
      <a class="karta sluzba" href="/services/${s.slug}/">
        <img src="/images/${s.obrazek}" alt="" loading="lazy" width="640" height="640">
        <div class="karta-telo">
          <h3>${s.nazev}</h3>
          <p>${text(s.claim)}</p>
          <span class="sipka">Read more</span>
        </div>
      </a>`;
}

function kartaPrace(p) {
  return `
      <a class="karta projekt" href="/work/${p.slug}/">
        <div class="karta-hlava">
          <span class="obor">${p.obor}</span>
          <span class="rok">${p.dokonceno}</span>
        </div>
        <h3>${p.nazev}</h3>
        <p class="klient">${p.klient}</p>
        <p>${text(p.kratky)}</p>
        <span class="sipka">Read more</span>
      </a>`;
}

// Kapitola PBM. Stav je informace, ne ozdoba: rika, jestli uz je co cist.
function kartaKapitoly(k) {
  const vnitrek = `
        <div class="karta-hlava">
          <span class="obor">${k.cislo}</span>
          <span class="rok">${k.stav}</span>
        </div>
        <h3>${k.nazev}</h3>
        <p class="klient">${text(k.kratky)}</p>
        <p>${text(k.popis)}</p>
        ${k.odkaz ? `<span class="sipka">${k.odkazPopisek}</span>` : ''}`;
  return k.odkaz
    ? `<a class="karta projekt" href="${k.odkaz}">${vnitrek}</a>`
    : `<article class="karta projekt staticky">${vnitrek}</article>`;
}

// ── Stranky ───────────────────────────────────────────────────────────────

function domu() {
  const telo = `
  <section class="hero">
    <img class="hero-foto" src="/images/hero-team.png" alt="" width="1920" height="1024">
    <div class="hero-text">
      <p class="stitek svetly">${FIRMA.zalozeno}</p>
      <h1>Transforming vision<br>into reality</h1>
      <p class="hero-uvod">Strategic project management and business consulting tailored to
         elevate your organization's performance and achieve sustainable growth.</p>
      <p class="tlacitka">
        <a class="tlacitko" href="/contact/">Start a conversation</a>
        <a class="tlacitko druhy svetly" href="/work/">See the work</a>
      </p>
    </div>
  </section>

  ${sekce({
    stitek: 'Methodology',
    nadpis: 'Project Business Management',
    uvod: PBM.uvod,
    obsah: `<p class="vice"><a href="/pbm/">The PBM chapters</a></p>`,
    trida: 'sekce-pbm',
  })}

  ${sekce({
    stitek: 'Who we are',
    nadpis: 'Your goals, our commitment',
    uvod: `We specialize in delivering comprehensive project management and business
           consulting services. Our approach combines strategic insight with practical
           execution.`,
    obsah: `
      <div class="dvojice">
        <div>
          <h3>Strategic insight</h3>
          <p>Every initiative is planned to align with your organizational objectives,
             so that scarce people and money go where they change the outcome.</p>
        </div>
        <div>
          <h3>Practical execution</h3>
          <p>We don't just plan; we do. We work alongside your team to implement
             solutions that still stand after the engagement ends.</p>
        </div>
      </div>`,
  })}

  ${sekce({
    stitek: 'Our expertise',
    nadpis: 'Four ways we work with you',
    obsah: `<div class="mrizka ctyri">${SLUZBY.map(kartaSluzby).join('')}</div>`,
    trida: 'sekce-sluzby',
  })}

  ${sekce({
    stitek: 'Selected work',
    nadpis: 'Things you can open',
    uvod: `Two pieces of work that exist outside a slide deck — a system in daily use
           and a methodology you can read.`,
    obsah: `<div class="mrizka dve">${PRACE.map(kartaPrace).join('')}</div>`,
  })}

  ${vyzva('Ready to transform your business?',
    `Let's discuss how our expertise can help you achieve your strategic objectives and drive
     sustainable growth.`,
    '/contact/', 'Get in touch', ['/about/', 'More about us'])}`;

  return stranka({
    url: '/', titulek: 'Home', telo, trida: 'je-domu',
    popis: `Shega Consulting delivers project management and business consulting from Prague:
            PBM ambassadorship, strategic planning, PMO setup and change management.`,
  });
}

function oNas() {
  const telo = `
  <section class="zahlavi">
    <div class="zahlavi-text">
      <p class="stitek">About us</p>
      <h1>A practice built around delivery</h1>
      <p class="uvod">Shega Consulting is a small project management and business
         consulting practice in Prague, working directly with the people who have to
         make the decisions — and bringing in partners when a job needs more hands.</p>
    </div>
    <img class="zahlavi-foto" src="/images/building.png" alt="" width="576" height="768">
  </section>

  ${sekce({
    stitek: 'Mission',
    nadpis: 'What we are here for',
    obsah: `
      <div class="dvojice">
        <div>
          <h3>Our mission</h3>
          <p>To give organizations the insight and the practical help to grow without
             breaking what already works. Long-term partnerships built on being
             straight with each other, including when the news is bad.</p>
        </div>
        <div>
          <h3>How we work</h3>
          <p>We start by finding out where the work actually leaks — in a process, in a
             handover, in a number nobody owns. Then we fix that, measure whether it
             moved, and leave the method behind us.</p>
        </div>
      </div>`,
  })}

  ${sekce({
    stitek: 'Principles',
    nadpis: 'What we hold ourselves to',
    obsah: `<dl class="hodnoty">${HODNOTY.map(([h, p]) =>
      `<div><dt>${h}</dt><dd>${p}</dd></div>`).join('')}</dl>`,
  })}

  ${sekce({
    stitek: 'Who you work with',
    obsah: `<div class="tym">${TYM.map(c => `
      <article class="clen">
        ${c.obrazek ? `<img src="/images/${c.obrazek}" alt="${c.jmeno}" loading="lazy" width="640" height="640">` : ''}
        <div>
          <h3>${c.jmeno}</h3>
          <p class="role">${c.role}</p>
          <p>${text(c.popis)}</p>
        </div>
      </article>`).join('')}</div>
      <p class="pozn-tymu">Larger engagements are staffed with partner consultants we
         have worked with before. You will know who is on your project, by name, before
         they start.</p>`,
    trida: 'sekce-tym',
  })}

  ${vyzva('Have a question about your project?',
    `Most conversations start with a short call and a frank assessment of what is and
     isn't realistic.`,
    '/contact/', 'Get in touch')}`;

  return stranka({
    url: '/about/', titulek: 'About', telo,
    popis: `Shega Consulting: a small project management and business consulting practice
            in Prague, and the principles it works by.`,
  });
}

function seznamSluzeb() {
  const telo = `
  <section class="zahlavi uzky">
    <div class="zahlavi-text">
      <p class="stitek">Services</p>
      <h1>Comprehensive services</h1>
      <p class="uvod">Four service lines, each built to move a specific part of your
         organization forward. Most engagements combine two of them.</p>
    </div>
  </section>

  ${sekce({ obsah: `<div class="mrizka dve velke">${SLUZBY.map(kartaSluzby).join('')}</div>` })}

  ${vyzva('Not sure which one you need?',
    `Describe the situation and we will tell you which service fits — or that none of them
     does, if that is the honest answer.`,
    '/contact/', 'Ask us')}`;

  return stranka({
    url: '/services/', titulek: 'Services', telo,
    popis: `PBM ambassadorship, strategic planning and execution, PMO setup and optimization,
            and change management consulting.`,
  });
}

function detailSluzby(s, i) {
  const dalsi = SLUZBY[(i + 1) % SLUZBY.length];
  const telo = `
  <section class="zahlavi">
    <div class="zahlavi-text">
      <p class="stitek"><a href="/services/">Services</a></p>
      <h1>${s.nazev}</h1>
      <p class="uvod">${text(s.claim)}</p>
    </div>
    <img class="zahlavi-foto" src="/images/${s.obrazek}" alt="" width="640" height="640">
  </section>

  ${sekce({ stitek: 'Overview', obsah: `<div class="proza">${odstavce(s.popis)}</div>` })}

  ${sekce({
    stitek: 'Key benefits',
    obsah: `<ul class="prinosy">${s.prinosy.map(p => `<li>${p}</li>`).join('')}</ul>`,
  })}

  ${sekce({
    stitek: 'Next',
    obsah: `<a class="dalsi" href="/services/${dalsi.slug}/">
        <span>Next service</span>
        <strong>${dalsi.nazev}</strong>
      </a>`,
  })}

  ${vyzva('Ready to get started?',
    `Let's discuss how this service can help you achieve your business goals.`,
    '/contact/', 'Get in touch')}`;

  return stranka({
    url: `/services/${s.slug}/`, titulek: s.nazev, telo,
    popis: `${text(s.claim)} ${text(s.popis[0]).slice(0, 120)}…`,
  });
}

// ── PBM ───────────────────────────────────────────────────────────────────

function pbm() {
  const telo = `
  <section class="zahlavi uzky">
    <div class="zahlavi-text">
      <p class="stitek">Methodology</p>
      <h1>Project Business Management</h1>
      <p class="uvod">${text(PBM.uvod)}</p>
    </div>
  </section>

  ${sekce({
    stitek: 'Chapters',
    uvod: PBM.pozn,
    obsah: `<div class="mrizka dve">${PBM.kapitoly.map(kartaKapitoly).join('')}</div>`,
  })}

  ${vyzva('Want it applied, not just read?',
    `The PBM Ambassadorship is the same method brought into your own teams — the same
     pairings, the same decision questions, your organisation.`,
    '/services/pbm-ambassadorship/', 'PBM Ambassadorship', ['/contact/', 'Get in touch'])}`;

  return stranka({
    url: '/pbm/', titulek: 'PBM', telo,
    popis: `Project Business Management: the grid of fifty-four nodes, the Marco Polo
            Protocol, and the chapters that follow.`,
  });
}

// Marco Polo. Text je prepsany doslova, takze sazba musi slouzit cteni a nic
// k nemu nepridavat - zadne vlastni mezititulky, zadne shrnuti.
function marcoPolo() {
  function strana(s) {
    // Obrazek je puvodni list dokumentu, ne ilustrace k textu - proto stoji
    // nad nim a ne vedle nej. Text pod nim nese tataz slova, aby stranka
    // fungovala i ve vyhledavani a ve ctecce.
    const kusy = [];
    if (s.obrazek) kusy.push(`<figure class="deck-list">
          <img src="/images/marco-polo/${s.obrazek}" alt="${s.obrazekPopis || ''}"
               loading="lazy" width="1100" height="614">
        </figure>`);
    kusy.push(`<h2>${s.h}</h2>`);
    if (s.podnadpis) kusy.push(`<p class="podnadpis">${text(s.podnadpis)}</p>`);
    if (s.citat) kusy.push(`<blockquote class="deck-citat">${s.citat}</blockquote>`);
    if (s.p) kusy.push(odstavce(s.p));
    if (s.trojice) kusy.push(`<div class="trojice">${s.trojice.map(([a, b, c]) =>
      `<div><h3>${a}</h3><p>${text(b)}</p>${c ? `<p class="role">${c}</p>` : ''}</div>`).join('')}</div>`);
    if (s.body) kusy.push(`<dl class="deck-body">${s.body.map(([a, b]) =>
      `<div><dt>${a}</dt><dd>${text(b)}</dd></div>`).join('')}</dl>`);
    if (s.cislovane) kusy.push(`<ol class="deck-cisla">${s.cislovane.map(([a, b]) =>
      `<li><strong>${a}:</strong> ${text(b)}</li>`).join('')}</ol>`);
    if (s.schema) kusy.push(`<div class="deck-schema">
        ${s.schema.map(v => `<span>${v}</span>`).join('')}
        ${s.schemaPopis ? `<em>${s.schemaPopis}</em>` : ''}</div>`);
    if (s.sipka) kusy.push(`<div class="deck-sipka">${s.sipka.map(v => `<span>${v}</span>`).join('')}</div>`);
    if (s.kruh) kusy.push(`<div class="deck-kruh">${s.kruh.map(([a, b]) =>
      `<div><strong>${a}</strong><span>${b}</span></div>`).join('')}</div>`);
    if (s.ramecek) kusy.push(`<aside class="deck-ramecek">
        <p class="stitek">${s.ramecek.h}</p><p>${text(s.ramecek.p)}</p></aside>`);
    if (s.pruh) kusy.push(`<p class="deck-pruh">${text(s.pruh)}</p>`);
    if (s.zaver) kusy.push(`<p class="deck-zaver">${s.zaver}</p>`);
    return `<section class="deck-strana">${kusy.join('\n        ')}</section>`;
  }

  const telo = `
  <section class="zahlavi uzky">
    <div class="zahlavi-text">
      <p class="stitek"><a href="/pbm/">PBM · Chapter 02</a></p>
      <h1>${MARCO.nazev}</h1>
      <p class="uvod">${MARCO.podnazev}</p>
      <p class="deck-lede">${MARCO.lede}</p>
    </div>
  </section>

  <figure class="plna-foto">
    <img src="/images/marco-polo/${MARCO.titulniObrazek}" alt="${MARCO.titulniPopis}"
         width="1100" height="614">
  </figure>

  <div class="deck">
    ${MARCO.strany.map(strana).join('\n    ')}
  </div>

  ${vyzva('The next chapters',
    `PBM is written up chapter by chapter. The grid is published; the rest follow as
     they are finished.`,
    '/pbm/', 'Back to PBM', ['/contact/', 'Get in touch'])}`;

  return stranka({
    url: '/pbm/marco-polo/', titulek: MARCO.nazev, telo,
    popis: `${MARCO.podnazev}. ${MARCO.lede}`,
  });
}

// ── Prace ─────────────────────────────────────────────────────────────────

function seznamPrace() {
  const telo = `
  <section class="zahlavi uzky">
    <div class="zahlavi-text">
      <p class="stitek">Work</p>
      <h1>Things you can open</h1>
      <p class="uvod">Not a portfolio of logos. Two pieces of work that exist, that can
         be opened in a browser, and whose numbers can be checked.</p>
    </div>
  </section>

  ${sekce({ obsah: `<div class="mrizka dve">${PRACE.map(kartaPrace).join('')}</div>` })}

  ${sekce({
    stitek: 'Under NDA',
    nadpis: 'The rest',
    uvod: `Most consulting work cannot be published — client names, numbers and documents
           stay where they belong. We are happy to walk you through an engagement and its
           outcome on a call.`,
  })}

  ${vyzva('Start your next project',
    `Let's discuss how we can help you achieve your project goals and deliver results you
     can measure.`,
    '/contact/', 'Get in touch')}`;

  return stranka({
    url: '/work/', titulek: 'Work', telo,
    popis: `Work from Shega Consulting: the Wokáč point-of-sale and operations system, and
            the PBM methodology.`,
  });
}

function detailPrace(p) {
  const blok = b => `
        ${b.h ? `<h2>${b.h}</h2>` : ''}
        ${odstavce(b.p)}`;

  const telo = `
  <section class="zahlavi uzky">
    <div class="zahlavi-text">
      <p class="stitek"><a href="/work/">Work</a></p>
      <h1>${p.nazev}</h1>
      <dl class="fakta">
        <div><dt>Client</dt><dd>${p.klient}</dd></div>
        <div><dt>Status</dt><dd>${p.dokonceno}</dd></div>
        <div><dt>Focus</dt><dd>${p.obor}</dd></div>
      </dl>
    </div>
  </section>

  <figure class="plna-foto">
    <img src="/images/${p.obrazek}" alt="${p.obrazekPopis || ''}" width="1097" height="558">
  </figure>

  ${sekce({ stitek: 'Overview', obsah: `<div class="proza">${p.text.map(blok).join('\n')}</div>` })}

  ${p.odkaz ? sekce({
    stitek: 'See for yourself',
    obsah: `<a class="dalsi" href="${p.odkaz}">
        <span>${p.odkazPopisek}</span>
        <strong>${p.odkaz.replace(/^https?:\/\//, '')}</strong>
      </a>`,
  }) : ''}

  ${vyzva('Interested in similar results?',
    `Let's discuss what the same approach would mean for your organisation.`,
    '/contact/', 'Start a conversation', ['/work/', 'Other work'])}`;

  return stranka({
    url: `/work/${p.slug}/`, titulek: p.nazev, telo, popis: text(p.kratky),
  });
}

function kontakt() {
  const telo = `
  <section class="zahlavi uzky">
    <div class="zahlavi-text">
      <p class="stitek">Contact</p>
      <h1>Get in touch</h1>
      <p class="uvod">We're here to answer your questions and discuss how we can help your
         organization achieve its goals.</p>
    </div>
  </section>

  <section class="kontakt">
    <div class="kontakt-udaje">
      <h2>Contact information</h2>
      <dl>
        <div><dt>Email</dt><dd><a href="mailto:${FIRMA.email}">${FIRMA.email}</a></dd></div>
        <div><dt>Phone</dt><dd><a href="tel:${FIRMA.telefonLink}">${FIRMA.telefon}</a></dd></div>
        <div><dt>Office</dt><dd>${FIRMA.adresa.join('<br>')}</dd></div>
        <div><dt>Hours</dt><dd>${FIRMA.hodiny.map(([d, h]) => `${d}: ${h}`).join('<br>')}</dd></div>
      </dl>
      <h3>Why contact us</h3>
      <ul class="duvody">
        <li>Discuss your project management needs</li>
        <li>Request a consultation or proposal</li>
        <li>Inquire about partnership opportunities</li>
        <li>Learn more about our services</li>
        <li>Ask about the PBM methodology</li>
      </ul>
    </div>

    <div class="kontakt-formular">
      <h2>Send us a message</h2>
      <p>We typically respond within one business day.</p>
      <form id="formular" novalidate>
        <div class="pole dve-pole">
          <label><span class="popis">First name <i aria-hidden="true">*</i></span>
            <input name="jmeno" required autocomplete="given-name"></label>
          <label><span class="popis">Last name <i aria-hidden="true">*</i></span>
            <input name="prijmeni" required autocomplete="family-name"></label>
        </div>
        <label class="pole"><span class="popis">Email address <i aria-hidden="true">*</i></span>
          <input name="email" type="email" required autocomplete="email"></label>
        <div class="pole dve-pole">
          <label><span class="popis">Phone number</span>
            <input name="telefon" type="tel" autocomplete="tel"></label>
          <label><span class="popis">Company</span>
            <input name="firma" autocomplete="organization"></label>
        </div>
        <label class="pole"><span class="popis">I'm interested in <i aria-hidden="true">*</i></span>
          <select name="tema" required>
            <option value="">Please choose…</option>
            <option>Project management consulting</option>
            <option>Business strategy consulting</option>
            <option>The PBM methodology</option>
            <option>General company information</option>
            <option>Other services</option>
          </select></label>
        <label class="pole"><span class="popis">Project details</span>
          <textarea name="zprava" rows="6"></textarea></label>
        <!-- Past na roboty: clovek tohle pole nevidi, takze ho nevyplni. -->
        <label class="past" aria-hidden="true" tabindex="-1">Leave this empty
          <input name="web" autocomplete="off" tabindex="-1"></label>
        <button class="tlacitko" type="submit">Send inquiry</button>
        <p class="formular-stav" id="stav" role="status"></p>
      </form>
    </div>
  </section>

  <script src="/formular.js"></script>`;

  return stranka({
    url: '/contact/', titulek: 'Contact', telo,
    popis: `Contact Shega Consulting in Prague: ${FIRMA.email}, ${FIRMA.telefon}, or send a
            message through the form.`,
  });
}

function nenalezeno() {
  const telo = `
  <section class="zahlavi uzky">
    <div class="zahlavi-text">
      <p class="stitek">404</p>
      <h1>That page isn't here</h1>
      <p class="uvod">The link may be old — this site moved to a new structure in December
         2026 and a few addresses changed. Everything is reachable from the menu above.</p>
      <p class="tlacitka"><a class="tlacitko" href="/">Back to the home page</a></p>
    </div>
  </section>`;
  return stranka({ url: '/404.html', titulek: 'Page not found', telo, popis: 'Page not found.' });
}

// ── Beh ───────────────────────────────────────────────────────────────────

console.log('Generuji web:');
zapis('/', domu());
zapis('/about/', oNas());
zapis('/services/', seznamSluzeb());
SLUZBY.forEach((s, i) => zapis(`/services/${s.slug}/`, detailSluzby(s, i)));
zapis('/pbm/', pbm());
zapis('/pbm/marco-polo/', marcoPolo());
zapis('/work/', seznamPrace());
PRACE.forEach(p => zapis(`/work/${p.slug}/`, detailPrace(p)));
zapis('/contact/', kontakt());
fs.writeFileSync(path.join(KOREN, '404.html'), nenalezeno(), 'utf8');
console.log('  /404.html');

// Mapa webu pro vyhledavace. Bez ni Google nove adresy hleda tydny.
const adresy = ['/', '/about/', '/services/', '/pbm/', '/pbm/marco-polo/', '/work/', '/contact/']
  .concat(SLUZBY.map(s => `/services/${s.slug}/`))
  .concat(PRACE.map(p => `/work/${p.slug}/`));
const dnes = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(KOREN, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  adresy.map(u => `  <url><loc>https://shega.net${u}</loc><lastmod>${dnes}</lastmod></url>`).join('\n') +
  `\n</urlset>\n`, 'utf8');
console.log('  /sitemap.xml');
console.log('Hotovo: ' + (adresy.length + 1) + ' stranek.');
