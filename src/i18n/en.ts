import type { Dictionary } from './types';

const en: Dictionary = {
  locale: 'en',
  dir: 'ltr',
  siteName: 'Ioan-Codrut Lazaroiu',

  ctaLabel: 'Start a conversation',
  film: { label: 'Infrastructure advisory film', play: 'Play film', pause: 'Pause film', music: 'Enable music', mute: 'Mute music' },
  contactLead:
    'Vienna, Austria. Written enquiries are answered within two working days. It helps to say who you are, which organisation, and the decision you are facing.',
  nav: {
    advisory: 'Advisory',
    interim: 'Interim',
    research: 'Research',
    about: 'About',
    contact: 'Contact',
  },

  footer: {
    linkedin: 'LinkedIn',
    impressum: 'Legal notice',
    datenschutz: 'Privacy',
  },

  home: {
    metaTitle: 'Ioan-Codrut Lazaroiu — Strategy, risk, and capital for irreplaceable infrastructure',
    metaDescription:
      'Independent energy-infrastructure advisor and interim executive, Vienna. Enterprise risk governance, asset integrity, and cross-border infrastructure strategy.',
    eyebrow: 'Advisory and interim executive mandates · Vienna',
    h1: 'Strategy, risk, and capital for irreplaceable infrastructure.',
    h1Accent: 'irreplaceable infrastructure.',
    figures: [
      { value: '20+', label: 'years in energy infrastructure', count: '20', suffix: '+' },
      {
        value: 'EUR 8.5 billion',
        label: 'capital-project portfolio',
        count: '8.5',
        decimals: '1',
        prefix: 'EUR ',
        suffix: ' billion',
      },
      { value: 'Europe · the Middle East · North and West Africa · Central Asia', label: 'regions' },
    ],
    lede: 'Enterprise risk governance, asset integrity and cross-border infrastructure strategy. Twenty years of executive delivery in energy infrastructure. Now advising boards, taking interim executive mandates and publishing independent research.',
    pillars: [
      {
        num: '01',
        title: 'Advisory',
        text: 'Risk governance design, transformation mandates and decision support for operators and investors.',
        href: '/advisory/',
        cta: '→ /advisory',
      },
      {
        num: '02',
        title: 'Interim',
        text: 'Executive mandates in transformation, restructuring and organisational change. In the role, with authority, for a defined period.',
        href: '/interim/',
        cta: '→ /interim',
      },
      {
        num: '03',
        title: 'Research',
        text: 'Working papers on infrastructure, capital and risk, transformation, and behaviour in organisations and human-AI teams.',
        href: '/research/',
        cta: '→ /research',
      },
      {
        num: '04',
        title: 'About',
        text: 'Twenty years of executive delivery across Europe, the Middle East, North and West Africa, and Central Asia.',
        href: '/about/',
        cta: '→ /about',
      },
    ],
    researchPhoto: {
      alt: 'Ioan-Codrut Lazaroiu presenting in an MIT Sloan Executive Education classroom, August 2026.',
      caption: 'MIT Sloan Executive Education · Cambridge · August 2026',
    },
    papers: [
      {
        eyebrow: 'Working Paper · September 2026',
        title:
          'The Clock, Not the Culture — Predicting Workplace Behavior from the Individual to the Multinational in the Age of AI Colleagues',
        thesis: '“It is not the culture; it is the decision latency.”',
        cta: 'Abstract and paper → /research',
        ctaShort: 'Abstract + paper → /research',
        href: '/research/',
      },
      {
        eyebrow: 'Working Paper · August 2026',
        title:
          'Molecules of Optionality — Why Europe’s Pipeline Transition Is a Capital-Allocation Problem, Not an Engineering One',
        thesis: '“The pipe is replaceable; the corridor is not.”',
        cta: 'Abstract and paper → /research',
        ctaShort: 'Abstract + paper → /research',
        href: '/research/',
      },
      {
        eyebrow: 'Working Paper · August 2026',
        title: 'The Settlement Layer — The Missing Financial Infrastructure of the Circular Economy',
        thesis: '“Return is a settlement, not a virtue.”',
        cta: 'Abstract and paper → /research',
        ctaShort: 'Abstract + paper → /research',
        href: '/research/',
      },
    ],
  },

  advisory: {
    metaTitle: 'Advisory — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Enterprise risk governance design and transformation mandates, risk culture and ownership models, executive reporting, asset management and project delivery, cross-border governance.',
    eyebrow: 'Advisory',
    h1: 'Advisory',
    lede: 'Selected mandates, exclusively for boards and executive teams of energy-infrastructure operators, investors, and lenders.',
    interimPointer: 'Where the mandate needs someone in the role, see {interim}.',
    servicesLabel: 'Services',
    services: [
      {
        num: '01',
        title: 'Enterprise risk governance',
        text: 'Design and transformation mandates: governance architecture, risk appetite, and the operating model that connects them to decisions.',
      },
      {
        num: '02',
        title: 'Risk culture and ownership',
        text: 'Ownership models that place risk with the executives who carry the assets — not with a reporting function.',
      },
      {
        num: '03',
        title: 'Executive reporting and decision-support',
        text: 'Board and committee reporting built for decisions: fewer indicators, clearer thresholds, explicit trade-offs.',
      },
      {
        num: '04',
        title: 'Asset management and project delivery',
        text: 'Owner-side transformation of asset management and capital-project delivery — terminals, tank storage, refineries, and pipeline systems, from design through turnaround.',
      },
      {
        num: '05',
        title: 'Cross-border governance',
        text: 'Governance for multi-jurisdiction operators: one enterprise, transformed and governed as one, across regulators, shareholders, and borders.',
      },
    ],
    trackRecordLabel: 'Track record',
    trackRecord: [
      'Twenty years of executive delivery in energy infrastructure across Europe, the Middle East, North and West Africa, and Central Asia; a capital-project portfolio exceeding EUR 8.5 billion.',
      'Senior roles with OMV, Wood Group, Nabucco, and ILF Consulting Engineers.',
      'Selected current mandates: enterprise governance and risk transformation for a European cross-border pipeline group, alongside advisory engagements in the Middle East and Central Asia.',
    ],
  },

  interim: {
    metaTitle: 'Interim — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Interim executive mandates in energy and infrastructure: transformation, restructuring, operations and projects, risk and resilience. Based in Vienna.',
    eyebrow: 'Interim',
    h1: 'Interim',
    lede: 'Interim executive mandates for owners, boards and investors in energy and infrastructure. In the role, with authority, for a defined period.',
    services: [
      {
        num: '01',
        title: 'Transformation executive',
        text: 'Leads a company-wide change from mandate to handover: operating model, organisation, governance, and the programme office that delivers them.',
      },
      {
        num: '02',
        title: 'Restructuring and reorganisation',
        text: 'Operational restructuring of a company or business unit: new structure, clear accountabilities, a lower cost base, executed with the management team in place.',
      },
      {
        num: '03',
        title: 'Operations and projects executive',
        text: 'Runs operations, asset management and capital projects through a transition: an executive vacancy, a change of shareholder, a merger or a carve-out.',
      },
      {
        num: '04',
        title: 'Risk and resilience executive',
        text: 'Builds or leads enterprise risk, business continuity and crisis management at executive level, across countries and regulators.',
      },
    ],
    triggersLabel: 'Typical triggers',
    triggers: 'An executive vacancy, a stalled change programme, a change of shareholder, a merger or carve-out, the aftermath of an incident.',
  },

  research: {
    metaTitle: 'Research & Publications — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Independent working papers on infrastructure, capital allocation & risk, transformation, and behavioural prediction in organisations and human-AI teams. Current papers: The Clock, Not the Culture (September 2026), Molecules of Optionality and The Settlement Layer (August 2026).',
    eyebrow: 'Research & Publications',
    h1: 'Research & Publications',
    lede: 'Independent working papers on infrastructure, capital allocation & risk, transformation, and behavioural prediction in organisations and human-AI teams.',
    papers: [
      {
        eyebrow: 'Working Paper · September 2026',
        title:
          'The Clock, Not the Culture — Predicting Workplace Behavior from the Individual to the Multinational in the Age of AI Colleagues',
        thesis: '“It is not the culture; it is the decision latency.”',
        summary: [
          'If one person’s behavior at work can be predicted, weakly, conditionally, but measurably, can a team’s? A team that includes an AI colleague? A company’s? A multinational’s? Five literatures each hold a piece of the answer and none holds the whole. This paper asks the question once, across all five levels, and finds that prediction does not fail as you climb; it changes its translation rule at every boundary.',
          'The paper contributes original data at the level where the literature is thinnest: 9,772 measurements administering the instruments organisations use on people, a DISC-format inventory, a Big Five questionnaire and a battery of repeated-play games, to AI colleagues configured the way real functions configure them: six corporate roles, working documents included, across four model versions from two providers.',
          'The role an organisation assigns to its advisors, human or artificial, follows its decision latency, not its national culture. Written strength predicts; unwritten strength does not. The function writes the AI colleague’s style; the model carries its behavior.',
          'Characterise the situation before reading anyone’s profile. Design the team’s first round instead of predicting it. Contract the advisor’s role rather than letting the clock assign it. And before an AI colleague joins a team, profile it like a hire: per role, per model version, with the behavioral battery and not just the questionnaire, then re-profile on every update.',
        ],
        pdfLabel: 'Read the paper (PDF, 67 pages)',
        pdfHref: '/papers/Lazaroiu_The-Clock-Not-the-Culture_2026.pdf',
        ssrnUrl: '',
        ssrnRecordLabel: 'SSRN Abstract ID: 7427178',
      },
      {
        eyebrow: 'Working Paper · August 2026',
        title:
          'Molecules of Optionality — Why Europe’s Pipeline Transition Is a Capital-Allocation Problem, Not an Engineering One',
        thesis: '“The pipe is replaceable; the corridor is not.”',
        summary: [
          'European pipeline corridors are conventionally analysed as engineering assets; the paper treats them as mispriced options on four possible molecular futures.',
          'The corridor — permitted, contracted, and physically continuous across borders — is the asset that cannot be rebuilt; the pipe within it can.',
          'Demand risk, not technical feasibility, is the binding constraint on the transition.',
          'The operator’s defining task is therefore instrument-stacking across borders: aligning capacity, contracts, and regulatory instruments so the corridor’s optionality is preserved rather than foreclosed.',
        ],
        pdfLabel: 'Read the paper (PDF, 12 pages)',
        pdfHref: '/papers/Lazaroiu_Molecules-of-Optionality_2026.pdf',
        // Policy: the site is the sole download source. SSRN is cited by ID only,
        // never linked — ssrnUrl stays empty so this renders as inert text.
        ssrnUrl: '',
        ssrnRecordLabel: 'SSRN Abstract ID: 7193238',
      },
      {
        eyebrow: 'Working Paper · August 2026',
        title: 'The Settlement Layer — The Missing Financial Infrastructure of the Circular Economy',
        thesis: '“Return is a settlement, not a virtue.”',
        summary: [
          'European return systems prove a financial mechanism: wherever a binding consequence attaches to non-return, containers come back at 85–99 per cent; wherever none does, goodwill fails.',
          'The missing piece is the settlement layer — the shared register of identity, obligation, and clearing that would let a claim travel across borders, categories, and rival systems.',
          'The regulation now applying will multiply national loops without connecting them.',
          'The paper prices the five instruments in use today, locates the three seams where settlement stops, and closes with four tests for operators, merchants, and investors: run a loop, join the layer, hold the option, or don’t build.',
        ],
        pdfLabel: 'Read the paper (PDF, 16 pages)',
        pdfHref: '/papers/Lazaroiu_The-Settlement-Layer_2026.pdf',
        ssrnUrl: '',
        ssrnRecordLabel: 'SSRN Abstract ID: 7211658',
      },
    ],
  },

  about: {
    metaTitle: 'About — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Energy infrastructure executive, independent advisor and interim executive in Vienna. 20+ years across Europe, the Middle East, North and West Africa, and Central Asia.',
    eyebrow: 'About',
    h1: 'Ioan-Codrut Lazaroiu',
    lede: 'Energy infrastructure executive, independent advisor and interim executive based in Vienna. Researches how behaviour can be predicted in organisations and human-AI teams.',
    portraitAlt: 'Ioan-Codrut Lazaroiu',
    portraitCaption: 'Vienna, Austria',
    rows: [
      {
        label: 'Experience',
        text: '20+ years in energy infrastructure across Europe, the Middle East, North and West Africa, and Central Asia.',
      },
      {
        label: 'Portfolio',
        text: 'Capital projects exceeding EUR 8.5 billion: design, construction, commissioning and turnaround of terminals, tank storage, refineries and international pipeline systems.',
      },
      {
        label: 'Senior roles',
        text: 'OMV (Austria, Romania, UAE, Tunisia) · Wood Group · Nabucco · ILF Consulting Engineers.',
      },
      {
        label: 'Current',
        text: 'Enterprise governance and risk transformation for a European cross-border pipeline group, alongside advisory engagements in the Middle East and Central Asia.',
      },
      {
        label: 'Education',
        text: 'Engineering, Technical University of Construction, Bucharest · Bachelor in Economics, Spiru Haret University, Bucharest · MIT Sloan School of Management, Executive Programme in General Management, Cohort 15.',
      },
      {
        label: 'Credentials',
        text: 'Institute of Risk Management · PMI · FIDIC · Lean Six Sigma Green Belt.',
      },
      {
        label: 'Languages',
        text: 'English · Italian · German · Romanian.',
      },
    ],
  },

  contact: {
    metaTitle: 'Contact — Ioan-Codrut Lazaroiu',
    metaDescription: 'Contact Ioan-Codrut Lazaroiu — energy infrastructure executive and independent advisor, Vienna, Austria.',
    eyebrow: 'Contact',
    h1: 'Contact',
    emailLabel: 'Email',
    linkedinLabel: 'LinkedIn',
    interimLabel: 'Interim enquiry',
    interimNote: 'Interim providers: profile and CV on request.',
  },
};

export default en;
