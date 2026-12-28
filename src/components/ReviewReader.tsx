import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Check,
  Copy,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import type { ReviewItem } from '../data/reviews';
import { EditorialPlate } from './EditorialPlate';

interface ReviewReaderProps {
  review: ReviewItem;
  allReviews: ReviewItem[];
  isSaved: boolean;
  onBack: () => void;
  onToggleSave: (id: string) => void;
  onOpenReview: (slug: string) => void;
  onCopyAffiliate: (url: string) => void;
}

export function ReviewReader({
  review,
  allReviews,
  isSaved,
  onBack,
  onToggleSave,
  onOpenReview,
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
      const next = Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100));
      setReadProgress(next);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [review.slug]);

  const related = useMemo(() => {
    const sameCategory = allReviews.filter(
      (item) => item.id !== review.id && item.category === review.category
    );
    const others = allReviews.filter(
      (item) => item.id !== review.id && item.category !== review.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [allReviews, review]);

  const handleCopy = () => {
    onCopyAffiliate(review.affiliateUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="bg-[#FAF9F6]">
      {/* Thin hairline reading progress bar */}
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
        {/* Breadcrumb / Back */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E0D8] pb-5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#57534C] transition-colors hover:text-[#181715] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para todos os reviews
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(review.id)}
            aria-pressed={isSaved}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
              isSaved
                ? 'border-[#C43E1A] bg-[#C43E1A]/10 text-[#C43E1A]'
                : 'border-[#D0CAC0] text-[#181715] hover:border-[#181715]'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
            {isSaved ? 'Salvo na sua lista' : 'Salvar para depois'}
          </button>
        </div>

        {/* Article Header */}
        <header className="mt-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#706B63]">
            <span className="font-medium text-[#C43E1A]">{review.category}</span>
            <span aria-hidden="true">·</span>
            <span>{review.kind}</span>
            <span aria-hidden="true">·</span>
            <span>Publicado em {review.dateFormatted}</span>
            <span aria-hidden="true">·</span>
            <span>{review.readTime} de leitura</span>
          </div>

          <h1 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-tight text-[#181715]">
            {review.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-[#57534C]">
            {review.summary}
          </p>
        </header>

        {/* Main 2-Column Editorial Layout (70% prose / 30% sticky affiliate module) */}
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <figure>
              <EditorialPlate
                review={review}
                aspectClass="aspect-[16/10]"
                className="rounded-sm"
                priority
              />
              <figcaption className="mt-3 text-xs italic text-[#706B63]">
                Fig. {review.indexLabel} — {review.shortTitle}. Análise curada para {review.storeName}.
              </figcaption>
            </figure>

            {/* Long-form prose with drop cap */}
            <div className="mt-10 max-w-[68ch] space-y-6 text-[16px] leading-[1.78] text-[#2B2926]">
              {review.paragraphs.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'drop-cap' : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Key Highlights */}
            <section className="mt-12 border-t border-[#E4E0D8] pt-8">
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

            {/* Balanced Pros & Cons */}
            <section className="mt-12 grid grid-cols-1 gap-8 border-t border-[#E4E0D8] pt-8 md:grid-cols-2">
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
            </section>

            {/* Technical Specifications dl */}
            <section className="mt-12 border-t border-[#E4E0D8] pt-8">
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

            {/* Practical Usage Tip */}
            <section className="mt-12 border-t border-[#E4E0D8] pt-8">
              <h2 className="font-serif text-2xl font-medium text-[#181715]">
                Dica prática de uso
              </h2>
              <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-[#57534C]">
                {review.usageTips}
              </p>
            </section>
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
                <h2 className="font-serif text-xl font-medium leading-snug text-[#181715]">
                  {review.shortTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#57534C]">
                  {review.verdict}
                </p>
              </div>

              <div className="mt-5 border-t border-[#EFECE5] pt-4 text-xs leading-relaxed text-[#57534C]">
                <span className="font-semibold text-[#181715]">Ideal para: </span>
                {review.idealFor}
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
                {SITE_CONFIG.disclosure}
              </p>
            </div>
          </aside>
        </div>

        {/* Related Reviews */}
        <section className="mt-20 border-t border-[#E4E0D8] pt-12">
          <h2 className="font-serif text-2xl font-medium text-[#181715]">
            Continue explorando
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {related.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenReview(item.slug)}
                className="group flex flex-col text-left cursor-pointer"
              >
                <EditorialPlate review={item} aspectClass="aspect-[4/3]" />
                <div className="mt-3 flex items-center justify-between text-xs text-[#706B63]">
                  <span className="text-[#C43E1A] font-medium">{item.category}</span>
                  <span className="font-mono tabular-nums text-[#181715]">
                    {item.rating.toFixed(1).replace('.', ',')}
                  </span>
                </div>
                <h3 className="mt-1.5 font-serif text-lg font-medium leading-snug text-[#181715] transition-colors group-hover:text-[#C43E1A]">
                  {item.shortTitle}
                </h3>
              </button>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
