import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COMPARISON_GROUPS, type ReviewItem } from '../data/reviews';

interface ComparisonSectionProps {
  reviews: ReviewItem[];
  onOpenReview: (slug: string) => void;
}

export function ComparisonSection({ reviews, onOpenReview }: ComparisonSectionProps) {
  const [groupId, setGroupId] = useState<(typeof COMPARISON_GROUPS)[number]['id']>('games');

  const activeGroup =
    COMPARISON_GROUPS.find((g) => g.id === groupId) ?? COMPARISON_GROUPS[0];

  const rows = activeGroup.slugs
    .map((slug) => reviews.find((r) => r.slug === slug))
    .filter((item): item is ReviewItem => Boolean(item));

  return (
    <section
      id="comparativo"
      className="border-y border-[#E4E0D8] bg-[#F2F0EB]/60 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#706B63]">Guia rápido de decisão</p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#181715]">
              Comparativo direto por categoria
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Categoria do comparativo"
            className="flex flex-wrap items-center gap-1 rounded-md bg-[#E6E2D9] p-1 self-start md:self-auto"
          >
            {COMPARISON_GROUPS.map((group) => {
              const active = group.id === groupId;
              return (
                <button
                  key={group.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setGroupId(group.id)}
                  className={`min-h-[34px] rounded px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#FFFFFF] text-[#181715] shadow-xs'
                      : 'text-[#57534C] hover:text-[#181715]'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 overflow-x-auto border-y border-[#D8D3C9] bg-[#FFFFFF]">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E4E0D8] text-xs font-medium text-[#706B63]">
                <th className="py-3.5 pl-5 pr-4">Produto</th>
                <th className="py-3.5 px-4">Nota</th>
                <th className="py-3.5 px-4">Destaque principal</th>
                <th className="py-3.5 px-4">Indicado para</th>
                <th className="py-3.5 pl-4 pr-5 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE5] text-sm">
              {rows.map((item) => (
                <tr
                  key={item.id}
                  className="transition-colors hover:bg-[#FAF9F6]"
                >
                  <td className="py-4 pl-5 pr-4">
                    <button
                      type="button"
                      onClick={() => onOpenReview(item.slug)}
                      className="text-left font-serif text-base font-medium text-[#181715] hover:text-[#C43E1A] cursor-pointer"
                    >
                      {item.shortTitle}
                    </button>
                  </td>
                  <td className="py-4 px-4 font-mono font-medium tabular-nums text-[#181715] whitespace-nowrap">
                    {item.rating.toFixed(1).replace('.', ',')}
                  </td>
                  <td className="py-4 px-4 text-[#57534C]">
                    {item.specs[0]?.value ?? item.highlights[0]}
                  </td>
                  <td className="py-4 px-4 text-[#57534C] max-w-xs">
                    {item.idealFor}
                  </td>
                  <td className="py-4 pl-4 pr-5 text-right whitespace-nowrap">
                    <a
                      href={item.affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#C43E1A] hover:text-[#A63214]"
                    >
                      Amazon
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
