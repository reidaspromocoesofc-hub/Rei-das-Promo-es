import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronRight,
  Copy,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { AUTHOR_CARLOS } from '../data/author';
import { SITE_CONFIG } from '../data/site';
import type { ReviewItem } from '../data/reviews';
import {
  buildContextualDictionary,
  getCategoryNeighbors,
  getRelatedReviews,
} from '../lib/internalLinks';
import { ContextualText } from './ContextualText';
import { EditorialPlate } from './EditorialPlate';

function toCategorySlug(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

interface ReviewReaderProps {
  review: ReviewItem;
  allReviews: ReviewItem[];
  isSaved: boolean;
  onBack: () => void;
  onToggleSave: (id: string) => void;
  onOpenReview: (slug: string) => void;
  onOpenCategory: (categorySlug: string) => void;
  onOpenAuthor: () => void;
  onCopyAffiliate: (url: string) => void;
}

export function ReviewReader({
  review,
  allReviews,
  isSaved,
  onBack,
  onToggleSave,
  onOpenReview,
  onOpenCategory,
  onOpenAuthor,
  onCopyAffiliate,
}: ReviewReaderProps) {
  const [readProgress, setReadProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [review.slug]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setReadProgress(100);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [review.slug]);

  const related = useMemo(() => getRelatedReviews(review, allReviews, 3), [allReviews, review]);
  const neighbors = useMemo(
    () => getCategoryNeighbors(review, allReviews),
    [allReviews, review]
  );
  const contextualDict = useMemo(
    () => buildContextualDictionary(review.id, allReviews),
    [allReviews, review.id]
  );

  const comparisonItems = useMemo(
    () =>
      review.comparisonSlugs
        .map((slug) => allReviews.find((item) => item.slug === slug))
        .filter((item): item is ReviewItem => Boolean(item)),
    [allReviews, review.comparisonSlugs]
  );

  const tocEntries = useMemo(() => {
    const entries: { id: string; label: string }[] = review.sections.map((section) => ({
      id: section.id,
      label: section.heading,
    }));
    if (comparisonItems.length > 0) {
      entries.push({ id: 'comparativo-direto', label: 'Comparativo direto' });
    }
    entries.push({ id: 'pros-contras', label: 'Prós, contras e para quem é' });
    entries.push({ id: 'ficha-tecnica', label: 'Ficha técnica' });
    if (review.buyingChecklist.length > 0) {
      entries.push({ id: 'checklist-compra', label: 'Checklist antes de comprar' });
    }
    if (review.faq.length > 0) {
      entries.push({ id: 'faq', label: 'Perguntas frequentes' });
    }
    return entries;
  }, [comparisonItems.length, review.buyingChecklist.length, review.faq.length, review.sections]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Conjunto compartilhado garante que cada produto relacionado seja linkado uma única vez no corpo
  const usedContextualSlugs = new Set<string>();

  const handleCopy = () => {
    onCopyAffiliate(review.affiliateUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="bg-[#FAF9F6]">
      <div
        aria-hidden="true"
        className="fixed left-0 top-16 z-30 h-[2px] w-full bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[#C43E1A] transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${readProgress / 100})` }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8 lg:py-14">
        {/* Breadcrumb + Save */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E0D8] pb-5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#706B63]">
            <button
              type="button"
              onClick={onBack}
              className="hover:text-[#181715] cursor-pointer"
            >
              Início
            </button>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onOpenCategory(toCategorySlug(review.category))}
              className="hover:text-[#C43E1A] font-medium text-[#181715] cursor-pointer"
            >
              {review.category}
            </button>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="truncate max-w-[220px]">{review.shortTitle}</span>
          </nav>

          <button
            type="button"
            onClick={() => onToggleSave(review.id)}
            aria-pressed={isSaved}
            className={`inline-flex min-h-[38px] items-center gap-2 rounded-md border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              isSaved
                ? 'border-[#C43E1A] bg-[#C43E1A]/10 text-[#C43E1A]'
                : 'border-[#D0CAC0] text-[#181715] hover:border-[#181715]'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
            {isSaved ? 'Salvo' : 'Salvar'}
          </button>
        </div>

        {/* Header + Clickable Author Byline */}
        <header className="mt-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#706B63]">
            <button
              type="button"
              onClick={() => onOpenCategory(toCategorySlug(review.category))}
              className="font-medium text-[#C43E1A] hover:underline cursor-pointer"
            >
              {review.category}
            </button>
            <span aria-hidden="true">·</span>
            <span>{review.kind}</span>
            <span aria-hidden="true">·</span>
            <span>{review.readTime} de leitura</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[11px] tabular-nums text-[#57534C]">
              {review.modelCode}
            </span>
          </div>

          <h1 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-tight text-[#181715]">
            {review.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-[#57534C]">{review.summary}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[#57534C]">
            <button
              type="button"
              onClick={onOpenAuthor}
              className="group flex items-center gap-2.5 text-left cursor-pointer"
            >
              <img
                src={AUTHOR_CARLOS.avatar}
                alt={AUTHOR_CARLOS.name}
                referrerPolicy="no-referrer"
                className="h-9 w-9 rounded-full object-cover border border-[#E4E0D8]"
              />
              <div>
                <p className="font-semibold text-[#181715] group-hover:text-[#C43E1A]">
                  {AUTHOR_CARLOS.name}
                </p>
                <p className="text-[11px] text-[#706B63]">{AUTHOR_CARLOS.role}</p>
              </div>
            </button>

            <span aria-hidden="true" className="text-[#D0CAC0]">|</span>
            <div>
              <span className="font-medium text-[#181715]">Atualizado em {review.updatedFormatted}</span>
              <span className="block text-[11px] text-[#706B63]">
                Publicado originalmente em {review.dateFormatted} · ASIN{' '}
                <span className="font-mono tabular-nums">{review.asin}</span>
              </span>
            </div>
          </div>
        </header>

        {/* Main 2-Column Editorial Layout */}
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <figure>
              <a
                href={review.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="group relative block overflow-hidden rounded-sm"
                aria-label={`Conferir preço na Amazon: ${review.shortTitle}`}
              >
                <EditorialPlate review={review} aspectClass="aspect-[16/10]" priority />
                <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1 rounded bg-[#181715]/85 px-3 py-1.5 text-xs font-medium text-[#FAF9F6] transition-colors group-hover:bg-[#C43E1A]">
                  Ver oferta na Amazon
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
              <figcaption className="mt-3 text-xs italic text-[#706B63]">
                Fig. {review.indexLabel} ({review.modelCode}) — Clique na imagem para abrir {review.shortTitle} diretamente na {review.storeName} (ASIN {review.asin}).
              </figcaption>
            </figure>

            {/* Sumário Rápido */}
            {tocEntries.length > 0 && (
              <nav
                aria-label="Sumário rápido do review"
                className="mt-10 border-y border-[#E4E0D8] py-5"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#706B63]">
                  Sumário rápido
                </p>
                <ol className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                  {tocEntries.map((entry, idx) => (
                    <li key={entry.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(entry.id)}
                        className="group flex items-baseline gap-2.5 text-left text-sm text-[#3B3833] transition-colors hover:text-[#C43E1A] cursor-pointer"
                      >
                        <span className="font-mono text-xs tabular-nums text-[#C43E1A] shrink-0">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span className="group-hover:underline underline-offset-4">
                          {entry.label}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {/* Opening prose with drop cap */}
            <div className="mt-10 max-w-[68ch] space-y-6 text-[16px] leading-[1.78] text-[#2B2926]">
              {review.paragraphs.map((paragraph, idx) => (
                <ContextualText
                  key={idx}
                  text={paragraph}
                  dictionary={contextualDict}
                  usedSlugs={usedContextualSlugs}
                  onOpenReview={onOpenReview}
                  className={idx === 0 ? 'drop-cap' : undefined}
                />
              ))}
            </div>

            {/* Deep H2 Chapters */}
            {review.sections.length > 0 && (
              <div className="mt-12 space-y-11">
                {review.sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-24 border-t border-[#EFECE5] pt-8"
                  >
                    <h2 className="font-serif text-2xl font-medium leading-snug text-[#181715]">
                      {section.heading}
                    </h2>
                    <div className="mt-4 max-w-[68ch] space-y-5 text-[16px] leading-[1.78] text-[#2B2926]">
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <ContextualText
                          key={pIdx}
                          text={paragraph}
                          dictionary={contextualDict}
                          usedSlugs={usedContextualSlugs}
                          onOpenReview={onOpenReview}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}

            {/* Inline Comparison Table */}
            {comparisonItems.length > 0 && (
              <section
                id="comparativo-direto"
                className="scroll-mt-24 mt-12 border-t border-[#E4E0D8] pt-8"
              >
                <h2 className="font-serif text-2xl font-medium text-[#181715]">
                  Comparativo direto com alternativas
                </h2>
                <p className="mt-2 max-w-[64ch] text-sm leading-relaxed text-[#57534C]">
                  Veja como {review.shortTitle} se posiciona frente a outros modelos analisados no acervo antes de fechar o pedido.
                </p>

                <div className="mt-6 overflow-x-auto border-y border-[#E4E0D8]">
                  <table className="w-full min-w-[580px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#E4E0D8] text-[11px] font-mono uppercase tracking-[0.08em] text-[#706B63]">
                        <th className="py-3 pr-4 font-normal">Modelo</th>
                        <th className="py-3 px-4 font-normal">Nota</th>
                        <th className="py-3 px-4 font-normal">Código / Versão</th>
                        <th className="py-3 px-4 font-normal">Melhor para</th>
                        <th className="py-3 pl-4 text-right font-normal">Oferta</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFECE5]">
                      {[review, ...comparisonItems].map((item, idx) => {
                        const isCurrent = idx === 0;
                        return (
                          <tr
                            key={item.id}
                            className={isCurrent ? 'bg-[#F4F1EB]/70' : undefined}
                          >
                            <td className="py-3.5 pr-4 align-top">
                              {isCurrent ? (
                                <span className="font-semibold text-[#181715]">
                                  {item.shortTitle}
                                  <span className="block text-[11px] font-normal text-[#C43E1A]">
                                    Em leitura
                                  </span>
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => onOpenReview(item.slug)}
                                  className="text-left font-medium text-[#181715] hover:text-[#C43E1A] hover:underline underline-offset-4 cursor-pointer"
                                >
                                  {item.shortTitle}
                                </button>
                              )}
                            </td>
                            <td className="py-3.5 px-4 align-top font-mono tabular-nums text-[#181715]">
                              {item.rating.toFixed(1).replace('.', ',')}
                            </td>
                            <td className="py-3.5 px-4 align-top font-mono text-xs text-[#57534C]">
                              {item.modelCode}
                            </td>
                            <td className="py-3.5 px-4 align-top text-xs leading-relaxed text-[#57534C]">
                              {item.idealFor}
                            </td>
                            <td className="py-3.5 pl-4 align-top text-right whitespace-nowrap">
                              <a
                                href={item.affiliateUrl}
                                target="_blank"
                                rel="noopener noreferrer sponsored"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#C43E1A] hover:underline underline-offset-4"
                              >
                                Amazon
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            <section id="principais-destaques" className="mt-12 border-t border-[#E4E0D8] pt-8">
              <h2 className="font-serif text-2xl font-medium text-[#181715]">
                Principais destaques
              </h2>
              <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {review.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex gap-3 border-b border-[#EFECE5] pb-4 text-sm leading-relaxed text-[#3B3833]"
                  >
                    <span className="font-mono text-xs tabular-nums text-[#C43E1A] pt-0.5 shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Pros, Cons & Honest Recommendation Block */}
            <section id="pros-contras" className="scroll-mt-24 mt-12 border-t border-[#E4E0D8] pt-8">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div>
                  <h2 className="flex items-center gap-2 font-serif text-xl font-medium text-[#181715]">
                    <ThumbsUp className="h-4 w-4 text-[#14532D]" />
                    Pontos positivos
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#3B3833]">
                    {review.pros.map((pro, idx) => (
                      <li key={idx} className="border-b border-[#EFECE5] pb-3 last:border-b-0">
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="flex items-center gap-2 font-serif text-xl font-medium text-[#181715]">
                    <ThumbsDown className="h-4 w-4 text-[#9A3412]" />
                    Pontos de atenção
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#3B3833]">
                    {review.cons.map((con, idx) => (
                      <li key={idx} className="border-b border-[#EFECE5] pb-3 last:border-b-0">
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#EFECE5] pt-8 md:grid-cols-2">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#14532D]">
                    Para quem é indicado
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#2B2926]">
                    {review.idealFor}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9A3412]">
                    Quando evitar
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#2B2926]">
                    {review.notRecommendedFor}
                  </p>
                </div>
              </div>
            </section>

            <section id="ficha-tecnica" className="scroll-mt-24 mt-12 border-t border-[#E4E0D8] pt-8">
              <h2 className="font-serif text-2xl font-medium text-[#181715]">
                Ficha técnica resumida
              </h2>
              <dl className="mt-5 divide-y divide-[#E4E0D8] border-y border-[#E4E0D8]">
                {review.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-6"
                  >
                    <dt className="text-xs font-medium text-[#706B63]">{spec.label}</dt>
                    <dd className="text-sm font-medium text-[#181715] sm:col-span-2">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Buying Checklist */}
            {review.buyingChecklist.length > 0 && (
              <section
                id="checklist-compra"
                className="scroll-mt-24 mt-12 border-t border-[#E4E0D8] pt-8"
              >
                <h2 className="font-serif text-2xl font-medium text-[#181715]">
                  Checklist antes de comprar
                </h2>
                <p className="mt-2 max-w-[64ch] text-sm leading-relaxed text-[#57534C]">
                  Conferências rápidas na página da {review.storeName} para evitar erro de versão, voltagem ou incompatibilidade.
                </p>
                <ol className="mt-5 divide-y divide-[#EFECE5] border-y border-[#EFECE5]">
                  {review.buyingChecklist.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex gap-3.5 py-3.5 text-sm leading-relaxed text-[#2B2926]"
                    >
                      <span className="font-mono text-xs tabular-nums text-[#C43E1A] pt-0.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {review.faq && review.faq.length > 0 && (
              <section id="faq" className="scroll-mt-24 mt-12 border-t border-[#E4E0D8] pt-8">
                <h2 className="font-serif text-2xl font-medium text-[#181715]">
                  Perguntas frequentes
                </h2>
                <dl className="mt-5 space-y-5">
                  {review.faq.map((entry) => (
                    <div key={entry.question} className="border-b border-[#EFECE5] pb-4 last:border-b-0">
                      <dt className="text-sm font-semibold text-[#181715]">{entry.question}</dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-[#57534C]">
                        {entry.answer}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            <section className="mt-12 border-t border-[#E4E0D8] pt-8">
              <h2 className="font-serif text-2xl font-medium text-[#181715]">
                Dica prática de uso
              </h2>
              <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-[#57534C]">
                {review.usageTips}
              </p>
            </section>

            {/* Author Card */}
            <section className="mt-12 rounded-md border border-[#E4E0D8] bg-[#FFFFFF] p-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onOpenAuthor}
                  className="shrink-0 cursor-pointer"
                  aria-label={`Ver página de ${AUTHOR_CARLOS.name}`}
                >
                  <img
                    src={AUTHOR_CARLOS.avatar}
                    alt={AUTHOR_CARLOS.avatarAlt}
                    referrerPolicy="no-referrer"
                    className="h-20 w-20 rounded-full object-cover border border-[#E4E0D8]"
                  />
                </button>
                <div className="flex-1">
                  <p className="text-xs font-medium text-[#C43E1A]">Sobre o autor</p>
                  <button
                    type="button"
                    onClick={onOpenAuthor}
                    className="mt-0.5 font-serif text-2xl font-medium text-[#181715] hover:text-[#C43E1A] cursor-pointer"
                  >
                    {AUTHOR_CARLOS.name}
                  </button>
                  <p className="mt-1 text-xs font-medium text-[#706B63]">
                    {AUTHOR_CARLOS.role}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#57534C]">
                    {AUTHOR_CARLOS.shortBio}
                  </p>
                  <button
                    type="button"
                    onClick={onOpenAuthor}
                    className="editorial-link mt-3 text-xs font-semibold text-[#181715] hover:text-[#C43E1A] cursor-pointer"
                  >
                    Ver todos os artigos de {AUTHOR_CARLOS.name}
                  </button>
                </div>
              </div>
            </section>

            {/* Prev / Next in Category */}
            {(neighbors.prev || neighbors.next) && (
              <nav
                aria-label={`Mais em ${review.category}`}
                className="mt-10 grid grid-cols-1 gap-4 border-t border-[#E4E0D8] pt-8 sm:grid-cols-2"
              >
                <div>
                  {neighbors.prev && (
                    <button
                      type="button"
                      onClick={() => onOpenReview(neighbors.prev!.slug)}
                      className="group text-left cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1 text-xs text-[#706B63]">
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Anterior em {review.category}
                      </span>
                      <p className="mt-1 font-serif text-lg font-medium text-[#181715] group-hover:text-[#C43E1A]">
                        {neighbors.prev.shortTitle}
                      </p>
                    </button>
                  )}
                </div>

                <div className="sm:text-right">
                  {neighbors.next && (
                    <button
                      type="button"
                      onClick={() => onOpenReview(neighbors.next!.slug)}
                      className="group sm:ml-auto text-left sm:text-right cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1 text-xs text-[#706B63]">
                        Próximo em {review.category}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                      <p className="mt-1 font-serif text-lg font-medium text-[#181715] group-hover:text-[#C43E1A]">
                        {neighbors.next.shortTitle}
                      </p>
                    </button>
                  )}
                </div>
              </nav>
            )}
          </div>

          {/* Right Sticky Affiliate Purchase Module */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 rounded-md border border-[#E4E0D8] bg-[#FFFFFF] p-6">
              <div className="flex items-baseline justify-between border-b border-[#EFECE5] pb-4">
                <span className="text-xs font-medium text-[#706B63]">Nota editorial</span>
                <span className="font-serif text-3xl font-semibold tabular-nums text-[#181715]">
                  {review.rating.toFixed(1).replace('.', ',')}
                  <span className="font-sans text-sm font-normal text-[#706B63]"> / 10</span>
                </span>
              </div>

              <div className="mt-5">
                <a
                  href={review.affiliateUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="font-serif text-xl font-medium leading-snug text-[#181715] hover:text-[#C43E1A]"
                >
                  {review.shortTitle}
                </a>
                <p className="mt-1.5 font-mono text-[11px] tabular-nums text-[#706B63]">
                  {review.modelCode} · ASIN {review.asin}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#57534C]">
                  {review.verdict}
                </p>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-[#EFECE5] pt-4 text-xs leading-relaxed text-[#57534C]">
                <div>
                  <span className="font-semibold text-[#181715]">Ideal para: </span>
                  {review.idealFor}
                </div>
                <div>
                  <span className="font-semibold text-[#9A3412]">Evite se: </span>
                  {review.notRecommendedFor}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={review.affiliateUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#C43E1A] px-4 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#A63214]"
                >
                  Ver preço na {review.storeName}
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md border border-[#D8D3C9] px-4 py-2.5 text-xs font-medium text-[#181715] transition-colors hover:border-[#181715] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#14532D]" />
                      Link copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copiar link da oferta
                    </>
                  )}
                </button>
              </div>

              <p className="mt-5 border-t border-[#EFECE5] pt-4 text-[11px] leading-relaxed text-[#706B63]">
                Link direto verificado na Amazon Brasil (tag {SITE_CONFIG.amazonAffiliateTag}).{' '}
                {SITE_CONFIG.disclosure}
              </p>
            </div>
          </aside>
        </div>

        {/* Weighted Related Reviews */}
        <section className="mt-20 border-t border-[#E4E0D8] pt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-serif text-2xl font-medium text-[#181715]">
              Análises relacionadas
            </h2>
            <button
              type="button"
              onClick={() => onOpenCategory(toCategorySlug(review.category))}
              className="editorial-link text-xs font-medium text-[#C43E1A] cursor-pointer"
            >
              Ver tudo em {review.category}
            </button>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {related.map((item) => (
              <div key={item.id} className="group flex flex-col">
                <a
                  href={item.affiliateUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  aria-label={`Ver na Amazon: ${item.shortTitle}`}
                  className="relative block overflow-hidden rounded-sm"
                >
                  <EditorialPlate review={item} aspectClass="aspect-[4/3]" />
                  <span className="absolute bottom-2 right-2 rounded bg-[#181715]/85 px-2 py-1 text-[10px] font-medium text-[#FAF9F6] opacity-0 transition-opacity group-hover:opacity-100">
                    Amazon ↗
                  </span>
                </a>
                <div className="mt-3 flex items-center justify-between text-xs text-[#706B63]">
                  <span className="font-medium text-[#C43E1A]">{item.category}</span>
                  <span className="font-mono tabular-nums text-[#181715]">
                    {item.rating.toFixed(1).replace('.', ',')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenReview(item.slug)}
                  className="mt-1.5 text-left cursor-pointer"
                >
                  <h3 className="font-serif text-lg font-medium leading-snug text-[#181715] transition-colors group-hover:text-[#C43E1A]">
                    {item.shortTitle}
                  </h3>
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
