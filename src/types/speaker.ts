export type ToolCategory = 'cleaning' | 'testing' | 'diagnostics';

export type WaterEjectMode = 'standard' | 'gentle' | 'deep' | 'pulse';

export type WaveformType = 'sine' | 'square' | 'triangle' | 'sawtooth';

export type NoiseType = 'pink' | 'white' | 'brown';

export type StereoChannel = 'both' | 'left' | 'right' | 'alternate';

export type RoutePath =
  | { page: 'home' }
  | { page: 'tools' }
  | { page: 'tool'; slug: ToolSlug }
  | { page: 'guides' }
  | { page: 'guide'; slug: string }
  | { page: 'faq' }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'privacy-policy' }
  | { page: 'terms' }
  | { page: 'disclaimer' }
  | { page: 'cookie-policy' };

export type ToolSlug =
  | 'water-eject'
  | 'dust-cleaner'
  | 'stereo-test'
  | 'tone-generator'
  | 'bass-test'
  | 'speaker-test'
  | 'headphone-test'
  | 'mic-test'
  | 'hearing-test';

export interface ToolDiagnosticCase {
  symptom: string;
  cause: string;
  action: string;
}

export interface ToolQuickFaq {
  question: string;
  answer: string;
}

export interface ToolDefinition {
  slug: ToolSlug;
  name: string;
  shortName: string;
  category: ToolCategory;
  summary: string;
  frequencyRange: string;
  idealFor: string;
  featured?: boolean;
  steps: string[];
  tips: string[];
  scienceTitle: string;
  scienceParagraphs: string[];
  diagnostics: ToolDiagnosticCase[];
  faqs: ToolQuickFaq[];
}

export interface GuideArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedDate: string;
  author: string;
  image?: string;
  relatedToolSlug: ToolSlug;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  keyTakeaway: string;
}

export interface FaqItem {
  id: string;
  category: 'Water Eject' | 'Safety & Devices' | 'Dust & Audio' | 'Using This Site';
  question: string;
  answer: string;
}

export interface SessionRecord {
  id: string;
  toolSlug: ToolSlug;
  toolName: string;
  detail: string;
  durationSec: number;
  completedAt: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}
