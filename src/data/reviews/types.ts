import type { ProductCategory } from '../site';

export type PlateVariant =
  | 'console-handheld'
  | 'switch-joy'
  | 'laptop-tuf'
  | 'streaming-stick'
  | 'washer-dryer'
  | 'blender'
  | 'toothbrush'
  | 'baby-huggies'
  | 'baby-monica'
  | 'airfryer'
  | 'stove'
  | 'ac-portable'
  | 'razor'
  | 'smartphone'
  | 'intercom';

export interface SpecItem {
  label: string;
  value: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ReviewSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface ReviewItem {
  id: string;
  slug: string;
  indexLabel: string;
  authorId: string;
  asin: string;
  modelCode: string;
  title: string;
  shortTitle: string;
  category: ProductCategory;
  kind: 'Review' | 'Achadinho' | 'Guia';
  datePublished: string;
  dateFormatted: string;
  updatedDate: string;
  updatedFormatted: string;
  readTime: string;
  rating: number;
  popularity: number;
  summary: string;
  verdict: string;
  idealFor: string;
  notRecommendedFor: string;
  storeName: string;
  affiliateUrl: string;
  originalPostPath: string;
  coverStatus: 'photo' | 'plate';
  image?: string;
  imageAlt?: string;
  plateVariant?: PlateVariant;
  plateSubtitle?: string;
  featured?: boolean;
  hero?: boolean;
  keywords: string[];
  contextualTerms: string[];
  comparisonSlugs: string[];
  paragraphs: string[];
  sections: ReviewSection[];
  highlights: string[];
  pros: string[];
  cons: string[];
  specs: SpecItem[];
  buyingChecklist: string[];
  faq: FaqItem[];
  usageTips: string;
}

export function amazonCanonical(asin: string): string {
  return `https://www.amazon.com.br/dp/${asin}?tag=reidasprom034-20`;
}
