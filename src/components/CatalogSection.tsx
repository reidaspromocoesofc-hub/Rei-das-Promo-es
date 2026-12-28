import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Bookmark, Search, X } from 'lucide-react';
import { AUTHOR_CARLOS } from '../data/author';
import { CATEGORIES, SITE_CONFIG, type CategoryFilter } from '../data/site';
import type { ReviewItem } from '../data/reviews';
import { EditorialPlate } from './EditorialPlate';

type SortOption = 'recent' | 'rating' | 'popular';

const PAGE_SIZE = 12;

function toCategorySlug(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

interface CatalogSectionProps {
  reviews: ReviewItem[];
  savedIds: string[];
  activeCategory: CategoryFilter | 'Salvos';
  kindFilter: 'Todos' | 'Review' | 'Achadinho';
  onCategoryChange: (category: CategoryFilter | 'Salvos') => void;
  onKindFilterChange: (kind: 'Todos' | 'Review' | 'Achadinho') => void;
  onToggleSave: (id: string) => void;
  onOpenReview: (slug: string) => void;
  onOpenCategory: (categorySlug: string) => void;
  onOpenAuthor: () => void;
}

export function CatalogSection({
  reviews,
  savedIds,
  activeCategory,
  kindFilter,
  onCategoryChange,
  onKindFilterChange,
  onToggleSave,
  onOpenReview,
  onOpenCategory,
  onOpenAuthor,
}: CatalogSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeCategory, kindFilter, searchQuery, sortBy]);

  const filteredReviews = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const base = reviews.filter((item) => {
      if (activeCategory === 'Salvos' && !savedIds.includes(item.id)) return false;
      if (
        activeCategory !== 'Todos' &&
        activeCategory !== 'Salvos' &&
        item.category !== activeCategory
      ) {
        return false;
      }
      if (kindFilter !== 'Todos' && item.kind !== kindFilter) return false;
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.shortTitle.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.keywords.some((kw) => kw.toLowerCase().includes(query))
      );
    });

    return [...base].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'popular') return b.popularity - a.popularity;
      return b.datePublished.localeCompare(a.datePublished);
    });
  }, [reviews, activeCategory, kindFilter, savedIds, searchQuery, sortBy]);

  const visibleReviews = filteredReviews.slice(0, visibleCount);
  const hasMore = visibleCount < filteredReviews.length;

  return (
    <section id="catalogo" className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
      <div className="flex flex-col gap-6 border-b border-[#E4E0D8] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-[#706B63]">
            Acervo revisado por{' '}
            <button
              type="button"
              onClick={onOpenAuthor}
              className="font-medium text-[#181715] underline underline-offset-2 hover:text-[#C43E1A] cursor-pointer"
            >
              {AUTHOR_CARLOS.name}
            </button>{' '}
            · Atualizado em {SITE_CONFIG.currentUpdateFormatted}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#181715] sm:text-4xl">
            Reviews e achadinhos restaurados
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#57534C]">
            Clique na foto para abrir a oferta de afiliado diretamente na Amazon Brasil ou no título para ler a análise completa.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#706B63]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar produto ou marca"
              aria-label="Buscar review ou produto"
              className="h-10 w-full rounded-md border border-[#D8D3C9] bg-[#FFFFFF] pl-9 pr-8 text-sm text-[#181715] placeholder:text-[#8A847B] transition-colors focus:border-[#181715] focus:outline-none sm:w-64"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Limpar busca"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#706B63] hover:text-[#181715] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <select
            aria-label="Ordenar análises"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="h-10 rounded-md border border-[#D8D3C9] bg-[#FFFFFF] px-3 text-sm text-[#181715] transition-colors focus:border-[#181715] focus:outline-none cursor-pointer"
          >
            <option value="popular">Mais lidos</option>
            <option value="rating">Maior nota</option>
            <option value="recent">Data original</option>
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div
          role="tablist"
          aria-label="Filtrar por categoria"
          className="flex flex-wrap items-center gap-1.5"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#181715] text-[#FAF9F6]'
                    : 'bg-[#F2F0EB] text-[#57534C] hover:bg-[#E7E3DA] hover:text-[#181715]'
                }`}
              >
                {category}
              </button>
            );
          })}
          <button
            role="tab"
            aria-selected={activeCategory === 'Salvos'}
            type="button"
            onClick={() => onCategoryChange('Salvos')}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeCategory === 'Salvos'
                ? 'bg-[#C43E1A] text-[#FFFFFF]'
                : 'bg-[#F2F0EB] text-[#57534C] hover:bg-[#E7E3DA] hover:text-[#181715]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            Salvos
            <span className="font-mono tabular-nums opacity-85">({savedIds.length})</span>
          </button>
        </div>

        <div className="flex items-center gap-1 rounded-md bg-[#F2F0EB] p-1 self-start md:self-auto">
          {(['Todos', 'Review', 'Achadinho'] as const).map((kind) => {
            const active = kindFilter === kind;
            return (
              <button
                key={kind}
                type="button"
                onClick={() => onKindFilterChange(kind)}
                className={`min-h-[32px] rounded px-3 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#FFFFFF] text-[#181715] shadow-xs'
                    : 'text-[#57534C] hover:text-[#181715]'
                }`}
              >
                {kind === 'Todos' ? 'Todos' : kind === 'Review' ? 'Reviews' : 'Achadinhos'}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-xs text-[#706B63]">
        <div>
          Exibindo{' '}
          <span className="font-mono tabular-nums text-[#181715]">{visibleReviews.length}</span> de{' '}
          <span className="font-mono tabular-nums text-[#181715]">{filteredReviews.length}</span>{' '}
          {filteredReviews.length === 1 ? 'publicação' : 'publicações'}
          {activeCategory !== 'Todos' && ` em ${activeCategory}`}
          {searchQuery && ` para “${searchQuery}”`}
        </div>

        {activeCategory !== 'Todos' && activeCategory !== 'Salvos' && (
          <button
            type="button"
            onClick={() => onOpenCategory(toCategorySlug(activeCategory))}
            className="editorial-link font-medium text-[#C43E1A] cursor-pointer"
          >
            Abrir página da categoria {activeCategory}
          </button>
        )}
      </div>

      {filteredReviews.length === 0 ? (
        <div className="mt-10 rounded-md border border-[#E4E0D8] bg-[#FFFFFF] px-6 py-16 text-center">
          <p className="font-serif text-xl text-[#181715]">
            {activeCategory === 'Salvos'
              ? 'Você ainda não salvou nenhuma análise.'
              : 'Nenhum produto corresponde aos filtros atuais.'}
          </p>
          <p className="mt-2 text-sm text-[#57534C]">
            {activeCategory === 'Salvos'
              ? 'Toque no ícone de marcador em qualquer review para montar sua lista de comparação.'
              : 'Tente limpar a busca ou selecionar outra categoria.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              onCategoryChange('Todos');
              onKindFilterChange('Todos');
            }}
            className="mt-6 inline-flex min-h-[40px] items-center rounded-md bg-[#181715] px-4 py-2 text-xs font-medium text-[#FAF9F6] hover:bg-[#C43E1A] cursor-pointer"
          >
            Mostrar todo o acervo
          </button>
        </div>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {visibleReviews.map((review) => {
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
                    aria-label={`Abrir oferta na Amazon: ${review.shortTitle}`}
                    className="relative block w-full overflow-hidden rounded-sm text-left"
                  >
                    <EditorialPlate review={review} aspectClass="aspect-[4/3]" />
                    <span className="absolute bottom-2.5 right-2.5 rounded bg-[#181715]/85 px-2.5 py-1 text-[11px] font-medium text-[#FAF9F6] opacity-0 transition-opacity group-hover:opacity-100">
                      Ver na Amazon ↗
                    </span>
                  </a>

                  <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[#706B63]">
                    <div className="flex items-center gap-2 min-w-0">
                      <button
                        type="button"
                        onClick={() => onOpenCategory(toCategorySlug(review.category))}
                        className="font-medium text-[#C43E1A] hover:underline whitespace-nowrap cursor-pointer"
                      >
                        {review.category}
                      </button>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">Atualizado {review.updatedFormatted}</span>
                    </div>
                    <span className="font-mono font-medium tabular-nums text-[#181715] whitespace-nowrap shrink-0">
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

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#57534C] line-clamp-3">
                    {review.summary}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3 pt-3">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onOpenReview(review.slug)}
                        className="editorial-link text-xs font-semibold text-[#181715] cursor-pointer whitespace-nowrap"
                      >
                        Ler análise
                      </button>
                      <a
                        href={review.affiliateUrl}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#C43E1A] transition-colors hover:text-[#A63214] whitespace-nowrap"
                      >
                        Ver preço
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>

                    <button
                      type="button"
                      aria-label={isSaved ? 'Remover dos salvos' : 'Salvar análise'}
                      aria-pressed={isSaved}
                      onClick={() => onToggleSave(review.id)}
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-md transition-colors cursor-pointer ${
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

          {hasMore && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#181715] bg-transparent px-6 py-2.5 text-sm font-medium text-[#181715] transition-colors hover:bg-[#181715] hover:text-[#FAF9F6] cursor-pointer"
              >
                Carregar mais artigos ({filteredReviews.length - visibleReviews.length} restantes)
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
