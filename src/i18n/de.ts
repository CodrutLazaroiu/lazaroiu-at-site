import type { Dictionary } from './types';

const de: Dictionary = {
  locale: 'de',
  dir: 'ltr',
  siteName: 'Ioan-Codrut Lazaroiu',

  ctaLabel: 'Ein Gespräch beginnen',
  film: { label: 'Film zur Infrastrukturberatung', play: 'Film abspielen', pause: 'Film anhalten', music: 'Musik einschalten', mute: 'Musik stummschalten' },
  contactLead:
    'Wien, Österreich. Schriftliche Anfragen werden innerhalb von zwei Werktagen beantwortet. Hilfreich ist, wer Sie sind, welche Organisation Sie vertreten und welche Entscheidung ansteht.',
  nav: {
    advisory: 'Advisory',
    interim: 'Interim',
    research: 'Forschung',
    about: 'Profil',
    contact: 'Kontakt',
  },

  footer: {
    linkedin: 'LinkedIn',
    impressum: 'Impressum',
    datenschutz: 'Datenschutzerklärung',
  },

  home: {
    metaTitle: 'Ioan-Codrut Lazaroiu — Strategie, Risiko und Kapital für unersetzliche Infrastruktur',
    metaDescription:
      'Unabhängiger Berater für Energieinfrastruktur und Interim-Executive, Wien. Enterprise Risk Governance, Asset Integrity und grenzüberschreitende Infrastrukturstrategie.',
    eyebrow: 'Beratung und Interim-Mandate auf Executive-Ebene · Wien',
    h1: 'Strategie, Risiko und Kapital für unersetzliche Infrastruktur.',
    h1Accent: 'unersetzliche Infrastruktur.',
    figures: [
      { value: '20+', label: 'Jahre Energieinfrastruktur', count: '20', suffix: '+' },
      {
        value: '8,5 Milliarden Euro',
        label: 'Kapitalprojekt-Portfolio',
        count: '8.5',
        decimals: '1',
        suffix: ' Milliarden Euro',
      },
      { value: 'Europa · Naher Osten · Nord- und Westafrika · Zentralasien', label: 'Regionen' },
    ],
    lede: 'Enterprise Risk Governance, Asset Integrity und grenzüberschreitende Infrastrukturstrategie. Zwanzig Jahre Executive-Erfahrung in der Energieinfrastruktur. Heute Beratung von Aufsichtsräten und Vorständen, Interim-Mandate auf Executive-Ebene und unabhängige Forschung.',
    pillars: [
      {
        num: '01',
        title: 'Advisory',
        text: 'Gestaltung von Risk Governance, Transformationsmandate und Entscheidungsunterstützung für Betreiber und Investoren.',
        href: '/advisory/',
        cta: '→ /de/advisory',
      },
      {
        num: '02',
        title: 'Interim',
        text: 'Executive-Mandate in Transformation, Restrukturierung und organisatorischem Wandel. In der Rolle, mit Entscheidungsbefugnis, für einen definierten Zeitraum.',
        href: '/interim/',
        cta: '→ /de/interim',
      },
      {
        num: '03',
        title: 'Forschung',
        text: 'Working Papers zu Infrastruktur, Kapital und Risiko, Transformation sowie Verhalten in Organisationen und Mensch-KI-Teams.',
        href: '/research/',
        cta: '→ /de/research',
      },
      {
        num: '04',
        title: 'Profil',
        text: 'Zwanzig Jahre Umsetzungsverantwortung auf Führungsebene in Europa, dem Nahen Osten, Nord- und Westafrika und Zentralasien.',
        href: '/about/',
        cta: '→ /de/about',
      },
    ],
    researchPhoto: {
      alt: 'Ioan-Codrut Lazaroiu bei einer Präsentation in einem Seminarraum der MIT Sloan Executive Education, August 2026.',
      caption: 'MIT Sloan Executive Education · Cambridge · August 2026',
    },
    papers: [
      {
        eyebrow: 'Working Paper · September 2026',
        title:
          'The Clock, Not the Culture — Predicting Workplace Behavior from the Individual to the Multinational in the Age of AI Colleagues',
        thesis: '„Es ist nicht die Kultur; es ist die Entscheidungslatenz.“',
        cta: 'Abstract und Paper → /de/research',
        ctaShort: 'Abstract + Paper → /de/research',
        href: '/research/',
      },
      {
        eyebrow: 'Working Paper · August 2026',
        title:
          'Molecules of Optionality — Why Europe’s Pipeline Transition Is a Capital-Allocation Problem, Not an Engineering One',
        thesis: '„Das Rohr ist ersetzbar; der Korridor nicht.“',
        cta: 'Abstract und Paper → /de/research',
        ctaShort: 'Abstract + Paper → /de/research',
        href: '/research/',
      },
      {
        eyebrow: 'Working Paper · August 2026',
        title: 'The Settlement Layer — The Missing Financial Infrastructure of the Circular Economy',
        thesis: '„Rückgabe ist Verrechnung, keine Tugend.“',
        cta: 'Abstract und Paper → /de/research',
        ctaShort: 'Abstract + Paper → /de/research',
        href: '/research/',
      },
    ],
  },

  advisory: {
    metaTitle: 'Advisory — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Gestaltung und Transformation von Enterprise Risk Governance, Risikokultur und Ownership, Executive Reporting, Asset Management und Projektabwicklung, grenzüberschreitende Governance.',
    eyebrow: 'Advisory',
    h1: 'Advisory',
    lede: 'Ausgewählte Mandate, ausschließlich für Aufsichtsräte und Geschäftsleitungen von Energieinfrastruktur-Betreibern, Investoren und Kreditgebern.',
    interimPointer: 'Wo das Mandat jemanden in der Rolle braucht, siehe {interim}.',
    servicesLabel: 'Leistungen',
    services: [
      {
        num: '01',
        title: 'Enterprise Risk Governance',
        text: 'Gestaltungs- und Transformationsmandate: Governance-Architektur, Risikoappetit und das Operating Model, das beides mit Entscheidungen verbindet.',
      },
      {
        num: '02',
        title: 'Risikokultur und Ownership',
        text: 'Ownership-Modelle, die Risiko dort verankern, wo die Assets verantwortet werden — nicht in einer Berichtsfunktion.',
      },
      {
        num: '03',
        title: 'Executive Reporting und Entscheidungsunterstützung',
        text: 'Vorstands- und Gremienberichte, die für Entscheidungen gebaut sind: weniger Kennzahlen, klarere Schwellenwerte, explizite Trade-offs.',
      },
      {
        num: '04',
        title: 'Asset Management und Projektabwicklung',
        text: 'Transformation von Asset Management und Kapitalprojekt-Abwicklung auf Eigentümerseite — Terminals, Tanklager, Raffinerien und Pipelinesysteme, von der Planung bis zum Turnaround.',
      },
      {
        num: '05',
        title: 'Grenzüberschreitende Governance',
        text: 'Governance für Betreiber in mehreren Jurisdiktionen: ein Unternehmen, als eines transformiert und geführt — über Regulatoren, Eigentümer und Grenzen hinweg.',
      },
    ],
    trackRecordLabel: 'Track Record',
    trackRecord: [
      'Zwanzig Jahre Umsetzungsverantwortung auf Führungsebene in der Energieinfrastruktur in Europa, dem Nahen Osten, Nord- und Westafrika und Zentralasien; ein Kapitalprojekt-Portfolio von über 8,5 Milliarden Euro.',
      'Senior-Positionen bei OMV, Wood Group, Nabucco und ILF Consulting Engineers.',
      'Ausgewählte aktuelle Mandate: Enterprise-Governance- und Risikotransformation für eine europäische grenzüberschreitende Pipelinegruppe, daneben Beratungsmandate im Nahen Osten und in Zentralasien.',
    ],
  },

  interim: {
    metaTitle: 'Interim — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Interim-Mandate auf Executive-Ebene in Energie und Infrastruktur: Transformation, Restrukturierung, Betrieb und Projekte, Risiko und Resilienz. Mit Sitz in Wien.',
    eyebrow: 'Interim',
    h1: 'Interim',
    lede: 'Interim-Mandate auf Executive-Ebene für Eigentümer, Aufsichtsräte und Investoren in Energie und Infrastruktur. In der Rolle, mit Entscheidungsbefugnis, für einen definierten Zeitraum.',
    services: [
      {
        num: '01',
        title: 'Transformations-Executive',
        text: 'Führt einen unternehmensweiten Wandel vom Mandat bis zur Übergabe: Operating Model, Organisation, Governance und das Programmbüro, das sie umsetzt.',
      },
      {
        num: '02',
        title: 'Restrukturierung und Reorganisation',
        text: 'Operative Restrukturierung eines Unternehmens oder Geschäftsbereichs: neue Struktur, klare Verantwortlichkeiten, eine niedrigere Kostenbasis, umgesetzt mit dem bestehenden Managementteam.',
      },
      {
        num: '03',
        title: 'Executive für Betrieb und Projekte',
        text: 'Führt Betrieb, Asset Management und Kapitalprojekte durch eine Übergangsphase: eine vakante Führungsposition, ein Eigentümerwechsel, eine Fusion oder ein Carve-out.',
      },
      {
        num: '04',
        title: 'Executive für Risiko und Resilienz',
        text: 'Baut Enterprise Risk Management, Business Continuity Management und Krisenmanagement auf Executive-Ebene auf oder leitet sie, über Länder und Regulatoren hinweg.',
      },
    ],
    triggersLabel: 'Typische Auslöser',
    triggers: 'Eine vakante Führungsposition, ein festgefahrenes Veränderungsprogramm, ein Eigentümerwechsel, eine Fusion oder ein Carve-out, die Folgen eines Vorfalls.',
  },

  research: {
    metaTitle: 'Forschung & Publikationen — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Unabhängige Working Papers zu Infrastruktur, Kapitalallokation & Risiko, Transformation sowie Verhaltensvorhersage in Organisationen und Mensch-KI-Teams. Aktuelle Papiere: The Clock, Not the Culture (September 2026), Molecules of Optionality und The Settlement Layer (August 2026).',
    eyebrow: 'Forschung & Publikationen',
    h1: 'Forschung & Publikationen',
    lede: 'Unabhängige Working Papers zu Infrastruktur, Kapitalallokation & Risiko, Transformation sowie Verhaltensvorhersage in Organisationen und Mensch-KI-Teams.',
    papers: [
      {
        eyebrow: 'Working Paper · September 2026',
        title:
          'The Clock, Not the Culture — Predicting Workplace Behavior from the Individual to the Multinational in the Age of AI Colleagues',
        thesis: '„Es ist nicht die Kultur; es ist die Entscheidungslatenz.“',
        summary: [
          'Wenn sich das Verhalten eines einzelnen Menschen am Arbeitsplatz vorhersagen lässt – schwach, bedingt, aber messbar –, gilt das auch für ein Team? Für ein Team mit einem KI-Kollegen? Für ein Unternehmen? Für einen multinationalen Konzern? Fünf Forschungsstränge halten je ein Stück der Antwort, keiner das Ganze. Das Paper stellt die Frage einmal, über alle fünf Ebenen hinweg, und findet: Die Vorhersage versagt nicht beim Aufstieg – sie wechselt an jeder Grenze ihre Übersetzungsregel.',
          'Das Paper liefert Originaldaten auf der Ebene, auf der die Literatur am dünnsten ist: 9.772 Messungen, bei denen die Instrumente, die Organisationen bei Menschen einsetzen – ein DISC-Inventar, ein Big-Five-Fragebogen und eine Batterie wiederholter Spiele –, auf KI-Kollegen angewandt werden, konfiguriert wie in realen Funktionen: sechs Unternehmensrollen, Arbeitsdokumente inklusive, über vier Modellversionen zweier Anbieter.',
          'Die Rolle, die eine Organisation ihren Beratern zuweist – ob Mensch oder Maschine –, folgt ihrer Entscheidungslatenz, nicht ihrer Landeskultur. Geschriebene Stärke sagt voraus; ungeschriebene nicht. Die Funktion schreibt den Stil des KI-Kollegen; das Modell trägt sein Verhalten.',
          'Die Situation charakterisieren, bevor man ein Profil liest. Die erste Runde des Teams gestalten, statt sie vorherzusagen. Die Rolle des Beraters vertraglich festlegen, statt sie der Uhr zu überlassen. Und bevor ein KI-Kollege in ein Team kommt: profilieren wie eine Neueinstellung – pro Rolle, pro Modellversion, mit der Verhaltensbatterie und nicht nur dem Fragebogen – und bei jedem Update erneut.',
        ],
        pdfLabel: 'Paper lesen (PDF, 67 Seiten)',
        pdfHref: '/papers/Lazaroiu_The-Clock-Not-the-Culture_2026.pdf',
        ssrnUrl: '',
        ssrnRecordLabel: 'SSRN Abstract ID: 7427178',
      },
      {
        eyebrow: 'Working Paper · August 2026',
        title:
          'Molecules of Optionality — Why Europe’s Pipeline Transition Is a Capital-Allocation Problem, Not an Engineering One',
        thesis: '„Das Rohr ist ersetzbar; der Korridor nicht.“',
        summary: [
          'Europäische Pipelinekorridore werden üblicherweise als Ingenieursassets analysiert; das Papier behandelt sie als fehlbepreiste Optionen auf vier mögliche molekulare Zukünfte.',
          'Der Korridor — genehmigt, kontrahiert und physisch durchgängig über Grenzen hinweg — ist das Asset, das nicht neu errichtet werden kann; das Rohr darin schon.',
          'Nicht die technische Machbarkeit, sondern das Nachfragerisiko ist die bindende Restriktion der Transition.',
          'Die zentrale Aufgabe des Betreibers ist daher das Stapeln von Instrumenten über Grenzen hinweg: Kapazitätsprodukte, Verträge und regulatorische Instrumente so auszurichten, dass die Optionalität des Korridors erhalten bleibt und nicht verschlossen wird.',
        ],
        pdfLabel: 'Paper lesen (PDF, 12 Seiten)',
        pdfHref: '/papers/Lazaroiu_Molecules-of-Optionality_2026.pdf',
        ssrnUrl: '',
        ssrnRecordLabel: 'SSRN Abstract ID: 7193238',
      },
      {
        eyebrow: 'Working Paper · August 2026',
        title: 'The Settlement Layer — The Missing Financial Infrastructure of the Circular Economy',
        thesis: '„Rückgabe ist Verrechnung, keine Tugend.“',
        summary: [
          'Europäische Rückgabesysteme belegen einen finanziellen Mechanismus: Wo an die Nicht-Rückgabe eine verbindliche Konsequenz geknüpft ist, kommen Gebinde zu 85–99 Prozent zurück; wo keine besteht, scheitert der gute Wille.',
          'Was fehlt, ist der Settlement-Layer — das gemeinsame Register von Identität, Verpflichtung und Verrechnung, das einen Anspruch über Grenzen, Kategorien und konkurrierende Systeme hinweg wandern ließe.',
          'Die nun greifende Regulierung wird nationale Kreisläufe vervielfachen, ohne sie zu verbinden.',
          'Das Papier bepreist die fünf heute gebräuchlichen Instrumente, verortet die drei Nahtstellen, an denen die Verrechnung endet, und schließt mit vier Tests für Betreiber, Händler und Investoren: einen Kreislauf betreiben, dem Layer beitreten, die Option halten — oder nicht bauen.',
        ],
        pdfLabel: 'Paper lesen (PDF, 16 Seiten)',
        pdfHref: '/papers/Lazaroiu_The-Settlement-Layer_2026.pdf',
        ssrnUrl: '',
        ssrnRecordLabel: 'SSRN Abstract ID: 7211658',
      },
    ],
  },

  about: {
    metaTitle: 'Profil — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Executive in der Energieinfrastruktur, unabhängiger Berater und Interim-Executive in Wien. Über 20 Jahre in Europa, dem Nahen Osten, Nord- und Westafrika und Zentralasien.',
    eyebrow: 'Profil',
    h1: 'Ioan-Codrut Lazaroiu',
    lede: 'Executive in der Energieinfrastruktur, unabhängiger Berater und Interim-Executive mit Sitz in Wien. Forscht dazu, wie sich Verhalten in Organisationen und Mensch-KI-Teams vorhersagen lässt.',
    portraitAlt: 'Ioan-Codrut Lazaroiu',
    portraitCaption: 'Wien, Österreich',
    rows: [
      {
        label: 'Erfahrung',
        text: 'Über 20 Jahre Energieinfrastruktur in Europa, dem Nahen Osten, Nord- und Westafrika und Zentralasien.',
      },
      {
        label: 'Portfolio',
        text: 'Kapitalprojekte von über 8,5 Milliarden Euro: Planung, Bau, Inbetriebnahme und Turnaround von Terminals, Tanklagern, Raffinerien und internationalen Pipelinesystemen.',
      },
      {
        label: 'Senior-Positionen',
        text: 'OMV (Österreich, Rumänien, VAE, Tunesien) · Wood Group · Nabucco · ILF Consulting Engineers.',
      },
      {
        label: 'Aktuell',
        text: 'Enterprise-Governance- und Risikotransformation für eine europäische grenzüberschreitende Pipelinegruppe, daneben Beratungsmandate im Nahen Osten und in Zentralasien.',
      },
      {
        label: 'Ausbildung',
        text: 'Ingenieurstudium, Technische Universität für Bauwesen, Bukarest · Bachelor in Wirtschaftswissenschaften, Spiru-Haret-Universität, Bukarest · MIT Sloan School of Management, Executive Programme in General Management, Cohort 15.',
      },
      {
        label: 'Qualifikationen',
        text: 'Institute of Risk Management · PMI · FIDIC · Lean Six Sigma Green Belt.',
      },
      {
        label: 'Sprachen',
        text: 'Englisch · Italienisch · Deutsch · Rumänisch.',
      },
    ],
  },

  contact: {
    metaTitle: 'Kontakt — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Kontakt zu Ioan-Codrut Lazaroiu — Executive in der Energieinfrastruktur und unabhängiger Berater, Wien, Österreich.',
    eyebrow: 'Kontakt',
    h1: 'Kontakt',
    emailLabel: 'E-Mail',
    linkedinLabel: 'LinkedIn',
    interimLabel: 'Interim-Anfrage',
    interimNote: 'Interim-Provider: Profil und Lebenslauf auf Anfrage.',
  },
};

export default de;
