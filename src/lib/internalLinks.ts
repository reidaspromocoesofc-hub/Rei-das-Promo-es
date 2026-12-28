import type { ReviewItem } from '../data/reviews';

export interface ContextualMatch {
  term: string;
  slug: string;
  title: string;
}

/**
 * Calcula artigos relacionados com base em afinidade de categoria,
 * palavras-chave compartilhadas e proximidade de formato.
 */
export function getRelatedReviews(
  current: ReviewItem,
  allReviews: ReviewItem[],
  limit = 3
): ReviewItem[] {
  const currentKeywords = new Set(current.keywords.map((k) => k.toLowerCase()));

  return allReviews
    .filter((item) => item.id !== current.id)
    .map((candidate) => {
      let score = 0;
      if (candidate.category === current.category) score += 6;
      if (candidate.kind === current.kind) score += 1;
      for (const kw of candidate.keywords) {
        if (currentKeywords.has(kw.toLowerCase())) score += 3;
      }
      score += candidate.popularity / 100;
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

/**
 * Retorna os artigos anterior e próximo dentro da mesma categoria
 * para manter a malha de navegação interna sem becos sem saída.
 */
export function getCategoryNeighbors(
  current: ReviewItem,
  allReviews: ReviewItem[]
): { prev: ReviewItem | null; next: ReviewItem | null } {
  const sameCategory = allReviews
    .filter((item) => item.category === current.category)
    .sort((a, b) => Number(a.indexLabel) - Number(b.indexLabel));

  const idx = sameCategory.findIndex((item) => item.id === current.id);
  if (idx === -1) return { prev: null, next: null };

  return {
    prev: idx > 0 ? sameCategory[idx - 1] : null,
    next: idx < sameCategory.length - 1 ? sameCategory[idx + 1] : null,
  };
}

/**
 * Constrói o dicionário de termos contextuais para auto-linkagem segura
 * dentro do corpo dos artigos (exclui o próprio artigo).
 */
export function buildContextualDictionary(
  currentId: string,
  allReviews: ReviewItem[]
): ContextualMatch[] {
  const matches: ContextualMatch[] = [];
  for (const review of allReviews) {
    if (review.id === currentId) continue;
    for (const term of review.contextualTerms) {
      if (term.trim().length >= 5) {
        matches.push({ term, slug: review.slug, title: review.shortTitle });
      }
    }
  }
  // Ordena por tamanho decrescente para priorizar termos mais específicos
  return matches.sort((a, b) => b.term.length - a.term.length);
}
