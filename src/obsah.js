// ── Obsah webu ────────────────────────────────────────────────────────────
// Vsechna slova webu stoji tady, HTML se z toho generuje (build.js). Duvod je
// prosty: text se meni casto, sablona skoro nikdy. Kdyz by obojí bylo v jednom
// souboru, kazda oprava preklepu znamena prohrabavat se znackami.
//
// Web je anglicky, protoze Shega Consulting mluvi na zahranicni klienty.
// Komentare jsou cesky jako ve zbytku repozitaru.

const FIRMA = {
  nazev: 'Shega Consulting',
  claim: 'Delivering excellence in project management and business consulting solutions.',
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
  { url: '/projects/', titulek: 'Projects' },
  { url: '/careers/',  titulek: 'Careers' },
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
      `Our Project Business Management Ambassadorship program is designed for organizations
       seeking to enhance their B2B project outcomes through strategic guidance and
       collaborative leadership. We embed experienced project management and business
       consultants within your teams to foster best practices, streamline communication,
       and drive successful project delivery.`,
      `This service focuses on bridging the gap between project execution and strategic
       business objectives, ensuring alignment and maximizing value across all
       stakeholders. We act as an extension of your leadership, advocating for efficient
       processes and sustainable growth.`,
    ],
    prinosy: ['Enhanced project success rates', 'Improved B2B collaboration',
      'Strategic alignment of projects', 'Expert guidance and mentorship',
      'Sustainable process improvements', 'Risk mitigation'],
  },
  {
    slug: 'strategic-planning',
    nazev: 'Strategic Planning & Execution',
    kratky: 'Strategic Planning',
    claim: 'Crafting clear roadmaps for business growth and sustainable success.',
    obrazek: 'plans.png',
    popis: [
      `We partner with clients to define their vision, set measurable goals, and develop
       actionable strategies. Our comprehensive approach ensures seamless execution,
       continuous monitoring of progress, and agile adaptation to market dynamics, driving
       long-term organizational success.`,
    ],
    prinosy: ['Clear strategic direction', 'Improved decision-making',
      'Enhanced competitive advantage', 'Measurable business growth',
      'Efficient resource allocation'],
  },
  {
    slug: 'pmo-setup',
    nazev: 'Project Management Office Setup & Optimization',
    kratky: 'PMO Setup',
    claim: 'Building and refining efficient project delivery frameworks.',
    obrazek: 'process.png',
    popis: [
      `Whether establishing a new PMO from scratch or optimizing an existing one, we provide
       expert guidance in governance, processes, tools, and training. Our objective is to
       elevate project success rates, standardize methodologies, and boost overall
       organizational efficiency.`,
    ],
    prinosy: ['Standardized project processes', 'Increased project success rates',
      'Better resource utilization', 'Improved project visibility and reporting',
      'Reduced project risks'],
  },
  {
    slug: 'change-management',
    nazev: 'Change Management Consulting',
    kratky: 'Change Management',
    claim: 'Guiding organizations through successful and sustainable transitions.',
    obrazek: 'desk.png',
    popis: [
      `Navigating significant organizational change can be complex. We offer tailored change
       management strategies, robust stakeholder engagement plans, effective communication
       frameworks, and targeted training programs to ensure smooth adoption of new
       initiatives, technologies, and cultural shifts.`,
    ],
    prinosy: ['Reduced resistance to change', 'Faster adoption of new systems',
      'Sustained behavioral change', 'Engaged and empowered workforce',
      'Minimized disruption'],
  },
];

// Projekty. "detail: false" znamena, ze karta nikam nevede - na Wixu takove
// taky byly a vymyslet jim obsah by bylo lhani.
const PROJEKTY = [
  {
    slug: 'innovation-journey',
    nazev: 'Navigating the Innovation Journey',
    klient: 'Retail Innovations Inc.',
    dokonceno: 'August 2023',
    obor: 'Digital Transformation Strategy',
    kratky: `Navigating the Innovation Journey: challenges and opportunities on the road
             through digital transformation.`,
    obrazek: 'innovation-journey.jpg',
    obrazekPopis: 'Roadmap of challenges, suggested approaches and benefits of digital transformation',
    detail: true,
    text: [
      { h: null, p: [
        `Every business embarking on a digital transformation faces a unique journey — one
         marked by complexity, discovery, and opportunity. The digital era presents an
         environment where established paths are often obscured by rapid change, and
         organizations must chart their own course through unfamiliar territory.`,
        `Digital transformation is a powerful catalyst for innovation, but it also introduces
         significant challenges. Without a clear strategy and careful execution,
         organizations can find themselves overwhelmed by the pace of change. The path to
         meaningful growth and innovation is rarely straightforward; it demands adaptability,
         vision, and a comprehensive approach that looks beyond technology alone.`,
        `Success in digital transformation is never purely a technical matter. While
         technology is a fundamental component, focusing solely on technical solutions can
         cause organizations to overlook the human and strategic elements that are equally
         crucial. Many initiatives falter not because of the technology itself, but due to a
         lack of alignment with the company's broader mission and values.`,
        `The insights and strategies explored here are designed to help business leaders
         confidently navigate the challenges of digital transformation. With clarity and
         purpose, we set out on this journey together — exploring the importance, challenges,
         and strategies that define the digital transformation landscape and shape the
         organizations of tomorrow.`,
      ] },
      { h: 'The landscape of digital transformation initiatives', p: [
        `The landscape of digital transformation is dynamic and multifaceted, evolving
         alongside the latest technological advancements. It is reshaping industries and
         revolutionizing the way businesses operate.`,
        `Automation is streamlining processes across sectors. In automotive and manufacturing,
         automation has transformed assembly lines — boosting efficiency, consistency, and
         productivity while reducing labor costs.`,
        `Data analytics is redefining how organizations make decisions. In retail and
         marketing, predictive analytics enables businesses to forecast demand, personalize
         marketing, and optimize inventory, all of which can drive revenue and enhance
         customer satisfaction.`,
        `Cloud computing provides scalability and flexibility, reducing the need for physical
         infrastructure. In healthcare, cloud solutions enable secure patient data
         management, seamless access to records, and improved care coordination.`,
        `Cybersecurity is more vital than ever, especially in finance, where safeguarding
         customer data and regulatory compliance are top priorities.`,
      ], seznam: [
        `IoT devices are transforming industries like construction, where real-time
         monitoring and safety management are becoming the norm, blurring the lines between
         the physical and digital worlds.`,
        `Artificial intelligence fuels intelligent automation, predictive maintenance, and
         enhanced customer support through chatbots across multiple sectors.`,
        `Virtual and augmented reality are enriching industries such as travel, where agencies
         now offer immersive destination previews, creating engaging customer experiences.`,
      ] },
      { h: 'Emerging trends', p: [
        `Digital collaboration platforms foster remote teamwork and organizational cohesion.
         Blockchain technology builds trust and transparency in a decentralized economy. Edge
         computing delivers real-time insights and faster decision-making. User experience
         design ensures technology is accessible, intuitive, and engaging. Sustainable
         technologies — from green data centers to e-waste management — align digital
         strategies with environmental responsibility.`,
        `Regulatory compliance and governance are foundational, ensuring all initiatives align
         with ethical, legal, and societal standards. They serve as the guiding framework for
         responsible innovation.`,
        `Together, these elements form a rich mosaic that is transforming industries and
         steering them toward a thriving digital future. The key to success lies in navigating
         this evolving landscape with clear vision, purposeful strategy, and a commitment to
         aligning technology with core business objectives.`,
      ] },
      { h: 'Looking ahead', p: [
        `As we continue to explore the intricacies of digital transformation, we adopt a
         practical, analytical perspective — examining the real-world benefits, challenges,
         and strategies that drive successful initiatives. Our goal is to empower your
         organization to embrace change, overcome obstacles, and unlock new opportunities in a
         rapidly evolving digital world.`,
      ] },
    ],
  },
  {
    slug: 'digital-transformation-retail',
    nazev: 'Digital Transformation Strategy',
    klient: 'Retail Innovations Inc.',
    dokonceno: 'August 2023',
    obor: 'Strategy',
    kratky: `Developed a comprehensive digital strategy and implementation roadmap for a
             national retail chain.`,
    obrazek: 'building.png',
    obrazekPopis: 'Office building at sunset',
    detail: true,
    text: [
      { h: null, p: [
        `Our team conducted a thorough analysis of the client's existing IT infrastructure,
         business processes, and market position. We then designed a multi-year digital
         transformation strategy, focusing on e-commerce enhancement, customer experience
         optimization, and data analytics integration.`,
        `The project included a phased implementation plan, technology stack recommendations,
         and change management support, leading to a projected 15% increase in online sales
         within the first year.`,
      ] },
    ],
  },
  {
    slug: 'supply-chain-manufacturing',
    nazev: 'Supply Chain Optimization for Manufacturing',
    klient: 'Global Manufacturing Solutions',
    dokonceno: 'January 2025',
    obor: 'Operations',
    kratky: `Streamlined logistics and inventory management processes for a large-scale
             manufacturing client, reducing operational costs.`,
    obrazek: 'warehouse.png',
    obrazekPopis: 'Stock-taking in a distribution warehouse',
    detail: true,
    vysledky: [['20%', 'lower operational costs'], ['10%', 'faster delivery times']],
    text: [
      { h: null, p: [
        `We partnered with Global Manufacturing Solutions to identify inefficiencies in their
         global supply chain. Our consultants implemented advanced inventory tracking systems,
         optimized warehousing strategies, and renegotiated key supplier contracts.`,
        `This initiative resulted in a 20% reduction in overall operational costs, a 10%
         improvement in delivery times, and enhanced supply chain resilience against market
         fluctuations.`,
      ] },
    ],
  },
  {
    slug: null,
    nazev: 'Organizational Restructuring & Change Management',
    klient: 'Growth Dynamics Ltd.',
    dokonceno: 'March 2024',
    obor: 'Change',
    kratky: `Facilitated a major organizational restructuring for a mid-sized professional
             services firm to improve agility and efficiency.`,
    detail: false,
  },
  {
    slug: null,
    nazev: 'Financial Performance Improvement for Non-Profit',
    klient: 'Community Impact Foundation',
    dokonceno: 'June 2023',
    obor: 'Finance',
    kratky: `Identified critical cost-saving opportunities and revenue diversification
             strategies for a community-focused non-profit organization.`,
    detail: false,
  },
];

// Duverny projekt - na Wixu mel tlacitko "Request Access", ktere nikam nevedlo.
// Tady vede na kontakt, protoze o pristup se nekde zazadat musi.
const DUVERNE = {
  nazev: 'Market Entry Strategy — APAC Region',
  popis: `Provided strategic guidance for a tech startup's successful expansion into key
          Asia-Pacific markets. Details of this engagement are covered by a confidentiality
          agreement; we are happy to walk you through the approach on a call.`,
};

const TYM = [
  {
    jmeno: 'Dragan Segedin, M.Tech',
    role: 'Founder & Lead Consultant',
    obrazek: 'portrait-lead.png',
    popis: `Founded Shega Consulting with a vision to transform businesses through strategic
            project management and innovative consulting. Over 25 years of experience across
            diverse industries, with expertise in organizational change, digital
            transformation, and leadership development.`,
  },
  {
    jmeno: 'Mark Jensen',
    role: 'Senior Project Manager',
    popis: `A seasoned project manager with a proven track record of delivering complex
            projects on time and within budget. Strengths in agile methodologies, stakeholder
            management, and risk mitigation, ensuring client success from initiation to
            closure.`,
  },
  {
    jmeno: 'Sarah Chen',
    role: 'Business Strategy Consultant',
    popis: `Specializes in helping businesses optimize their operations and develop robust
            growth strategies. An analytical approach and deep understanding of market
            dynamics enable clients to make informed decisions.`,
  },
  {
    jmeno: 'David Lee',
    role: 'Operations & HR Director',
    popis: `Oversees internal operations and human resources. With a background in
            organizational development, ensures a supportive and efficient work environment
            that attracts and retains talent.`,
  },
];

const HODNOTY = [
  ['Excellence', 'We strive for the highest standards in every project and interaction.'],
  ['Integrity', 'Honesty and transparency form the foundation of our client relationships.'],
  ['Innovation', 'We embrace creative thinking to solve complex business challenges.'],
  ['Collaboration', 'Success comes from working together toward shared objectives.'],
];

// Pozice. Na Wixu visely dve s lhutou v roce 2024 - tedy davno po termnu.
// Zustavaji jako role, ktere firma obsazuje, ale bez data: inzerat s propadlou
// lhutou je horsi nez zadny, protoze rika, ze se o web nikdo nestara.
// Az bude nabor skutecne otevreny, staci doplnit "lhuta" a je to zpatky inzerat.
const POZICE = [
  {
    nazev: 'Senior Project Manager',
    misto: 'Addis Ababa, Ethiopia',
    uvazek: 'Full-time',
    lhuta: null,
    popis: `Lead and manage complex project portfolios from initiation to closure, ensuring
            successful delivery within scope, budget, and timeline. The role involves
            strategic planning, stakeholder communication, risk management, and team
            leadership for key client engagements.`,
  },
  {
    nazev: 'Business Analyst',
    misto: 'Remote (Ethiopia)',
    uvazek: 'Full-time',
    lhuta: null,
    popis: `Work closely with clients to understand their business needs, analyze processes,
            and identify opportunities for improvement. Develop detailed requirements and
            functional specifications, and support the implementation of strategic solutions.
            This role bridges the gap between business objectives and technical solutions.`,
  },
];

const CISLA = [
  ['50+', 'clients served'],
  ['100+', 'projects delivered'],
  ['95%', 'success rate'],
  ['15+', 'years of experience'],
];

module.exports = { FIRMA, MENU, SLUZBY, PROJEKTY, DUVERNE, TYM, HODNOTY, POZICE, CISLA };
