export type Locale = "en" | "ar";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface LocalizedList {
  en: string[];
  ar: string[];
}

export interface SkillGroup {
  id: string;
  pipelineStageId: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  note: LocalizedText;
  items: {
    name: string;
    label?: LocalizedText;
  }[];
}

export interface PipelineStage {
  id: string;
  step: string;
  title: LocalizedText;
  summary: LocalizedText;
  codeHint: string;
}

export type ProjectVisualKind =
  | "murattab"
  | "finx"
  | "finx-marketing"
  | "athar"
  | "mb-barber"
  | "ranosh"
  | "joudeh"
  | "baccouch"
  | "datamind"
  | "portfolio";

export interface ProjectEntry {
  id: string;
  slug: string;
  featured: boolean;
  visualKind: ProjectVisualKind;
  image?: { src: string; alt: LocalizedText; conceptual?: boolean };
  name: LocalizedText;
  tagline: LocalizedText;
  category: LocalizedText;
  shortDescription: LocalizedText;
  overview: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  role: LocalizedText;
  features: LocalizedList;
  technologies: string[];
  status: LocalizedText;
  disclaimer?: LocalizedText;
  futureImprovements?: LocalizedList;
  githubUrl?: string;
  /**
   * Set liveUrlApproved to true only when you explicitly confirm
   * the deployed link is live, accurate, and ready for public sharing.
   */
  liveUrl?: string;
  liveUrlApproved?: boolean;
  liveUrlNote?: LocalizedText;
}

export type CertificateCategory =
  | "ai-ml"
  | "data-science"
  | "programming"
  | "operating-systems"
  | "networking"
  | "cloud"
  | "ai-tools";

export type CredentialType =
  | "digital-badge"
  | "course-completion"
  | "professional-certificate";

export type VerificationStatus =
  | "publicly-verified"
  | "requires-login"
  | "client-rendered";

export interface CertificateEntry {
  id: number;
  title: string;
  issuer: string;
  type: CredentialType;
  category: CertificateCategory;
  issueDate: string | null;
  expiryDate?: string | null;
  credentialId: string | null;
  url: string;
  imagePath: string | null;
  imageAlt: LocalizedText;
  verificationStatus: VerificationStatus;
  verificationNote: LocalizedText;
}

export interface ServiceEntry {
  id: string;
  visible: boolean;
  icon: "layout" | "layers" | "sparkles" | "palette" | "presentation" | "pentool";
  title: LocalizedText;
  description: LocalizedText;
  focusTag: LocalizedText;
}
