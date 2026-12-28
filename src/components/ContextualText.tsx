import type { ReactNode } from 'react';
import type { ContextualMatch } from '../lib/internalLinks';

interface ContextualTextProps {
  text: string;
  dictionary: ContextualMatch[];
  usedSlugs: Set<string>;
  onOpenReview: (slug: string) => void;
  className?: string;
}

/**
 * Renderiza parágrafo com linkagem interna contextual segura usando nós React
 * (sem dangerouslySetInnerHTML), evitando links duplicados para o mesmo destino.
 */
export function ContextualText({
  text,
  dictionary,
  usedSlugs,
  onOpenReview,
  className,
}: ContextualTextProps) {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  let keyCounter = 0;

  while (cursor < text.length) {
    let bestMatch: { index: number; entry: ContextualMatch } | null = null;

    for (const entry of dictionary) {
      if (usedSlugs.has(entry.slug)) continue;
      const idx = text.indexOf(entry.term, cursor);
      if (idx === -1) continue;
      if (
        !bestMatch ||
        idx < bestMatch.index ||
        (idx === bestMatch.index && entry.term.length > bestMatch.entry.term.length)
      ) {
        bestMatch = { index: idx, entry };
      }
    }

    if (!bestMatch) {
      nodes.push(text.slice(cursor));
      break;
    }

    if (bestMatch.index > cursor) {
      nodes.push(text.slice(cursor, bestMatch.index));
    }

    const { entry } = bestMatch;
    usedSlugs.add(entry.slug);
    nodes.push(
      <button
        key={`ctx-${keyCounter++}-${entry.slug}`}
        type="button"
        onClick={() => onOpenReview(entry.slug)}
        title={`Ler review: ${entry.title}`}
        className="inline font-medium text-[#C43E1A] underline decoration-[#C43E1A]/40 underline-offset-2 transition-colors hover:text-[#A63214] hover:decoration-[#A63214] cursor-pointer"
      >
        {entry.term}
      </button>
    );

    cursor = bestMatch.index + entry.term.length;
  }

  return <p className={className}>{nodes}</p>;
}
