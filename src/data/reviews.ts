import { CASA_REVIEWS } from './reviews/casa';
import { CUIDADOS_BEBE_REVIEWS } from './reviews/cuidados-bebe';
import { GAMES_AND_SMARTPHONES_REVIEWS } from './reviews/games-smartphones';
import { TECH_REVIEWS } from './reviews/tech';
import type { ReviewItem } from './reviews/types';

export type {
  FaqItem,
  PlateVariant,
  ReviewItem,
  ReviewSection,
  SpecItem,
} from './reviews/types';

/**
 * Acervo completo revitalizado (27 reviews aprofundados).
 * 100% dos links de afiliado normalizados para URL canônica da Amazon Brasil:
 * https://www.amazon.com.br/dp/{ASIN}?tag=reidasprom034-20
 */
export const REVIEWS: ReviewItem[] = [
  ...GAMES_AND_SMARTPHONES_REVIEWS,
  ...TECH_REVIEWS,
  ...CASA_REVIEWS,
  ...CUIDADOS_BEBE_REVIEWS,
];

export const HERO_REVIEW = REVIEWS.find((r) => r.hero) ?? REVIEWS[0];

export const COMPARISON_GROUPS = [
  {
    id: 'games',
    label: 'Games',
    slugs: [
      'ps5-slim-digital-vale-a-pena',
      'nintendo-switch-bundle-super-mario-wonder-vale-a-pena',
      'reprodutor-remoto-playstation-portal-vale-cada-centavo',
    ],
  },
  {
    id: 'tech',
    label: 'Tech & Celulares',
    slugs: [
      'iphone-15-rosa-o-que-voce-precisa-saber',
      'motorola-edge-60-pro-vale-a-pena',
      'acer-nitro-v15-review-completo-vale-a-pena',
      'notebook-lenovo-loq-e-15iax9e-vale-a-pena',
      'airpods-4-com-cancelamento-ativo-de-ruido-vale-a-pena',
    ],
  },
  {
    id: 'casa',
    label: 'Casa & Família',
    slugs: [
      'airfryer-electrolux-12l-por-rita-lobo-review-completa',
      'airfryer-philips-walita-serie-1000-xl-review-completa',
      'colchao-casal-emma-original-vale-a-pena',
      'geladeira-electrolux-480l-vale-a-pena',
      'fralda-huggies-supreme-care-m-196-unidades-avaliacao-completa-2026',
    ],
  },
] as const;
