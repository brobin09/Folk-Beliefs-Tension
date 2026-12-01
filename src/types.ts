export type PageId =
  | 'monograph'
  | 'facsimile'
  | 'timeline'
  | 'lexicon'
  | 'methodology';

export type ReadingFont = 'serif' | 'sans';
export type ReadingTheme = 'day' | 'sepia';

export interface BookmarkItem {
  id: string;
  title: string;
  subtitle: string;
  page: PageId;
  targetId?: string;
}

export interface MonographCitation {
  id: string;
  dateRef: string;
  paper: 'Savannah Tribune' | 'Atlanta Daily World' | 'Richmond Planet' | 'Carolina Times';
  domain: 'Advertising' | 'Health' | 'Religion' | 'Inheritance';
  finding: string;
  mark: '[image]' | '[OCR]' | '[earlier]';
}

export interface ClassifiedAd {
  title: string;
  subtitle?: string;
  body: string;
  footer: string;
  highlighted?: boolean;
}

export interface FacsimileDossierItem {
  id: string;
  paperKey: 'savannah' | 'adw' | 'richmond' | 'palmetto' | 'carolina';
  paperName: string;
  datePage: string;
  category: 'ads' | '1948' | 'medicine' | 'seance' | '1970s';
  title: string;
  excerpt: string;
  badgeIcon: string;
  badgeText: string;
  frameCode: string;
  microfilmPos: string;
  exposureSpec: string;
  mastheadTagline: string;
  mastheadTitle: string;
  volIssue: string;
  dateline: string;
  pricePage: string;
  leadBadge: string;
  leadHeadline: string;
  byline: string;
  dropCap: string;
  leadParagraph1: string;
  scholarlyNoteTitle: string;
  scholarlyNoteBody: string;
  scholarlyNoteCite: string;
  leadParagraph2: string;
  leadParagraph3: string;
  coordinates: string;
  lccn: string;
  corroboration: string;
  classifiedTitle: string;
  classifiedDate: string;
  classifiedAds: ClassifiedAd[];
  ledgerNote: string;
  curatorialNoteId: string;
  curatorialBody: string;
  chicagoCitation: string;
  bibtexCitation: string;
  marc21Citation: string;
  ocrTranscript: string;
  legalDocketNote: string;
}

export interface TimelineNodeItem {
  id: string;
  era: 'reconstruction' | 'jimcrow' | 'depression' | 'civilrights';
  paper: 'savannah' | 'richmond' | 'palmetto' | 'atlanta' | 'carolina';
  theme: 'commerce' | 'health' | 'pulpit' | 'court' | 'cosmology';
  year: string;
  paperLabel: string;
  locationLabel: string;
  tagLabel: string;
  tagTone: 'tertiary' | 'error' | 'secondary' | 'primary';
  reelRef: string;
  title: string;
  summary: string;
  imageUrl?: string;
  imageAlt?: string;
  imageBadge?: string;
  quote?: string;
  quoteAttribution?: string;
  actionLabel?: string;
  keywords?: string[];
  hasImage: boolean;
  hasOcr: boolean;
  subBlocks?: { label: string; text: string; highlightPrimary?: boolean }[];
  calloutBox?: {
    icon: string;
    label: string;
    text: string;
    meta?: string;
  };
  drawer: {
    paperFull: string;
    locNumber: string;
    themeFull: string;
    fullTranscript: string;
    editorialNotes: string;
    imagePrompt: string;
  };
}

export interface LexiconEntry {
  id: string;
  lemmaKey: string;
  letter: string;
  domain: 'botanical' | 'orthodox' | 'commercial' | 'judicial' | 'epistemic';
  domainLabel: string;
  lexiconId: string;
  title: string;
  subtitle: string;
  frequency: number;
  frequencyUnit: string;
  coTerms: string;
  layout: 'three-col-with-image' | 'two-col-transcript' | 'two-col-dispute' | 'ad-reconstitution' | 'three-phase' | 'two-col-ecclesial';
  columns?: {
    icon?: string;
    title: string;
    badge?: string;
    badgePrimary?: boolean;
    body: string;
    quote?: string;
    footer?: string;
    metaLabel?: string;
    metaBody?: string;
  }[];
  facsimileInset?: {
    imageUrl: string;
    imageAlt: string;
    captionBadge: string;
    caseLabel: string;
    quote: string;
    reference: string;
  };
  adSample?: {
    headline: string;
    subhead: string;
    body: string;
    banner: string;
    coordinate: string;
    essayTitle: string;
    essayBody: string;
    metrics: { value: string; label: string }[];
  };
  phases?: {
    phase: string;
    badgeTone: 'primary' | 'secondary' | 'container';
    title: string;
    body: string;
    lexicalContext: string;
  }[];
}

export interface KwicRow {
  term: string;
  datePaper: string;
  pageRef: string;
  leftContext: string;
  matchedKeyword: string;
  rightContext: string;
  microfilmRef: string;
  primaryVariant: boolean;
}
