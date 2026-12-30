import type { PitchRoomConfig } from "./types";

export const DRIP_CLUB_PITCH: PitchRoomConfig = {
  slug: "drip-club",
  theme: "obsidian-velvet",
  accentHex: "#C8B282",
  issueNumber: "ISSUE 02",
  preparedFor: "AKSHAY & ABHAY PRUTHI",
  brandName: "DRIP Club",
  ogMetadata: {
    title: "DRIP Club — Private Communications Memo · Shruti Shinde",
    description:
      "How DRIP Club transitions from stealth waitlist mystique to India's most coveted men's taste-graph—without traditional startup PR killing its edge.",
  },
  inviteGate: {
    enabled: true,
    acceptedCodes: ["AUDACITY", "DRIP", "DRIPCLUB", "CRED"],
    eyebrow: "PRIVATE ACCESS · AUDACITY CLUB BRIEFING",
    heading: "Waitlists work both ways.",
    subcopy:
      "A private communications & cultural launch memo prepared exclusively for Akshay & Abhay Pruthi.",
    hint: "Hint: The first word of your legal entity.",
    placeholder: "ENTER INVITE CODE",
    buttonLabel: "UNLOCK MEMO",
    guestPassLabel: "Forwarded this link? Unlock with Guest Pass →",
  },
  hero: {
    eyebrow:
      "UNLOCKED · PRIVATE COMMS MEMO · PREPARED FOR AKSHAY & ABHAY PRUTHI",
    headline: "Engineering Cultural Envy Without Breaking the Velvet Rope.",
    subheadline:
      "How DRIP Club transitions from stealth waitlist mystique to India's most coveted men's taste-graph—without traditional startup PR killing its edge.",
    dateLabel: "December 2026",
    readingTime: "Read Time: 3 Min",
    meta: [
      { label: "Prepared By", value: "Shruti Shinde" },
      { label: "Issue", value: "ISSUE 02" },
      { label: "Access", value: "Invite-Only Spec Memo" },
      { label: "Read Time", value: "3 Min" },
    ],
  },
  diagnosisCards: [
    {
      id: "stealth-leak-moment",
      index: "01",
      label: "01 / THE STEALTH LEAK MOMENT",
      title: "The Market Heard Before You Spoke",
      observation:
        "December's Inc42 report put DRIP's $9M seed round, $30M valuation, and Peak XV / CRED / Kunal Shah / Tanmay Bhat cap table into the open. Your first official narrative must reclaim editorial control.",
      implication:
        "Silence works until a funding leak writes the category frame for you.",
    },
    {
      id: "category-trap",
      index: "02",
      label: "02 / THE CATEGORY TRAP",
      title: "Never Get Grouped With Fast Fashion",
      observation:
        "Letting media lump DRIP alongside Snitch or ZILO invites lazy comparisons on discounting and free-return burn. Positioning must anchor on curation, not catalog size.",
      implication:
        "Once a business desk files you under fast fashion, margin stories get harder to defend.",
    },
    {
      id: "real-moat",
      index: "03",
      label: "03 / THE REAL MOAT",
      title: "Taste-Graph Over Marketplace",
      observation:
        "DRIP isn't selling apparel—it's selling styling certainty (skin tone, body type, outfit pairings) wrapped in CRED-grade scarcity. That requires culture-desk storytelling, not startup press releases.",
      implication:
        "Culture editors protect mystique far better than routine funding syndication ever can.",
    },
  ],
  strategicPlays: [
    {
      id: "anti-press-release",
      number: "Pillar 01",
      tabLabel: "01 / Anti-Press-Release Debut",
      horizon: "Phase I · Reclaim Frame",
      title: 'The "Anti-Press-Release" Coming-Out Strategy',
      thesis:
        "Generic funding announcements evaporate in 24 hours and erode exclusivity. Break silence with a controlled two-track editorial debut.",
      tactics: [
        'Track A (Culture): Embargoed founder profile & product philosophy essay in GQ India or Esquire framing DRIP as "India\'s first taste-graph for men who hate shopping."',
        "Track B (Business): Sharp consumer-tech thesis feature in The Economic Times or Mint proving why high-curation cohorts beat infinite-scroll marketplaces.",
      ],
      targetOutlets: ["GQ India", "Esquire", "The Economic Times", "Mint"],
      primaryOutcome:
        "Replace leak-driven startup chatter with a controlled culture-first debut.",
    },
    {
      id: "founding-500-seeding",
      number: "Pillar 02",
      tabLabel: "02 / Founding 500 Seeding",
      horizon: "Phase II · Cultural Heat",
      title: 'The "Founding 500" Cultural Seeding Engine',
      thesis:
        "With Tanmay Bhat on the cap table, DRIP knows creators are cultural gatekeepers, not billboard ad slots. Turn the invite code itself into earned press.",
      tactics: [
        "Architect a 3-wave invite-code drop across Mumbai & Bengaluru's actors, musicians, comedians, athletes, and celebrity stylists.",
        "Leverage direct Mumbai entertainment & OTT relationships to make DRIP invites organic backstage currency—generating unforced social envy and lifestyle press.",
      ],
      targetOutlets: [
        "The Hollywood Reporter India",
        "Variety India",
        "Rolling Stone India",
        "Vogue India",
      ],
      primaryOutcome:
        "Turn access scarcity into self-sustaining editorial intrigue across creative circles.",
    },
    {
      id: "narrative-inoculation",
      number: "Pillar 03",
      tabLabel: "03 / Narrative Inoculation",
      horizon: "Phase III · Defend Moat",
      title: "Narrative Inoculation (Valuation & Return-Rate Skeptics)",
      thesis:
        "Startup journalists are already questioning $30M seed valuations and free-return fashion economics. Pre-empt skepticism before it hardens into consensus.",
      tactics: [
        "Reframe Free Returns: Position skin-tone + body-type styling intelligence as the mechanism that structurally compresses return rates below blind e-commerce.",
        "Reframe Valuation: Anchor business coverage on invite-only cohort retention, higher AOV, and zero-discount brand equity.",
      ],
      targetOutlets: ["Inc42", "The Ken", "Moneycontrol", "Forbes India"],
      primaryOutcome:
        "Pre-empt skeptical unit-economics reporting before consensus hardens.",
    },
  ],
  mockHeadlines: [
    {
      id: "headline-gq",
      outlet: "GQ INDIA",
      category: "STYLE & CULTURE",
      headline:
        "Inside DRIP Club: How Two Brothers Are Quietly Fixing the Indian Man's Wardrobe—By Invitation Only.",
    },
    {
      id: "headline-mint",
      outlet: "MINT",
      category: "CONSUMER TECH",
      headline:
        "Why Styling-First Commerce May Finally Solve Indian Fashion E-Commerce's Return-Rate Problem.",
    },
    {
      id: "headline-thr",
      outlet: "THE HOLLYWOOD REPORTER INDIA",
      category: "CULTURE DESK",
      headline:
        "The Invite Code Everyone in Mumbai's Creative Circles Is Quietly Asking For.",
    },
  ],
  mockHeadlinesDisclaimer:
    "*Illustrative editorial targets representing proposed PR narrative angles.",
  proofMapping: [
    {
      id: "proof-entertainment-access",
      relevantCaseStudyId: "cultural-moment-dominance",
      mandateLabel: "Entertainment & creator ecosystem access",
      challengeAnalog: "Entertainment & creator ecosystem access",
      verifiedResult:
        "Led PR for ZEE5, Warner Bros. Discovery & Garena Free Fire; active relationships at Variety & THR India.",
      transferableLesson:
        "Direct access to Mumbai's culture, entertainment, and talent press desks for Founding 500 seeding.",
    },
    {
      id: "proof-tech-business-fluency",
      relevantCaseStudyId: "youth-subculture-consumer-hype",
      mandateLabel: "Consumer tech + business press fluency",
      challengeAnalog: "Consumer tech + business press fluency",
      verifiedResult:
        "Managed JetSynthesys & KKR-backed mandates with regular hits in Forbes India, Fortune India, ET & Mint.",
      transferableLesson:
        "Fluent in translating taste-graph retention, AOV, and unit economics for skeptical business writers.",
    },
    {
      id: "proof-luxury-executive-control",
      relevantCaseStudyId: "executive-positioning-pitch-leadership",
      mandateLabel: "Luxury brand codes & executive control",
      challengeAnalog: "Luxury brand codes & executive control",
      verifiedResult:
        "INSIDE LVMH Certified (Nov 2026) + direct C-suite narrative shaping & crisis/reputation communications.",
      transferableLesson:
        "Protects exclusivity, scarcity discipline, and founder restraint as public scrutiny rises.",
    },
  ],
  cta: {
    eyebrow: "PRIVATE LINE · MUMBAI / BENGALURU",
    heading: "Let's control the room before the room controls the story.",
    body: "Happy to share the embargo calendar, Founding 500 seeding shortlist, or valuation-defense talking points over a 15-minute conversation.",
    primaryLabel: "Reply & Grab 15 Minutes",
    primaryHref:
      "mailto:shrutis1723@gmail.com?subject=DRIP%20Club%20%C3%97%20Shruti%20Shinde%20%E2%80%94%20Comms%20Memo",
    secondaryLabel: "Message on WhatsApp",
    secondaryHref:
      "https://wa.me/919970965953?text=Hi%20Shruti%2C%20just%20unlocked%20the%20DRIP%20Club%20comms%20memo%20%E2%80%94%20let%27s%20chat.",
    tertiaryLabel: "Download Resume (PDF)",
    tertiaryHref: "/print-dossier",
    signoffName: "Shruti Shinde",
    signoffRole: "PR Strategy, Earned Media & Cultural Positioning · Mumbai",
    legalNote:
      "Independent spec communications memo prepared solely for hiring consideration. All brand names remain property of their respective owners.",
  },
};
