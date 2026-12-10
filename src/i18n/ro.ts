import type { Dictionary } from './types';

const ro: Dictionary = {
  locale: 'ro',
  dir: 'ltr',
  siteName: 'Ioan-Codrut Lazaroiu',

  ctaLabel: 'Începeți o conversație',
  film: { label: 'Film despre consultanța în infrastructură', play: 'Redă filmul', pause: 'Pune filmul pe pauză', music: 'Pornește muzica', mute: 'Oprește muzica' },
  contactLead:
    'Viena, Austria. Solicitările scrise primesc răspuns în cel mult două zile lucrătoare. Este util să precizați cine sunteți, ce organizație reprezentați și decizia cu care vă confruntați.',
  nav: {
    advisory: 'Advisory',
    interim: 'Interim',
    research: 'Cercetare',
    about: 'Profil',
    contact: 'Contact',
  },

  footer: {
    linkedin: 'LinkedIn',
    impressum: 'Legal notice',
    datenschutz: 'Privacy',
  },

  home: {
    metaTitle: 'Ioan-Codrut Lazaroiu — Strategie, risc și capital pentru infrastructuri de neînlocuit',
    metaDescription:
      'Consultant independent în infrastructură energetică și executiv interimar, Viena. Guvernanța riscului la nivel de întreprindere, integritatea activelor și strategie de infrastructură transfrontalieră.',
    eyebrow: 'Consultanță și mandate executive interimare · Viena',
    h1: 'Strategie, risc și capital pentru infrastructuri de neînlocuit.',
    h1Accent: 'infrastructuri de neînlocuit.',
    figures: [
      { value: '20+', label: 'ani în infrastructura energetică', count: '20', suffix: '+' },
      {
        value: '8,5 miliarde de euro',
        label: 'portofoliu de proiecte de investiții',
        count: '8.5',
        decimals: '1',
        suffix: ' miliarde de euro',
      },
      { value: 'Europa · Orientul Mijlociu · Africa de Nord și de Vest · Asia Centrală', label: 'regiuni' },
    ],
    lede: 'Guvernanța riscului la nivel de întreprindere, integritatea activelor și strategia infrastructurii transfrontaliere. Douăzeci de ani de execuție la nivel executiv în infrastructura energetică. Astăzi, consultanță pentru consilii de administrație, mandate executive interimare și cercetare independentă.',
    pillars: [
      {
        num: '01',
        title: 'Advisory',
        text: 'Proiectarea guvernanței riscului, mandate de transformare și sprijin decizional pentru operatori și investitori.',
        href: '/advisory/',
        cta: '→ /ro/advisory',
      },
      {
        num: '02',
        title: 'Interim',
        text: 'Mandate executive în transformare, restructurare și schimbare organizațională. În rol, cu autoritate, pentru o perioadă definită.',
        href: '/interim/',
        cta: '→ /ro/interim',
      },
      {
        num: '03',
        title: 'Cercetare',
        text: 'Lucrări de cercetare despre infrastructură, capital și risc, transformare și comportament în organizații și în echipele om–IA.',
        href: '/research/',
        cta: '→ /ro/research',
      },
      {
        num: '04',
        title: 'Profil',
        text: 'Douăzeci de ani de execuție la nivel executiv în Europa, Orientul Mijlociu, Africa de Nord și de Vest și Asia Centrală.',
        href: '/about/',
        cta: '→ /ro/about',
      },
    ],
    researchPhoto: {
      alt: 'Ioan-Codrut Lazaroiu prezentând într-o sală de curs MIT Sloan Executive Education, august 2026.',
      caption: 'MIT Sloan Executive Education · Cambridge · august 2026',
    },
    papers: [
      {
        eyebrow: 'Working paper · septembrie 2026',
        title:
          'The Clock, Not the Culture — Predicting Workplace Behavior from the Individual to the Multinational in the Age of AI Colleagues',
        thesis: '„Nu este cultura; este latența decizională.”',
        cta: 'Abstract și lucrare → /ro/research',
        ctaShort: 'Abstract + lucrare → /ro/research',
        href: '/research/',
      },
      {
        eyebrow: 'Working paper · august 2026',
        title:
          'Molecules of Optionality — Why Europe’s Pipeline Transition Is a Capital-Allocation Problem, Not an Engineering One',
        thesis: '„Conducta se poate înlocui; coridorul nu.”',
        cta: 'Abstract și lucrare → /ro/research',
        ctaShort: 'Abstract + lucrare → /ro/research',
        href: '/research/',
      },
      {
        eyebrow: 'Working paper · august 2026',
        title: 'The Settlement Layer — The Missing Financial Infrastructure of the Circular Economy',
        thesis: '„Returnarea este o decontare, nu o virtute.”',
        cta: 'Abstract și lucrare → /ro/research',
        ctaShort: 'Abstract + lucrare → /ro/research',
        href: '/research/',
      },
    ],
  },

  advisory: {
    metaTitle: 'Advisory — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Proiectarea și transformarea guvernanței riscului la nivel de întreprindere, cultura riscului și ownership, raportare executivă, managementul activelor și livrarea proiectelor, guvernanță transfrontalieră.',
    eyebrow: 'Advisory',
    h1: 'Advisory',
    lede: 'Mandate selectate, exclusiv pentru consiliile de administrație și echipele executive ale operatorilor, investitorilor și finanțatorilor din infrastructura energetică.',
    interimPointer: 'Acolo unde mandatul cere pe cineva în rol, vedeți {interim}.',
    servicesLabel: 'Servicii',
    services: [
      {
        num: '01',
        title: 'Guvernanța riscului la nivel de întreprindere',
        text: 'Mandate de proiectare și transformare: arhitectura guvernanței, apetitul de risc și modelul operațional care le leagă de decizii.',
      },
      {
        num: '02',
        title: 'Cultura riscului și ownership',
        text: 'Modele de ownership care plasează riscul la executivii responsabili de active — nu la o funcție de raportare.',
      },
      {
        num: '03',
        title: 'Raportare executivă și sprijin decizional',
        text: 'Raportare pentru consilii și comitete construită pentru decizii: mai puțini indicatori, praguri mai clare, compromisuri explicite.',
      },
      {
        num: '04',
        title: 'Managementul activelor și livrarea proiectelor',
        text: 'Transformarea, de partea proprietarului, a managementului activelor și a livrării proiectelor de investiții — terminale, parcuri de rezervoare, rafinării și sisteme de conducte, de la proiectare până la turnaround.',
      },
      {
        num: '05',
        title: 'Guvernanță transfrontalieră',
        text: 'Guvernanță pentru operatori multi-jurisdicționali: o singură întreprindere, transformată și condusă ca una, peste autorități de reglementare, acționari și granițe.',
      },
    ],
    trackRecordLabel: 'Track record',
    trackRecord: [
      'Douăzeci de ani de execuție la nivel executiv în infrastructura energetică în Europa, Orientul Mijlociu, Africa de Nord și de Vest și Asia Centrală; un portofoliu de proiecte de investiții de peste 8,5 miliarde de euro.',
      'Poziții senior la OMV, Wood Group, Nabucco și ILF Consulting Engineers.',
      'Mandate curente selectate: transformarea guvernanței la nivel de întreprindere și a riscului pentru un grup european de conducte transfrontaliere, alături de angajamente de consultanță în Orientul Mijlociu și Asia Centrală.',
    ],
  },

  interim: {
    metaTitle: 'Interim — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Mandate executive interimare în energie și infrastructură: transformare, restructurare, operațiuni și proiecte, risc și reziliență. Cu sediul la Viena.',
    eyebrow: 'Interim',
    h1: 'Interim',
    lede: 'Mandate executive interimare pentru proprietari, consilii de administrație și investitori din energie și infrastructură. În rol, cu autoritate, pentru o perioadă definită.',
    services: [
      {
        num: '01',
        title: 'Executiv de transformare',
        text: 'Conduce o schimbare la nivelul întregii companii, de la mandat până la predare: model operațional, organizare, guvernanță și biroul de program care le livrează.',
      },
      {
        num: '02',
        title: 'Restructurare și reorganizare',
        text: 'Restructurarea operațională a unei companii sau a unei unități de afaceri: structură nouă, responsabilități clare, o bază de costuri mai redusă, executată împreună cu echipa de management existentă.',
      },
      {
        num: '03',
        title: 'Executiv pentru operațiuni și proiecte',
        text: 'Conduce operațiunile, managementul activelor și proiectele de investiții pe durata unei tranziții: un post executiv vacant, o schimbare de acționar, o fuziune sau un carve-out.',
      },
      {
        num: '04',
        title: 'Executiv pentru risc și reziliență',
        text: 'Construiește sau conduce managementul riscului la nivel de întreprindere, continuitatea activității și managementul crizelor la nivel executiv, în mai multe țări și cu mai multe autorități de reglementare.',
      },
    ],
    triggersLabel: 'Declanșatori tipici',
    triggers: 'Un post executiv vacant, un program de schimbare blocat, o schimbare de acționar, o fuziune sau un carve-out, urmările unui incident.',
  },

  research: {
    metaTitle: 'Cercetare & Publicații — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Lucrări de cercetare independente despre infrastructură, alocarea capitalului & risc, transformare și predicția comportamentală în organizații și în echipele om–IA. Lucrările actuale: The Clock, Not the Culture (septembrie 2026), Molecules of Optionality și The Settlement Layer (august 2026).',
    eyebrow: 'Cercetare & Publicații',
    h1: 'Cercetare & Publicații',
    lede: 'Lucrări de cercetare independente despre infrastructură, alocarea capitalului & risc, transformare și predicția comportamentală în organizații și în echipele om–IA.',
    papers: [
      {
        eyebrow: 'Working paper · septembrie 2026',
        title:
          'The Clock, Not the Culture — Predicting Workplace Behavior from the Individual to the Multinational in the Age of AI Colleagues',
        thesis: '„Nu este cultura; este latența decizională.”',
        summary: [
          'Dacă comportamentul unei persoane la locul de muncă poate fi prezis — slab, condiționat, dar măsurabil — poate fi prezis și cel al unei echipe? Al unei echipe care include un coleg IA? Al unei companii? Al unei multinaționale? Cinci literaturi dețin fiecare câte o parte a răspunsului și niciuna întregul. Lucrarea pune întrebarea o singură dată, pe toate cele cinci niveluri, și constată că predicția nu eșuează pe măsură ce urci: își schimbă regula de traducere la fiecare graniță.',
          'Lucrarea aduce date originale la nivelul unde literatura este cea mai subțire: 9.772 de măsurători care administrează instrumentele pe care organizațiile le folosesc pe oameni — un inventar de tip DISC, un chestionar Big Five și o baterie de jocuri repetate — unor colegi IA configurați așa cum îi configurează funcțiile reale: șase roluri corporative, cu documente de lucru incluse, pe patru versiuni de model de la doi furnizori.',
          'Rolul pe care o organizație îl atribuie consultanților săi, umani sau artificiali, urmează latența ei decizională, nu cultura națională. Forța scrisă prezice; cea nescrisă nu. Funcția scrie stilul colegului IA; modelul îi poartă comportamentul.',
          'Caracterizați situația înainte de a citi profilul cuiva. Proiectați prima rundă a echipei în loc să o preziceți. Contractați rolul consultantului în loc să lăsați ceasul să îl atribuie. Iar înainte ca un coleg IA să intre într-o echipă, profilați-l ca pe o angajare: pe rol, pe versiune de model, cu bateria comportamentală și nu doar cu chestionarul, apoi reprofilați-l la fiecare actualizare.',
        ],
        pdfLabel: 'Citește lucrarea (PDF, 67 de pagini)',
        pdfHref: '/papers/Lazaroiu_The-Clock-Not-the-Culture_2026.pdf',
        ssrnUrl: '',
        ssrnRecordLabel: 'SSRN Abstract ID: 7427178',
      },
      {
        eyebrow: 'Working paper · august 2026',
        title:
          'Molecules of Optionality — Why Europe’s Pipeline Transition Is a Capital-Allocation Problem, Not an Engineering One',
        thesis: '„Conducta se poate înlocui; coridorul nu.”',
        summary: [
          'Coridoarele europene de conducte sunt analizate în mod convențional ca active inginerești; lucrarea le tratează ca opțiuni evaluate greșit, în raport cu patru viitoruri moleculare posibile.',
          'Coridorul — autorizat, contractat și continuu fizic peste granițe — este activul care nu poate fi reconstruit; conducta din interiorul lui, da.',
          'Constrângerea determinantă a tranziției este riscul de cerere, nu fezabilitatea tehnică.',
          'Sarcina definitorie a operatorului este, prin urmare, suprapunerea instrumentelor peste granițe: alinierea capacității, a contractelor și a instrumentelor de reglementare astfel încât opționalitatea coridorului să fie păstrată, nu închisă.',
        ],
        pdfLabel: 'Citește lucrarea (PDF, 12 pagini)',
        pdfHref: '/papers/Lazaroiu_Molecules-of-Optionality_2026.pdf',
        ssrnUrl: '',
        ssrnRecordLabel: 'SSRN Abstract ID: 7193238',
      },
      {
        eyebrow: 'Working paper · august 2026',
        title: 'The Settlement Layer — The Missing Financial Infrastructure of the Circular Economy',
        thesis: '„Returnarea este o decontare, nu o virtute.”',
        summary: [
          'Sistemele europene de retur demonstrează un mecanism financiar: acolo unde de nereturnare se leagă o consecință obligatorie, ambalajele revin în proporție de 85–99 la sută; acolo unde nu, bunăvoința eșuează.',
          'Piesa lipsă este stratul de decontare — registrul comun de identitate, obligație și compensare care ar permite unei creanțe să circule peste granițe, categorii și sisteme rivale.',
          'Reglementarea care se aplică acum va multiplica circuitele naționale fără a le conecta.',
          'Lucrarea evaluează cele cinci instrumente folosite astăzi, localizează cele trei rosturi unde decontarea se oprește și încheie cu patru teste pentru operatori, comercianți și investitori: operează un circuit, intră în strat, păstrează opțiunea — sau nu construi.',
        ],
        pdfLabel: 'Citește lucrarea (PDF, 16 pagini)',
        pdfHref: '/papers/Lazaroiu_The-Settlement-Layer_2026.pdf',
        ssrnUrl: '',
        ssrnRecordLabel: 'SSRN Abstract ID: 7211658',
      },
    ],
  },

  about: {
    metaTitle: 'Profil — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Executiv în infrastructura energetică, consultant independent și executiv interimar la Viena. Peste 20 de ani în Europa, Orientul Mijlociu, Africa de Nord și de Vest și Asia Centrală.',
    eyebrow: 'Profil',
    h1: 'Ioan-Codrut Lazaroiu',
    lede: 'Executiv în infrastructura energetică, consultant independent și executiv interimar cu sediul la Viena. Cercetează cum poate fi prezis comportamentul în organizații și în echipele om–IA.',
    portraitAlt: 'Ioan-Codrut Lazaroiu',
    portraitCaption: 'Viena, Austria',
    rows: [
      {
        label: 'Experiență',
        text: 'Peste 20 de ani în infrastructura energetică în Europa, Orientul Mijlociu, Africa de Nord și de Vest și Asia Centrală.',
      },
      {
        label: 'Portofoliu',
        text: 'Proiecte de investiții de peste 8,5 miliarde de euro: proiectarea, construcția, punerea în funcțiune și turnaround-ul unor terminale, parcuri de rezervoare, rafinării și sisteme internaționale de conducte.',
      },
      {
        label: 'Poziții senior',
        text: 'OMV (Austria, România, EAU, Tunisia) · Wood Group · Nabucco · ILF Consulting Engineers.',
      },
      {
        label: 'În prezent',
        text: 'Transformarea guvernanței la nivel de întreprindere și a riscului pentru un grup european de conducte transfrontaliere, alături de angajamente de consultanță în Orientul Mijlociu și Asia Centrală.',
      },
      {
        label: 'Educație',
        text: 'Inginerie, Universitatea Tehnică de Construcții, București · Licență în Economie, Universitatea Spiru Haret, București · MIT Sloan School of Management, Executive Programme in General Management, Cohort 15.',
      },
      {
        label: 'Acreditări',
        text: 'Institute of Risk Management · PMI · FIDIC · Lean Six Sigma Green Belt.',
      },
      {
        label: 'Limbi',
        text: 'Engleză · Italiană · Germană · Română.',
      },
    ],
  },

  contact: {
    metaTitle: 'Contact — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Contact Ioan-Codrut Lazaroiu — executiv în infrastructura energetică și consultant independent, Viena, Austria.',
    eyebrow: 'Contact',
    h1: 'Contact',
    emailLabel: 'E-mail',
    linkedinLabel: 'LinkedIn',
    interimLabel: 'Solicitare interim',
    interimNote: 'Furnizori de interim management: profil și CV la cerere.',
  },
};

export default ro;
