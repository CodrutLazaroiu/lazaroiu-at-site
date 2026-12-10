import type { Dictionary } from './types';

const it: Dictionary = {
  locale: 'it',
  dir: 'ltr',
  siteName: 'Ioan-Codrut Lazaroiu',

  ctaLabel: 'Avvia una conversazione',
  film: { label: 'Film sulla consulenza infrastrutturale', play: 'Riproduci il film', pause: 'Metti in pausa il film', music: 'Attiva la musica', mute: 'Disattiva la musica' },
  contactLead:
    'Vienna, Austria. Le richieste scritte ricevono risposta entro due giorni lavorativi. È utile indicare chi siete, quale organizzazione rappresentate e la decisione che avete di fronte.',
  nav: {
    advisory: 'Advisory',
    interim: 'Interim',
    research: 'Ricerca',
    about: 'Profilo',
    contact: 'Contatti',
  },

  footer: {
    linkedin: 'LinkedIn',
    impressum: 'Legal notice',
    datenschutz: 'Privacy',
  },

  home: {
    metaTitle: 'Ioan-Codrut Lazaroiu — Strategia, rischio e capitale per infrastrutture insostituibili',
    metaDescription:
      'Advisor indipendente per infrastrutture energetiche ed executive ad interim, Vienna. Enterprise risk governance, integrità degli asset e strategia infrastrutturale transfrontaliera.',
    eyebrow: 'Advisory e mandati executive ad interim · Vienna',
    h1: 'Strategia, rischio e capitale per infrastrutture insostituibili.',
    h1Accent: 'infrastrutture insostituibili.',
    figures: [
      { value: '20+', label: 'anni nelle infrastrutture energetiche', count: '20', suffix: '+' },
      {
        value: '8,5 miliardi di euro',
        label: 'portafoglio di progetti di investimento',
        count: '8.5',
        decimals: '1',
        suffix: ' miliardi di euro',
      },
      { value: 'Europa · Medio Oriente · Africa settentrionale e occidentale · Asia centrale', label: 'regioni' },
    ],
    lede: 'Enterprise risk governance, integrità degli asset e strategia infrastrutturale transfrontaliera. Vent’anni di delivery executive nelle infrastrutture energetiche. Oggi advisory per consigli di amministrazione, mandati executive ad interim e ricerca indipendente.',
    pillars: [
      {
        num: '01',
        title: 'Advisory',
        text: 'Progettazione della risk governance, mandati di trasformazione e supporto decisionale per operatori e investitori.',
        href: '/advisory/',
        cta: '→ /it/advisory',
      },
      {
        num: '02',
        title: 'Interim',
        text: 'Mandati executive in trasformazione, ristrutturazione e cambiamento organizzativo. Nel ruolo, con autorità, per un periodo definito.',
        href: '/interim/',
        cta: '→ /it/interim',
      },
      {
        num: '03',
        title: 'Ricerca',
        text: 'Working paper su infrastrutture, capitale e rischio, trasformazione e comportamento nelle organizzazioni e nei team uomo-IA.',
        href: '/research/',
        cta: '→ /it/research',
      },
      {
        num: '04',
        title: 'Profilo',
        text: 'Vent’anni di delivery executive in Europa, Medio Oriente, Africa settentrionale e occidentale e Asia centrale.',
        href: '/about/',
        cta: '→ /it/about',
      },
    ],
    researchPhoto: {
      alt: "Ioan-Codrut Lazaroiu durante una presentazione in un'aula della MIT Sloan Executive Education, agosto 2026.",
      caption: 'MIT Sloan Executive Education · Cambridge · agosto 2026',
    },
    papers: [
      {
        eyebrow: 'Working paper · settembre 2026',
        title:
          'The Clock, Not the Culture — Predicting Workplace Behavior from the Individual to the Multinational in the Age of AI Colleagues',
        thesis: '«Non è la cultura; è la latenza decisionale.»',
        cta: 'Abstract e paper → /it/research',
        ctaShort: 'Abstract + paper → /it/research',
        href: '/research/',
      },
      {
        eyebrow: 'Working paper · agosto 2026',
        title:
          'Molecules of Optionality — Why Europe’s Pipeline Transition Is a Capital-Allocation Problem, Not an Engineering One',
        thesis: '«Il tubo è sostituibile; il corridoio no.»',
        cta: 'Abstract e paper → /it/research',
        ctaShort: 'Abstract + paper → /it/research',
        href: '/research/',
      },
      {
        eyebrow: 'Working paper · agosto 2026',
        title: 'The Settlement Layer — The Missing Financial Infrastructure of the Circular Economy',
        thesis: '«La restituzione è un regolamento, non una virtù.»',
        cta: 'Abstract e paper → /it/research',
        ctaShort: 'Abstract + paper → /it/research',
        href: '/research/',
      },
    ],
  },

  advisory: {
    metaTitle: 'Advisory — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Progettazione e trasformazione della enterprise risk governance, cultura del rischio e ownership, reporting executive, asset management e delivery dei progetti, governance transfrontaliera.',
    eyebrow: 'Advisory',
    h1: 'Advisory',
    lede: 'Mandati selezionati, esclusivamente per consigli di amministrazione e vertici esecutivi di operatori, investitori e finanziatori nel settore delle infrastrutture energetiche.',
    interimPointer: 'Quando il mandato richiede qualcuno nel ruolo, si veda {interim}.',
    servicesLabel: 'Servizi',
    services: [
      {
        num: '01',
        title: 'Enterprise risk governance',
        text: 'Mandati di progettazione e trasformazione: architettura di governance, propensione al rischio e il modello operativo che le collega alle decisioni.',
      },
      {
        num: '02',
        title: 'Cultura del rischio e ownership',
        text: 'Modelli di ownership che collocano il rischio presso gli executive responsabili degli asset — non presso una funzione di reporting.',
      },
      {
        num: '03',
        title: 'Reporting executive e supporto decisionale',
        text: 'Reporting per consigli e comitati costruito per decidere: meno indicatori, soglie più chiare, trade-off espliciti.',
      },
      {
        num: '04',
        title: 'Asset management e delivery dei progetti',
        text: 'Trasformazione lato proprietario dell’asset management e della delivery dei progetti di investimento — terminal, parchi serbatoi, raffinerie e sistemi di pipeline, dalla progettazione al turnaround.',
      },
      {
        num: '05',
        title: 'Governance transfrontaliera',
        text: 'Governance per operatori multi-giurisdizione: un’unica impresa, trasformata e governata come tale, tra regolatori, azionisti e confini.',
      },
    ],
    trackRecordLabel: 'Track record',
    trackRecord: [
      'Vent’anni di delivery executive nelle infrastrutture energetiche in Europa, Medio Oriente, Africa settentrionale e occidentale e Asia centrale; un portafoglio di progetti di investimento superiore a 8,5 miliardi di euro.',
      'Ruoli senior in OMV, Wood Group, Nabucco e ILF Consulting Engineers.',
      'Mandati attuali selezionati: trasformazione della enterprise governance e del rischio per un gruppo europeo di pipeline transfrontaliere, insieme a incarichi di advisory in Medio Oriente e Asia centrale.',
    ],
  },

  interim: {
    metaTitle: 'Interim — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Mandati executive ad interim in energia e infrastrutture: trasformazione, ristrutturazione, operations e progetti, rischio e resilienza. Con base a Vienna.',
    eyebrow: 'Interim',
    h1: 'Interim',
    lede: 'Mandati executive ad interim per proprietari, consigli di amministrazione e investitori in energia e infrastrutture. Nel ruolo, con autorità, per un periodo definito.',
    services: [
      {
        num: '01',
        title: 'Executive della trasformazione',
        text: 'Guida un cambiamento a livello aziendale dal mandato al passaggio di consegne: modello operativo, organizzazione, governance e l’ufficio di programma che li realizza.',
      },
      {
        num: '02',
        title: 'Ristrutturazione e riorganizzazione',
        text: 'Ristrutturazione operativa di un’azienda o di una business unit: nuova struttura, responsabilità chiare, una base di costi più bassa, realizzata con il management in carica.',
      },
      {
        num: '03',
        title: 'Executive per operations e progetti',
        text: 'Gestisce operations, asset management e progetti di investimento durante una transizione: una posizione executive vacante, un cambio di azionista, una fusione o un carve-out.',
      },
      {
        num: '04',
        title: 'Executive per rischio e resilienza',
        text: 'Costruisce o guida enterprise risk management, business continuity e gestione delle crisi a livello executive, tra paesi e regolatori.',
      },
    ],
    triggersLabel: 'Fattori scatenanti tipici',
    triggers: 'Una posizione executive vacante, un programma di cambiamento in stallo, un cambio di azionista, una fusione o un carve-out, le conseguenze di un incidente.',
  },

  research: {
    metaTitle: 'Ricerca & Pubblicazioni — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Working paper indipendenti su infrastrutture, allocazione del capitale & rischio, trasformazione e previsione comportamentale nelle organizzazioni e nei team uomo-IA. Paper attuali: The Clock, Not the Culture (settembre 2026), Molecules of Optionality e The Settlement Layer (agosto 2026).',
    eyebrow: 'Ricerca & Pubblicazioni',
    h1: 'Ricerca & Pubblicazioni',
    lede: 'Working paper indipendenti su infrastrutture, allocazione del capitale & rischio, trasformazione e previsione comportamentale nelle organizzazioni e nei team uomo-IA.',
    papers: [
      {
        eyebrow: 'Working paper · settembre 2026',
        title:
          'The Clock, Not the Culture — Predicting Workplace Behavior from the Individual to the Multinational in the Age of AI Colleagues',
        thesis: '«Non è la cultura; è la latenza decisionale.»',
        summary: [
          'Se il comportamento di una persona al lavoro può essere previsto — debolmente, condizionatamente, ma in modo misurabile — può esserlo quello di un team? Di un team che include un collega IA? Di un’azienda? Di una multinazionale? Cinque letterature detengono ciascuna un pezzo della risposta e nessuna l’intero. Il paper pone la domanda una volta sola, su tutti e cinque i livelli, e trova che la previsione non fallisce salendo: cambia la sua regola di traduzione a ogni confine.',
          'Il paper contribuisce dati originali al livello in cui la letteratura è più sottile: 9.772 misurazioni che somministrano gli strumenti che le organizzazioni usano sulle persone — un inventario in formato DISC, un questionario Big Five e una batteria di giochi ripetuti — a colleghi IA configurati come li configurano le funzioni reali: sei ruoli aziendali, documenti di lavoro inclusi, su quattro versioni di modello di due fornitori.',
          'Il ruolo che un’organizzazione assegna ai suoi advisor, umani o artificiali, segue la sua latenza decisionale, non la sua cultura nazionale. La forza scritta predice; quella non scritta no. La funzione scrive lo stile del collega IA; il modello ne porta il comportamento.',
          'Caratterizzare la situazione prima di leggere il profilo di chiunque. Progettare il primo round del team invece di prevederlo. Contrattualizzare il ruolo dell’advisor invece di lasciare che sia l’orologio ad assegnarlo. E prima che un collega IA entri in un team, profilarlo come un’assunzione: per ruolo, per versione di modello, con la batteria comportamentale e non solo il questionario, e riprofilarlo a ogni aggiornamento.',
        ],
        pdfLabel: 'Leggi il paper (PDF, 67 pagine)',
        pdfHref: '/papers/Lazaroiu_The-Clock-Not-the-Culture_2026.pdf',
        ssrnUrl: '',
        ssrnRecordLabel: 'SSRN Abstract ID: 7427178',
      },
      {
        eyebrow: 'Working paper · agosto 2026',
        title:
          'Molecules of Optionality — Why Europe’s Pipeline Transition Is a Capital-Allocation Problem, Not an Engineering One',
        thesis: '«Il tubo è sostituibile; il corridoio no.»',
        summary: [
          'I corridoi europei di pipeline sono convenzionalmente analizzati come asset ingegneristici; il paper li tratta come opzioni con prezzo errato su quattro possibili futuri molecolari.',
          'Il corridoio — autorizzato, contrattualizzato e fisicamente continuo attraverso i confini — è l’asset che non può essere ricostruito; il tubo al suo interno sì.',
          'Il vincolo stringente della transizione è il rischio di domanda, non la fattibilità tecnica.',
          'Il compito che definisce l’operatore è quindi l’impilamento di strumenti attraverso i confini: allineare capacità, contratti e strumenti regolatori perché l’opzionalità del corridoio sia preservata e non preclusa.',
        ],
        pdfLabel: 'Leggi il paper (PDF, 12 pagine)',
        pdfHref: '/papers/Lazaroiu_Molecules-of-Optionality_2026.pdf',
        ssrnUrl: '',
        ssrnRecordLabel: 'SSRN Abstract ID: 7193238',
      },
      {
        eyebrow: 'Working paper · agosto 2026',
        title: 'The Settlement Layer — The Missing Financial Infrastructure of the Circular Economy',
        thesis: '«La restituzione è un regolamento, non una virtù.»',
        summary: [
          'I sistemi di restituzione europei dimostrano un meccanismo finanziario: dove alla mancata restituzione è legata una conseguenza vincolante, i contenitori tornano all’85–99 per cento; dove non lo è, la buona volontà fallisce.',
          'Il pezzo mancante è il settlement layer — il registro condiviso di identità, obbligazione e clearing che permetterebbe a un credito di viaggiare attraverso confini, categorie e sistemi rivali.',
          'La regolazione ora in applicazione moltiplicherà i circuiti nazionali senza collegarli.',
          'Il paper valuta i cinque strumenti oggi in uso, individua le tre giunture dove il regolamento si ferma e chiude con quattro test per operatori, merchant e investitori: gestire un circuito, aderire al layer, detenere l’opzione, o non costruire.',
        ],
        pdfLabel: 'Leggi il paper (PDF, 16 pagine)',
        pdfHref: '/papers/Lazaroiu_The-Settlement-Layer_2026.pdf',
        ssrnUrl: '',
        ssrnRecordLabel: 'SSRN Abstract ID: 7211658',
      },
    ],
  },

  about: {
    metaTitle: 'Profilo — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Executive nelle infrastrutture energetiche, advisor indipendente ed executive ad interim a Vienna. Oltre 20 anni in Europa, Medio Oriente, Africa settentrionale e occidentale e Asia centrale.',
    eyebrow: 'Profilo',
    h1: 'Ioan-Codrut Lazaroiu',
    lede: 'Executive nelle infrastrutture energetiche, advisor indipendente ed executive ad interim con base a Vienna. Studia come il comportamento possa essere previsto nelle organizzazioni e nei team uomo-IA.',
    portraitAlt: 'Ioan-Codrut Lazaroiu',
    portraitCaption: 'Vienna, Austria',
    rows: [
      {
        label: 'Esperienza',
        text: 'Oltre 20 anni nelle infrastrutture energetiche in Europa, Medio Oriente, Africa settentrionale e occidentale e Asia centrale.',
      },
      {
        label: 'Portafoglio',
        text: 'Progetti di investimento superiori a 8,5 miliardi di euro: progettazione, costruzione, commissioning e turnaround di terminal, parchi serbatoi, raffinerie e sistemi internazionali di pipeline.',
      },
      {
        label: 'Ruoli senior',
        text: 'OMV (Austria, Romania, EAU, Tunisia) · Wood Group · Nabucco · ILF Consulting Engineers.',
      },
      {
        label: 'Attuale',
        text: 'Trasformazione della enterprise governance e del rischio per un gruppo europeo di pipeline transfrontaliere, insieme a incarichi di advisory in Medio Oriente e Asia centrale.',
      },
      {
        label: 'Formazione',
        text: 'Ingegneria, Università Tecnica di Costruzioni, Bucarest · Laurea in Economia, Università Spiru Haret, Bucarest · MIT Sloan School of Management, Executive Programme in General Management, Cohort 15.',
      },
      {
        label: 'Credenziali',
        text: 'Institute of Risk Management · PMI · FIDIC · Lean Six Sigma Green Belt.',
      },
      {
        label: 'Lingue',
        text: 'Inglese · Italiano · Tedesco · Rumeno.',
      },
    ],
  },

  contact: {
    metaTitle: 'Contatti — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Contatti di Ioan-Codrut Lazaroiu — executive nelle infrastrutture energetiche e advisor indipendente, Vienna, Austria.',
    eyebrow: 'Contatti',
    h1: 'Contatti',
    emailLabel: 'E-mail',
    linkedinLabel: 'LinkedIn',
    interimLabel: 'Richiesta interim',
    interimNote: 'Provider di interim management: profilo e CV su richiesta.',
  },
};

export default it;
