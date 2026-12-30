export type PressCategory =
  | "Entertainment & Culture"
  | "Business & Founders"
  | "Consumer Tech & Gaming";

export interface HeadlineMetric {
  id: string;
  value: string;
  label: string;
  note?: string;
}

export interface PressClip {
  id: string;
  outlet: string;
  category: PressCategory;
  headline: string;
  client: string;
  year: string;
  narrativeAngle: string;
  url: string;
  isPlaceholder: boolean;
}

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  sector: string;
  clients: string[];
  timeframe: string;
  headlineStat: {
    value: string;
    label: string;
  };
  summary: string;
  transferability: string;
  strategyPillars: string[];
  outcomes: string[];
  storyAngles: string[];
}

export interface CulturalNote {
  id: string;
  index: string;
  title: string;
  kicker: string;
  publishedLabel: string;
  readingTime: string;
  excerpt: string;
  paragraphs: string[];
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface CredentialEntry {
  id: string;
  title: string;
  institution: string;
  location?: string;
  date: string;
  distinction?: string;
}

export interface PortfolioProfile {
  name: string;
  monogram: string;
  domain: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  whatsappHref: string;
  linkedin: string;
  portraitSrc: string;
  portraitAlt: string;
  availabilityLabel: string;
}

export const HAS_STATIC_PDF = false;
export const STATIC_PDF_PATH = "/Shruti-Shinde-PR-Resume.pdf";

export const PORTFOLIO_PROFILE: PortfolioProfile = {
  name: "Shruti Shinde",
  monogram: "SS",
  domain: "shrutishinde.com",
  title: "PR Strategy, Earned Media & Cultural Positioning",
  tagline:
    "Turning complex mandates, cultural moments, and founder conviction into earned narratives that national editors actually want to run.",
  location: "Mumbai, India",
  email: "shrutis1723@gmail.com",
  phone: "+91 9970965953",
  whatsappHref: "https://wa.me/919970965953",
  linkedin: "https://linkedin.com/in/shruti-s-49bb23215",
  portraitSrc: "/images/shruti-portrait-placeholder.svg",
  portraitAlt: "Editorial portrait placeholder for Shruti Shinde",
  availabilityLabel: "Mumbai · Select Advisory & Leadership Mandates",
};

export const HEADLINE_METRICS: HeadlineMetric[] = [
  {
    id: "tier-1-features",
    value: "200+",
    label: "National Tier-1 Features Secured",
    note: "Print, broadcast & flagship digital desks",
  },
  {
    id: "leadership-interviews",
    value: "20+",
    label: "Corporate & Leadership Interviews",
    note: "Founders, C-suite & programming heads",
  },
  {
    id: "zee5-fifa",
    value: "~150+",
    label: "Earned Pieces on ZEE5 × FIFA Mandate",
    note: "Match-led, talent & 20+ corporate interviews",
  },
  {
    id: "inside-lvmh",
    value: "INSIDE LVMH",
    label: "Luxury Industry Certified (Nov 2026)",
    note: "Brand elevation & cultural equity credentials",
  },
];

export const PRESS_ROOM_CLIPS: PressClip[] = [
  {
    id: "clip-variety-microdrama",
    outlet: "Variety",
    category: "Entertainment & Culture",
    headline:
      "Inside India's Vertical Storytelling Push as Short-Form Fiction Courts Global Audiences",
    client: "BULLET Microdrama",
    year: "2026",
    narrativeAngle:
      "Framed a new mobile-first format as a global commissioning shift rather than a local app launch.\nGave international trades concrete watch-time economics instead of promotional launch quotes.",
    url: "#replace-with-live-url",
    isPlaceholder: true,
  },
  {
    id: "clip-thr-india-zee5",
    outlet: "The Hollywood Reporter India",
    category: "Entertainment & Culture",
    headline:
      "How Prestige Streaming Slate Strategy Is Redrawing India's Weekend Viewing Calendar",
    client: "ZEE5 × FIFA",
    year: "2026",
    narrativeAngle:
      "Paired cultural tournament momentum with appointment-viewing data from regional markets.\nOffered editors access to commentators and programming heads before embargo lift.",
    url: "#replace-with-live-url",
    isPlaceholder: true,
  },
  {
    id: "clip-forbes-india-founders",
    outlet: "Forbes India",
    category: "Business & Founders",
    headline:
      "From Land Banks to Brand Equity: The New Grammar of Aspirational Indian Real Estate",
    client: "House of Abhinandan Lodha",
    year: "2025",
    narrativeAngle:
      "Bypassed project-launch clichés to examine buyer psychology among first-time luxury investors.\nPositioned leadership as category architects rather than asset developers.",
    url: "#replace-with-live-url",
    isPlaceholder: true,
  },
  {
    id: "clip-fortune-india-infra",
    outlet: "Fortune India",
    category: "Business & Founders",
    headline:
      "Why Institutional Capital Is Backing Patient Infrastructure Yields Over Fast Cycles",
    client: "Highways Infrastructure Trust (KKR-backed)",
    year: "2025",
    narrativeAngle:
      "Translated InvIT balance-sheet discipline into a readable macro-capital allocation story.\nAnchored the piece in sovereign growth indicators and long-horizon investor conviction.",
    url: "#replace-with-live-url",
    isPlaceholder: true,
  },
  {
    id: "clip-et-rocketnew",
    outlet: "The Economic Times",
    category: "Consumer Tech & Gaming",
    headline:
      "India's AI-Native Product Builders Are Shipping Global SaaS Before Hiring Sales Teams",
    client: "Rocket.new",
    year: "2026",
    narrativeAngle:
      "Hooked the founder profile to the broader compression between prototype and commercial launch.\nReplaced generic AI hype with verifiable workflow shifts from active product teams.",
    url: "#replace-with-live-url",
    isPlaceholder: true,
  },
  {
    id: "clip-mint-wbd",
    outlet: "Mint",
    category: "Entertainment & Culture",
    headline:
      "Inside the Quiet Battle for India's Cultural Attention Across Live Sport and Scripted IP",
    client: "Warner Bros. Discovery & ZEE TV",
    year: "2025",
    narrativeAngle:
      "Connected cross-screen programming schedules to shifting household attention metrics.\nDelivered a sharp industry thesis that held up independently of any single show title.",
    url: "#replace-with-live-url",
    isPlaceholder: true,
  },
  {
    id: "clip-ht-gaming",
    outlet: "Hindustan Times",
    category: "Consumer Tech & Gaming",
    headline:
      "Beyond the Screen: How Competitive Mobile Gaming Became India's New Youth Third Place",
    client: "Garena Free Fire",
    year: "2025",
    narrativeAngle:
      "Shifted coverage away from downloads toward community language, creator nights, and fashion codes.\nPitched youth-culture reporters with real player scenes instead of tournament press releases.",
    url: "#replace-with-live-url",
    isPlaceholder: true,
  },
  {
    id: "clip-fe-jetsynthesys",
    outlet: "Financial Express",
    category: "Consumer Tech & Gaming",
    headline:
      "Digital Entertainment Platforms Bet on Owned IP and Creator Economies for Margin Resilience",
    client: "JetSynthesys",
    year: "2025",
    narrativeAngle:
      "Reframed gaming and digital entertainment around unit economics and durable fandom loops.\nPaired business commentary with clear monetization benchmarks for finance-desk readers.",
    url: "#replace-with-live-url",
    isPlaceholder: true,
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "cultural-moment-dominance",
    index: "01",
    title: "Cultural Moment Dominance",
    subtitle: "ZEE5 × FIFA, Warner Bros. Discovery, ZEE TV & BULLET Microdrama",
    sector: "Entertainment, Streaming & Live Sport",
    clients: [
      "ZEE5 × FIFA",
      "Warner Bros. Discovery",
      "ZEE TV",
      "BULLET Microdrama",
    ],
    timeframe: "2023 – Present",
    headlineStat: {
      value: "~150+",
      label: "Earned coverage pieces on ZEE5 × FIFA mandate alone",
    },
    summary:
      "Engineered sustained cultural share of voice across high-velocity entertainment and live-sport calendars—turning crowded release windows into disciplined, multi-desk editorial runs spanning national business, sports, and culture publications.",
    transferability:
      "Luxury houses and cultural platforms face the same calendar congestion during fashion weeks, flagship drops, and collaborations. Orchestrating parallel news tracks ensures a headline partnership builds lasting brand equity instead of becoming a 48-hour spike.",
    strategyPillars: [
      "Built parallel news tracks so tournament announcements never crowded out deeper brand narratives.",
      "Matched distinct editorial angles to sports desks, culture writers, and business editors from a single tentpole brief.",
      "Sequenced pre-event anticipation, match-day reactive commentary, and post-event executive reflection to extend shelf life.",
    ],
    outcomes: [
      "Delivered ~150+ earned coverage pieces across the ZEE5 × FIFA mandate.",
      "Secured 20+ corporate and leadership interviews alongside match-led and talent stories.",
      "Sustained multi-property visibility across Warner Bros. Discovery, ZEE TV, and BULLET Microdrama.",
    ],
    storyAngles: [
      "Match-led reactive cultural dispatches",
      "Announcement & licensing exclusives",
      "Sportsperson & commentator feature profiles",
      "20+ corporate & programming leadership interviews",
    ],
  },
  {
    id: "youth-subculture-consumer-hype",
    index: "02",
    title: "Youth Subculture & Consumer Hype",
    subtitle: "Garena Free Fire & JetSynthesys",
    sector: "Gaming, Creator Ecosystems & Consumer Tech",
    clients: ["Garena Free Fire", "JetSynthesys"],
    timeframe: "2023 – Present",
    headlineStat: {
      value: "5–6 / mo",
      label: "National features sustained monthly without tentpole fatigue",
    },
    summary:
      "Translated high-frequency gaming ecosystems into mainstream cultural relevance—bridging the gap between Gen Z subculture and national editors who normally filter out esports press notes.",
    transferability:
      "Subculture-rooted fashion and streetwear brands lose credibility when they pitch press like mass-market retailers. Turning community rituals, language, and insiders into editorial currency is how niche heat crosses cleanly into national prestige titles.",
    strategyPillars: [
      "Replaced patch-note announcements with human stories covering creator ambition, regional fandom, and digital identity.",
      "Maintained an always-on editorial pipeline so earned momentum compounded between flagship tournaments.",
      "Cultivated recurring relationships with consumer-tech, youth-culture, and business-of-entertainment correspondents.",
    ],
    outcomes: [
      "Sustained 5–6 national features every month across youth gaming and consumer tech desks.",
      "Elevated brand perception beyond downloads into broader youth lifestyle and digital economy discourse.",
      "Protected message discipline across rapid community updates and creator-led moments.",
    ],
    storyAngles: [
      "Youth third-place & community rituals",
      "Regional creator economy economics",
      "Mobile gaming as cultural mainstream",
      "Platform IP & margin resilience narratives",
    ],
  },
  {
    id: "executive-positioning-pitch-leadership",
    index: "03",
    title: "Executive Positioning & Pitch Leadership",
    subtitle: "Highways Infrastructure Trust (KKR-backed), House of Abhinandan Lodha & Rocket.new",
    sector: "Infrastructure, Luxury Real Estate & AI Product",
    clients: [
      "Highways Infrastructure Trust (KKR-backed)",
      "House of Abhinandan Lodha",
      "Rocket.new",
    ],
    timeframe: "2023 – Present",
    headlineStat: {
      value: "4–5",
      label: "Person account pods led across founder & C-suite mandates",
    },
    summary:
      "Shaped founder and C-suite authority across starkly different arenas—institutional infrastructure, aspirational land luxury, and AI-native software—while leading account teams and new business pitch strategy.",
    transferability:
      "For founder-led luxury and contemporary design houses, the principal's worldview is part of the product. Translating commercial conviction into measured, print-ready thought leadership earns trust from buyers, investors, and cultural gatekeepers alike.",
    strategyPillars: [
      "Authored distinct executive points of view designed for both Tier-1 print desks and LinkedIn leadership ecosystems.",
      "Translated technical balance sheets, land-category creation, and AI product shifts into crisp, quotable theses.",
      "Directed 4–5 person account pods across research, story mining, journalist outreach, and new business pitch architecture.",
    ],
    outcomes: [
      "Led narrative framing and new business pitch architecture through sharp cultural diagnosis.",
      "Built durable founder and C-suite visibility across business dailies and executive LinkedIn channels.",
      "Managed cross-functional teams of 4–5 specialists while safeguarding senior client advisory standards.",
    ],
    storyAngles: [
      "Institutional capital & InvIT stewardship",
      "Category creation in aspirational Indian real estate",
      "AI-native builder philosophy & velocity",
      "Executive LinkedIn narrative architecture",
    ],
  },
];

export const CULTURAL_NOTES: CulturalNote[] = [
  {
    id: "indian-craft-western-vocabulary",
    index: "I",
    title:
      "Why Indian Craft Brands Stall When They Borrow Western Luxury Vocabulary",
    kicker: "Essay · Luxury & Provenance",
    publishedLabel: "Note 01",
    readingTime: "2 min read",
    excerpt:
      "European maisons spent centuries codifying silence, distance, and atelier scarcity. When Indian craft houses paste those exact words onto living traditions, they flatten the very tension editors find magnetic.",
    paragraphs: [
      "Walk into ten ambitious Indian craft presentations today and you will hear the same borrowed lexicon: timeless, bespoke, artisanal, heritage. None of those words are false, yet nearly all of them are exhausted. They belong to a European luxury grammar built around distant ateliers, museum-like restraint, and inherited aristocratic codes. When Indian brands translate themselves directly into that vocabulary, something subtle dies in transit. The work stops feeling rooted and starts sounding rehearsed.",
      "India does not suffer from a deficit of craft; it suffers from a translation problem. Our strongest makers operate inside living ecosystems of pigment, loom, climate, ritual, and velocity. Editors at international and national titles are rarely waiting for another press release announcing a 'modern reinterpretation of heritage.' They are looking for a sharp cultural point of view—an explanation of why a particular material matters now, who is taking creative risk with it, and what tension it resolves in contemporary life.",
      "The houses that break through stop defending their provenance defensively and start editing it with authority. Instead of explaining every stitch, they establish clear codes of taste: sharper silhouettes, unapologetic naming, restrained release calendars, and photography that treats Indian light as architecture rather than ornament. They keep the intellectual confidence of a Parisian maison while speaking in an idiom that could only come from Mumbai, Jaipur, or Kochi.",
      "In earned media, borrowing status language signals insecurity. Defining your own vocabulary creates gravity. The goal for Indian craft today is not to win polite permission from Western luxury benchmarks. It is to build narratives so exact, desirable, and self-assured that global editors recalibrate their own vocabulary to describe them—on our terms, at our tempo.",
    ],
  },
  {
    id: "velvet-rope-paradox",
    index: "II",
    title:
      "The Velvet Rope Paradox: Scaling Invite-Only Culture Without Killing Exclusivity",
    kicker: "Essay · Scarcity & Press",
    publishedLabel: "Note 02",
    readingTime: "2 min read",
    excerpt:
      "Every invite-only brand eventually confronts a brutal communications choice: stay whisper-quiet and risk irrelevance, or broadcast the guest list and hollow out the very mystique that made people ask to get inside.",
    paragraphs: [
      "Exclusivity is easy to manufacture when nobody is watching. The real test begins the morning your waitlist becomes a press story. That is the velvet rope paradox: cultural brands require enough public heat to generate desire, yet too much explanation immediately collapses the distance that sustains it. Over-communicate, and an invite-only world starts looking like an insecure membership drive. Under-communicate, and only the same forty insiders know the room still exists.",
      "The mistake most communications teams make is treating publicity as volume. They flood feeds with identical recap galleries, push loud founder soundbites announcing how 'exclusive' the community is, and measure success in raw impressions. Real exclusivity never announces itself—it lets scarcity leave disciplined traces. One sharply reported room note in the right culture column carries more gravitational pull than twenty breathless social posts declaring a night unforgettable.",
      "Scaling invite-only culture demands an asymmetric earned-media architecture. Publicly, you reveal the thesis, the taste, and the cultural consequence—never the entire mechanism. Privately, you protect the intimacy of the room, the curation criteria, and the unphotographed moments that make insiders fiercely loyal. Press access itself should mirror the brand: selective, deeply briefed, and placed where readers already care about cultural discernment.",
      "Growth does not kill exclusivity; indiscriminate visibility does. When a brand knows precisely what to leave off the record, scaling becomes an act of editorial confidence rather than dilution. The smartest rooms resist explaining every ritual, preferring silence over spectacle. They let one sharp story slip quietly under the door—just enough to make the street look up and pay attention, never enough to cheapen what happens inside.",
    ],
  },
];

export const EXPERIENCE_LEDGER: ExperienceEntry[] = [
  {
    id: "exp-archetype",
    role: "Associate Account Manager",
    organization: "Archetype",
    location: "Mumbai",
    period: "Apr 2023 – Present",
    summary:
      "Leading integrated PR strategy, earned media execution, and account teams across entertainment, consumer tech, gaming, infrastructure, and aspirational real estate mandates.",
    highlights: [
      "Directed ~150+ earned coverage pieces and 20+ corporate interviews on the ZEE5 × FIFA mandate alongside Warner Bros. Discovery, ZEE TV, and BULLET Microdrama.",
      "Sustained 5–6 national features per month for youth gaming and consumer tech clients including Garena Free Fire and JetSynthesys.",
      "Guided founder and C-suite positioning across Highways Infrastructure Trust (KKR-backed), House of Abhinandan Lodha, and Rocket.new.",
      "Managed 4–5 person account teams and led new business pitch strategy and narrative framing.",
    ],
  },
  {
    id: "exp-zee5",
    role: "Copywriting Intern",
    organization: "ZEE5",
    location: "Mumbai",
    period: "Nov 2022 – Mar 2023",
    summary:
      "Crafted editorial, campaign, and platform copy inside one of India's largest streaming ecosystems—building fluency in audience hooks, slate positioning, and high-tempo release cycles.",
    highlights: [
      "Wrote concise campaign copy and launch messaging aligned to entertainment genres and viewer psychology.",
      "Collaborated across marketing and content stakeholders under daily broadcast-grade turnaround windows.",
    ],
  },
  {
    id: "exp-early",
    role: "Social & Community Roles",
    organization: "CoJournal Marketing, Nawvel & AccioBits",
    location: "Mumbai",
    period: "2021 – 2022",
    summary:
      "Early-career roles spanning editorial social calendars, community growth, and digital brand storytelling across independent agencies and startups.",
    highlights: [
      "Built foundational instincts for audience voice, community rituals, and organic distribution before transitioning into national PR strategy.",
    ],
  },
];

export const EDUCATION_AND_CERTIFICATIONS: CredentialEntry[] = [
  {
    id: "cred-lvmh",
    title: "INSIDE LVMH Certification",
    institution: "LVMH Moët Hennessy Louis Vuitton",
    date: "Nov 2026",
    distinction: "Luxury Brand Management & Cultural Equity",
  },
  {
    id: "cred-prcai",
    title: "PRCAI Writing Pen Certification",
    institution: "Public Relations Consultants Association of India",
    date: "Jun 2026",
    distinction: "Strategic & Editorial Communications Writing",
  },
  {
    id: "cred-bmm",
    title: "Bachelor of Mass Media & Communications",
    institution: "KC College, Churchgate",
    location: "Mumbai",
    date: "Jan 2023",
    distinction: "GPA 9.7",
  },
  {
    id: "cred-hsc",
    title: "Higher Secondary Certificate",
    institution: "Wilson College",
    location: "Mumbai",
    date: "Jan 2019",
    distinction: "88.54%",
  },
];

export const LANGUAGES: string[] = ["English", "Hindi", "Marathi"];

export const PRESS_CATEGORIES: Array<"All" | PressCategory> = [
  "All",
  "Entertainment & Culture",
  "Business & Founders",
  "Consumer Tech & Gaming",
];
