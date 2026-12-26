// ── Obsah webu ────────────────────────────────────────────────────────────
// Vsechna slova webu stoji tady, HTML se z toho generuje (build.js). Duvod je
// prosty: text se meni casto, sablona skoro nikdy. Kdyby bylo oboji v jednom
// souboru, kazda oprava preklepu znamena prohrabavat se znackami.
//
// Web je anglicky, protoze Shega Consulting mluvi na zahranicni klienty.
// Komentare jsou cesky jako ve zbytku repozitaru.
//
// POZOR na to, co se sem pise. Puvodni wixovy web mel tym ze sablony (Mark
// Jensen, Sarah Chen, David Lee), citat od neexistujici "Principal Consultant"
// a cisla 50+ klientu / 95 % uspesnost. Nic z toho se neda dolozit a na
// konzultantskem webu je vymysleny tym nejdrazsi lez, jakou muzete mit -
// staci jeden klient, ktery si jmena vygoogli. Vsechno to odesld 26. 12. 2026.
// Co sem pribude, musi jit ukazat.

const FIRMA = {
  nazev: 'Shega Consulting',
  claim: 'Project management and business consulting from Prague.',
  zalozeno: 'EST. 2010',
  email: 'shega.consulting.ltd@gmail.com',
  telefon: '+420 604 962 398',
  telefonLink: '+420604962398',
  adresa: ['Zámek Slovanka, Hlubočepy', '152 00 Praha, Czech Republic'],
  linkedin: 'https://linkedin.com',
  hodiny: [['Monday – Friday', '9:00 – 19:00'], ['Saturday – Sunday', 'Closed']],
};

// Hlavni navigace. Poradi je zaroven poradi v patice.
const MENU = [
  { url: '/',          titulek: 'Home' },
  { url: '/about/',    titulek: 'About' },
  { url: '/services/', titulek: 'Services' },
  { url: '/pbm/',      titulek: 'PBM' },
  { url: '/work/',     titulek: 'Work' },
  { url: '/contact/',  titulek: 'Contact' },
];

// Sluzby. Poradi drzi puvodni web; slug nahrazuje wixovske UUID, ktere si
// nikdo nezapamatuje ani nenapise do mailu.
const SLUZBY = [
  {
    slug: 'pbm-ambassadorship',
    nazev: 'Project Business Management Ambassadorship',
    kratky: 'PBM Ambassadorship',
    claim: 'Promoting collaborative B2B project success in diverse industries.',
    obrazek: 'boardroom.png',
    popis: [
      `An ambassadorship means working inside your teams rather than next to them:
       sitting in the reviews, writing the decisions down, and keeping the project
       honest about where it actually stands. The aim is to close the gap between
       what a project reports and what it delivers.`,
      `It is the service closest to the PBM methodology — the same six team pairings
       and the same decision questions, applied to your organisation instead of to a
       grid on a screen.`,
    ],
    prinosy: ['Decisions written down, not assumed', 'Honest project status',
      'Stronger B2B collaboration', 'Mentorship for your project leads',
      'Risks named early', 'Process that outlives the engagement'],
  },
  {
    slug: 'strategic-planning',
    nazev: 'Strategic Planning & Execution',
    kratky: 'Strategic Planning',
    claim: 'Crafting clear roadmaps for business growth and sustainable success.',
    obrazek: 'plans.png',
    popis: [
      `We define the vision with you, set goals that can be measured, and turn them
       into a plan somebody can actually follow on a Monday morning. Then we stay
       through execution — a roadmap nobody owns is a document, not a strategy.`,
    ],
    prinosy: ['Clear strategic direction', 'Decisions made with evidence',
      'Measurable goals', 'A plan the team can follow',
      'Regular, unsentimental progress reviews'],
  },
  {
    slug: 'pmo-setup',
    nazev: 'Project Management Office Setup & Optimization',
    kratky: 'PMO Setup',
    claim: 'Building and refining efficient project delivery frameworks.',
    obrazek: 'process.png',
    popis: [
      `Whether you are establishing a PMO from scratch or repairing one that has
       become a reporting machine, we work on governance, process, tooling, and
       training. The test of a good PMO is simple: do project managers come to it for
       help, or only to file reports?`,
    ],
    prinosy: ['Standardised delivery process', 'Visibility without reporting theatre',
      'Better use of scarce people', 'Risks visible while they are still cheap',
      'Tooling that fits the organisation'],
  },
  {
    slug: 'change-management',
    nazev: 'Change Management Consulting',
    kratky: 'Change Management',
    claim: 'Guiding organizations through successful and sustainable transitions.',
    obrazek: 'desk.png',
    popis: [
      `Most change programmes fail on people, not on technology. We work on
       stakeholder engagement, communication that says what is really happening, and
       training that reaches the people who have to do the work differently tomorrow.`,
    ],
    prinosy: ['Less resistance, earlier', 'Faster adoption of new systems',
      'Change that survives the launch party', 'An informed workforce',
      'Minimised disruption to operations'],
  },
];

// ── PBM ───────────────────────────────────────────────────────────────────
// Project Business Management. Stranka je zamerne skoro prazdna - obsah se
// bude doplnovat. Co na ni stoji, musi platit uz ted; "coming soon" u
// vsech bodu by rikalo, ze metodika neexistuje, a to neni pravda: mrizka
// bezi a da se otevrit.
const PBM = {
  uvod: `Project Business Management is the methodology behind most of this practice.
         It is not a certification and not a framework to adopt wholesale — it is a
         way of making the decisions in a project visible, so that a team can see
         where it stands without being told.`,
  pozn: `The methodology is written up chapter by chapter. Two are listed below;
         the rest follow as they are finished.`,
  // Kapitoly, ne pilire. Zadna z nich neni "to hlavni" - jsou to kusy jedne
  // vetsi veci a budou pribyvat, takze stranka musi snest i desatou polozku.
  kapitoly: [
    {
      cislo: '01',
      nazev: 'The Grid',
      stav: 'Published',
      kratky: 'Fifty-four nodes across six team pairings.',
      popis: `Every node carries the questions that pairing has to answer and the
              criteria for calling it finished. A node is shaded by how far it has
              got: just started, progressing, finalised — so the state of a programme
              is one glance, not one more status meeting.`,
      odkaz: 'https://motolmixfusion.cz/pbm/',
      odkazPopisek: 'Open the grid',
    },
    {
      cislo: '02',
      nazev: 'The Marco Polo Protocol',
      stav: 'Published',
      kratky: 'Timeless principles for navigating the modern enterprise.',
      popis: `Ethics, trust and vision read as strategic capital rather than as
              virtues — the sword, the shield and the guide of an expedition that
              happens to be a business. Deliberately not one of the mainstream
              chapters.`,
      odkaz: '/pbm/marco-polo/',
      odkazPopisek: 'Read the chapter',
    },
  ],
};

// ── Marco Polo Protocol ───────────────────────────────────────────────────
// Prepsano doslova z autorova dokumentu (11 stran, prosinec 2026). Nic se
// neprekladalo ani neprerovnavalo - kdyz si ctenar otevre original, musi najit
// tataz slova. Kazdy oddil odpovida jedne strane.
const MARCO = {
  nazev: 'The Marco Polo Protocol',
  podnazev: 'Timeless Principles for Navigating the Modern Enterprise',
  lede: 'A reading deck on Ethics, Trust, and Vision as Strategic Capital.',
  // Sila teto kapitoly je v obrazcich, ne v textu - jsou to puvodni listy
  // dokumentu, vytazene z nej, ne prekreslene. Text pod nimi zustava kvuli
  // vyhledavani, cteckam a tomu, aby se dal citovat.
  titulniObrazek: '01.jpg',
  titulniPopis: 'Title page of The Marco Polo Protocol',
  strany: [
    {
      obrazek: '02.jpg', obrazekPopis: 'An astrolabe beside a network of trust, ethics and strategic alliances',
      h: 'The Territory Has Changed, The Survival Kit Has Not',
      p: [`Global business is an expedition into uncertainty. To navigate complex
           markets and forge lasting alliances, executives often rely on capital and
           legal frameworks. However, the most durable assets are intangible.`],
      ramecek: {
        h: 'Key insight',
        p: `We are applying the wisdom of the explorer Marco Polo to modern strategy.
            The core premise: “Soft skills” like ethics and trust are actually “hard
            assets”—swords and shields necessary for profitability.`,
      },
    },
    {
      obrazek: '03.jpg', obrazekPopis: 'Three cards: the sword, the shield and the compass',
      h: 'Three Instruments for the Strategic Arsenal',
      trojice: [
        ['The Sword', 'Truth & Business Ethics', 'The Tool of Action'],
        ['The Shield', 'Trust & Strategic Assets', 'The Tool of Defense'],
        ['The Guide', 'Faith & Shared Vision', 'The Tool of Direction'],
      ],
      p: [`These are not abstract virtues, but practical mechanisms for sustainable
           success, reduced friction, and growth.`],
    },
    {
      obrazek: '04.jpg', obrazekPopis: 'A sword across the page beside Honesty, Transparency and Integrity',
      h: 'Truth is an Active Weapon, Not a Passive Virtue',
      citat: '“With truth as my sword.”',
      body: [
        ['Honesty & Transparency', 'These are the blade. In a market full of noise, clarity is a differentiator.'],
        ['Integrity', 'This is the hilt. It provides the grip required to wield the weapon effectively.'],
      ],
    },
    {
      obrazek: '05.jpg', obrazekPopis: 'A temple on foundations of credibility and truth, rising to long-term profitability',
      h: 'The Economic Value of Credibility',
      podnadpis: 'Business Ethics is the Foundation',
      cislovane: [
        ['Credibility', 'Ethical practices are the fastest route to building credibility.'],
        ['Sustainability', 'Short-term wins through deception are possible, but sustainable success requires the foundation of fairness.'],
        ['Stakeholder Buy-in', 'Businesses that prioritize truth are statistically more likely to gain the long-term backing of partners and stakeholders.'],
      ],
      schema: ['Long-term Profitability', 'Fairness', 'Credibility & Truth'],
      schemaPopis: 'Sustainable Growth',
    },
    {
      obrazek: '06.jpg', obrazekPopis: 'Two clasped hands over a compass rose',
      h: 'Trust is the Ultimate Risk Mitigation Strategy',
      citat: '“The trust of my hosts as my shield.”',
      body: [
        ['Protection', 'Trust acts as a protective shield against market volatility and inevitable misunderstandings.'],
        ['Resilience', 'When contracts are stressed, trust is what prevents the alliance from fracturing.'],
      ],
    },
    {
      obrazek: '07.jpg', obrazekPopis: 'Three panels: negotiation, alliance and mutual respect',
      h: 'Reducing the Friction of Commerce',
      podnadpis: 'Trust is not just a warm feeling; it is a Strategic Asset.',
      trojice: [
        ['Smoother Negotiations', 'High trust reduces the need for excessive legal policing.', ''],
        ['Stronger Alliances', 'Trust fosters a depth of partnership that written contracts cannot emulate.', ''],
        ['Mutual Respect', 'The currency that allows for faster decision-making.', ''],
      ],
      pruh: 'In business, trust reduces friction and enhances cooperation.',
    },
    {
      obrazek: '08.jpg', obrazekPopis: 'A compass needle pointing north beside the Compass and Alignment',
      h: 'Vision Aligns Incentives and Direction',
      citat: '“Faith as our guide, we shall both reap the rewards of our endeavors.”',
      body: [
        ['The Compass', '‘Faith’ in a business context is the unwavering belief in a Shared Vision.'],
        ['Alignment', 'Success requires that partners, clients, and stakeholders are all moving toward common interests.'],
      ],
    },
    {
      obrazek: '09.jpg', obrazekPopis: 'Two curves - our interests and partner interests - merging into one rising arrow',
      h: 'The Architecture of the Win-Win Scenario',
      podnadpis: 'Shared Vision and Mutual Benefits.',
      sipka: ['Our Interests', 'Partner Interests', 'Alignment of Incentives', 'Mutual Rewards'],
      p: [`When goals are aligned, we create an ecosystem where all participants
           benefit. This alignment is the engine that drives growth and innovation.`],
    },
    {
      obrazek: '10.jpg', obrazekPopis: 'A cycle of sword, shield and compass: establish, protect and propel the relationship',
      h: 'The Ecosystem of Sustainable Success',
      kruh: [
        ['Establish Relationship', 'Truth'],
        ['Protect Relationship', 'Trust'],
        ['Propel Relationship', 'Vision'],
      ],
      p: [`A successful enterprise requires the simultaneous application of all three.
           Truth builds the Trust that allows us to follow the Guide.`],
    },
    {
      obrazek: '11.jpg', obrazekPopis: 'Sunrise over open water',
      h: 'Navigate with Purpose',
      p: [`The tools for the modern executive are the same as those of the ancient
           explorer. In an era of technological disruption, the human elements of
           business—Integrity, Trust, and Alignment—remain the only true constants.`],
      zaver: 'Truth as sword. Trust as shield. Faith as guide.',
    },
  ],
};

// ── Prace ─────────────────────────────────────────────────────────────────
// Misto vymyslenych pripadovych studii (Retail Innovations Inc. a spol.) tu
// stoji to, co existuje a da se otevrit v prohlizeci.
const PRACE = [
  {
    slug: 'wokac',
    nazev: 'Wokáč — a point-of-sale and operations system',
    klient: 'MotolMixFusion, Prague',
    dokonceno: 'Running since June 2026',
    obor: 'Build',
    kratky: `A till that also runs the stock, the suppliers' invoices, the orders and
             the Czech tax reporting — built for one restaurant and in daily use.`,
    obrazek: 'process.png',
    obrazekPopis: 'Process notes on a meeting table',
    odkaz: 'https://motolmixfusion.cz/wokac/',
    odkazPopisek: 'See the system',
    text: [
      { h: null, p: [
        `A small restaurant does not have an IT department, and the software sold to
         it usually solves one tenth of its day: taking money. The rest — what came in
         from which supplier, what a dish actually costs, which order nobody has
         picked up, what the tax office needs by law — stays in notebooks and in
         somebody's head.`,
        `Wokáč was built for one restaurant in Prague and has been in daily use since
         June 2026. It runs in a browser, on a tablet, a phone and a computer, with no
         installation — including on an eight-year-old Android tablet, because
         replacing hardware is not a feature.`,
      ] },
      { h: 'What it covers', p: [
        `Orders at the table, for collection and for delivery; a kitchen display;
         stock with purchase prices, so margin is visible and not guessed; automatic
         deduction of ingredients by recipe; a reader that takes a wholesaler's
         invoice as text and books it item by item; barcode scanning from a phone;
         a loyalty scheme matched from bank statements; and a client for the Czech
         electronic sales reporting that starts in January 2027.`,
      ] },
      { h: 'Why it belongs on a consulting site', p: [
        `Because it is the same discipline, written down in code instead of in a
         deck: find where the work actually leaks, measure it, and build only what
         changes the number. The stock module exists because draught beer was losing
         money and nobody could say how much. The invoice reader exists because
         typing in 23 lines from a wholesaler's invoice is how stock records die.`,
      ] },
    ],
  },
  {
    slug: 'pbm',
    nazev: 'PBM — the methodology and its grid',
    klient: 'Shega Consulting',
    dokonceno: 'In development',
    obor: 'Methodology',
    kratky: `Fifty-four nodes across six team pairings, each with the questions that
             pairing has to answer and the criteria for calling it finished.`,
    obrazek: 'plans.png',
    obrazekPopis: 'Plans on an easel',
    odkaz: '/pbm/',
    odkazPopisek: 'About PBM',
    text: [
      { h: null, p: [
        `Project Business Management grew out of the same question asked on every
         engagement: who, in this project, is supposed to answer this — and how will
         we know they have? PBM answers it by pairing the teams that have to agree,
         and by writing down what each pairing must decide.`,
        `The grid holds fifty-four nodes across six pairings. Each node carries its
         decision questions and its acceptance criteria, and is shaded by how far it
         has got: just started, progressing, finalised. It runs on a small local
         database rather than a platform, so it can be taken into a client's room
         without taking their data out of it.`,
      ] },
    ],
  },
];

// Dragan je skutecny, zbytek tymu z wixove sablony nebyl.
const TYM = [
  {
    jmeno: 'Dragan Segedin, M.Tech',
    role: 'Founder & Lead Consultant',
    obrazek: 'portrait-lead.png',
    popis: `Over twenty-five years in project management and business consulting across
            several industries, with a focus on organisational change, digital
            transformation and getting decisions made. Founded Shega Consulting to do
            that work directly, without the layer of account management in between.`,
  },
];

const HODNOTY = [
  ['Measure, don\'t guess', 'A number from the system beats an opinion in a meeting, including my own.'],
  ['Say what is not working', 'An engagement that only confirms what you hoped is worth nothing.'],
  ['Leave capability behind', 'If the process stops when I leave, it was not a process.'],
  ['Small, finished pieces', 'One thing that works beats three that are nearly ready.'],
];

const CISLA = [];

module.exports = { FIRMA, MENU, SLUZBY, PBM, MARCO, PRACE, TYM, HODNOTY, CISLA };
