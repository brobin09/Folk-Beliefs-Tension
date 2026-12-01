import {
  FacsimileDossierItem,
  KwicRow,
  LexiconEntry,
  MonographCitation,
  TimelineNodeItem,
} from '../types';

export const AUTHOR_AVATAR_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAF8cgF2YI4AN0p9QDRQJ3aN8-uTyX0-1WwHZg_k3HxJnglPz3HSP6Bu2vxNP7JF6zXTaD2dC8D_KNnmoCX6xe7ETyZfkjiCTyZNeewiYpAwEhHAq8hqIgBJr0rAY6cg442wsYhewviihEyXjfOQ4k6EMmhc3C80K5fTm_vHOEhK6HwT3RvTwUN6YoyWgtryY-0ZLr1qUnI8dHe1OXuZZYu-3tfU-0jY0vGzVmU9no';

export const SCHOLAR_IMPRINT_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDKsHytLKyEP3tV4oXuRFKTe26UoqTGfqzqZYEA8h7YVRL6X5Iucexd_FOc-9z0WTwzCkJ4sjrg2dLChTxLHUzOGBIm5F36OPLU2YwAX9M6BtiYyq7T8A1E2bgcCFDULLTkU5shGnOQOufr5pcIHQb6j4J9kgV7hjQwezTtNTEGk3UG5kIoXYm_ECZNDZBlxwXCFMKy0rL9K0B3oqP6zU_Hs66UflxYWmVKJPAJ6Qg';

export const MONOGRAPH_CITATIONS: MonographCitation[] = [
  {
    id: 'cit-1',
    dateRef: '1886-09-18',
    paper: 'Savannah Tribune',
    domain: 'Advertising',
    finding:
      "Queen and Star Fortune Teller placed at No. 60 Price Street; promises luck as 'gift from Almighty'.",
    mark: '[earlier]',
  },
  {
    id: 'cit-2',
    dateRef: '1893-09-09 p2',
    paper: 'Savannah Tribune',
    domain: 'Health',
    finding:
      "Editorial welcomes Black doctors' association to displace voodoo man; laments educated patronage.",
    mark: '[image]',
  },
  {
    id: 'cit-3',
    dateRef: '1895-01-19 p2',
    paper: 'Richmond Planet',
    domain: 'Advertising',
    finding:
      "Recurring advertisements for 'The Man From Africa' removing conjure spells run continuously through 1918.",
    mark: '[OCR]',
  },
  {
    id: 'cit-4',
    dateRef: '1915-08-14 p4',
    paper: 'Savannah Tribune',
    domain: 'Health',
    finding:
      'Physician blames hoodoo quackery for 100+ preventable deaths per year in Chatham County.',
    mark: '[OCR]',
  },
  {
    id: 'cit-5',
    dateRef: '1923-07-26 p1',
    paper: 'Savannah Tribune',
    domain: 'Advertising',
    finding:
      'Editorial celebrates decline of lucky charm ads; refuted by 23 subsequent appearances of Madam Sarah.',
    mark: '[image]',
  },
  {
    id: 'cit-6',
    dateRef: '1927-12-17 p1',
    paper: 'Richmond Planet',
    domain: 'Religion',
    finding:
      "Rev. Morris breaks with evangelist Becton over Sister Becton's spiritualist fee-based sittings.",
    mark: '[OCR]',
  },
  {
    id: 'cit-7',
    dateRef: '1928-02-04 p1',
    paper: 'Richmond Planet',
    domain: 'Religion',
    finding:
      'John Mitchell Jr. interviews Sister Becton (Madame Bufford); defends caul mediumship as scientific.',
    mark: '[OCR]',
  },
  {
    id: 'cit-8',
    dateRef: '1942-04-04 p3',
    paper: 'Carolina Times',
    domain: 'Advertising',
    finding:
      "Prof. Abbe' Wallace astrology column offering 25¢ lucky day charts; matches 29 issues through 1943.",
    mark: '[image]',
  },
  {
    id: 'cit-9',
    dateRef: '1948-01-27 p6',
    paper: 'Atlanta Daily World',
    domain: 'Advertising',
    finding:
      "'Mister John Q. Public' editorial confesses dependence on soothsayer ad revenue and queries public.",
    mark: '[earlier]',
  },
  {
    id: 'cit-10',
    dateRef: '1948-02-26 p6',
    paper: 'Atlanta Daily World',
    domain: 'Religion',
    finding:
      'Mrs. Mary E. Watson cites 1 Cor 12 to defend gifts of healing and prophecy while rebuking commerce.',
    mark: '[earlier]',
  },
  {
    id: 'cit-11',
    dateRef: '1974-02-02 p1',
    paper: 'Carolina Times',
    domain: 'Inheritance',
    finding:
      'Rev. Philip R. Cousin announces theological initiative appraising voodoo as authentic ancestral liturgy.',
    mark: '[earlier]',
  },
  {
    id: 'cit-12',
    dateRef: '1977-03-26 p9',
    paper: 'Carolina Times',
    domain: 'Inheritance',
    finding:
      "Dr. Faheem C. Ashanti's 'Black Mind Rhythm' Part 5: Slavery, religion, and the colonial weaponization of 'superstition'.",
    mark: '[image]',
  },
];

export const FACSIMILE_DOSSIERS: FacsimileDossierItem[] = [
  {
    id: 'adw-1948-editorial',
    paperKey: 'adw',
    paperName: 'Atlanta Daily World',
    datePage: 'January 27, 1948 • Page 6',
    category: '1948',
    title: '“Mister John Q. Public: What Shall We Do With The Voodoo Doctors and Ads?”',
    excerpt:
      'C. A. Scott’s watershed editorial confessing the financial tension between moral uplift columns and classified revenue from mail-order occult houses.',
    badgeIcon: 'photo_library',
    badgeText: 'High-Fidelity Scan (400 DPI)',
    frameCode: 'Frame: GA-ATLDW-1948-01-27-P06',
    microfilmPos: 'Microfilm Pos. 142.6m',
    exposureSpec: 'Exp: 1/40 sec • F/8 • Kodagraph Red. 19x',
    mastheadTagline: 'The Only Daily Newspaper Owned, Operated and Edited By Colored People',
    mastheadTitle: 'Atlanta Daily World',
    volIssue: 'Vol. 20, No. 132',
    dateline: 'Atlanta, Georgia, Tuesday, January 27, 1948',
    pricePage: 'Price: 5 Cents / Page Six',
    leadBadge: 'Featured Lead Editorial',
    leadHeadline:
      'Mister John Q. Public: What Shall We Do With The Voodoo Doctors and Ads?',
    byline: 'By C. A. Scott, General Manager & Editorial Board',
    dropCap: 'I',
    leadParagraph1:
      'T IS HIGH TIME that intelligent, forward-looking citizens of Atlanta take stock of an evil which continues to sap both the material livelihood and the moral integrity of our commonwealth. Daily, this office receives frantic inquiries, complaints, and sorrowful confessions from men and women who have handed their hard-earned dollars over to self-styled “spiritual advisors,” “prophets,” and “root specialists.”',
    scholarlyNoteTitle: "The Publisher's Dilemma (Scholarly Annotation)",
    scholarlyNoteBody:
      '“While the editorial desk condemned superstitious plunder in sweeping terms, the business ledger tellingly relied upon patent medicine firms and astrologers who purchased up to 14 column inches per daily issue. Editor C. A. Scott was navigating fierce pressure from both the local Ministerial Alliance and the daily cash-flow imperatives of an independent Black daily.”',
    scholarlyNoteCite: '— Dr. Marcus Vance, Archival Monograph Series',
    leadParagraph2:
      'These charlatans operate under high-sounding biblical invocations, yet their craft is nothing short of extortion. One unfortunate sister from the West Side reported to Police Judge A. W. Callaway on Friday last that after paying ten dollars for an alleged “Lodestone Lucky Hand” to cure her husband’s ailing kidneys, the practitioner advised her to desist from consulting qualified Negro physicians at the Grady Hospital clinic.',
    leadParagraph3:
      'The public demands to know why these notices appear in reputable periodicals. Let it be known: we are instituting a stringent censorship board upon every advertisement claiming supernatural intervention, fortune-telling, or physical healing through occult charms. We call upon the church pulpits to join us in this purge!',
    coordinates: 'Coordinates: X:412 Y:890 (Col. 2–4)',
    lccn: 'Library of Congress SN83015483',
    corroboration: 'Facsimile Corroboration: Emory Stuart A. Rose Manuscript Archives',
    classifiedTitle: 'Classified & Personals',
    classifiedDate: 'Facsimile Reproduction (Jan 1948)',
    classifiedAds: [
      {
        title: '★ LUCKY KONGO RABBIT FOOT ★',
        body: 'Brings Good Fortune in Love, Games, Lawsuits. Genuine Curio with Red Flannel Bag and Mystery Oil. Send $1.00 cash or M.O. to:',
        footer: 'KONGO SUPPLY HOUSE, BOX 842, MEMPHIS',
        highlighted: true,
      },
      {
        title: 'MADAM SARAH',
        subtitle: 'Gifted Clairvoyant & Healer',
        body: 'Born with veil. Tells past, present, and future without asking a single word. Reunited separated lovers in 48 hours. Removes unnatural spells and bad luck.',
        footer: 'Hours: 9 AM to 8 PM • 482 Hunter St. NW',
      },
      {
        title: 'GENUINE LOADSTONE',
        body: 'Guaranteed Magnetic! Draws what you want—Money, Friends, Health. With free bottle of Holy Anointing Spirit. $2.50 Postpaid.',
        footer: 'RELIABLE HERB DEPOT, ATLANTA',
      },
      {
        title: 'SISTER MARGO',
        subtitle: '“The Reader Who Never Fails”',
        body: 'Private consultations on Auburn Avenue. Readings 50 cents. Free blessed candle with every consultation.',
        footer: 'AUBURN AVE. STUDIO',
      },
    ],
    ledgerNote:
      'Classified line rate in 1948 was 12¢ per line; spiritualist notices averaged $84 weekly gross across Auburn Ave advertisers.',
    curatorialNoteId: 'Document Note #48-ADW-01',
    curatorialBody:
      'The juxtaposition above represents the quintessential structural tension documented in Belief & Commerce in the Black Serial Press. Notice how C. A. Scott’s impassioned anti-voodoo editorial on page 6 is placed directly adjacent to classified columns promoting the very amulets, magnetic loadstones, and clairvoyant services denounced in his column. Black newspapers operated without mainstream advertising subsidies, depending upon Mail Order spiritual supply houses from Chicago, Memphis, and Atlanta for up to 22% of classified revenue.',
    chicagoCitation:
      'Scott, C. A. “Mister John Q. Public: What Shall We Do With The Voodoo Doctors and Ads?” Atlanta Daily World, January 27, 1948, p. 6. Microfilm Reel GA-ATLDW-1948, Library of Congress Historic Serials.',
    bibtexCitation: `@article{scott1948johnqpublic,\n  author = {Scott, C. A.},\n  title = {Mister John Q. Public: What Shall We Do With The Voodoo Doctors and Ads?},\n  journal = {Atlanta Daily World},\n  year = {1948},\n  month = {jan},\n  day = {27},\n  pages = {6},\n  note = {Library of Congress Microfilm SN83015483}\n}`,
    marc21Citation:
      '100 1# $a Scott, C. A. 245 10 $a Mister John Q. Public: What Shall We Do With The Voodoo Doctors and Ads? 773 0# $t Atlanta Daily World $d Jan. 27, 1948 $g p. 6 $w (DLC)sn83015483',
    ocrTranscript:
      '[OCR CONFIDENCE 94.2% — DUAL VERIFIED] MISTER JOHN Q. PUBLIC: WHAT SHALL WE DO WITH THE VOODOO DOCTORS AND ADS? By C. A. Scott. It is high time that intelligent, forward-looking citizens of Atlanta take stock of an evil which continues to sap both the material livelihood and the moral integrity of our commonwealth... [COL 5 CLASSIFIEDS]: LUCKY KONGO RABBIT FOOT, Box 842 Memphis; MADAM SARAH, 482 Hunter St NW; GENUINE LOADSTONE, $2.50 Postpaid.',
    legalDocketNote:
      'Municipal Police Liaison Record (Jan 1948): Preceded the Fulton County Recorder’s Court sweeps of Jan 21–Apr 20, 1948 following the death of Alma Clark. Classified censorship board enacted Feb 14, 1948.',
  },
  {
    id: 'sav-1886',
    paperKey: 'savannah',
    paperName: 'Savannah Tribune',
    datePage: 'May 15, 1886 • Page 4',
    category: 'ads',
    title: '“Queen of the Stars: Clairvoyant & Astrological Reader of Yamacraw”',
    excerpt:
      'Verbatim extract: “Guarantees to bring back runaway sweethearts, locate buried Lowcountry coastal treasure, and break the power of adverse roots buried near doorsteps. Fee 25 cents. Satisfaction assured or money refunded.”',
    badgeIcon: 'verified',
    badgeText: 'High-Fidelity Scan (400 DPI)',
    frameCode: 'Frame: GA-SAV-1886-05-15-P04',
    microfilmPos: 'Microfilm Pos. 018.4m',
    exposureSpec: 'Exp: 1/35 sec • F/8 • Rag Paper Master',
    mastheadTagline: 'Devoted to the Advancement of the Colored People of Georgia',
    mastheadTitle: 'The Savannah Tribune',
    volIssue: 'Vol. XI, No. 22',
    dateline: 'Savannah, Georgia, Saturday, May 15, 1886',
    pricePage: 'Price: 5 Cents / Page Four',
    leadBadge: 'Classified & Editorial Contrast',
    leadHeadline: 'Progress of Our Schools & The Yamacraw Diviners',
    byline: 'John H. Deveaux, Editor & Publisher',
    dropCap: 'W',
    leadParagraph1:
      'E REJOICE to observe the crowded attendance at West Broad Street School this spring term. Education remains the chief cornerstone whereby the colored youth of Chatham County shall rise above the lingering shadows of bondage and superstition.',
    scholarlyNoteTitle: 'Spatial Contiguity on Page Four',
    scholarlyNoteBody:
      '“On the identical broadsheet sheet celebrating normal school instruction and Baptist Sunday School picnics, column 4 carried display woodcuts for the Queen of the Stars and Madame A. A. Smith at 60 Price Street.”',
    scholarlyNoteCite: '— Archival Collation Note #ST-1886-04',
    leadParagraph2:
      'Yet certain itinerant persons along the Yamacraw wharves continue to persuade our seamstresses and dockworkers that silver coins wrapped in red flannel can ward off the sheriff or draw winning policy numbers.',
    leadParagraph3:
      'While this journal accepts lawful commercial notices to sustain its pressroom, we urge our subscribers to invest their quarter-dollars in building-and-loan shares rather than astromancy.',
    coordinates: 'Coordinates: X:190 Y:440 (Col. 1–4)',
    lccn: 'Library of Congress SN84025811',
    corroboration: 'Facsimile Corroboration: Georgia Historical Society / Digital Library of Georgia',
    classifiedTitle: 'Special Notices',
    classifiedDate: 'Savannah Directory (May 1886)',
    classifiedAds: [
      {
        title: '★ QUEEN OF THE STARS ★',
        subtitle: 'Clairvoyant & Astrological Reader',
        body: 'Guarantees to bring back runaway sweethearts, locate buried Lowcountry coastal treasure, and break adverse roots buried near doorsteps.',
        footer: 'No. 60 Price Street • Fee 25 Cents',
        highlighted: true,
      },
      {
        title: 'MADAME A. A. SMITH',
        subtitle: 'Gift Directly From The Almighty',
        body: 'Reveals past, present, and future without asking a single word. Lucky policy numbers disclosed within three suns.',
        footer: 'Hours 9 AM to 9 PM • Sundays Included',
      },
    ],
    ledgerNote:
      '1886 weekly notice rate was $1.25 per square; paid in cash at the St. Julian Street press office.',
    curatorialNoteId: 'Document Note #86-SAV-04',
    curatorialBody:
      'One of the earliest surviving Reconstruction-era advertisements demonstrating how folk diviners adopted Protestant devotional vocabulary (“a gift directly from the Almighty”) to neutralize clerical hostility while sharing newsprint space with AME church assemblies.',
    chicagoCitation:
      'Deveaux, John H. “Progress of Our Schools” & “Queen of the Stars” [Classified]. Savannah Tribune, May 15, 1886, p. 4. LOC SN84025811.',
    bibtexCitation: `@article{savannah1886queen,\n  title = {Queen of the Stars: Clairvoyant and Astrological Reader},\n  journal = {The Savannah Tribune},\n  year = {1886},\n  month = {may},\n  day = {15},\n  pages = {4},\n  note = {LCCN sn84025811}\n}`,
    marc21Citation:
      '245 00 $a Queen of the Stars: Clairvoyant & Astrological Reader. 773 0# $t The Savannah Tribune $d May 15, 1886 $g p. 4 $w (DLC)sn84025811',
    ocrTranscript:
      '[IMAGE VERIFIED] QUEEN OF THE STARS: Clairvoyant and Astrological Reader of Yamacraw. Guarantees to bring back runaway sweethearts, locate buried Lowcountry coastal treasure, and break the power of adverse roots buried near doorsteps. Fee 25 cents. No. 60 Price Street.',
    legalDocketNote:
      'No municipal indictment recorded in 1886; Savannah city fortune-telling ordinance enforcement began intermittently after 1894.',
  },
  {
    id: 'adw-1948-clark',
    paperKey: 'adw',
    paperName: 'Atlanta Daily World',
    datePage: 'February 11, 1948 • Page 1',
    category: '1948',
    title: 'Court Docket: The Trial of ‘Dr.’ James Ford & The Uremic Poisoning Verdict',
    excerpt:
      'Verbatim excerpt: “Municipal Judge Callaway sentenced self-styled healer James Ford to 90 days on the public works after testimony revealed widow Alma Clark surrendered $85 for powdered grave dust and alum-steeped elderberry water while her daughter died of untreated nephritis.”',
    badgeIcon: 'gavel',
    badgeText: 'Municipal Court Docket 442-B',
    frameCode: 'Frame: GA-ATLDW-1948-02-11-P01',
    microfilmPos: 'Microfilm Pos. 148.2m',
    exposureSpec: 'Exp: 1/40 sec • F/8 • Front Page Banner',
    mastheadTagline: 'America’s Only Negro Daily Newspaper',
    mastheadTitle: 'Atlanta Daily World',
    volIssue: 'Vol. 20, No. 145',
    dateline: 'Atlanta, Georgia, Wednesday, February 11, 1948',
    pricePage: 'Price: 5 Cents / Page One',
    leadBadge: 'Front Page Court Crusade',
    leadHeadline: '“DR.” JAMES FORD DRAWS $1,000 FINE & 90 DAYS IN CLARK DEATH PROBE',
    byline: 'By Marion E. Jackson, Staff Court Reporter',
    dropCap: 'S',
    leadParagraph1:
      'PECTATORS PACKED the Fulton County Recorder’s Court yesterday morning as detectives dumped an array of red flannel mojo sacks, dried High John the Conqueror roots, and amber glass bottles onto Judge A. W. Callaway’s bench during the arraignment of “Dr.” James Ford.',
    scholarlyNoteTitle: 'Physical Evidence & Forensic Testimony',
    scholarlyNoteBody:
      '“Laborer Eddie Varner testified he paid $10 for ‘goofer dust’ to ease joint swelling, while the family of thirty-nine-year-old Alma Clark recounted how insulin therapy had been abandoned for ritual mineral baths.”',
    scholarlyNoteCite: '— Fulton County Recorder Docket #48-C-9912',
    leadParagraph2:
      'When Superior Court later imposed a $1,000 fine on April 20, an impeccably dressed elderly church patroness stepped to the clerk’s window, peeled ten crisp $100 bills from a thick roll, and drove Ford away in a black Packard sedan.',
    leadParagraph3:
      'Judge Callaway declared from the bench that unlicensed medical dabblers preying upon diabetic and tubercular sufferers would face maximum statutory confinement.',
    coordinates: 'Coordinates: X:110 Y:215 (Col. 1–5)',
    lccn: 'Library of Congress SN83015483',
    corroboration: 'Facsimile Corroboration: Fulton County Superior Court Archive',
    classifiedTitle: 'Docket Exhibits',
    classifiedDate: 'Case #48-C-9912 (Feb 1948)',
    classifiedAds: [
      {
        title: 'EXHIBIT A — RED FLANNEL BAG',
        body: 'Containing graveyard earth, pulverized sulfur, and magnetic filings. Sold for $10.00 to witness Eddie Varner on Decatur Street.',
        footer: 'CONFISCATED BY ATLANTA P.D.',
        highlighted: true,
      },
      {
        title: 'EXHIBIT B — TURPENTINE ELIXIR',
        body: 'Amber bottle labeled “Sacred Jordan Cleansing Draught.” Administered to Alma Clark prior to fatal uremic collapse.',
        footer: 'CORONER INQUEST #1948-44',
      },
    ],
    ledgerNote:
      'Over 120 reader letters flooded C. A. Scott’s desk during the 16-part series, creating the “Atlanta Speaks” forum.',
    curatorialNoteId: 'Document Note #48-ADW-11',
    curatorialBody:
      'This 16-article investigative campaign marks the decisive institutional break in Southern Black print culture, uniting investigative court reporting with public health advocacy and reader-mandated advertising reform.',
    chicagoCitation:
      'Jackson, Marion E. “Dr. James Ford Draws $1,000 Fine in Clark Death Probe.” Atlanta Daily World, February 11, 1948, p. 1.',
    bibtexCitation: `@article{jackson1948ford,\n  author = {Jackson, Marion E.},\n  title = {Dr. James Ford Draws Fine in Clark Death Probe},\n  journal = {Atlanta Daily World},\n  year = {1948},\n  month = {feb},\n  day = {11},\n  pages = {1}\n}`,
    marc21Citation:
      '100 1# $a Jackson, Marion E. 245 10 $a Dr. James Ford Draws Fine in Clark Death Probe. 773 0# $t Atlanta Daily World $d Feb. 11, 1948 $g p. 1',
    ocrTranscript:
      '[COURT DOCKET VERIFIED] Judge Callaway sentenced James Ford after testimony revealed Alma Clark paid $85 for ritual treatments while untreated uremic poisoning progressed. An unnamed patroness paid the $1,000 fine in $100 bills.',
    legalDocketNote:
      'Fulton County Recorder’s Court Docket #48-C-9912; companion prosecution of “Bishop” E. D. Crockett argued religious liberty protections.',
  },
  {
    id: 'planet-1927',
    paperKey: 'richmond',
    paperName: 'Richmond Planet',
    datePage: 'October 22, 1927 • Page 3',
    category: 'seance',
    title: 'The Pulpit vs. The Medium: Rev. Morris Attacks Sister Josephine Becton',
    excerpt:
      'Editor John Mitchell Jr. reports on a fierce sermon confrontation at Fifth Street Baptist Church: Rev. Charles S. Morris condemned trumpet séances and spirit slates as “spiritualist buncombe,” while hundreds rallied outside claiming deceased relatives spoke through Becton’s cabinet.',
    badgeIcon: 'record_voice_over',
    badgeText: 'Ministerial Transcript',
    frameCode: 'Frame: VA-RCH-1927-10-22-P03',
    microfilmPos: 'Microfilm Pos. 089.1m',
    exposureSpec: 'Exp: 1/40 sec • F/8 • Library of Virginia',
    mastheadTagline: 'Founded by John Mitchell Jr. — Fearless Champion of Equal Rights',
    mastheadTitle: 'The Richmond Planet',
    volIssue: 'Vol. XLIV, No. 48',
    dateline: 'Richmond, Virginia, Saturday, October 22, 1927',
    pricePage: 'Price: 5 Cents / Page Three',
    leadBadge: 'Theological Controversy',
    leadHeadline: 'NECROMANCY OR SCIENTIFIC SPIRITUALISM? FIFTH STREET IN UPROAR',
    byline: 'John Mitchell Jr., Special Investigative Interview',
    dropCap: 'N',
    leadParagraph1:
      'EVER SINCE Rev. Charles S. Morris ascended the pulpit of Fifth Street Baptist Church on Sunday last has Jackson Ward witnessed so fierce a theological tempest. Morris did not deny that Sister Josephine Becton—known in Harlem as “Madame Bufford”—conversed with disembodied voices; rather, he charged her séances summoned Levitical familiars.',
    scholarlyNoteTitle: 'Becton’s Biblical & Scientific Defense',
    scholarlyNoteBody:
      '“Appealing to Huldah the Prophetess (2 Kings 22) and Sir Arthur Conan Doyle’s Christian Spiritualism, Sister Becton insisted her caul-born discernment brought sacred consolation to mothers mourning sons lost in the Great War.”',
    scholarlyNoteCite: '— Richmond Planet Interview, Feb 4, 1928',
    leadParagraph2:
      'During our five-column visit to Leigh Street, this editor observed neither deception nor disorderly conduct, but earnest scripture reading and bereaved widows seeking assurance beyond the veil.',
    leadParagraph3:
      'Where Baptist orthodoxy drew a rigid boundary between unpaid prophetic vision and seventy-five-cent parlor sittings, Becton asked why Samuel the Seer was permitted a silver piece while Black mothers were denied comfort.',
    coordinates: 'Coordinates: X:250 Y:610 (Col. 1–6)',
    lccn: 'Library of Congress SN84025841',
    corroboration: 'Facsimile Corroboration: Library of Virginia / Chronicling America NDNP',
    classifiedTitle: 'Pulpit & Parlor Notices',
    classifiedDate: 'Jackson Ward (Oct 1927)',
    classifiedAds: [
      {
        title: 'ALLEN MEMORIAL SPIRITUALIST',
        subtitle: 'Sister Josephine Becton, Pastor',
        body: 'Divine messages and scientific spirit communion every Wednesday & Sunday eve. Consolation for the bereaved.',
        footer: '75¢ Circle Admission • Leigh Street',
        highlighted: true,
      },
      {
        title: 'FIFTH STREET BAPTIST',
        subtitle: 'Rev. Charles S. Morris, D.D.',
        body: 'Special sermon series: “Deuteronomy 18 and the Peril of Familiar Spirits.” All young converts urged to attend.',
        footer: 'Sunday 11 AM & 8 PM • Free Offering',
      },
    ],
    ledgerNote:
      'Mitchell’s sympathetic interview boosted Planet street sales across Norfolk and Richmond by an estimated 1,400 copies.',
    curatorialNoteId: 'Document Note #27-RCH-03',
    curatorialBody:
      'The 1927–1928 Richmond conflict demonstrates that Black editors did not speak with a single rationalist voice. John Mitchell Jr. openly challenged Baptist clerical hegemony by framing Black Spiritualist women as legitimate heirs to transatlantic psychic research.',
    chicagoCitation:
      'Mitchell, John, Jr. “Necromancy or Scientific Spiritualism? Fifth Street in Uproar.” Richmond Planet, October 22, 1927, p. 3.',
    bibtexCitation: `@article{mitchell1927becton,\n  author = {Mitchell, John, Jr.},\n  title = {Necromancy or Scientific Spiritualism?},\n  journal = {The Richmond Planet},\n  year = {1927},\n  month = {oct},\n  day = {22},\n  pages = {3}\n}`,
    marc21Citation:
      '100 1# $a Mitchell, John, Jr. 245 10 $a Necromancy or Scientific Spiritualism? 773 0# $t The Richmond Planet $d Oct. 22, 1927 $g p. 3 $w (DLC)sn84025841',
    ocrTranscript:
      '[OCR VERIFIED] Rev. Charles S. Morris condemned trumpet seances at Fifth Street Baptist as necromancy under Deuteronomy 18. Sister Josephine Becton defended her ordained ministry citing 2 Kings 22 and Christian Spiritualism.',
    legalDocketNote:
      'Baptist Ministers’ Conference of Richmond passed a resolution barring Spiritualist mediums from fraternal pulpit exchange, Dec 1927.',
  },
  {
    id: 'palmetto-1940',
    paperKey: 'palmetto',
    paperName: 'Palmetto Leader',
    datePage: 'August 17, 1940 • Page 2',
    category: 'medicine',
    title: 'Nurse Blanch Sowell’s Field Monograph: Lowcountry Root Healers & The Sanitarium',
    excerpt:
      'Public health nurse Blanch Sowell reports to the State Health Commission on Gullah Sea Island communities: how families routinely combined patent cod liver oil, Spanish moss steeped tea, and visits to the Beaufort conjure doctor before accepting chest X-rays.',
    badgeIcon: 'local_hospital',
    badgeText: 'Field Health Dispatch',
    frameCode: 'Frame: SC-PLM-1940-08-17-P02',
    microfilmPos: 'Microfilm Pos. 064.8m',
    exposureSpec: 'Exp: 1/30 sec • F/8 • South Caroliniana Lib.',
    mastheadTagline: 'Independent Weekly Voice of South Carolina’s Negro Citizens',
    mastheadTitle: 'The Palmetto Leader',
    volIssue: 'Vol. XV, No. 34',
    dateline: 'Columbia, South Carolina, Saturday, August 17, 1940',
    pricePage: 'Price: 5 Cents / Page Two',
    leadBadge: 'Public Health Dispatch',
    leadHeadline: 'CONSUMPTION, SEGREGATED WARDS, AND THE BEAUFORT ROOT DOCTOR',
    byline: 'Field Report by Nurse Blanch Sowell, R.N.',
    dropCap: 'T',
    leadParagraph1:
      'HROUGH THE PINEY FLATLANDS of Beaufort and Marion Counties, our tuberculosis mobile unit confronts a barrier deeper than ignorance: an abiding terror of the segregated State Park basement wards, where patients fear dying behind locked doors far from kin.',
    scholarlyNoteTitle: 'Why Folk Medicine Endured Under Jim Crow',
    scholarlyNoteBody:
      '“As Gammon Seminary essayist Terry J. Hurley later corroborated in 1941, even educated municipal social workers privately consulted root healers when state clinics offered humiliation rather than care.”',
    scholarlyNoteCite: '— Palmetto Leader / Hurley Series (1941)',
    leadParagraph2:
      'When consumption fever strikes a household, elders first brew Spanish moss tea, tie an asafetida pouch at the throat, and summon the local root doctor three days before permitting the visiting nurse near the porch.',
    leadParagraph3:
      'Only by commissioning Black district nurses and expanding dignified sanatorium beds can clinical medicine earn the trust now held exclusively by kinship healers.',
    coordinates: 'Coordinates: X:310 Y:520 (Col. 2–5)',
    lccn: 'Library of Congress SN85038487',
    corroboration: 'Facsimile Corroboration: South Caroliniana Library, Univ. of South Carolina',
    classifiedTitle: 'Health & Remedies',
    classifiedDate: 'Columbia & Lowcountry (1940)',
    classifiedAds: [
      {
        title: 'STATE TB MOBILE CLINIC',
        subtitle: 'Free Chest Examination',
        body: 'Visiting Beaufort & St. Helena Island Tuesday–Thursday. Confidential consultation with Nurse Blanch Sowell.',
        footer: 'S.C. NEGRO HEALTH ALLIANCE',
        highlighted: true,
      },
      {
        title: 'SWAMP ROOT & SNAKEROOT TONIC',
        body: 'Compounded from pure Georgia botanicals for chills, night sweats, and sluggish blood. Sold at all country stores.',
        footer: '50¢ Bottle • Columbia Drug Co.',
      },
    ],
    ledgerNote:
      'Followed in Feb–Mar 1941 by Terry J. Hurley’s prize essay “Belief in Voodoo Impedes TB Work.”',
    curatorialNoteId: 'Document Note #40-PLM-02',
    curatorialBody:
      'Sowell’s dispatches refute simplistic “superstition” narratives: Lowcountry reliance on conjure practitioners was directly shaped by Jim Crow medical apartheid, overcrowded basement wards, and deep distrust of state surveillance.',
    chicagoCitation:
      'Sowell, Blanch. “Consumption, Segregated Wards, and the Beaufort Root Doctor.” The Palmetto Leader (Columbia, SC), August 17, 1940, p. 2.',
    bibtexCitation: `@article{sowell1940tb,\n  author = {Sowell, Blanch},\n  title = {Consumption, Segregated Wards, and the Beaufort Root Doctor},\n  journal = {The Palmetto Leader},\n  year = {1940},\n  month = {aug},\n  day = {17},\n  pages = {2}\n}`,
    marc21Citation:
      '100 1# $a Sowell, Blanch. 245 10 $a Consumption, Segregated Wards, and the Beaufort Root Doctor. 773 0# $t The Palmetto Leader $d Aug. 17, 1940 $g p. 2',
    ocrTranscript:
      '[IMAGE VERIFIED] Nurse Blanch Sowell reports to the State Health Commission on Beaufort and Marion Counties: patients hide sputum cups and consult root doctors rather than enter segregated sanatorium basement wards.',
    legalDocketNote:
      'South Carolina State Board of Health Field Log #SC-TB-412 (1940); companion Gammon Seminary Monograph #40.',
  },
  {
    id: 'carolina-1977',
    paperKey: 'carolina',
    paperName: 'The Carolina Times',
    datePage: 'June 11, 1977 • Op-Ed Page',
    category: '1970s',
    title: 'Dr. Faheem C. Ashanti: “Black Mind Rhythm & Traditional Yoruba Therapeutics”',
    excerpt:
      'Part 4 of an 8-week series by Dr. Ashanti repositioning Lowcountry root medicine, herbal poultices, and dream interpretation not as ignorant superstition, but as resilient African diaspora cognitive frameworks surviving systemic medical apartheid.',
    badgeIcon: 'psychology',
    badgeText: 'Theoretical Reinterpretation',
    frameCode: 'Frame: NC-CAR-1977-06-11-P09',
    microfilmPos: 'Microfilm Pos. 214.0m',
    exposureSpec: 'Exp: 1/60 sec • 600 DPI Master • DigitalNC',
    mastheadTagline: 'The Truth Unbridled — Founded by Louis E. Austin (1927)',
    mastheadTitle: 'The Carolina Times',
    volIssue: 'Vol. L, No. 24',
    dateline: 'Durham, North Carolina, Saturday, June 11, 1977',
    pricePage: 'Price: 20 Cents / Op-Ed Page 9',
    leadBadge: '8-Part Scholarly Series',
    leadHeadline: 'BLACK MIND RHYTHM: RECLAIMING ANCESTRAL THERAPEUTICS FROM COLONIAL STIGMA',
    byline: 'By Dr. Faheem C. Ashanti, North Carolina Central University',
    dropCap: 'F',
    leadParagraph1:
      'OR NEARLY A CENTURY, Southern editors and white anthropologists joined hands to brand our grandmothers’ root bags and dream diagnostics as “voodoo superstition.” That label was never neutral; it was a linguistic weapon designed to sever African Americans from an unbroken West African therapeutic cosmology.',
    scholarlyNoteTitle: 'The 1974–1977 Epistemological Break',
    scholarlyNoteBody:
      '“Following Rev. Philip R. Cousin’s 1974 institutional appraisal of African religious systems, Ashanti’s series marked the complete inversion of broadsheet discourse—from shame to cultural sovereignty.”',
    scholarlyNoteCite: '— Carolina Times DigitalNC Series (1977)',
    leadParagraph2:
      'The conjure bag was never mere superstition: it was a mobile botanical pharmacy and a cipher of psychological sovereignty during centuries when Western clinics treated Black bodies as chattel or experimental subjects.',
    leadParagraph3:
      'To heal the contemporary mind, Black psychology must honor both clinical science and the holistic Yoruba insight that bodily illness cannot be divorced from spiritual and communal disharmony.',
    coordinates: 'Coordinates: X:140 Y:300 (Col. 1–6)',
    lccn: 'DigitalNC UNC-DNC-CT-4100',
    corroboration: 'Facsimile Corroboration: UNC Chapel Hill Rare Book Collection / DigitalNC',
    classifiedTitle: 'Community & Lectures',
    classifiedDate: 'Durham & Triangle (June 1977)',
    classifiedAds: [
      {
        title: 'NCCU SYMPOSIUM ON AFRICAN HEALING',
        subtitle: 'Dr. Faheem C. Ashanti, Keynote',
        body: 'Public lecture on Yoruba herbalism, diaspora mental health, and oral archival recovery. Open to Durham community.',
        footer: 'Friday 7:30 PM • Shepard Library',
        highlighted: true,
      },
      {
        title: 'HAYTI HERITAGE BOOKSHOP',
        body: 'Now stocking Hurston’s Mules and Men, Ashanti’s Black Mind Rhythm reprints, and Pan-African monographs.',
        footer: 'Fayetteville St., Durham, NC',
      },
    ],
    ledgerNote:
      'Part 5 appeared March 26, 1977; the complete 8-part run marks the closing boundary of our 101-year corpus.',
    curatorialNoteId: 'Document Note #77-CAR-09',
    curatorialBody:
      'Ashanti’s 1977 Carolina Times essays complete the century-long arc of the monograph: what the 1893 Savannah Tribune condemned as “heathen nonsense,” the post-Civil Rights Black press reclaimed as an intact diaspora archive of botanical knowledge and psychological resistance.',
    chicagoCitation:
      'Ashanti, Faheem C. “Black Mind Rhythm & Traditional Yoruba Therapeutics (Part 4).” The Carolina Times (Durham, NC), June 11, 1977, p. 9. DigitalNC.',
    bibtexCitation: `@article{ashanti1977blackmind,\n  author = {Ashanti, Faheem C.},\n  title = {Black Mind Rhythm and Traditional Yoruba Therapeutics},\n  journal = {The Carolina Times},\n  year = {1977},\n  month = {jun},\n  day = {11},\n  pages = {9}\n}`,
    marc21Citation:
      '100 1# $a Ashanti, Faheem C. 245 10 $a Black Mind Rhythm & Traditional Yoruba Therapeutics. 773 0# $t The Carolina Times $d June 11, 1977 $g p. 9',
    ocrTranscript:
      '[600 DPI IMAGE VERIFIED] Dr. Faheem C. Ashanti argues that enslaved Africans preserved an integrated West African holistic worldview refusing to sever healing from theology or bodily illness from communal harmony.',
    legalDocketNote:
      'Academic Op-Ed Series (Non-judicial); archived in UNC-DNC-CT-4100 Reels 12–54.',
  },
];

export const COMPARATIVE_MATRIX_ROWS = [
  {
    taxonomy: 'Root Work & Lowcountry Conjure',
    sublabel: 'Botanical therapeutics, charms, graveyard earth',
    denunciation:
      '“Heathen ignorance; degrading our race in the eyes of white neighbors; extortion through fear and poison.”',
    denunciationCite: '— Savannah Tribune Editorial (Sept 1923)',
    selfDefinition:
      'Ancestral botanical knowledge; God-given herbal pharmacology; protection against unchristian malice and environmental curses.',
    economicFootprint: '$1.00 – $25.00 per flannel hand',
    economicDetail: '; mail-order oils; up to $1,000 fine in recorder’s court.',
    accession: 'LOC: GA-SAV-1923-09',
  },
  {
    taxonomy: 'Clairvoyance & Palmistry',
    sublabel: 'Astrological charts, veil-born discernment',
    denunciation:
      '“Commercial fraud preying upon heartbroken women and domestic strife; a parasite on weekly pay envelopes.”',
    denunciationCite: '— Atlanta Daily World (Jan 1948)',
    selfDefinition:
      'The Biblical gift of spiritual discernment (1 Corinthians 12); born with the caul; spiritual counseling for the dispossessed.',
    economicFootprint: '25¢ – 50¢ reading',
    economicDetail: '; $5 – $10 customized astrological horoscopes; 12¢ line classified ads.',
    accession: 'LOC: GA-ATLDW-1948-01',
  },
  {
    taxonomy: 'Spiritual Mediumship & Séances',
    sublabel: 'Trumpet séances, slate writing, spirit voices',
    denunciation:
      '“Demonic ventriloquism; blasphemous mockery of the resurrection; theater masquerading as the Holy Ghost.”',
    denunciationCite: '— Richmond Planet / Rev. Morris (Oct 1927)',
    selfDefinition:
      'Demonstrable communion with departed loved ones; continuation of the apostolic commission through scientific mediumship.',
    economicFootprint: '$1.00 – $3.00 circle admission',
    economicDetail: '; private parlor sittings $10; church building funds.',
    accession: 'LOC: VA-RCH-1927-10',
  },
  {
    taxonomy: 'Divine Healing & Holy Waters',
    sublabel: 'Anointing handkerchiefs, consecrated well water',
    denunciation:
      '“Lethal delay of surgical intervention; responsible for avoidable tuberculosis and uremic deaths among Negro labor.”',
    denunciationCite: '— Palmetto Leader / Public Health (1940)',
    selfDefinition:
      'Miraculous faith healing direct from Jesus Christ; distrust of segregated Jim Crow hospital wards and medical neglect.',
    economicFootprint: '“Free-will love offerings”',
    economicDetail: '; mail-order consecrated oils ($1.50); church revivals.',
    accession: 'LOC: SC-PLM-1940-08',
  },
  {
    taxonomy: 'Diasporic African Psychology',
    sublabel: '1970s Black consciousness & Yoruba revival',
    denunciation:
      '“A romanticized relapse into pre-modern fetishism; unhelpful to black political consolidation in the post-civil rights South.”',
    denunciationCite: '— Moderate NAACP Serial Op-Eds (1976)',
    selfDefinition:
      'Holistic psychosomatic healing, resistance to cultural erasure, valid therapeutic epistemologies rooted in West African cosmology.',
    economicFootprint: 'Academic research grants',
    economicDetail: ', independent Afrocentric book publishing ($3.95 softcover).',
    accession: 'DNC: NC-CAR-1977-06',
  },
];

export const TIMELINE_NODES: TimelineNodeItem[] = [
  {
    id: 'node-1886',
    era: 'reconstruction',
    paper: 'savannah',
    theme: 'commerce',
    year: '1886–1887',
    paperLabel: 'The Savannah Tribune',
    locationLabel: '(Chatham County, Georgia)',
    tagLabel: 'Classified Advertising',
    tagTone: 'tertiary',
    reelRef: 'LOC Reel: 0029-ST',
    title: 'The “Queen & Star Fortune Teller” & Madame A. A. Smith on Price Street',
    summary:
      'Early front-page adjacent classifieds guaranteed lucky policy lottery numbers, reuniting severed domestic ties, and claimed uncanny clairvoyant powers as “a gift directly from the Almighty God”—strikingly positioned directly adjacent to respectable Savannah Baptist church assemblies and fraternal lodge rolls.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBN7Uf3VuA_zXq7FG-88La22tnA0RBIRVQ4a_lK7VDl4ZV-1nlbunG62L25wGD4XLhrwZ7XDjz07wIWWiju1jFExT_tbhkkKlu42PABQqWlOnRyNfYPJILz2jECJJPtT9WxPr8upq-gZgjp-z7Ddy9LjS9eY2JteGzpcfTdg11vQA3gXlY_4_WXkdmi93uPeuU2Ik-wBy6EA1HEAJR85FbyXqc7yYvGwi9P9NHy8xw',
    imageAlt:
      'High-contrast sepia scan of an 1887 Savannah Tribune newsprint column advertising Madame A. A. Smith, Clairvoyant and Palm Reader on Price Street.',
    imageBadge: 'Microfilm #481',
    quote:
      '“MADAME A. A. SMITH, the celebrated clairvoyant of Price St., will tell your past, present and future without asking questions. Can bring back wayward husbands, lift lingering curses, and reveal lucky numbers. Fees modest.”',
    quoteAttribution: 'Oct 23, 1886 • Page 3, Col 4',
    actionLabel: 'Inspect Microfiche',
    keywords: [
      'Price Street',
      'Policy Lottery Numbers',
      'Divine Clairvoyance',
      'Church Page Contiguity',
    ],
    hasImage: true,
    hasOcr: true,
    drawer: {
      paperFull: 'The Savannah Tribune (Savannah, GA)',
      locNumber: 'LCCN sn84025811 / Roll #0029-ST',
      themeFull: 'Commercial Classified Advertising & Spiritual Divination',
      fullTranscript:
        "MADAME A. A. SMITH — The celebrated Queen and Star Clairvoyant, late of Price Street, can be consulted daily at her residence. She can reveal your entire life, reuniting separated husbands and wives, restoring lost affections, and disclosing lucky policy numbers guaranteed to take effect within three suns. Her powers are inherited from ancestral lines and are a direct gift from the Almighty God. All consultations strictly confidential. Office hours: 9 A.M. to 9 P.M. Sundays included.",
      editorialNotes:
        "This advertisement demonstrates the coexistence of folk divination with church notices in early Reconstruction broadsheets. Madame Smith claimed divine sanction ('a gift from the Almighty') to legitimize her practice against accusations of witchcraft or vagrancy. Significantly, this classified ran immediately below announcements for the West Broad Street Baptist Sunday School picnic.",
      imagePrompt:
        'A high-contrast sepia scan of an authentic 1887 Savannah Tribune newsprint column advertising Madame A. A. Smith on Price Street.',
    },
  },
  {
    id: 'node-1893',
    era: 'reconstruction',
    paper: 'savannah',
    theme: 'health',
    year: '1893',
    paperLabel: 'The Savannah Tribune',
    locationLabel: '(Ogeechee River Basin, Georgia)',
    tagLabel: 'Public Health vs. Root Men',
    tagTone: 'tertiary',
    reelRef: 'DigitalNC #ST-1893-V',
    title: 'Scipio’s Columns & The Voodoo Man on the Ogeechee',
    summary:
      'A scathing series of editorial dispatches penned under the pseudonym “Scipio” confronted Chatham County’s educated middle class. Scipio contrasted the slow adoption of university-trained Black physicians with rural coastal reliance on root practitioners who buried dead reptiles and lodestones beneath cabin doorsteps.',
    calloutBox: {
      icon: 'article',
      label: 'Lead Editorial • May 6, 1893',
      text: '“Shall our enlightened citizens permit the serpent-bag and graveyard dirt to eclipse the thermometer and surgical cleanliness? We pride ourselves upon colleges and institutes, yet fifty paces into the tidal marshes of the Ogeechee, our brethren pay silver dollars to an illiterate conjurer to dig up a dried lizard.”',
      meta: 'Author: Pseud. “Scipio” · Page 2, Editorial Broadsheet',
    },
    actionLabel: 'View TEI Transcription',
    hasImage: false,
    hasOcr: true,
    drawer: {
      paperFull: 'The Savannah Tribune (Ogeechee Basin, GA)',
      locNumber: 'LCCN sn84025811 / DigitalNC #ST-1893-V',
      themeFull: 'Public Health vs. Root Medicine Debates',
      fullTranscript:
        "SCIPIO'S DISPATCH: 'Our colored citizenry boasts of its academy graduates and fraternal endowments, yet let an epidemic of swamp ague take hold of the Ogeechee lowlands, and who do they summon? Not Dr. McKane, who spent four arduous years at Meharry Medical College, but an illiterate conjure man from the rice marshes who charges ten silver dollars for a dried bullfrog skin stuffed with graveyard dust and copper tacks! How long shall enlightened Negroes countenance this heathen nonsense?'",
      editorialNotes:
        "Written under the pseudonym 'Scipio', these essays highlighted the class tension between the aspiring urban Black elite and rural coastal folk medicine. Despite Scipio's condemnation, historical records reveal that white physicians frequently refused to enter rural cabins during yellow fever and ague seasons, leaving root doctors as the sole medical responders.",
      imagePrompt:
        'Historical newspaper masthead and broadsheet column from 1893 Savannah Tribune under the banner Observations from Scipio on the Ogeechee Basin.',
    },
  },
  {
    id: 'node-1913',
    era: 'jimcrow',
    paper: 'savannah',
    theme: 'health',
    year: '1913–1915',
    paperLabel: 'Savannah Tribune & S.C. Sea Islands',
    locationLabel: '(Savannah & Beaufort Gazette)',
    tagLabel: 'Public Health Crisis',
    tagTone: 'error',
    reelRef: 'Record: GA-MED-1914',
    title: 'The Tetanus Trials & “The 100 Deaths Charge”',
    summary:
      'Chatham and Beaufort health superintendents leveled an incendiary municipal accusation claiming over 100 preventable infantile lockjaw fatalities were directly caused by unlicensed conjure practitioners treating umbilical cords with soot, cobwebs, and rancid hog lard instead of sterile carbolic dressing.',
    subBlocks: [
      {
        label: 'Municipal Health Report (1914)',
        text: 'Dr. W. F. Brunner charged that coastal midwives operating under folk root oaths refused clinical antiseptic washes, substituting clay poultices and cow-dung infusions, sparking a bitter racial inquiry in the city council.',
      },
      {
        label: 'Tribune Editorial Rebuttal',
        text: 'The Tribune editorial board vigorously disputed white physician claims of racial ignorance while simultaneously calling upon Black fraternal orders to fund district nurses and expel uncertified charlatans.',
        highlightPrimary: true,
      },
    ],
    hasImage: true,
    hasOcr: true,
    drawer: {
      paperFull: 'Savannah Tribune & South Carolina Coast',
      locNumber: 'Chatham Health Board Records / Ref: GA-MED-1914',
      themeFull: 'Public Health vs. Midwifery and Conjure',
      fullTranscript:
        "DR. W. F. BRUNNER'S REPORT: 'I charge before this municipal council that upwards of one hundred infant deaths from infantile lockjaw (tetanus neonatorum) have occurred in this county within twelve months owing directly to old women and conjure practitioners applying soot from woodstoves and spider cobwebs to newly severed umbilical cords. This medieval practice must be criminalized by municipal ordinance.'",
      editorialNotes:
        "The '100 Deaths' charge launched a decade-long crusade against traditional granny midwives and conjure practitioners in coastal Georgia and South Carolina. Black community leaders defended midwives from blanket criminalization while organizing red-cross certified rural nursing brigades to provide sterile clamps and carbolic solution.",
      imagePrompt:
        'Archival public health dossier from 1914 with official municipal rubber stamp and mortality statistics from Savannah, Georgia.',
    },
  },
  {
    id: 'node-1923',
    era: 'jimcrow',
    paper: 'palmetto',
    theme: 'commerce',
    year: '1923–1926',
    paperLabel: 'The Palmetto Leader & Savannah Tribune',
    locationLabel: '(Columbia, S.C.)',
    tagLabel: 'Commercial Hypocrisy',
    tagTone: 'secondary',
    reelRef: 'PL-MICRO-VOL2',
    title: 'The Banned Ads Paradox: Editorial Purity vs. 23 Madame Sarah Placements',
    summary:
      'In July 1923, the managing editor issued a sanctimonious front-page proclamation banning all fraudulent voodoo rings, lucky lodestones, and mail-order oil advertisements. Yet an archival corpus review reveals that over the subsequent 18 months, 23 issues carried prominent two-column notices for “Madame Sarah, Gifted Palmist of Beaufort.”',
    calloutBox: {
      icon: 'account_balance_wallet',
      label: 'Classified Revenue vs Moral Crusade',
      text: 'Estimated ad revenue was $14.50 per run—sufficient to purchase three 500-lb newsprint rolls during lean winter circulation.',
    },
    actionLabel: 'Compare Microform Runs',
    hasImage: true,
    hasOcr: true,
    drawer: {
      paperFull: 'The Palmetto Leader & Savannah Tribune (Columbia, SC)',
      locNumber: 'LCCN sn85038487 / Microform Vol II',
      themeFull: 'Commercial Hypocrisy & Circulation Economics',
      fullTranscript:
        "PALMETTO LEADER EDITORIAL (JULY 14, 1923): 'Henceforth, this publication shall refuse all advertising matter concerning occult charm rings, lucky incense, graveyard oil, or fortune-telling mediums. We exist to uplift our people in Christian rectitude.'\n\n[SUBSEQUENT AUDIT FINDING]: Across the following 23 issues, two-column advertisements for 'Madame Sarah, Famous Beaufort Palmist & Spiritual Guide' ran on pages 4 and 6, guaranteeing to solve domestic heartbreak and reveal winning numbers.",
      editorialNotes:
        'Economic audits of the Palmetto Leader reveal why the editorial ban failed: classified advertising from spiritual practitioners provided reliable, weekly cash-in-advance payments during post-WWI agricultural recessions when cotton prices collapsed.',
      imagePrompt:
        'Vintage 1923 newspaper page contrasting an earnest editorial sermon against occult superstitions with a display ad for Madame Sarah.',
    },
  },
  {
    id: 'node-1927',
    era: 'jimcrow',
    paper: 'richmond',
    theme: 'pulpit',
    year: '1927–1928',
    paperLabel: 'The Richmond Planet',
    locationLabel: '(Richmond, Virginia)',
    tagLabel: 'Pulpit vs. Mediumship',
    tagTone: 'tertiary',
    reelRef: 'VA-RP-2810',
    title: 'The Battle of Fifth Street Baptist: Morris vs. Becton',
    summary:
      'Rev. Charles S. Morris unleashed a pulpit thunderclap denouncing Sister Josephine Becton’s 75-cent spirit séances on Leigh Street as demonic necromancy. Crusading editor John Mitchell Jr. conducted an exclusive five-column investigative interview defending Becton as a legitimate practitioner of “scientific African spiritualism.”',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBzkubBolFC18RLA5aKED2BkxIQ6A4BS02vSkS5ld94X_STFyFfhVwk854WDkFVAZqvmEhORVYHquNqBfB_bLn2c9Je1mB9UsS1n-RJbLw_4Rpt87o8JeOOBtYOObfCZlY4VKSaT_XehNpNgyDZgAfF57xZW3gz3_bktplPEe1lz4OPUJ8ADQQrcR4GemcLQcsrt8RB9OPDW7kIl-_AIGidfXw8LyB-dBLvrxC9N0I',
    imageAlt:
      'Grainy newsprint portrait of Sister Josephine Becton flanked by 1927 Richmond Planet headline.',
    quote:
      '“If the Christian church claims communication with the Holy Ghost, by what canon of logic do our reverend doctors consign a woman of our own race to prison merely because she hears the whispers of our departed ancestors?”',
    quoteAttribution: 'John Mitchell Jr. Editorial Dispatch',
    actionLabel: 'Read Mitchell’s Planet Column',
    hasImage: true,
    hasOcr: true,
    drawer: {
      paperFull: 'The Richmond Planet (Richmond, VA)',
      locNumber: 'LCCN sn84025841 / Roll #2810',
      themeFull: 'Pulpit vs. Mediumship',
      fullTranscript:
        "REV. CHARLES S. MORRIS: 'Sister Josephine Becton is dragging the souls of our young people into the pits of eternal torment! She charges seventy-five cents to hear tin trumpets rattle in dark parlors on Leigh Street and calls it the Holy Spirit!'\n\nJOHN MITCHELL JR. (EDITOR, RICHMOND PLANET): 'We visited Sister Becton's parlor. We observed neither alcohol nor witchcraft, but quiet prayer, ancestral veneration, and scientific trance mediumship. The church has no monopoly on communion with the departed.'",
      editorialNotes:
        "John Mitchell Jr.'s willingness to defend spiritualist mediums against dominant Baptist orthodoxy demonstrated the Richmond Planet's independent investigative tradition and the growing popularity of Spiritualist churches among urban migrants.",
      imagePrompt:
        'Wood engraving illustration and grainy newsprint portrait of Sister Josephine Becton holding a spirit trumpet beside 1927 Richmond Planet headline.',
    },
  },
  {
    id: 'node-1940',
    era: 'depression',
    paper: 'palmetto',
    theme: 'health',
    year: '1940–1941',
    paperLabel: 'The Palmetto Leader & Gammon Seminary',
    locationLabel: '(Atlanta, GA & Columbia, SC)',
    tagLabel: 'Tuberculosis & Folklore',
    tagTone: 'tertiary',
    reelRef: 'GAMMON-40-TH',
    title: 'Blanch Sowell’s Field Diary & The Gammon TB Monograph',
    summary:
      'South Carolina State TB Public Health Nurse Blanch Sowell filed field dispatches revealing that rural patients diagnosed with consumption were surreptitiously drinking silver-coin decoctions and burying beef hearts under moonlit pines rather than entering segregated sanatorium wards. The crisis culminated in Terry Hurley’s seminal seminary prize thesis, “Belief in Voodoo Impedes TB Work.”',
    calloutBox: {
      icon: 'medical_services',
      label: 'Archival Finding: Case Docket #SC-TB-412',
      text: 'Nurse Sowell observed: “In Marion and Horry counties, the root doctor visits three days before the visiting physician. The patient hides the sputa cups, convinced that white doctors collect bodily humors for state laboratories.”',
    },
    hasImage: false,
    hasOcr: true,
    drawer: {
      paperFull: 'The Palmetto Leader & Savannah Tribune',
      locNumber: 'Gammon Theological Seminary Prize Essay Series #40',
      themeFull: 'Tuberculosis, Stigma, and Folk Remedies',
      fullTranscript:
        "FIELD LOG OF NURSE BLANCH SOWELL: 'In Marion County, the families hide consumption symptoms because diagnosis means being sent away to the state sanatorium where colored patients receive inferior quarters. Instead, they seek 'Doc' Moseley, who prescribes wearing a nutmeg on a red string and drinking boiled silver coins. By the time I locate the patient, cavitary tuberculosis has progressed beyond therapeutic intervention.'",
      editorialNotes:
        'The paper highlights how Jim Crow medical segregation directly fostered reliance on conjure: segregated sanatoriums had fewer beds, poorer nutrition, and high mortality rates, making folk healers a rational, community-grounded alternative in the eyes of afflicted families.',
      imagePrompt:
        'Archival photographs of public health nurse Blanch Sowell near a rural clinic car in 1940 South Carolina paired with typed Gammon Seminary pages.',
    },
  },
  {
    id: 'node-1948',
    era: 'depression',
    paper: 'atlanta',
    theme: 'court',
    year: '1948',
    paperLabel: 'Atlanta Daily World',
    locationLabel: '(Fulton County Police Recorder)',
    tagLabel: '16-Part Front Page Campaign',
    tagTone: 'error',
    reelRef: 'ADW-48-CRIM-16',
    title: 'The Alma Clark Malpractice Trials & C.A. Scott’s “Atlanta Speaks” Forum',
    summary:
      'A watershed 16-entry investigative series erupted following the agonizing death of Alma Clark from uremic poisoning after “Dr.” James Ford and Bishop Crockett administered turpentine enemas and charged $350 for astrological banishments. When Ford paid his staggering $1,000 cash fine using crisp hundred-dollar bills peeled from a roll in the courtroom, publisher C.A. Scott penned the landmark “Mister John Q. Public” editorial.',
    calloutBox: {
      icon: 'gavel',
      label: 'Front Page Headline Reproduction • July 18, 1948 ($1,000 Fine Paid in Cash)',
      text: '“Must the Negro press continue to publish notices of so-called ‘Professors’ and ‘Bishops’ whose only temple is ignorance and whose sacrament is commercial murder? We call upon our readers to answer in this forum.”',
      meta: 'Judge Luke Arnold, Fulton County Criminal Court',
    },
    actionLabel: 'Examine All 16 Docket Articles',
    hasImage: true,
    hasOcr: true,
    drawer: {
      paperFull: 'Atlanta Daily World (Fulton County, GA)',
      locNumber: 'LCCN sn83045610 / Case #48-CRIM-16',
      themeFull: 'Criminal Courts & The Classified Revenue Crisis',
      fullTranscript:
        "POLICE RECORDER REPORT: Alma Clark, aged 34, died of uremic poisoning after 'Dr.' James Ford and Bishop Crockett administered turpentine enemas and charged $350 for astrological charms to remove a 'graveyard spell.' When Judge Luke Arnold sentenced Ford to a $1,000 fine, Ford casually produced ten one-hundred dollar bills from his trousers pocket.\n\nC.A. SCOTT'S FRONT-PAGE EDITORIAL: 'Mister John Q. Public: Can the Atlanta Daily World justify collecting advertising revenue from these voodoo vultures while our daughters die of neglected disease? Tell us your verdict.'",
      editorialNotes:
        'This monumental 16-part front-page campaign marked the definitive institutional turning point in the southern Black press. Readers voted overwhelmingly in letters to ban root doctor advertisements, leading to a permanent purge of clairvoyant classifieds in the Atlanta Daily World.',
      imagePrompt:
        'Microform facsimile of an authentic 1948 Atlanta Daily World front page with bold banner headline FAKIR GIVEN $1000 FINE IN WOMAN DEATH.',
    },
  },
  {
    id: 'node-1957',
    era: 'civilrights',
    paper: 'carolina',
    theme: 'pulpit',
    year: '1957',
    paperLabel: 'The Carolina Times',
    locationLabel: '(Durham, North Carolina)',
    tagLabel: 'Pulpit Column',
    tagTone: 'tertiary',
    reelRef: 'CT-NC-1957-H',
    title: 'H. Albert Smith’s “Life Is Like That” Crusade: Purging the Religious Racketeers',
    summary:
      'Syndicated minister-columnist H. Albert Smith launched a crusade against “sanctified mail-order racketeers” selling consecrated prayer cloths, holy sand from the River Jordan, and brass mojo bags to elderly domestic workers across Piedmont factory towns.',
    calloutBox: {
      icon: 'mail',
      label: 'The Postal Fraud Inspection of 1957',
      text: 'Smith coordinated with the U.S. Post Office Inspector in Raleigh, leading to the indictment of three mail-order enterprises that processed over $60,000 annually in bogus blessed artifacts.',
    },
    hasImage: false,
    hasOcr: true,
    drawer: {
      paperFull: 'The Carolina Times (Durham, NC)',
      locNumber: 'LCCN sn83045120 / CT-NC-1957-H',
      themeFull: 'Religious Racketeers & Postal Fraud',
      fullTranscript:
        "REV. H. ALBERT SMITH: 'Our people are being bled white by holy wolves dressed in sheepskins. They advertise 'consecrated prayer cloths guaranteed to heal cancer' and 'miracle blessing sand' for five dollars a pouch. They operate out of post office boxes in Chicago, Atlanta, and Durham. These are not ministers; they are religious racketeers preying upon poor tobacco workers and domestics!'",
      editorialNotes:
        "Rev. Smith's campaign signaled an era where mail-order folk magic collided with federal postal inspectors. His articles prompted postal fraud investigations that shut down major interstate distributors of manufactured lucky goods.",
      imagePrompt:
        "1957 Carolina Times newspaper clipping of Rev. H. Albert Smith's syndicated column 'Life Is Like That' with postal fraud warning.",
    },
  },
  {
    id: 'node-1974',
    era: 'civilrights',
    paper: 'carolina',
    theme: 'cosmology',
    year: '1974–1977',
    paperLabel: 'The Carolina Times & The Carolinian',
    locationLabel: '(Raleigh & Durham, NC)',
    tagLabel: 'Epistemological Shift',
    tagTone: 'primary',
    reelRef: 'NC-CAR-77-EPI',
    title: 'From Superstition to Cosmology: Rev. Cousin & Dr. Faheem Ashanti',
    summary:
      'A profound epistemological revolution marked the final decade of the century-long archive. AME Bishop Philip Cousin published an open pastoral thesis reframing traditional folk healing as legitimate ancestral cosmology rather than pagan ignorance. Simultaneously, clinical psychologist Dr. Faheem Ashanti launched his 8-part “Black Mind Rhythm” column articulating root medicine as West African psycho-spiritual resistance.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAoSb9HYcw5BxVdvtzku0crhdSwrDWvXhJeQW3TFUHCZlprQrBhl9WmcQ2BNal1AGZhknF7f4lXLQaONbLnb38DorvjEEWXLat7Oqg6UacjmXZoh_3AfvFcN5KTeA3hONkFaJc3gBr9aRBfyU_kAje62Mm55V74dcFE-JP0P24FPoh1QAnL3PYwQLm3sJg-3XznUfLMoYsRE65B2-b1HEn46M4EcDpN1nSAoMhQmRI',
    imageAlt:
      '1976 black-and-white photograph of Dr. Faheem Ashanti lecturing at a North Carolina university lectern with an African diasporic botanical chalkboard.',
    quote:
      '“The conjure bag was not superstition; it was a mobile herbal pharmacy and a cipher of psychological sovereignty when western medicine treated Black bodies as chattel and clinical test subjects.”',
    quoteAttribution: '“Black Mind Rhythm” Part IV • Sept 1976',
    actionLabel: 'Examine Series Concordance',
    hasImage: true,
    hasOcr: true,
    drawer: {
      paperFull: 'The Carolina Times & The Carolinian (NC)',
      locNumber: 'LCCN sn84025841 / NC-CAR-77-EPI',
      themeFull: 'Epistemological Revaluation & Black Psychology',
      fullTranscript:
        "DR. FAHEEM ASHANTI: 'The African diaspora retained in its root doctors and herb women a sophisticated psycho-spiritual technology. When colonial medicine declared the slave subhuman and psychiatry classified rebellion as 'drapetomania,' the conjure person reminded the sufferer of an older, uncolonized metaphysical cosmos. We must cease calling our ancestral wisdom 'voodoo superstition' and recognize it as psychological resistance.'",
      editorialNotes:
        'This final era in the timeline reflects the emergence of Black Studies and African Diasporic scholarship. Root work was no longer framed as criminal charlatanism or embarrassing backwardness, but as a vital archive of resistance and botanical knowledge.',
      imagePrompt:
        'Black and white photographic print from 1976 showing Dr. Faheem Ashanti lecturing at a North Carolina university lectern.',
    },
  },
];

export const REPOSITORY_MAP_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCG2XjJIhZOcJ7qP3DRHFLzSStBknCHjZHhfB1cfAoKs9LJVAsHygoWLPq2jcolo2dLvEr1HuR86L9hNTaN1Ern8AaLUkbmAQ7Dx9Vew2luxJA_5kc1h1ERRmuQiMak-Ae86MDwrOGyyfuQsT0LwsmBmlzxfypeO7sto4FiRD6RkxUUPcenLblNf1CIdmwJNH8AUVhBLnbpOi2dlQUxSW092LQPmwCkTkf9oa25EV4';

export const LEXICON_ENTRIES: LexiconEntry[] = [
  {
    id: 'lex-conjure',
    lemmaKey: 'conjure',
    letter: 'C',
    domain: 'botanical',
    domainLabel: 'Botanical & Traditional Healing',
    lexiconId: 'Lemma #01 • Lexicon ID: CONJ-ROOT-88',
    title: 'Conjure / Working Roots',
    subtitle: 'Also: "Laying Hands," "Rootwork," "The Old Knowledge," "Putting Something Down"',
    frequency: 412,
    frequencyUnit: 'citations',
    coTerms: 'Top Co-terms: Doctor • Trick • Graveyard Dust',
    layout: 'three-col-with-image',
    columns: [
      {
        icon: 'spa',
        title: 'Vernacular Rationale',
        body: 'Ancestral pharmacology rooted in Lowcountry and Piedmont flora. Graveyard dirt, heart-leaf, Samson’s snakeroot, and sympathetic binding were used as practical protective measures against the hazards, wage theft, and daily somatic trauma of Jim Crow agrarian labor.',
      },
      {
        icon: 'church',
        title: 'Clerical Broadsheet Frame',
        body: 'Systematically condemned by educated black ministry as “heathen ignorance” and “degrading superstition” that humiliated the race before hostile white municipal authorities (Savannah Tribune, Nov 11, 1893).',
      },
      {
        icon: 'gavel',
        title: 'Judicial & Penal Frame',
        body: 'Recorded in municipal court records as “Practicing Medicine Without a License,” “Vagrancy,” or “Cheating and Swindling.” White judges mocked root-men while levying maximum municipal fines ($50–$100).',
      },
    ],
    facsimileInset: {
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDcvgUcuIPAOFSyGI5xYmEJFMxrIvdcK0ulc3OdFjnSIpusAFTAgUkmFhtVeMt4AFDH0zwce4pU6vD1dE_ICWVplOVb58xo0Sc508-rjtUvZX9KkpPwEunC_aj3h2cPxI98_CzgfNX5oq34CES4-ioZ4fnCmqe2D_2U92I4yZR3YLBN33mykO7cjy1Qn94YMxKecOVtTWGsgHlQVHzvA2t4Ma5No4cZ2yNMRXoXMBg',
      imageAlt:
        'High resolution archival monochrome scan of an aged Savannah Tribune clipping from 1893 condemning superstition and conjure practices in rural Georgia.',
      captionBadge: 'Savannah Tribune, Vol. XIX',
      caseLabel: 'Archival Transcript Sample • Case 402/GA',
      quote:
        '“The Negro race in Georgia cannot march into commercial liberty while paying fifty cents a bottle for red creek water to keep off the sheriff’s shadow.”',
      reference:
        'Editorial by Rev. J. H. Deveaux, attacking traveling root physicians in Liberty County. Cross-referenced to TEI Document #ST-1893-11-11-P4.',
    },
  },
  {
    id: 'lex-goofer',
    lemmaKey: 'goofer',
    letter: 'G',
    domain: 'judicial',
    domainLabel: 'Botanical & Judicial Evidence',
    lexiconId: 'Lemma #02 • Lexicon ID: DUST-GOOF-12',
    title: 'Goofer Dust / Powders',
    subtitle: 'Etymology: Kikongo “kufwa” (to die) • Compound: Grave soil, pulverized sulphur, dried reptiles',
    frequency: 184,
    frequencyUnit: 'citations',
    coTerms: 'Top Co-terms: Graveyard • Swindle • Fulton Court',
    layout: 'two-col-transcript',
    columns: [
      {
        icon: 'account_balance',
        title: 'Courtroom Transcript: Eddie Varner (1948)',
        body: 'Testimony in Fulton County Civil Court: Laborer Eddie Varner sued an herb seller after parting with $10 (two days’ wages at the brickyard) for a flannel sack of ash meant to soothe crippling lumbar arthritis:',
        quote:
          '“Q: What did he tell you was in the bag, Varner? A: He said it was cemetery dirt and red pepper. I guess you might call it goofer dust. Said if I wore it in my left shoe the joint pains would pass out into the earth.”',
      },
      {
        icon: 'newspaper',
        title: 'Broadsheet Editorial Counter-Narrative',
        body: 'The Atlanta Daily World ran routine exposés on itinerant sellers along Decatur Street, characterizing goofer compounds as nothing more dangerous than “spent furnace soot, powdered red clay, and pulverized floor sweepings sold to gullible tenant folk at daylight robbery prices.”',
        metaLabel: 'Discourse Effect:',
        metaBody:
          'Redefined sacred ancestral Bantu burial cosmology into secular urban bunco and industrial fraud.',
      },
    ],
  },
  {
    id: 'lex-prophetess',
    lemmaKey: 'prophetess',
    letter: 'P',
    domain: 'orthodox',
    domainLabel: 'Theological & Orthodox Boundary Conflict',
    lexiconId: 'Lemma #03 • Lexicon ID: THEO-SEER-49',
    title: 'Prophetess vs. Medium vs. Necromancer',
    subtitle: 'The Becton-Morris Theological Warfare (Richmond & Norfolk, 1927–1928)',
    frequency: 298,
    frequencyUnit: 'citations',
    coTerms: 'Top Co-terms: Becton • Witchcraft • 2 Kings 22',
    layout: 'two-col-dispute',
    columns: [
      {
        title: 'Josephine Becton’s Self-Definition',
        badge: 'Prophetess • Seer',
        badgePrimary: false,
        body: 'Appealed simultaneously to the Authorized King James Scripture and transatlantic modernism. Cited Huldah the prophetess (2 Kings 22:14) and Samuel the seer (1 Samuel 9:9), while validating her parlor clairvoyance with Arthur Conan Doyle’s popularized “Christian Spiritualism.”',
        quote:
          '“If Samuel was permitted of Jehovah to find Saul’s strayed asses for a silver coin, why should the black mothers of Norfolk be forbidden to ask me where their missing sons have departed?”',
        footer: 'Source: Richmond Planet, Jan 14, 1928',
      },
      {
        title: 'Rev. C. S. Morris’s Pulpit Condemnation',
        badge: 'Medium • Necromancer',
        badgePrimary: true,
        body: 'Branded Becton a dangerous agent of moral decay. In a six-column pastoral front-page rejoinder in the Richmond Planet, Morris weaponized Deuteronomy 18:10–11, declaring any woman charging fifty cents for séances or spiritual numbers to be an unholy necromancer trafficking with demonic underworld shades.',
        metaLabel: 'Semantic Consequence:',
        metaBody:
          'The broadsheet established a sharp linguistic firewall: “Prophet” was strictly male, pulpit-based, and anti-remunerative; “Medium” was feminine, illicit, and commercialized.',
        footer: "Source: Baptist Ministers' Conference Report, 1927",
      },
    ],
  },
  {
    id: 'lex-lodestone',
    lemmaKey: 'lodestone',
    letter: 'L',
    domain: 'commercial',
    domainLabel: 'Commercial & Mail-Order Occult',
    lexiconId: 'Lemma #04 • Lexicon ID: COMM-LODE-71',
    title: 'Lucky Kongo Rabbit Foot & Lodestone',
    subtitle: 'The Classified Broadsheet Marketplace: Kongo Supply House (Memphis, TN)',
    frequency: 537,
    frequencyUnit: 'classified line-runs',
    coTerms: 'Revenue Est: $1,400/yr per paper (1932)',
    layout: 'ad-reconstitution',
    adSample: {
      headline: 'Are You In Bad Luck?',
      subhead: 'Genuine Magnetic Lodestone • Drawn From King Solomon’s Mines',
      body: 'Do friends turn against you? Does your lover walk the other way? Win at Policy Numbers and Win In Love! Send $1.00 for the Genuine Congo Pair (One to Draw, One to Keep) with Free Bottle of Egyptian Fast-Luck Oil. Box 412, Memphis, Tennessee.',
      banner: 'Carried weekly in Carolina Times, 1931–1936',
      coordinate: 'Archival Coordinate: Reel 14, Frame 0842 (Microfilm Master Negative Archive)',
      essayTitle: 'The Great Broadsheet Hypocrisy: Moral Crusades vs. Mail-Order Revenue',
      essayBody:
        'While editorial pages ran blazing jeremiads against root doctors, back-page classified columns were financed almost entirely by occult mail-order houses in Chicago, Memphis, and Cincinnati. Editors like Louis Austin of the Carolina Times frequently traded vitriolic insults with local ministerial alliances who demanded the paper purge its lucky charm columns. Austin privately acknowledged that during the Great Depression, occult ads paid the pressmen’s weekly wages.',
      metrics: [
        { value: '68%', label: 'Classified Revenue' },
        { value: '14', label: 'Out-of-State Supply Houses' },
        { value: '3¢', label: 'Rate per word in 1934' },
      ],
    },
  },
  {
    id: 'lex-voodoo',
    lemmaKey: 'voodoo',
    letter: 'V',
    domain: 'epistemic',
    domainLabel: 'Epistemological & Reassessment',
    lexiconId: 'Lemma #05 • Lexicon ID: EPIST-VOOD-99',
    title: 'Voodoo / Hoodoo',
    subtitle: 'Semantic Evolution: From Sensationalist Caricature (1890) to Decolonial Reclamation (1977)',
    frequency: 682,
    frequencyUnit: 'citations',
    coTerms: 'Polarity Inversion: Negative (-0.82) to Positive (+0.64)',
    layout: 'three-phase',
    phases: [
      {
        phase: 'Phase I • 1880–1920',
        badgeTone: 'primary',
        title: 'Sensationalist Stigma',
        body: 'Mirrored white press sensationalism. Framed in yellow-journalism broadsheets as cannibalistic, orgiastic “Voodoo Cults” in New Orleans and the Sea Islands used to reinforce white narratives of racial unfitness for suffrage.',
        lexicalContext: 'Lexical context: “Barbarism,” “Black Art”',
      },
      {
        phase: 'Phase II • 1930–1960',
        badgeTone: 'secondary',
        title: 'Zora Neale Hurston & Folklore',
        body: 'Initiated by Hurston’s 1935 work Mules and Men. Broadsheets shifted from absolute criminal demonization to anthropological curiosity, treating hoodoo as picturesque folklore of the rural older generation.',
        lexicalContext: 'Lexical context: “Folkways,” “Curiosities”',
      },
      {
        phase: 'Phase III • 1968–1977',
        badgeTone: 'container',
        title: 'Cosmological Reclamation',
        body: 'Led by Pan-African intellectuals like Dr. Faheem Ashanti in late-1970s academic essays. Vodun recognized as an intact Dahomean and Yoruba theological cosmology preserved through centuries of transatlantic resistance.',
        lexicalContext: 'Lexical context: “Ancestral Science,” “Resistance”',
      },
    ],
  },
  {
    id: 'lex-handkerchief',
    lemmaKey: 'handkerchief',
    letter: 'A',
    domain: 'commercial',
    domainLabel: 'Ecclesiastical Commercialism',
    lexiconId: 'Lemma #06 • Lexicon ID: ECCL-HAND-54',
    title: 'Divine Healing & Anointed Handkerchiefs',
    subtitle: 'Acts 19:12 Reappropriated: The Borderline of Revival Faith and Religious Racketeering',
    frequency: 250,
    frequencyUnit: 'citations',
    coTerms: 'Top Co-terms: Rev. Smith • Mail Order • Post Office Fraud',
    layout: 'two-col-ecclesial',
    columns: [
      {
        title: 'Scriptural Orthodox Grounding',
        body: 'Mainstream storefront holiness and Pentecostal bodies (including COGIC and Independent Baptists) defended the distribution of handkerchiefs blessed by the elder upon prayer mats, invoking Acts 19:12: “So that from his body were brought unto the sick handkerchiefs or aprons, and the diseases departed from them.”',
      },
      {
        title: 'The 1954 Postal Fraud Investigation',
        body: 'Denounced by investigative columnist H. Albert Smith in the Atlanta Daily World as “industrial spiritual racketeering.” Promoters sold 10-cent machine-hemmed rags soaked in cheap rosewater for $5.00 cash pledges, leading the US Postmaster General to issue 38 cease-and-desist orders across Georgia and Alabama.',
      },
    ],
  },
];

export const KWIC_ROWS: KwicRow[] = [
  {
    term: 'conjure',
    datePaper: 'Savannah Tribune',
    pageRef: 'Nov 11, 1893 • p. 4',
    leftContext: '...our rural brothers are still misled by those practicing',
    matchedKeyword: 'conjure roots',
    rightContext: 'under the dark pines of Bryan County, selling red water...',
    microfilmRef: 'ST-1893-R02-F114',
    primaryVariant: false,
  },
  {
    term: 'lodestone',
    datePaper: 'Carolina Times',
    pageRef: 'Jun 20, 1931 • p. 8',
    leftContext: '...special delivery shipment of seven genuine pairs of',
    matchedKeyword: 'magnetic lodestone',
    rightContext: 'guaranteed to turn the numbers your way before Sunday...',
    microfilmRef: 'CT-1931-R14-F092',
    primaryVariant: true,
  },
  {
    term: 'prophetess',
    datePaper: 'Richmond Planet',
    pageRef: 'Feb 04, 1928 • p. 1',
    leftContext: '...the council refuses to sanction this so-called',
    matchedKeyword: 'prophetess',
    rightContext: 'who claims to walk with Deborah while reading postal drafts...',
    microfilmRef: 'RP-1928-R09-F410',
    primaryVariant: false,
  },
  {
    term: 'goofer',
    datePaper: 'Atlanta Daily World',
    pageRef: 'Oct 19, 1948 • p. 3',
    leftContext: '...Varner testified that he scattered ten dollars worth of',
    matchedKeyword: 'goofer dust',
    rightContext: 'across his doorstep to keep the rheumatism from his legs...',
    microfilmRef: 'ADW-1948-R22-F771',
    primaryVariant: true,
  },
  {
    term: 'voodoo',
    datePaper: 'Atlanta Daily World',
    pageRef: 'Aug 14, 1977 • p. 5',
    leftContext: '...Dr. Ashanti maintained that what white courts called',
    matchedKeyword: 'voodoo & hoodoo',
    rightContext: 'was the preservation of legitimate West African medical ethics...',
    microfilmRef: 'ADW-1977-R49-F012',
    primaryVariant: false,
  },
  {
    term: 'handkerchief',
    datePaper: 'Atlanta Daily World',
    pageRef: 'Dec 02, 1954 • p. 2',
    leftContext: '...thousands of desperate sick souls sending two dollars for',
    matchedKeyword: 'anointed handkerchiefs',
    rightContext: 'while the promoter sits in an air-conditioned Buick...',
    microfilmRef: 'ADW-1954-R29-F332',
    primaryVariant: true,
  },
];

export const ACCESSION_LEDGER = [
  {
    masthead: 'Atlanta Daily World',
    subhead: 'Atlanta, Georgia • Daily',
    temporalRun: '1932–1963',
    repository: 'Library of Congress / Auburn Ave. Research Library',
    reelId: 'LC-MIC-29481-B (Reels 1–38)',
    fadgiSpec: '4-Star (400 DPI)',
    license: 'CC-BY-NC 4.0',
  },
  {
    masthead: 'Richmond Planet',
    subhead: 'Richmond, Virginia • Weekly (John Mitchell Jr., ed.)',
    temporalRun: '1888–1930',
    repository: 'Library of Virginia / Chronicling America NDNP',
    reelId: 'VA-RP-MIC-08819 (Reels 4–19)',
    fadgiSpec: '4-Star (400 DPI)',
    license: 'Public Domain / CC0',
  },
  {
    masthead: 'The Savannah Tribune',
    subhead: 'Savannah, Georgia • Weekly',
    temporalRun: '1876–1943',
    repository: 'Georgia Historical Society / Digital Library of Georgia',
    reelId: 'DLG-GA-SAV-0021 (Reels 1–24)',
    fadgiSpec: '4-Star (400 DPI)',
    license: 'CC-BY-NC 4.0',
  },
  {
    masthead: 'The Carolina Times',
    subhead: 'Durham, North Carolina • Weekly (Louis Austin, ed.)',
    temporalRun: '1937–1977',
    repository: 'DigitalNC / UNC Chapel Hill Rare Book Collection',
    reelId: 'UNC-DNC-CT-4100 (Reels 12–54)',
    fadgiSpec: '4-Star (600 DPI Master)',
    license: 'CC-BY-NC 4.0',
  },
  {
    masthead: 'The Palmetto Leader',
    subhead: 'Columbia, South Carolina • Weekly',
    temporalRun: '1927–1955',
    repository: 'South Caroliniana Library, Univ. of South Carolina',
    reelId: 'USC-SCL-PL-892 (Reels 3–14)',
    fadgiSpec: '3-Star (300 DPI)',
    license: 'CC-BY-NC 4.0',
  },
  {
    masthead: 'The Carolinian',
    subhead: 'Raleigh, North Carolina • Semi-weekly',
    temporalRun: '1948–1958',
    repository: 'State Archives of North Carolina / NC Central Univ.',
    reelId: 'NCDAH-RAL-C-1948 (Reels 1–8)',
    fadgiSpec: '4-Star (400 DPI)',
    license: 'CC-BY-NC 4.0',
  },
];

export const DATASET_ARTIFACTS = [
  {
    id: 'belief-tension',
    badge: 'MARKDOWN / RAW',
    size: '1.4 MB',
    filename: 'BELIEF_TENSION.md',
    description:
      'Comprehensive working transcription log and editorial marginalia documenting ideological conflicts between front-page anti-superstition civic editorials and lucrative back-page mail-order curio advertising.',
    sha: 'SHA-256: d49a...88e1',
    downloadLabel: 'Download .md',
    downloadExt: 'md',
    inspectTitle: 'TEI-XML & Markdown Working Log',
    sampleContent: `# BELIEF_TENSION.md — Southern Press Archival Review (Series IV)
# Persistent DOI: 10.1086/spar.2024.04.meth

## Savannah Tribune [1923-07-26, p. 1] — Advertising Paradox
- Verification: [image] LOC Reel #1094
- Editorial Claim: Celebrates passing of lucky charm & fortune teller notices.
- Counter-Audit: Madam Sarah Palmist appeared in 23 consecutive runs through Nov 1926.

## Atlanta Daily World [1948-01-27, p. 6] — "Mister John Q. Public"
- Verification: [earlier] / [image] SN83015483
- Summary: C.A. Scott discloses classified revenue reliance and launches 16-part forum.`,
  },
  {
    id: 'folk-practices',
    badge: 'JSON-LD / CONCORDANCE',
    size: '4.8 MB',
    filename: 'FOLK_PRACTICES.jsonld',
    description:
      'Full lexical concordance and keyword frequencies across all digitized runs of The Savannah Tribune (1876–1943). Includes disambiguation mapping for Lowcountry rootwork, herbalist remedies, and conjuration terminology.',
    sha: 'SHA-256: 72bf...a19c',
    downloadLabel: 'Download .jsonld',
    downloadExt: 'jsonld',
    inspectTitle: 'JSON-LD Concordance Schema',
    sampleContent: `{
  "@context": "https://spar.unc.edu/schema/tei-lexicon-v4.jsonld",
  "corpusRef": "#US-SE-RELCONJ-1876-1977",
  "entries": [
    { "lemma": "Conjure / Working Roots", "id": "CONJ-ROOT-88", "citations": 412 },
    { "lemma": "Goofer Dust / Powders", "id": "DUST-GOOF-12", "citations": 184 },
    { "lemma": "Prophetess vs. Medium", "id": "THEO-SEER-49", "citations": 298 },
    { "lemma": "Lucky Kongo Rabbit Foot", "id": "COMM-LODE-71", "citations": 537 },
    { "lemma": "Voodoo / Hoodoo", "id": "EPIST-VOOD-99", "citations": 682 }
  ]
}`,
  },
  {
    id: 'atl-voodoo',
    badge: 'CSV / TRIAL DOCKET',
    size: '820 KB',
    filename: 'Atl_Voodoo_1948.csv',
    description:
      'Hand-verified trial docket matrix from the 1948 Atlanta Police Department clampdown campaign against spiritualist practitioners. Correlates courtroom records, Atlanta Daily World headlines, and arresting officer testimonies.',
    sha: 'SHA-256: c011...fe43',
    downloadLabel: 'Download .csv',
    downloadExt: 'csv',
    inspectTitle: 'CSV Trial Docket Schema (1948 Fulton County)',
    sampleContent: `date,case_id,defendant,charge,fine_usd,source_ref,verification_mark
1948-01-21,48-C-9912,"James Ford","Practicing medicine without license",1000,"Atlanta Daily World p.1","[image]"
1948-01-27,48-C-9914,"E. D. Crockett","Unlicensed spiritual healing",250,"Atlanta Daily World p.1","[image]"
1948-02-11,48-CRIM-16,"James Ford","Clark uremic poisoning inquest",1000,"Atlanta Daily World p.1","[image]"
1948-04-20,48-SUP-401,"James Ford","Superior Court fine satisfied in cash",1000,"Atlanta Daily World p.1","[earlier]"`,
  },
];
