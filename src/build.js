// ── Generator webu ────────────────────────────────────────────────────────
// Prevede obsah.js na statické HTML v korenu repozitare. GitHub Pages nic
// nespousti, takze co tady vznikne, to lidi uvidi.
//
//   node src/build.js
//
// Stranky maji adresy bez .html (/about/ misto /about.html), protoze takova
// adresa prezije prestehovani webu kamkoliv jinam.

const fs = require('fs');
const path = require('path');
const { stranka, text, odstavce } = require('./sablona');
const { FIRMA, SLUZBY, PROJEKTY, DUVERNE, TYM, HODNOTY, POZICE, CISLA } = require('./obsah');

const KOREN = path.join(__dirname, '..');

function zapis(url, html) {
  const slozka = url === '/' ? KOREN : path.join(KOREN, url.replace(/^\/|\/$/g, ''));
  fs.mkdirSync(slozka, { recursive: true });
  fs.writeFileSync(path.join(slozka, 'index.html'), html, 'utf8');
  console.log('  ' + url);
}

// ── Kousky, ktere se opakuji ──────────────────────────────────────────────

// Stitek nad nadpisem. Nese informaci (cislo pripadu, obor), ne ozdobu.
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

function kartaProjektu(p) {
  const vnitrek = `
        <div class="karta-hlava">
          <span class="obor">${p.obor}</span>
          <span class="rok">${p.dokonceno}</span>
        </div>
        <h3>${p.nazev}</h3>
        <p class="klient">${p.klient}</p>
        <p>${text(p.kratky)}</p>
        ${p.detail ? '<span class="sipka">Case study</span>' : ''}`;
  return p.detail
    ? `<a class="karta projekt" href="/projects/${p.slug}/">${vnitrek}</a>`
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
        <a class="tlacitko druhy svetly" href="/projects/">View our work</a>
      </p>
    </div>
  </section>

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
          <p>Every initiative is meticulously planned to align with your organizational
             objectives, ensuring that resources are utilized effectively to drive measurable
             results.</p>
        </div>
        <div>
          <h3>Practical execution</h3>
          <p>We don't just plan; we do. Our team works alongside yours to implement solutions
             that create lasting value and sustainable growth.</p>
        </div>
      </div>
      <figure class="citat">
        <blockquote>Success is not just about finishing a project; it's about building a
          legacy of excellence and capability within your organization.</blockquote>
        <figcaption>Sarah Jenkins <span>Principal Consultant</span></figcaption>
      </figure>`,
  })}

  ${sekce({
    stitek: 'Our expertise',
    nadpis: 'Four ways we work with you',
    obsah: `<div class="mrizka ctyri">${SLUZBY.map(kartaSluzby).join('')}</div>`,
    trida: 'sekce-sluzby',
  })}

  <section class="cisla">
    <div class="cisla-obsah">
      ${CISLA.map(([c, p]) => `<div><strong>${c}</strong><span>${p}</span></div>`).join('')}
    </div>
  </section>

  ${sekce({
    stitek: 'Why partner with us',
    nadpis: 'We don\'t just consult; we collaborate',
    uvod: `Our proven methodology and dedicated team ensure your projects succeed from
           conception through completion.`,
    obsah: `
      <div class="mrizka dve">
        <div class="duvod"><h3>Strategic expertise</h3><p>Deep industry knowledge combined
          with innovative problem-solving. We analyze your unique situation to provide
          tailored strategies.</p></div>
        <div class="duvod"><h3>Proven track record</h3><p>Successful delivery of complex
          projects across diverse industries. Our portfolio speaks to our ability to handle
          challenges of any scale.</p></div>
        <div class="duvod"><h3>Collaborative approach</h3><p>Working alongside your team to
          build sustainable capabilities. We believe in knowledge transfer and empowering
          your internal resources.</p></div>
        <div class="duvod"><h3>Results driven</h3><p>We focus on tangible outcomes. Every
          strategy is measured against clear indicators to ensure we deliver real value to
          your bottom line.</p></div>
      </div>`,
  })}

  ${sekce({
    stitek: 'Selected work',
    nadpis: 'Featured projects',
    obsah: `<div class="mrizka tri">${PROJEKTY.filter(p => p.detail).map(kartaProjektu).join('')}</div>
      <p class="vice"><a href="/projects/">All projects</a></p>`,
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
      <h1>A team built around delivery</h1>
      <p class="uvod">We are a dedicated team of project management and business consulting
         professionals committed to helping organizations achieve their strategic goals
         through innovative solutions and expert guidance.</p>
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
          <p>To empower organizations with strategic insights and practical solutions that
             drive sustainable growth and operational excellence. We believe in building
             long-term partnerships based on trust, transparency, and measurable results.</p>
          <p>Our approach combines deep industry expertise with innovative methodologies to
             deliver tailored solutions that address your unique challenges.</p>
        </div>
        <div>
          <h3>Our vision</h3>
          <p>To be the trusted partner of choice for organizations seeking transformative
             project management and business consulting services. We envision a future where
             every client achieves their full potential through strategic collaboration and
             expert guidance.</p>
          <p>We continuously evolve our capabilities to stay ahead of industry trends and
             deliver solutions that create lasting value.</p>
        </div>
      </div>`,
  })}

  ${sekce({
    stitek: 'Values',
    nadpis: 'What we hold ourselves to',
    obsah: `<dl class="hodnoty">${HODNOTY.map(([h, p]) =>
      `<div><dt>${h}</dt><dd>${p}</dd></div>`).join('')}</dl>`,
  })}

  ${sekce({
    stitek: 'The team',
    nadpis: 'Who you will be working with',
    obsah: `<div class="tym">${TYM.map(c => `
      <article class="clen">
        ${c.obrazek ? `<img src="/images/${c.obrazek}" alt="${c.jmeno}" loading="lazy" width="640" height="640">` : ''}
        <div>
          <h3>${c.jmeno}</h3>
          <p class="role">${c.role}</p>
          <p>${text(c.popis)}</p>
        </div>
      </article>`).join('')}</div>`,
    trida: 'sekce-tym',
  })}

  ${sekce({
    stitek: 'How we start',
    nadpis: 'Our approach',
    obsah: `
      <div class="dvojice">
        <div><h3>Understanding first</h3><p>We begin every engagement with a thorough
          understanding of your needs, challenges, and objectives. This collaborative
          approach ensures our solutions are aligned with your goals.</p></div>
        <div><h3>Partnership opportunities</h3><p>We work both independently and in
          cooperation with larger organizations to deliver comprehensive solutions that
          leverage our combined expertise and resources.</p></div>
      </div>`,
  })}

  ${vyzva('Have a question about your project?',
    `We'd love to hear about it. Most conversations start with a short call and a frank
     assessment of what is and isn't realistic.`,
    '/contact/', 'Get in touch')}`;

  return stranka({
    url: '/about/', titulek: 'About', telo,
    popis: `Shega Consulting: mission, values and the team behind 15+ years of project
            management and business consulting.`,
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

  ${sekce({
    stitek: 'Overview',
    obsah: `<div class="proza">${odstavce(s.popis)}</div>`,
  })}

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

function seznamProjektu() {
  const telo = `
  <section class="zahlavi uzky">
    <div class="zahlavi-text">
      <p class="stitek">Projects</p>
      <h1>Our projects</h1>
      <p class="uvod">Explore our portfolio of project management and business consulting
         engagements. Each one represents a commitment to delivering results and creating
         lasting value for our clients.</p>
    </div>
  </section>

  ${sekce({ obsah: `<div class="mrizka tri">${PROJEKTY.map(kartaProjektu).join('')}</div>` })}

  ${sekce({
    stitek: 'Under NDA',
    nadpis: 'Confidential engagements',
    uvod: `Some of our work cannot be published. We are happy to walk you through the
           approach and the outcome on a call.`,
    obsah: `<article class="duverne">
        <h3>${DUVERNE.nazev}</h3>
        <p>${text(DUVERNE.popis)}</p>
        <a class="tlacitko druhy" href="/contact/">Request access</a>
      </article>`,
  })}

  ${vyzva('Start your next project',
    `Let's discuss how we can help you achieve your project goals and deliver exceptional
     results.`,
    '/contact/', 'Get in touch')}`;

  return stranka({
    url: '/projects/', titulek: 'Projects', telo,
    popis: `Case studies from Shega Consulting: digital transformation, supply chain
            optimization, restructuring and non-profit performance.`,
  });
}

function detailProjektu(p) {
  const blok = b => `
        ${b.h ? `<h2>${b.h}</h2>` : ''}
        ${odstavce(b.p)}
        ${b.seznam ? `<ul class="proza-seznam">${b.seznam.map(s => `<li>${text(s)}</li>`).join('')}</ul>` : ''}`;

  const telo = `
  <section class="zahlavi uzky">
    <div class="zahlavi-text">
      <p class="stitek"><a href="/projects/">Projects</a></p>
      <h1>${p.nazev}</h1>
      <dl class="fakta">
        <div><dt>Client</dt><dd>${p.klient}</dd></div>
        <div><dt>Completed</dt><dd>${p.dokonceno}</dd></div>
        <div><dt>Focus</dt><dd>${p.obor}</dd></div>
      </dl>
    </div>
  </section>

  <figure class="plna-foto">
    <img src="/images/${p.obrazek}" alt="${p.obrazekPopis || ''}" width="1097" height="558">
  </figure>

  ${p.vysledky ? `
  <section class="cisla">
    <div class="cisla-obsah">
      ${p.vysledky.map(([c, t]) => `<div><strong>${c}</strong><span>${t}</span></div>`).join('')}
    </div>
  </section>` : ''}

  ${sekce({
    stitek: 'Overview',
    obsah: `<div class="proza">${p.text.map(blok).join('\n')}</div>`,
  })}

  ${vyzva('Interested in similar results?',
    `Let's discuss how we can help you achieve your project goals with our proven
     expertise.`,
    '/contact/', 'Start a conversation', ['/projects/', 'Other projects'])}`;

  return stranka({
    url: `/projects/${p.slug}/`, titulek: p.nazev, telo,
    popis: text(p.kratky),
  });
}

function kariera() {
  const telo = `
  <section class="zahlavi">
    <div class="zahlavi-text">
      <p class="stitek">Careers</p>
      <h1>Join our team</h1>
      <p class="uvod">Build your career with a team dedicated to excellence in project
         management and business consulting. We offer opportunities for growth,
         collaboration, and meaningful impact.</p>
    </div>
    <img class="zahlavi-foto" src="/images/office.png" alt="" width="576" height="768">
  </section>

  ${sekce({
    stitek: 'Why us',
    nadpis: 'We invest in our people',
    obsah: `
      <div class="mrizka tri">
        <div class="duvod"><h3>Challenging projects</h3><p>Work on diverse, complex projects
          that push your skills and expand your expertise across industries.</p></div>
        <div class="duvod"><h3>Career growth</h3><p>Clear pathways for advancement with
          mentorship, training, and opportunities to lead.</p></div>
        <div class="duvod"><h3>Collaborative culture</h3><p>A supportive team that values
          diverse perspectives and collaborative problem-solving.</p></div>
      </div>`,
  })}

  ${sekce({
    stitek: 'Roles',
    nadpis: 'Roles we hire for',
    uvod: `We have no open application deadline running at the moment. These are the roles we
           recruit for — if one of them is you, write to us anyway and we will keep your
           profile on file.`,
    obsah: `<div class="pozice">${POZICE.map(p => `
        <article>
          <h3>${p.nazev}</h3>
          <p class="meta">${p.misto} · ${p.uvazek}${p.lhuta ? ` · apply by ${p.lhuta}` : ''}</p>
          <p>${text(p.popis)}</p>
        </article>`).join('')}</div>`,
  })}

  ${vyzva('Partnership opportunities',
    `We collaborate with larger organizations to deliver comprehensive solutions and expand
     our team capabilities. If you are interested in partnership or joint hiring
     initiatives, we'd love to hear from you.`,
    '/contact/', 'Discuss partnership')}`;

  return stranka({
    url: '/careers/', titulek: 'Careers', telo,
    popis: `Careers at Shega Consulting: the roles we recruit for and how to reach us about
            partnership and joint hiring.`,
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
        <li>Ask about career opportunities</li>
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

// Stranka 404. GitHub Pages ji servíruje sam, kdyz lezi v korenu.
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
zapis('/projects/', seznamProjektu());
PROJEKTY.filter(p => p.detail).forEach(p => zapis(`/projects/${p.slug}/`, detailProjektu(p)));
zapis('/careers/', kariera());
zapis('/contact/', kontakt());
fs.writeFileSync(path.join(KOREN, '404.html'), nenalezeno(), 'utf8');
console.log('  /404.html');

// Mapa webu pro vyhledavace. Bez ni Google nove adresy hleda tydny.
const adresy = ['/', '/about/', '/services/', '/projects/', '/careers/', '/contact/']
  .concat(SLUZBY.map(s => `/services/${s.slug}/`))
  .concat(PROJEKTY.filter(p => p.detail).map(p => `/projects/${p.slug}/`));
const dnes = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(KOREN, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  adresy.map(u => `  <url><loc>https://shega.net${u}</loc><lastmod>${dnes}</lastmod></url>`).join('\n') +
  `\n</urlset>\n`, 'utf8');
console.log('  /sitemap.xml');
console.log('Hotovo: ' + (adresy.length + 1) + ' stranek.');
