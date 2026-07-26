export type PageView = 'home' | 'services' | 'faq';

export interface ProofItem {
  id: string;
  metric: string;
  subMetric?: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  badge?: string;
  details?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
  highlightedStep?: number;
}

export interface VSLScriptLine {
  timeframe: string;
  title: string;
  spokenText: string;
  visualDesc: string;
}

export interface SymptomCard {
  title: string;
  symptoms: string[];
}
