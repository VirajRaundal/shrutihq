export type PitchTheme = "paper-craft" | "obsidian-velvet";

export interface PitchOgMetadata {
  title: string;
  description: string;
  ogImage?: string;
}

export interface PitchInviteGate {
  enabled: boolean;
  /** Optional single access code or list of accepted codes (case-insensitive) */
  accessCode?: string;
  acceptedCodes?: string[];
  eyebrow?: string;
  heading: string;
  subcopy: string;
  hint?: string;
  placeholder?: string;
  buttonLabel?: string;
  guestPassLabel?: string;
}

export interface PitchHero {
  eyebrow: string;
  headline: string;
  headlineItalic?: string;
  subheadline: string;
  dateLabel?: string;
  readingTime?: string;
  meta?: Array<{
    label: string;
    value: string;
  }>;
}

export interface PitchDiagnosisCard {
  id: string;
  index: string;
  label: string;
  title: string;
  observation: string;
  implication: string;
  /** Optional single editorial stat anchor (no bars/charts) */
  signalMetric?: {
    value: string;
    caption: string;
  };
}

export interface PitchTimelineWave {
  phase: string;
  label: string;
  description: string;
}

export interface PitchFounderLane {
  name: string;
  lane: string;
  themes: string;
  channels: string;
}

export interface PitchStrategicPlay {
  id: string;
  number: string;
  tabLabel?: string;
  horizon: string;
  title: string;
  thesis: string;
  tactics: string[];
  targetOutlets: string[];
  primaryOutcome: string;
  timelineWaves?: PitchTimelineWave[];
  founderMatrix?: PitchFounderLane[];
}

export interface PitchPressReleaseDraftModule {
  type: "press-release-draft";
  label: string;
  embargoLine: string;
  dateline: string;
  headline: string;
  subheadline: string;
  paragraphs: string[];
  boilerplate: string;
}

export interface PitchCalendarBeatModule {
  type: "cultural-calendar";
  label: string;
  title: string;
  beats: Array<{
    window: string;
    moment: string;
    storyAngle: string;
    targetTier: string;
  }>;
}

export interface PitchEditorialBriefModule {
  type: "editorial-brief";
  label: string;
  title: string;
  summary: string;
  sections: Array<{
    heading: string;
    body: string;
  }>;
}

export interface PitchNarrativeComparisonModule {
  type: "narrative-shift";
  label: string;
  title: string;
  shifts: Array<{
    from: string;
    to: string;
    rationale: string;
  }>;
}

export type PitchCustomModule =
  | PitchPressReleaseDraftModule
  | PitchCalendarBeatModule
  | PitchEditorialBriefModule
  | PitchNarrativeComparisonModule;

export interface PitchProofMapping {
  id: string;
  relevantCaseStudyId: string;
  mandateLabel: string;
  challengeAnalog: string;
  verifiedResult: string;
  transferableLesson: string;
}

export interface PitchFooterLinks {
  whatsappHref?: string;
  whatsappLabel?: string;
  legalNote?: string;
}

export interface PitchCta {
  eyebrow: string;
  heading: string;
  body: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  tertiaryLabel?: string;
  tertiaryHref?: string;
  signoffName?: string;
  signoffRole?: string;
  legalNote?: string;
}

export interface PitchMockHeadline {
  id: string;
  outlet: string;
  category: string;
  headline: string;
}

export interface PitchRoomConfig {
  slug: string;
  theme: PitchTheme;
  accentHex: string;
  issueNumber: string;
  preparedFor: string;
  brandName: string;
  ogMetadata: PitchOgMetadata;
  inviteGate?: PitchInviteGate;
  hero: PitchHero;
  diagnosisCards: PitchDiagnosisCard[];
  strategicPlays: PitchStrategicPlay[];
  mockHeadlines?: PitchMockHeadline[];
  mockHeadlinesDisclaimer?: string;
  customModule?: PitchCustomModule;
  proofMapping: PitchProofMapping[];
  cta: PitchCta;
}
