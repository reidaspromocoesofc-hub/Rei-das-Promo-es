import { ArrowLeft, ArrowUpRight, Bookmark } from 'lucide-react';
import { AUTHOR_CARLOS } from '../data/author';
import { CATEGORY_HUBS, type CategoryMeta } from '../data/categories';
import type { ReviewItem } from '../data/reviews';
import { EditorialPlate } from './EditorialPlate';

interface CategoryPageProps {
  category: CategoryMeta;
  reviews: ReviewItem[];
  savedIds: string[];
  onBack: () => void;
  onOpenReview: (slug: string) => void;
  onOpenCategory: (categorySlug: string) => void;
  onOpenAuthor: () => void;
  onToggleSave: (id: string) => void;
}

export function CategoryPage({
  category,
  reviews,
  savedIds,
  onBack,
  onOpenReview,
  onOpenCategory,
  onOpenAuthor,
  onToggleSave,
}: CategoryPageProps) {
  const categoryReviews = reviews.filter((r) => r.category === category.name);
  const relatedHubs = category.relatedCategories
    .map((name) => CATEGORY_HUBS.find((h) => h.name === name))
    .filter((item): item is CategoryMeta => Boolean(item));

  return (
    <div className="bg-[#FAF9F6]">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8 lg:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E0D8] pb-5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#57534C] hover:text-[#181715] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar à capa
          </button>

          <nav aria-label="Outras categorias" className="flex flex-wrap items-center gap-3 text-xs">
            <span className="text-[#706B63]">Explore também:</span>
            {relatedHubs.map((hub) => (
              <button
                key={hub.slug}
                type="button"
                onClick={() => onOpenCategory(hub.slug)}
                className="editorial-link font-medium text-[#181715] hover:text-[#C43E1A] cursor-pointer"
              >
                {hub.name}
              </button>
            ))}
          </nav>
        </div>

        <header className="mt-10 max-w-3xl border-b border-[#E4E0D8] pb-10">
          <p className="text-xs font-medium text-[#C43E1A]">Categoria</p>
          <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#181715] sm:text-5xl">
            {category.name}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#57534C]">{category.headline}</p>
          <p className="mt-3 text-sm leading-relaxed text-[#706B63]">
            {category.description} ·{' '}
            <span className="font-mono tabular-nums text-[#181715]">
              {categoryReviews.length}
            </span>{' '}
            {categoryReviews.length === 1 ? 'análise publicada' : 'análises publicadas'} · Editado por{' '}
            <button
              type="button"
              onClick={onOpenAuthor}
              className="font-medium text-[#181715] underline underline-offset-2 hover:text-[#C43E1A] cursor-pointer"
            >
              {AUTHOR_CARLOS.name}
            </button>
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {categoryReviews.map((review) => {
            const isSaved = savedIds.includes(review.id);
            return (
              <article
                key={review.id}
                className="group flex h-full flex-col border-b border-[#E4E0D8] pb-6"
              >
                <a
                  href={review.affiliateUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  aria-label={`Ver oferta na Amazon: ${review.shortTitle}`}
                  className="relative block overflow-hidden rounded-sm"
                >
                  <EditorialPlate review={review} aspectClass="aspect-[4/3]" />
                  <span className="absolute bottom-2.5 right-2.5 rounded bg-[#181715]/85 px-2.5 py-1 text-[11px] font-medium text-[#FAF9F6] opacity-0 transition-opacity group-hover:opacity-100">
                    Ver na Amazon ↗
                  </span>
                </a>

                <div className="mt-4 flex items-center justify-between text-xs text-[#706B63]">
                  <span>
                    {review.kind} · {review.updatedFormatted}
                  </span>
                  <span className="font-mono font-medium tabular-nums text-[#181715]">
                    {review.rating.toFixed(1).replace('.', ',')} / 10
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenReview(review.slug)}
                  className="mt-2 text-left cursor-pointer"
                >
                  <h2 className="font-serif text-xl font-medium leading-snug text-[#181715] transition-colors group-hover:text-[#C43E1A]">
                    {review.shortTitle}
                  </h2>
                </button>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#57534C] line-clamp-3">
                  {review.summary}
                </p>

                <div className="mt-5 flex items-center justify-between pt-2">
                  <div className="flex items-center gap-4 text-xs">
                    <button
                      type="button"
                      onClick={() => onOpenReview(review.slug)}
                      className="editorial-link font-semibold text-[#181715] cursor-pointer"
                    >
                      Ler análise
                    </button>
                    <a
                      href={review.affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="inline-flex items-center gap-1 font-medium text-[#C43E1A] hover:text-[#A63214]"
                    >
                      Ver preço
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <button
                    type="button"
                    aria-label={isSaved ? 'Remover dos salvos' : 'Salvar análise'}
                    onClick={() => onToggleSave(review.id)}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-md cursor-pointer ${
                      isSaved
                        ? 'text-[#C43E1A] bg-[#C43E1A]/10'
                        : 'text-[#706B63] hover:text-[#181715] hover:bg-[#F2F0EB]'
                    }`}
                  >
                    <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
