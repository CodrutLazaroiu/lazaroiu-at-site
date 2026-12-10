import type { Dictionary } from './types';

// Neutral international Spanish. "Advisory" stays untranslated site-wide
// (part of the practice name, per owner instruction).
const es: Dictionary = {
  locale: 'es',
  dir: 'ltr',
  siteName: 'Ioan-Codrut Lazaroiu',

  ctaLabel: 'Iniciar una conversación',
  film: { label: 'Película sobre asesoría en infraestructuras', play: 'Reproducir la película', pause: 'Pausar la película', music: 'Activar la música', mute: 'Silenciar la música' },
  contactLead:
    'Viena, Austria. Las consultas escritas se responden en un plazo de dos días laborables. Conviene indicar quién es usted, qué organización representa y la decisión a la que se enfrenta.',
  nav: {
    advisory: 'Advisory',
    interim: 'Interim',
    research: 'Investigación',
    about: 'Perfil',
    contact: 'Contacto',
  },

  footer: {
    linkedin: 'LinkedIn',
    impressum: 'Legal notice',
    datenschutz: 'Privacy',
  },

  home: {
    metaTitle: 'Ioan-Codrut Lazaroiu — Estrategia, riesgo y capital para infraestructuras insustituibles',
    metaDescription:
      'Asesor independiente en infraestructura energética y ejecutivo interino, Viena. Gobernanza del riesgo empresarial, integridad de activos y estrategia de infraestructura transfronteriza.',
    eyebrow: 'Advisory y mandatos ejecutivos interinos · Viena',
    h1: 'Estrategia, riesgo y capital para infraestructuras insustituibles.',
    h1Accent: 'infraestructuras insustituibles.',
    figures: [
      { value: '20+', label: 'años en infraestructura energética', count: '20', suffix: '+' },
      {
        value: '8.500 millones de euros',
        label: 'cartera de proyectos de inversión',
        count: '8500',
        suffix: ' millones de euros',
      },
      { value: 'Europa · Oriente Medio · África del Norte y Occidental · Asia Central', label: 'regiones' },
    ],
    lede: 'Gobernanza del riesgo empresarial, integridad de activos y estrategia de infraestructura transfronteriza. Veinte años de ejecución a nivel directivo en infraestructura energética. Hoy, asesoramiento a consejos de administración, mandatos ejecutivos interinos e investigación independiente.',
    pillars: [
      {
        num: '01',
        title: 'Advisory',
        text: 'Diseño de la gobernanza del riesgo, mandatos de transformación y apoyo a la decisión para operadores e inversores.',
        href: '/advisory/',
        cta: '→ /es/advisory',
      },
      {
        num: '02',
        title: 'Interim',
        text: 'Mandatos ejecutivos en transformación, reestructuración y cambio organizativo. En el cargo, con autoridad, durante un periodo definido.',
        href: '/interim/',
        cta: '→ /es/interim',
      },
      {
        num: '03',
        title: 'Investigación',
        text: 'Working papers sobre infraestructura, capital y riesgo, transformación y comportamiento en organizaciones y equipos humano-IA.',
        href: '/research/',
        cta: '→ /es/research',
      },
      {
        num: '04',
        title: 'Perfil',
        text: 'Veinte años de ejecución a nivel directivo en Europa, Oriente Medio, África del Norte y Occidental y Asia Central.',
        href: '/about/',
        cta: '→ /es/about',
      },
    ],
    researchPhoto: {
      alt: 'Ioan-Codrut Lazaroiu presentando en un aula de MIT Sloan Executive Education, agosto de 2026.',
      caption: 'MIT Sloan Executive Education · Cambridge · agosto de 2026',
    },
    papers: [
      {
        eyebrow: 'Working paper · septiembre de 2026',
        title:
          'The Clock, Not the Culture — Predicting Workplace Behavior from the Individual to the Multinational in the Age of AI Colleagues',
        thesis: '«No es la cultura; es la latencia de decisión.»',
        cta: 'Abstract y paper → /es/research',
        ctaShort: 'Abstract + paper → /es/research',
        href: '/research/',
      },
      {
        eyebrow: 'Working paper · agosto de 2026',
        title:
          'Molecules of Optionality — Why Europe’s Pipeline Transition Is a Capital-Allocation Problem, Not an Engineering One',
        thesis: '«El tubo es sustituible; el corredor no.»',
        cta: 'Abstract y paper → /es/research',
        ctaShort: 'Abstract + paper → /es/research',
        href: '/research/',
      },
      {
        eyebrow: 'Working paper · agosto de 2026',
        title: 'The Settlement Layer — The Missing Financial Infrastructure of the Circular Economy',
        thesis: '«La devolución es una liquidación, no una virtud.»',
        cta: 'Abstract y paper → /es/research',
        ctaShort: 'Abstract + paper → /es/research',
        href: '/research/',
      },
    ],
  },

  advisory: {
    metaTitle: 'Advisory — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Diseño y transformación de la gobernanza del riesgo empresarial, cultura de riesgo y ownership, reporting ejecutivo, gestión de activos y ejecución de proyectos, gobernanza transfronteriza.',
    eyebrow: 'Advisory',
    h1: 'Advisory',
    lede: 'Mandatos seleccionados, exclusivamente para consejos de administración y equipos directivos de operadores, inversores y financiadores de infraestructuras energéticas.',
    interimPointer: 'Cuando el mandato requiere a alguien en el cargo, véase {interim}.',
    servicesLabel: 'Servicios',
    services: [
      {
        num: '01',
        title: 'Gobernanza del riesgo empresarial',
        text: 'Mandatos de diseño y transformación: arquitectura de gobernanza, apetito de riesgo y el modelo operativo que los conecta con las decisiones.',
      },
      {
        num: '02',
        title: 'Cultura de riesgo y ownership',
        text: 'Modelos de ownership que sitúan el riesgo en los directivos responsables de los activos — no en una función de reporting.',
      },
      {
        num: '03',
        title: 'Reporting ejecutivo y apoyo a la decisión',
        text: 'Informes para consejos y comités construidos para decidir: menos indicadores, umbrales más claros, trade-offs explícitos.',
      },
      {
        num: '04',
        title: 'Gestión de activos y ejecución de proyectos',
        text: 'Transformación, del lado del propietario, de la gestión de activos y la ejecución de proyectos de inversión — terminales, parques de tanques, refinerías y sistemas de pipelines, del diseño al turnaround.',
      },
      {
        num: '05',
        title: 'Gobernanza transfronteriza',
        text: 'Gobernanza para operadores multijurisdiccionales: una sola empresa, transformada y gobernada como una, a través de reguladores, accionistas y fronteras.',
      },
    ],
    trackRecordLabel: 'Track record',
    trackRecord: [
      'Veinte años de ejecución a nivel directivo en infraestructura energética en Europa, Oriente Medio, África del Norte y Occidental y Asia Central; una cartera de proyectos de inversión superior a 8.500 millones de euros.',
      'Posiciones sénior en OMV, Wood Group, Nabucco e ILF Consulting Engineers.',
      'Mandatos actuales seleccionados: transformación de la gobernanza empresarial y del riesgo para un grupo europeo de pipelines transfronterizos, junto a mandatos de asesoramiento en Oriente Medio y Asia Central.',
    ],
  },

  interim: {
    metaTitle: 'Interim — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Mandatos ejecutivos interinos en energía e infraestructuras: transformación, reestructuración, operaciones y proyectos, riesgo y resiliencia. Con base en Viena.',
    eyebrow: 'Interim',
    h1: 'Interim',
    lede: 'Mandatos ejecutivos interinos para propietarios, consejos de administración e inversores en energía e infraestructuras. En el cargo, con autoridad, durante un periodo definido.',
    services: [
      {
        num: '01',
        title: 'Ejecutivo de transformación',
        text: 'Dirige un cambio a escala de toda la empresa, del mandato al traspaso: modelo operativo, organización, gobernanza y la oficina de programa que los lleva a cabo.',
      },
      {
        num: '02',
        title: 'Reestructuración y reorganización',
        text: 'Reestructuración operativa de una empresa o unidad de negocio: nueva estructura, responsabilidades claras, una base de costes más baja, ejecutada con el equipo directivo existente.',
      },
      {
        num: '03',
        title: 'Ejecutivo de operaciones y proyectos',
        text: 'Dirige las operaciones, la gestión de activos y los proyectos de inversión durante una transición: una vacante directiva, un cambio de accionista, una fusión o un carve-out.',
      },
      {
        num: '04',
        title: 'Ejecutivo de riesgo y resiliencia',
        text: 'Construye o dirige la gestión del riesgo empresarial, la continuidad de negocio y la gestión de crisis a nivel directivo, a través de países y reguladores.',
      },
    ],
    triggersLabel: 'Desencadenantes habituales',
    triggers: 'Una vacante directiva, un programa de cambio estancado, un cambio de accionista, una fusión o un carve-out, las secuelas de un incidente.',
  },

  research: {
    metaTitle: 'Investigación & Publicaciones — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Working papers independientes sobre infraestructura, asignación de capital & riesgo, transformación y predicción del comportamiento en organizaciones y equipos humano-IA. Papers actuales: The Clock, Not the Culture (septiembre de 2026), Molecules of Optionality y The Settlement Layer (agosto de 2026).',
    eyebrow: 'Investigación & Publicaciones',
    h1: 'Investigación & Publicaciones',
    lede: 'Working papers independientes sobre infraestructura, asignación de capital & riesgo, transformación y predicción del comportamiento en organizaciones y equipos humano-IA.',
    papers: [
      {
        eyebrow: 'Working paper · septiembre de 2026',
        title:
          'The Clock, Not the Culture — Predicting Workplace Behavior from the Individual to the Multinational in the Age of AI Colleagues',
        thesis: '«No es la cultura; es la latencia de decisión.»',
        summary: [
          'Si el comportamiento de una persona en el trabajo puede predecirse — débil y condicionalmente, pero de forma medible —, ¿puede predecirse el de un equipo? ¿El de un equipo que incluye a un colega IA? ¿El de una empresa? ¿El de una multinacional? Cinco literaturas tienen cada una una pieza de la respuesta y ninguna el conjunto. El paper plantea la pregunta una sola vez, en los cinco niveles, y encuentra que la predicción no falla al ascender: cambia su regla de traducción en cada frontera.',
          'El paper aporta datos originales en el nivel donde la literatura es más escasa: 9.772 mediciones que administran los instrumentos que las organizaciones usan con las personas — un inventario de formato DISC, un cuestionario Big Five y una batería de juegos repetidos — a colegas IA configurados como los configuran las funciones reales: seis roles corporativos, documentos de trabajo incluidos, en cuatro versiones de modelo de dos proveedores.',
          'El papel que una organización asigna a sus asesores, humanos o artificiales, sigue su latencia de decisión, no su cultura nacional. La fuerza escrita predice; la no escrita, no. La función escribe el estilo del colega IA; el modelo lleva su comportamiento.',
          'Caracterizar la situación antes de leer el perfil de nadie. Diseñar la primera ronda del equipo en lugar de predecirla. Contratar el papel del asesor en lugar de dejar que el reloj lo asigne. Y antes de que un colega IA se incorpore a un equipo, perfilarlo como a una contratación: por rol, por versión de modelo, con la batería conductual y no solo con el cuestionario, y volver a perfilarlo con cada actualización.',
        ],
        pdfLabel: 'Leer el paper (PDF, 67 páginas)',
        pdfHref: '/papers/Lazaroiu_The-Clock-Not-the-Culture_2026.pdf',
        ssrnUrl: '',
        ssrnRecordLabel: 'SSRN Abstract ID: 7427178',
      },
      {
        eyebrow: 'Working paper · agosto de 2026',
        title:
          'Molecules of Optionality — Why Europe’s Pipeline Transition Is a Capital-Allocation Problem, Not an Engineering One',
        thesis: '«El tubo es sustituible; el corredor no.»',
        summary: [
          'Los corredores europeos de pipelines se analizan convencionalmente como activos de ingeniería; el paper los trata como opciones mal valoradas sobre cuatro posibles futuros moleculares.',
          'El corredor — autorizado, contratado y físicamente continuo a través de las fronteras — es el activo que no puede reconstruirse; el tubo en su interior, sí.',
          'La restricción determinante de la transición es el riesgo de demanda, no la viabilidad técnica.',
          'La tarea que define al operador es, por tanto, el apilamiento de instrumentos a través de las fronteras: alinear capacidad, contratos e instrumentos regulatorios para que la opcionalidad del corredor se preserve en lugar de cerrarse.',
        ],
        pdfLabel: 'Leer el paper (PDF, 12 páginas)',
        pdfHref: '/papers/Lazaroiu_Molecules-of-Optionality_2026.pdf',
        ssrnUrl: '',
        ssrnRecordLabel: 'SSRN Abstract ID: 7193238',
      },
      {
        eyebrow: 'Working paper · agosto de 2026',
        title: 'The Settlement Layer — The Missing Financial Infrastructure of the Circular Economy',
        thesis: '«La devolución es una liquidación, no una virtud.»',
        summary: [
          'Los sistemas europeos de devolución demuestran un mecanismo financiero: allí donde a la no devolución se asocia una consecuencia vinculante, los envases regresan en un 85–99 por ciento; donde no existe, la buena voluntad fracasa.',
          'La pieza que falta es la capa de liquidación — el registro compartido de identidad, obligación y compensación que permitiría a un derecho de cobro viajar a través de fronteras, categorías y sistemas rivales.',
          'La regulación que ahora entra en aplicación multiplicará los circuitos nacionales sin conectarlos.',
          'El paper valora los cinco instrumentos en uso hoy, localiza las tres junturas donde la liquidación se detiene y cierra con cuatro pruebas para operadores, comercios e inversores: operar un circuito, unirse a la capa, mantener la opción o no construir.',
        ],
        pdfLabel: 'Leer el paper (PDF, 16 páginas)',
        pdfHref: '/papers/Lazaroiu_The-Settlement-Layer_2026.pdf',
        ssrnUrl: '',
        ssrnRecordLabel: 'SSRN Abstract ID: 7211658',
      },
    ],
  },

  about: {
    metaTitle: 'Perfil — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Ejecutivo de infraestructura energética, asesor independiente y ejecutivo interino en Viena. Más de 20 años en Europa, Oriente Medio, África del Norte y Occidental y Asia Central.',
    eyebrow: 'Perfil',
    h1: 'Ioan-Codrut Lazaroiu',
    lede: 'Ejecutivo de infraestructura energética, asesor independiente y ejecutivo interino con base en Viena. Investiga cómo puede predecirse el comportamiento en organizaciones y equipos humano-IA.',
    portraitAlt: 'Ioan-Codrut Lazaroiu',
    portraitCaption: 'Viena, Austria',
    rows: [
      {
        label: 'Experiencia',
        text: 'Más de 20 años en infraestructura energética en Europa, Oriente Medio, África del Norte y Occidental y Asia Central.',
      },
      {
        label: 'Cartera',
        text: 'Proyectos de inversión superiores a 8.500 millones de euros: diseño, construcción, puesta en marcha y turnaround de terminales, parques de tanques, refinerías y sistemas internacionales de pipelines.',
      },
      {
        label: 'Posiciones sénior',
        text: 'OMV (Austria, Rumanía, EAU, Túnez) · Wood Group · Nabucco · ILF Consulting Engineers.',
      },
      {
        label: 'Actualidad',
        text: 'Transformación de la gobernanza empresarial y del riesgo para un grupo europeo de pipelines transfronterizos, junto a mandatos de asesoramiento en Oriente Medio y Asia Central.',
      },
      {
        label: 'Formación',
        text: 'Ingeniería, Universidad Técnica de Construcción, Bucarest · Licenciatura en Economía, Universidad Spiru Haret, Bucarest · MIT Sloan School of Management, Executive Programme in General Management, Cohort 15.',
      },
      {
        label: 'Credenciales',
        text: 'Institute of Risk Management · PMI · FIDIC · Lean Six Sigma Green Belt.',
      },
      {
        label: 'Idiomas',
        text: 'Inglés · Italiano · Alemán · Rumano.',
      },
    ],
  },

  contact: {
    metaTitle: 'Contacto — Ioan-Codrut Lazaroiu',
    metaDescription:
      'Contacto de Ioan-Codrut Lazaroiu — ejecutivo de infraestructura energética y asesor independiente, Viena, Austria.',
    eyebrow: 'Contacto',
    h1: 'Contacto',
    emailLabel: 'Correo electrónico',
    linkedinLabel: 'LinkedIn',
    interimLabel: 'Consulta de interim',
    interimNote: 'Proveedores de interim management: perfil y CV a petición.',
  },
};

export default es;
