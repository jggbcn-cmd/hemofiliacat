export type LocaleCode = 'ca' | 'es' | 'en' | 'fr' | 'de';

export type PortalView = 'home' | 'guides' | 'tools' | 'news' | 'inquiry' | 'cms';

export const SUPPORTED_LOCALES: Array<{ code: LocaleCode; label: string; nativeName: string }> = [
  { code: 'ca', label: 'CA', nativeName: 'Català' },
  { code: 'es', label: 'ES', nativeName: 'Castellano' },
  { code: 'en', label: 'EN', nativeName: 'English' },
  { code: 'fr', label: 'FR', nativeName: 'Français' },
  { code: 'de', label: 'DE', nativeName: 'Deutsch' },
];

export type ArticleCategory = 'disease' | 'carriers' | 'treatment' | 'services';
export type NewsCategory = 'event' | 'grants' | 'community' | 'research';
export type InquiryTopic =
  | 'diagnosis'
  | 'carriers'
  | 'treatment'
  | 'psychological'
  | 'physiotherapy'
  | 'grants'
  | 'other';
export type InquiryStatus = 'new' | 'in_review' | 'answered';

export type ImageKey =
  | 'hero_care'
  | 'genetics_lab'
  | 'family_camp'
  | 'physiotherapy'
  | 'symposium';

export interface ArticleLocaleContent {
  title: string;
  summary: string;
  body: string;
}

export interface NewsLocaleContent {
  title: string;
  excerpt: string;
  body: string;
}

export interface Article {
  id: string;
  slug: string;
  category: ArticleCategory;
  order: number;
  published: boolean;
  imageKey: ImageKey;
  readTimeMin: number;
  authorId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
  translations: Record<LocaleCode, ArticleLocaleContent>;
  isSeed?: boolean;
}

export interface NewsItem {
  id: string;
  category: NewsCategory;
  featured: boolean;
  published: boolean;
  publishedDate: string;
  imageKey: ImageKey;
  authorId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
  translations: Record<LocaleCode, NewsLocaleContent>;
  isSeed?: boolean;
}

export interface PatientInquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  language: LocaleCode;
  topic: InquiryTopic;
  message: string;
  consentAccepted: boolean;
  status: InquiryStatus;
  adminNotes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PushAnnouncement {
  id: string;
  targetLanguage: 'all' | LocaleCode;
  title: string;
  body: string;
  url: string;
  sentCount: number;
  authorId: string;
  createdAt?: unknown;
}

export type ChatRolePreset = 'clinical_guide' | 'carrier_counselor' | 'xuec_navigator';
export type AllowedChatModel = 'gemini-4-hydrogen' | 'gemini-3.1-flash-lite';

export interface ChatTurn {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  model?: AllowedChatModel;
}

export interface GroundedPlace {
  title: string;
  uri: string;
  reviewSnippets: string[];
}

export interface TriageDecisionResult {
  urgentClinical: {
    probability: number;
    confidence: number;
    flagged: boolean;
  };
  recommendedTopic: {
    choice: string;
    confidence: number;
    probabilities: Record<string, number>;
  };
  priorityRubric: {
    score: number;
    normalized: number;
    topLevelIndex: string | undefined;
    topLevelLabel: string | undefined;
    confidence: number;
    legend: Record<string, string>;
  };
}

