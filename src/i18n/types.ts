export interface Pillar {
  num: string;
  title: string;
  text: string;
  href: string;
  cta: string;
}

export interface AboutRow {
  label: string;
  text: string;
}

export interface Service {
  num: string;
  title: string;
  text: string;
}

export interface HomePaperTeaser {
  eyebrow: string;
  title: string;
  thesis: string;
  cta: string;
  ctaShort: string;
  href: string;
}

export interface ResearchPaper {
  eyebrow: string;
  title: string;
  thesis: string;
  summary: string[];
  pdfLabel: string;
  pdfHref: string;
  ssrnUrl: string;
  ssrnRecordLabel: string;
}

export interface Dictionary {
  locale: string;
  dir: 'ltr' | 'rtl';
  siteName: string;

  /** Hero / contact CTA button label. */
  ctaLabel: string;
  /** Hero film: accessible name of the video and the two control labels in both states. */
  film: { label: string; play: string; pause: string; music: string; mute: string };
  /** Contact page lead (location, response time, what to include). */
  contactLead: string;

  nav: {
    advisory: string;
    interim: string;
    research: string;
    about: string;
    contact: string;
  };

  footer: {
    linkedin: string;
    impressum: string;
    datenschutz: string;
  };

  home: {
    metaTitle: string;
    metaDescription: string;
    /** Hero label above the h1. One string for all widths. */
    eyebrow: string;
    h1: string;
    /** Trailing part of h1 set as the italic accent; must match the end of h1 exactly. */
    h1Accent?: string;
    lede: string;
    /** Figures band under the hero. `count` fields drive the counter; `value` is the final text. */
    figures?: {
      value: string;
      label: string;
      count?: string;
      decimals?: string;
      prefix?: string;
      suffix?: string;
    }[];
    pillars: Pillar[];
    papers: HomePaperTeaser[];
    /** Photo column beside the papers list on Home. */
    researchPhoto: { alt: string; caption: string };
  };

  advisory: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    lede: string;
    /** Line under the intro. `{interim}` marks where the link to the Interim page goes. */
    interimPointer: string;
    servicesLabel: string;
    services: Service[];
    trackRecordLabel: string;
    trackRecord: string[];
  };

  /** Interim page. Its track record reuses advisory.trackRecord (first two paragraphs). */
  interim: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    lede: string;
    services: Service[];
    triggersLabel: string;
    triggers: string;
  };

  research?: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    lede: string;
    papers: ResearchPaper[];
  };

  /** Per-paper PDF button labels for locales without a full research dictionary (AR/KO). */
  researchPdfLabels?: string[];
  /** Per-paper SSRN record labels for locales without a full research dictionary (AR/KO). */
  researchSsrnRecordLabels?: string[];

  /**
   * For locales whose Research page stays in English (AR/KO launch scope),
   * translated one-paragraph abstracts shown above the English summary,
   * one per paper (same order as research.papers).
   */
  researchAbstracts?: string[];

  about: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    lede: string;
    portraitAlt: string;
    portraitCaption: string;
    rows: AboutRow[];
  };

  contact: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    emailLabel: string;
    linkedinLabel: string;
    /** Label of the second email link, which opens the Interim enquiry template. */
    interimLabel: string;
    interimNote: string;
  };
}
