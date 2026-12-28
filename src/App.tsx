import { useCallback, useEffect, useMemo, useState } from 'react';
import { HERO_REVIEW, REVIEWS } from './data/reviews';
import type { CategoryFilter } from './data/site';
import { CatalogSection } from './components/CatalogSection';
import { CommunityModal } from './components/CommunityModal';
import { CommunitySection } from './components/CommunitySection';
import { ComparisonSection } from './components/ComparisonSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ReviewReader } from './components/ReviewReader';

const SAVED_STORAGE_KEY = 'rdp_saved_reviews_v1';

function readSlugFromHash(): string | null {
  const hash = window.location.hash;
  if (hash.startsWith('#/review/')) {
    return decodeURIComponent(hash.replace('#/review/', '').trim()) || null;
  }
  return null;
}

export default function App() {
  const [activeSlug, setActiveSlug] = useState<string | null>(() => readSlugFromHash());
  const [activeCategory, setActiveCategory] = useState<CategoryFilter | 'Salvos'>('Todos');
  const [kindFilter, setKindFilter] = useState<'Todos' | 'Review' | 'Achadinho'>('Todos');
  const [communityOpen, setCommunityOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const handleHashChange = () => setActiveSlug(readSlugFromHash());
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2400);
  }, []);

  const activeReview = useMemo(
    () => (activeSlug ? REVIEWS.find((r) => r.slug === activeSlug) ?? null : null),
    [activeSlug]
  );

  const indexHighlights = useMemo(
    () =>
      REVIEWS.filter((r) => r.id !== HERO_REVIEW.id && r.featured).slice(0, 4),
    []
  );

  const handleOpenReview = useCallback((slug: string) => {
    window.location.hash = `#/review/${encodeURIComponent(slug)}`;
    setActiveSlug(slug);
  }, []);

  const handleNavigateHome = useCallback(() => {
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setActiveSlug(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToElement = useCallback((sectionId: string) => {
    window.requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const handleJumpToSection = useCallback(
    (target: string) => {
      const actualId = target === 'catalogo-achadinhos' ? 'catalogo' : target;
      if (target === 'catalogo-achadinhos') {
        setKindFilter('Achadinho');
        setActiveCategory('Todos');
      } else if (target === 'catalogo') {
        setKindFilter('Todos');
      }

      if (activeSlug) {
        if (window.location.hash) {
          window.history.pushState(null, '', window.location.pathname + window.location.search);
        }
        setActiveSlug(null);
        window.setTimeout(() => scrollToElement(actualId), 40);
      } else {
        scrollToElement(actualId);
      }
    },
    [activeSlug, scrollToElement]
  );

  const handleFooterCategory = useCallback(
    (category: CategoryFilter) => {
      setActiveCategory(category);
      setKindFilter('Todos');
      if (activeSlug) {
        if (window.location.hash) {
          window.history.pushState(null, '', window.location.pathname + window.location.search);
        }
        setActiveSlug(null);
        window.setTimeout(() => scrollToElement('catalogo'), 40);
      } else {
        scrollToElement('catalogo');
      }
    },
    [activeSlug, scrollToElement]
  );

  const handleToggleSave = useCallback(
    (id: string) => {
      setSavedIds((prev) => {
        const exists = prev.includes(id);
        showToast(exists ? 'Análise removida dos salvos.' : 'Análise salva na sua lista.');
        return exists ? prev.filter((item) => item !== id) : [...prev, id];
      });
    },
    [showToast]
  );

  const handleCopyAffiliate = useCallback(
    (url: string) => {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(url).then(
          () => showToast('Link oficial da oferta copiado.'),
          () => showToast('Não foi possível copiar automaticamente.')
        );
      } else {
        showToast('Copie o endereço pelo botão de oferta.');
      }
    },
    [showToast]
  );

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#181715]">
      <Header
        onNavigateHome={handleNavigateHome}
        onJumpToSection={handleJumpToSection}
        onOpenCommunity={() => setCommunityOpen(true)}
        isReaderOpen={Boolean(activeReview)}
      />

      <main>
        {activeReview ? (
          <ReviewReader
            review={activeReview}
            allReviews={REVIEWS}
            isSaved={savedIds.includes(activeReview.id)}
            onBack={handleNavigateHome}
            onToggleSave={handleToggleSave}
            onOpenReview={handleOpenReview}
            onCopyAffiliate={handleCopyAffiliate}
          />
        ) : (
          <>
            <HeroSection
              leadReview={HERO_REVIEW}
              indexHighlights={indexHighlights}
              onOpenReview={handleOpenReview}
            />
            <CatalogSection
              reviews={REVIEWS}
              savedIds={savedIds}
              activeCategory={activeCategory}
              kindFilter={kindFilter}
              onCategoryChange={setActiveCategory}
              onKindFilterChange={setKindFilter}
              onToggleSave={handleToggleSave}
              onOpenReview={handleOpenReview}
            />
            <ComparisonSection
              reviews={REVIEWS}
              onOpenReview={handleOpenReview}
            />
            <CommunitySection />
          </>
        )}
      </main>

      <Footer
        onSelectCategory={handleFooterCategory}
        onNavigateHome={handleNavigateHome}
      />

      <CommunityModal
        open={communityOpen}
        onClose={() => setCommunityOpen(false)}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-md bg-[#181715] px-4 py-2.5 text-xs font-medium text-[#FAF9F6] shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
