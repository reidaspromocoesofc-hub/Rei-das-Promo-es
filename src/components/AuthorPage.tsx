import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Bookmark } from 'lucide-react';
import { AUTHOR_CARLOS } from '../data/author';
import { CATEGORIES, type CategoryFilter } from '../data/site';
import type { ReviewItem } from '../data/reviews';
import { EditorialPlate } from './EditorialPlate';

interface AuthorPageProps {
  reviews: ReviewItem[];
  savedIds: string[];
  onBack: () => void;
  onOpenReview: (slug: string) => void;
  onOpenCategory: (categorySlug: string) => void;
  onToggleSave: (id: string) => void;
}

export function AuthorPage({
  reviews,
  savedIds,
  onBack,
  onOpenReview,
  onOpenCategory,
  onToggleSave,
}: AuthorPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Todos');
  const [avatarError, setAvatarError] = useState(false);

  const authoredReviews = useMemo(
    () => reviews.filter((r) => r.authorId === AUTHOR_CARLOS.id),
    [reviews]
  );

  const filtered = useMemo(
    () =>
      selectedCategory === 'Todos'
        ? authoredReviews
        : authoredReviews.filter((r) => r.category === selectedCategory),
    [authoredReviews, selectedCategory]
  );

  const categoryCount = useMemo(
    () => new Set(authoredReviews.map((r) => r.category)).size,
    [authoredReviews]
  );

  return (
    <div className="bg-[#FAF9F6]">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8 lg:py-14">
        <div className="border-b border-[#E4E0D8] pb-5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#57534C] hover:text-[#181715] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar à capa
          </button>
        </div>

        {/* Author Hero */}
        <section className="mt-10 grid grid-cols-1 gap-10 border-b border-[#E4E0D8] pb-14 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <div className="aspect-square max-w-[300px] overflow-hidden rounded-md border border-[#E4E0D8] bg-[#ECE9E2]">
              {!avatarError ? (
                <img
                  src={AUTHOR_CARLOS.avatar}
                  alt={AUTHOR_CARLOS.avatarAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-serif text-5xl font-semibold text-[#181715]">
                  CA
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium text-[#57534C]">
              <a
                href={AUTHOR_CARLOS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex items-center gap-1 hover:text-[#C43E1A]"
              >
                Instagram
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={AUTHOR_CARLOS.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex items-center gap-1 hover:text-[#C43E1A]"
              >
                Telegram
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={AUTHOR_CARLOS.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex items-center gap-1 hover:text-[#C43E1A]"
              >
                WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="text-xs font-medium text-[#C43E1A]">Página do autor</p>
            <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#181715] sm:text-5xl">
              {AUTHOR_CARLOS.name}
            </h1>
            <p className="mt-2 text-base font-medium text-[#57534C]">
              {AUTHOR_CARLOS.role} · Atualizado em {AUTHOR_CARLOS.updatedFormatted}
            </p>

            <div className="mt-6 max-w-[65ch] space-y-4 text-[15px] leading-relaxed text-[#3B3833]">
              {AUTHOR_CARLOS.bioParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Real Computed Metrics */}
            <dl className="mt-8 grid grid-cols-3 gap-6 border-y border-[#E4E0D8] py-5 max-w-lg">
              <div>
                <dt className="text-xs text-[#706B63]">Análises</dt>
                <dd className="mt-1 font-serif text-2xl font-semibold tabular-nums text-[#181715]">
                  {authoredReviews.length}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#706B63]">Categorias</dt>
                <dd className="mt-1 font-serif text-2xl font-semibold tabular-nums text-[#181715]">
                  {categoryCount}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#706B63]">Última revisão</dt>
                <dd className="mt-1 font-serif text-lg font-medium text-[#181715]">
                  {AUTHOR_CARLOS.updatedFormatted}
                </dd>
              </div>
            </dl>

            {/* Editorial Criteria */}
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {AUTHOR_CARLOS.methodology.map((step) => (
                <div key={step.title}>
                  <h2 className="text-xs font-semibold text-[#181715]">{step.title}</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#57534C]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Authored Articles List */}
        <section className="mt-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-serif text-3xl font-medium text-[#181715]">
                Todos os artigos de {AUTHOR_CARLOS.name}
              </h2>
              <p className="mt-1 text-sm text-[#57534C]">
                Clique na foto para ir direto à oferta verificada na Amazon ou no título para ler o review completo.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#181715] text-[#FAF9F6]'
                        : 'bg-[#F2F0EB] text-[#57534C] hover:bg-[#E7E3DA] hover:text-[#181715]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((review) => {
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
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCategory(
                          review.category
                            .toLowerCase()
                            .normalize('NFD')
                            .replace(/[\u0300-\u036f]/g, '')
                        )
                      }
                      className="font-medium text-[#C43E1A] hover:underline cursor-pointer"
                    >
                      {review.category}
                    </button>
                    <span className="font-mono tabular-nums text-[#181715]">
                      {review.rating.toFixed(1).replace('.', ',')} / 10
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenReview(review.slug)}
                    className="mt-2 text-left cursor-pointer"
                  >
                    <h3 className="font-serif text-xl font-medium leading-snug text-[#181715] transition-colors group-hover:text-[#C43E1A]">
                      {review.shortTitle}
                    </h3>
                  </button>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#57534C] line-clamp-2">
                    {review.summary}
                  </p>

                  <div className="mt-4 flex items-center justify-between pt-2 text-xs">
                    <div className="flex items-center gap-3 text-[#706B63]">
                      <span>Atualizado {review.updatedFormatted}</span>
                      <a
                        href={review.affiliateUrl}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        className="inline-flex items-center gap-1 font-medium text-[#C43E1A] hover:text-[#A63214]"
                      >
                        Amazon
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
        </section>
      </div>
    </div>
  );
}
