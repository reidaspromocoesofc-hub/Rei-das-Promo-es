import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AUTHOR_CARLOS } from '../data/author';
import type { ReviewItem } from '../data/reviews';
import { EditorialPlate } from './EditorialPlate';

interface HeroSectionProps {
  leadReview: ReviewItem;
  indexHighlights: ReviewItem[];
  onOpenReview: (slug: string) => void;
  onOpenAuthor: () => void;
  onOpenCategory: (categorySlug: string) => void;
}

function toCategorySlug(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function HeroSection({
  leadReview,
  indexHighlights,
  onOpenReview,
  onOpenAuthor,
  onOpenCategory,
}: HeroSectionProps) {
  return (
    <section className="border-b border-[#E4E0D8] bg-[#FAF9F6]">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-[#C43E1A]">
                Análise em destaque
              </p>

              <button
                type="button"
                onClick={() => onOpenReview(leadReview.slug)}
                className="mt-4 block text-left cursor-pointer group"
              >
                <h1 className="font-serif text-[clamp(2.1rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-tight text-[#181715] transition-colors group-hover:text-[#C43E1A]">
                  {leadReview.title}
                </h1>
              </button>

              <p className="mt-5 max-w-prose text-base leading-relaxed text-[#57534C]">
                {leadReview.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#706B63]">
                <button
                  type="button"
                  onClick={() => onOpenCategory(toCategorySlug(leadReview.category))}
                  className="font-medium text-[#181715] hover:text-[#C43E1A] cursor-pointer"
                >
                  {leadReview.category}
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onOpenAuthor}
                  className="hover:text-[#C43E1A] cursor-pointer"
                >
                  Por {AUTHOR_CARLOS.name}
                </button>
                <span aria-hidden="true">·</span>
                <span>Atualizado {leadReview.updatedFormatted}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono font-medium tabular-nums text-[#181715]">
                  Nota {leadReview.rating.toFixed(1).replace('.', ',')}
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E4E0D8] pt-6">
              <button
                type="button"
                onClick={() => onOpenReview(leadReview.slug)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#181715] px-5 py-2.5 text-sm font-medium text-[#FAF9F6] transition-colors hover:bg-[#C43E1A] cursor-pointer whitespace-nowrap shrink-0"
              >
                Ler análise completa
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={leadReview.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-[#D0CAC0] bg-transparent px-4 py-2.5 text-sm font-medium text-[#181715] transition-colors hover:border-[#181715] whitespace-nowrap shrink-0"
              >
                Ver na Amazon
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <a
              href={leadReview.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="group relative block h-full w-full overflow-hidden rounded-sm text-left"
              aria-label={`Ver oferta na Amazon: ${leadReview.shortTitle}`}
            >
              <EditorialPlate
                review={leadReview}
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[420px]"
                priority
              />
              <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1 rounded bg-[#181715]/85 px-3 py-1.5 text-xs font-medium text-[#FAF9F6] transition-colors group-hover:bg-[#C43E1A]">
                Ver oferta na Amazon
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E4E0D8] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {indexHighlights.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenReview(item.slug)}
              className="group flex flex-col justify-between text-left cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#706B63]">
                  <span>
                    <span className="mr-1.5 font-mono tabular-nums">{item.indexLabel}.</span>
                    {item.category}
                  </span>
                  <span className="font-mono tabular-nums text-[#181715]">
                    {item.rating.toFixed(1).replace('.', ',')}
                  </span>
                </div>
                <h2 className="mt-2 font-serif text-base font-medium leading-snug text-[#181715] transition-colors group-hover:text-[#C43E1A]">
                  {item.shortTitle}
                </h2>
              </div>
              <span className="mt-3 text-xs text-[#706B63] transition-colors group-hover:text-[#181715]">
                Ler review
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
